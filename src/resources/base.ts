import { UnexpectedResponseError, UnknownOutcomeError } from "../errors.js";
import { projectModels, type Projection } from "../models.js";
import { abortable, abortError, type Transport } from "../transport.js";
import { operations, projections, type ServiceResources } from "./generated.js";

export interface RawResponse<T> {
  readonly data: T;
  readonly status: number;
  readonly headers: Headers;
  readonly requestId: string | null;
  readonly etag: string | null;
  readonly response: Response;
}
export type Decoded<A extends boolean, T> = Promise<
  A extends true ? RawResponse<T> : T
>;
export interface RequestOptions {
  headers: Headers;
  signal?: AbortSignal | undefined;
  body?: BodyInit | undefined;
  deviceCredential?: unknown;
}
export interface OperationSpec {
  id: string;
  path: string;
  method: string;
  statuses: readonly number[];
  workspace: boolean;
  deviceCredentialHeader?: string;
  retry: "safe_read" | "safe_repeat_post" | "idempotent_keyed_post" | "none";
  query?: readonly string[];
  headers?: readonly string[];
  media?:
    | "application/json"
    | "multipart/form-data"
    | "application/x-www-form-urlencoded"
    | "binary";
  binary?: boolean;
  accept?: string;
  model?: Projection;
  page?: "cursor" | "hybrid";
  submitted?: boolean;
}

/** One eagerly requested page; iterate items and follow continuation until the cursor is absent. */
export class PagePromise<
  P extends {
    items: readonly unknown[];
    next_cursor?: string | null | undefined;
  },
>
  implements PromiseLike<P>, AsyncIterable<P["items"][number]>
{
  private readonly first: Promise<P>;
  constructor(
    private readonly initial: string | null | undefined,
    private readonly fetchPage: (
      cursor: string | null | undefined,
    ) => Promise<P>,
  ) {
    this.first = fetchPage(initial);
    // Allows callers to save a PagePromise before awaiting or iterating it.
    void this.first.catch(() => {});
  }
  then<TResult1 = P, TResult2 = never>(
    onfulfilled?: ((value: P) => TResult1 | PromiseLike<TResult1>) | null,
    onrejected?: ((reason: unknown) => TResult2 | PromiseLike<TResult2>) | null,
  ): Promise<TResult1 | TResult2> {
    return this.first.then(onfulfilled, onrejected);
  }
  async *[Symbol.asyncIterator](): AsyncGenerator<P["items"][number]> {
    const seen = new Set<string>(this.initial == null ? [] : [this.initial]);
    let page = await this.first;
    for (;;) {
      for (const item of page.items as readonly P["items"][number][])
        yield item;
      const next = page.next_cursor;
      if (next == null) return;
      if (seen.has(next))
        throw new UnexpectedResponseError(
          "Service returned a repeated pagination cursor.",
        );
      seen.add(next);
      page = await this.fetchPage(next);
    }
  }
}

/** A response body with explicit ownership, available for binary reads and raw protocol streams. */
export interface BinaryBody {
  readonly body: ReadableStream<Uint8Array>;
  readonly response: Response;
  close(): Promise<void>;
}
function binaryBody(response: Response): BinaryBody {
  if (!response.body)
    throw new UnexpectedResponseError(
      "Service returned no binary response body.",
    );
  const reader = response.body.getReader();
  let closed = false;
  function release() {
    if (!closed) {
      closed = true;
      reader.releaseLock();
    }
  }
  const close = async () => {
    if (!closed)
      try {
        await reader.cancel();
      } finally {
        release();
      }
  };
  const body = new ReadableStream<Uint8Array>(
    {
      async pull(controller) {
        if (closed) {
          controller.close();
          return;
        }
        try {
          const next = await reader.read();
          if (next.done) {
            release();
            controller.close();
          } else controller.enqueue(next.value);
        } catch (error) {
          release();
          controller.error(error);
        }
      },
      cancel: close,
    },
    { highWaterMark: 0 },
  );
  return { response, body, close };
}
const camel = (name: string) =>
  name.replace(/[-_]([a-z])/g, (_, letter: string) => letter.toUpperCase());
function encodeQuery(
  options: Record<string, unknown>,
  keys: readonly string[],
) {
  const query = new URLSearchParams();
  for (const key of keys) {
    const value = options[camel(key)];
    if (value === undefined || (value === null && key === "app_id")) continue;
    for (const item of Array.isArray(value) ? value : [value])
      if (item !== undefined)
        query.append(key, item === null ? "" : String(item));
  }
  return query.size ? "?" + query.toString() : "";
}
function formBody(value: Record<string, unknown> | undefined) {
  const form = new FormData();
  for (const [name, value_] of Object.entries(value ?? {})) {
    for (const item of Array.isArray(value_) ? value_ : [value_]) {
      if (item instanceof Blob) form.append(name, item);
      else if (item !== undefined)
        form.append(name, item === null ? "" : String(item));
    }
  }
  return form;
}

interface Node {
  methods: Map<string, OperationSpec>;
  children: Map<string, Node>;
  select?: [string, Node];
}
const makeNode = (): Node => ({ methods: new Map(), children: new Map() });
const root = makeNode();
for (const [parts, method, spec] of operations) {
  let node = root;
  for (const part of parts) {
    if (part.startsWith("{")) {
      node.select ??= [part, makeNode()];
      node = node.select[1];
    } else {
      if (!node.children.has(part)) node.children.set(part, makeNode());
      node = node.children.get(part)!;
    }
  }
  node.methods.set(method, spec);
}

function selector(value: unknown): string {
  if (typeof value !== "string" && typeof value !== "number")
    throw new TypeError("Resource selector must be a string or number.");
  const raw = String(value);
  // WHATWG URL normalizes even percent-encoded dot segments.
  if (!raw || raw === "." || raw === "..")
    throw new TypeError("Resource selector is empty or a dot segment.");
  return encodeURIComponent(raw);
}
type Extras = (
  path: string,
  selectors: Readonly<Record<string, string>>,
) => Record<string, unknown> | undefined;
export function createResources<A extends boolean>(
  transport: Transport,
  workspace: string | undefined,
  raw: A,
  extras?: Extras,
  entry?: (receipt: unknown, key: string | null) => unknown,
): ServiceResources<A> {
  function bind(
    node: Node,
    path: string[],
    selectors: Record<string, string>,
    wire: Record<string, string>,
  ): object {
    const value = node.select
      ? (id: string | number) => {
          const [parameter, child] = node.select!;
          const encoded = selector(id);
          return bind(
            child,
            [...path, parameter],
            { ...selectors, [parameter.slice(1, -1)]: String(id) },
            { ...wire, [parameter]: encoded },
          );
        }
      : (Object.create(null) as Record<string, unknown>);
    for (const [name, child] of node.children) {
      Object.defineProperty(value, name, {
        enumerable: true,
        get() {
          return bind(child, [...path, name], selectors, wire);
        },
      });
    }
    for (const [name, spec] of node.methods) {
      const route = spec.path.replace(
        /\{[^}]+\}/g,
        (parameter) => wire[parameter]!,
      );
      Object.assign(value, {
        [name](...args: unknown[]) {
          const body = spec.media ? args[0] : undefined;
          const options = {
            ...(args[spec.media ? 1 : 0] as
              Record<string, unknown> | undefined),
          };
          const headers = new Headers();
          headers.set("Accept", spec.accept ?? "application/json");
          for (const header of spec.headers ?? []) {
            const provided = options[camel(header.toLowerCase())];
            if (provided != null) headers.set(header, String(provided));
          }
          const request: RequestOptions = {
            headers,
            signal: options.signal as AbortSignal | undefined,
            ...(spec.deviceCredentialHeader && {
              deviceCredential: options.deviceCredential,
            }),
          };
          if (body !== undefined) {
            if (spec.media === "application/json") {
              headers.set("Content-Type", "application/json");
              request.body = JSON.stringify(body);
            } else if (spec.media === "multipart/form-data")
              request.body = formBody(body as Record<string, unknown>);
            else if (spec.media === "application/x-www-form-urlencoded")
              request.body = new URLSearchParams(
                Object.entries(body as Record<string, unknown>)
                  .filter(([, part]) => part !== undefined)
                  .map(([field, part]) => [
                    field,
                    part === null ? "" : String(part),
                  ]),
              );
            else {
              headers.set("Content-Type", String(options.contentType));
              request.body = body as BodyInit;
            }
          }
          const send = async (
            params: Record<string, unknown>,
          ): Promise<unknown> => {
            const signal = transport.requestSignal(request.signal);
            const response = await transport.fetch(
              spec,
              route + encodeQuery(params, spec.query ?? []),
              request,
              workspace,
              signal,
            );
            let data: unknown;
            if (spec.binary) data = binaryBody(response);
            else if (
              response.status !== 204 &&
              response.status !== 205 &&
              spec.accept?.includes("application/json")
            ) {
              try {
                data = await abortable(response.json(), signal);
              } catch (cause) {
                const error = signal.aborted
                  ? abortError(signal)
                  : new UnexpectedResponseError(
                      `Service returned invalid JSON for ${spec.id}.`,
                      { cause },
                    );
                if (spec.method !== "GET" && spec.method !== "HEAD")
                  throw new UnknownOutcomeError(
                    headers.get("Idempotency-Key"),
                    error,
                    response,
                  );
                throw error;
              }
            }
            if (spec.model) projectModels(data, spec.model, projections);
            if (raw)
              return {
                data,
                response,
                status: response.status,
                headers: response.headers,
                requestId: response.headers.get("X-Request-ID"),
                get etag() {
                  return response.headers.get("ETag");
                },
              };
            if (spec.submitted)
              return entry!(data, headers.get("Idempotency-Key"));
            return data;
          };
          if (
            !raw &&
            (spec.page === "cursor" ||
              (spec.page === "hybrid" &&
                options.section == null &&
                (options.limit != null ||
                  options.cursor != null ||
                  options.view === "compact" ||
                  options.query != null ||
                  options.capability != null)))
          ) {
            type Page = {
              items: readonly unknown[];
              next_cursor?: string | null | undefined;
            };
            return new PagePromise(
              options.cursor as string | null | undefined,
              (cursor) => {
                const next = { ...options, cursor } as Record<string, unknown>;
                if (cursor != null) delete next.anchor;
                return send(next) as Promise<Page>;
              },
            );
          }
          return send(options);
        },
      });
    }
    return Object.assign(value, extras?.(path.join("."), selectors));
  }
  return bind(root, [], {}, {}) as ServiceResources<A>;
}
