import {
  InboxEntryError,
  UnexpectedResponseError,
  UnknownOutcomeError,
  isRecord,
} from "./errors.js";
import type {
  Asset,
  InboxEntry,
  JsonValue,
  PendingCall,
  Run,
} from "./public-models.js";
import { observation, type WaitOptions } from "./resources/interaction.js";
import type { ServiceResources } from "./resources/generated.js";
import { abortable, delay } from "./transport.js";
import { Fragments, type AGUIEvent } from "./streams/ag-ui.js";
import {
  sessionStream,
  type SessionStreamOptions,
} from "./streams/session-stream.js";
import {
  threadStream,
  type ThreadEvent,
  type ThreadStreamOptions,
} from "./streams/thread-stream.js";
import {
  approve,
  failed,
  messagePayload,
  resumePayload,
  returned,
  sendFields,
  startFields,
  submissionKey,
  type MessageInput,
  type ResumeAnswers,
  type ResumeOptions,
  type StartOptions,
} from "./workflow.js";

export type InvocationOptions = StartOptions &
  WaitOptions &
  (
    | { thread?: string; fork?: never }
    | { fork: string; thread?: never; freshEnvironments?: boolean }
  );
export interface ChatOptions {
  thread?: string;
}
export interface Chat {
  readonly threadId: string | undefined;
  run(input: MessageInput, options?: StartOptions & WaitOptions): Promise<Run>;
  stream(input: MessageInput, options?: StartOptions & WaitOptions): RunStream;
  submit(
    input: MessageInput,
    options?: StartOptions & WaitOptions,
  ): Promise<InboxEntryHandle>;
}
export interface RunToolsOptions extends StartOptions, WaitOptions {
  thread?: string;
  tools: Readonly<
    Record<
      string,
      (args: PendingCall["arguments"], call: PendingCall) => unknown
    >
  >;
  onApproval?: (
    call: PendingCall,
    run: Run,
  ) =>
    | boolean
    | ReturnType<typeof approve>
    | import("./public-models.js").Deny
    | Promise<
        boolean | ReturnType<typeof approve> | import("./public-models.js").Deny
      >;
  maxRounds?: number;
  onStep?: (run: Run, round: number) => void | Promise<void>;
}
export interface InboxEntryHandle {
  readonly id: string;
  readonly threadId: string;
  readonly idempotencyKey: string | undefined;
  get(options?: { signal?: AbortSignal | undefined }): Promise<InboxEntry>;
  wait(options?: WaitOptions): Promise<Run>;
}
export type AgentMethods = {
  run(input: MessageInput, options?: InvocationOptions): Promise<Run>;
  stream(input: MessageInput, options?: InvocationOptions): RunStream;
  submit(
    input: MessageInput,
    options?: InvocationOptions,
  ): Promise<InboxEntryHandle>;
  chat(options?: ChatOptions): Chat;
  runTools(input: MessageInput, options: RunToolsOptions): Promise<Run>;
};
export interface RunMethods {
  readonly id: string;
  result(options?: WaitOptions): Promise<Run>;
  resume(answers: ResumeAnswers, options?: ResumeOptions): Promise<RunHandle>;
}
export type RunHandle = ReturnType<ServiceResources["runs"]>;
export interface ThreadMethods {
  stream(options?: ThreadStreamOptions): ReturnType<typeof threadStream>;
}
export interface SessionMethods {
  stream(options?: SessionStreamOptions): ReturnType<typeof sessionStream>;
}
export interface ToolExecutionMethods {
  succeed(
    value: JsonValue,
    options?: SignalOptions,
  ): Promise<import("./public-models.js").ExecutionView>;
  fail(
    message: string,
    options?: SignalOptions,
  ): Promise<import("./public-models.js").ExecutionView>;
}
export interface McpInputMethods {
  accept(
    content: Record<string, JsonValue>,
    options?: SignalOptions,
  ): Promise<undefined>;
  decline(options?: SignalOptions): Promise<undefined>;
  cancel(options?: SignalOptions): Promise<undefined>;
}
export interface AssetMethods {
  upload(
    fileOrBytes: Blob | ArrayBuffer | Uint8Array,
    options?: AssetUploadOptions,
  ): Promise<Asset>;
}
export interface AssetUploadOptions extends SignalOptions {
  filename?: string;
  contentType?: string;
  idempotencyKey?: string;
  name?: string;
}
type SignalOptions = { signal?: AbortSignal | undefined };
type Raw = ServiceResources<true>;
const terminal = new Set(["completed", "waiting", "failed", "cancelled"]);
const MIME: Record<string, string> = {
  txt: "text/plain",
  md: "text/markdown",
  json: "application/json",
  csv: "text/csv",
  pdf: "application/pdf",
  png: "image/png",
  jpg: "image/jpeg",
  jpeg: "image/jpeg",
  webp: "image/webp",
  gif: "image/gif",
  svg: "image/svg+xml",
  wav: "audio/wav",
  mp3: "audio/mpeg",
  mp4: "video/mp4",
  zip: "application/zip",
};

export type RunEvent =
  | Exclude<ThreadEvent, { cursor: string }>
  | {
      cursor: string;
      frame:
        | Extract<
            Extract<ThreadEvent, { cursor: string }>["frame"],
            { type: "boundary" }
          >
        | {
            type: "delta";
            data: Omit<
              Extract<
                Extract<ThreadEvent, { cursor: string }>["frame"],
                { type: "delta" }
              >["data"],
              "event"
            > & { event: AGUIEvent };
          };
    };
export class RunStream implements AsyncIterable<RunEvent> {
  private readonly abort = new AbortController();
  private readonly signal: AbortSignal;
  private resultPromise?: Promise<Run>;
  private reading = false;
  constructor(
    readonly entry: Promise<InboxEntryHandle>,
    private readonly context: Conversations,
    private readonly options: WaitOptions = {},
  ) {
    this.signal = options.signal
      ? AbortSignal.any([options.signal, this.abort.signal])
      : this.abort.signal;
    void entry.catch(() => {});
  }
  result(): Promise<Run> {
    return (this.resultPromise ??= this.context.waitEntryRun(this.entry, {
      ...this.options,
      signal: this.signal,
    }));
  }
  /** Ends the local preview and wait; the durable entry/run can be recovered separately. */
  close(): void {
    this.abort.abort(
      new DOMException("Local Run stream closed.", "AbortError"),
    );
  }
  get textStream(): AsyncIterable<string> {
    return this.text();
  }
  private async *text(): AsyncGenerator<string> {
    const active = new Set<string>();
    for await (const { frame } of this) {
      if (frame.type === "gap" || frame.type === "reset")
        throw new UnexpectedResponseError(
          "Run text preview is incomplete. Read result() or committed items.",
        );
      if (frame.type !== "delta" || frame.data.event.type === "UNKNOWN")
        continue;
      const event = frame.data.event;
      if (event.subagentRunId != null || event.metadata?.display === false)
        continue;
      if (event.type === "TEXT_MESSAGE_START" && event.role === "assistant")
        active.add(event.messageId);
      else if (event.type === "TEXT_MESSAGE_END")
        active.delete(event.messageId);
      else if (
        event.type === "TEXT_MESSAGE_CONTENT" &&
        active.has(event.messageId)
      )
        yield event.delta;
    }
  }
  async *[Symbol.asyncIterator](): AsyncGenerator<RunEvent> {
    if (this.reading)
      throw new TypeError("A Run stream has one event consumer.");
    this.reading = true;
    const controller = new AbortController();
    const signal = AbortSignal.any([controller.signal, this.signal]);
    const wait = observation(this.context.shutdown, {
      ...this.options,
      signal,
    });
    let finished = false;
    let waitingForFrame = true;
    let drain: ReturnType<typeof setTimeout> | undefined;
    let events: AsyncGenerator<ThreadEvent> | undefined;
    const drainWhenIdle = () => {
      // A Thread stream has no end-of-Run marker. Leave an idle window for retained preview.
      if (finished && waitingForFrame && !controller.signal.aborted)
        drain = setTimeout(() => controller.abort(), 500);
    };
    try {
      const entry = await abortable(this.entry, wait.signal);
      // Open early to capture live output before preview retention matters.
      events = this.context.thread(entry.threadId, { signal: wait.signal });
      const first = events.next();
      void first.catch(() => {});
      // A receipt can contain a provisional Run. Wait for consumption before exposing events.
      const id = await this.context.bind(entry, wait);
      this.resultPromise ??= this.context.waitRun(
        id,
        { ...this.options, signal: this.signal },
        entry.threadId,
      );
      const assembly = new Fragments();
      void this.resultPromise.then(
        () => {
          finished = true;
          drainWhenIdle();
        },
        () => controller.abort(),
      );
      for (let next = await first; !next.done; next = await events.next()) {
        const frame = next.value;
        if (frame.frame.type === "changed" || frame.frame.data.run_id !== id)
          continue;
        waitingForFrame = false;
        clearTimeout(drain);
        if (frame.frame.type === "delta") {
          const event = assembly.accept(frame.frame.data.event);
          yield {
            cursor: frame.cursor!,
            frame: { type: "delta", data: { ...frame.frame.data, event } },
          };
        } else {
          yield frame as RunEvent;
        }
        waitingForFrame = true;
        drainWhenIdle();
      }
    } catch (error) {
      if (this.signal.aborted) throw this.signal.reason;
      if (controller.signal.aborted) {
        await this.result();
        return;
      }
      throw error;
    } finally {
      clearTimeout(drain);
      controller.abort();
      wait.close();
      await events?.return(undefined);
    }
  }
}

export class Conversations {
  constructor(
    readonly raw: Raw,
    readonly shutdown: AbortSignal,
    private readonly resources: () => ServiceResources,
  ) {}
  entry(receipt: unknown, key: string | null): InboxEntryHandle {
    if (
      !isRecord(receipt) ||
      !isRecord(receipt.entry) ||
      !isRecord(receipt.thread) ||
      typeof receipt.entry.id !== "string" ||
      typeof receipt.thread.id !== "string" ||
      receipt.entry.thread_id !== receipt.thread.id
    )
      throw new UnknownOutcomeError(
        key,
        new UnexpectedResponseError(
          "Service returned an invalid entry receipt.",
        ),
      );
    return this.inbox(receipt.thread.id, receipt.entry.id, key ?? undefined);
  }
  private inbox(
    threadId: string,
    id: string,
    idempotencyKey?: string,
  ): InboxEntryHandle {
    const get = async (options: SignalOptions = {}) =>
      (await this.raw.threads(threadId).inbox(id).get(options)).data;
    const handle: InboxEntryHandle = {
      id,
      threadId,
      idempotencyKey,
      get,
      wait: (options = {}) =>
        this.waitEntryRun(Promise.resolve(handle), options),
    };
    return handle;
  }
  async waitEntryRun(
    entry: Promise<InboxEntryHandle>,
    options: WaitOptions,
  ): Promise<Run> {
    const watch = observation(this.shutdown, options);
    try {
      const handle = await abortable(entry, watch.signal);
      return await this.pollRun(
        await this.bind(handle, watch),
        watch,
        handle.threadId,
      );
    } finally {
      watch.close();
    }
  }
  async bind(
    entry: InboxEntryHandle,
    watch: ReturnType<typeof observation>,
  ): Promise<string> {
    for (;;) {
      const latest = await entry.get({ signal: watch.signal });
      if (latest.id !== entry.id || latest.thread_id !== entry.threadId)
        throw new UnexpectedResponseError(
          "Service returned a different inbox entry.",
        );
      if (
        latest.blocked_by_run_id ||
        latest.status === "withdrawn" ||
        latest.status === "failed"
      )
        throw new InboxEntryError(latest);
      if (latest.status === "consumed") {
        if (!latest.assigned_run_id)
          throw new UnexpectedResponseError(
            "Consumed inbox entry has no Run ID.",
          );
        return latest.assigned_run_id;
      }
      await delay(watch.pollIntervalMs, watch.signal);
    }
  }
  private async pollRun(
    id: string,
    watch: ReturnType<typeof observation>,
    threadId?: string,
  ): Promise<Run> {
    for (;;) {
      const { data: run } = await this.raw
        .runs(id)
        .get({ signal: watch.signal });
      if (
        run.id !== id ||
        (threadId !== undefined && run.thread_id !== threadId)
      )
        throw new UnexpectedResponseError("Service returned a different Run.");
      if (terminal.has(run.status)) return run;
      await delay(watch.pollIntervalMs, watch.signal);
    }
  }
  async waitRun(
    id: string,
    options: WaitOptions,
    threadId?: string,
  ): Promise<Run> {
    const watch = observation(this.shutdown, options);
    try {
      return await this.pollRun(id, watch, threadId);
    } finally {
      watch.close();
    }
  }
  thread(id: string, options?: ThreadStreamOptions) {
    return threadStream(
      async ({ query, ...opts }) =>
        (await this.raw.threads(id).stream({ ...opts, ...query })).data,
      this.shutdown,
      options,
    );
  }
  private async submit(
    agent: string,
    input: MessageInput,
    options: InvocationOptions = {},
  ) {
    const idempotencyKey = submissionKey(options.idempotencyKey);
    const request = { idempotencyKey, signal: options.signal };
    const fields = {
      ...sendFields(options),
      agent_id: agent,
      input: messagePayload(input),
    };
    const result = await (async () => {
      if (options.fork !== undefined) {
        const { freshEnvironments, memories, environments } = options;
        return this.raw.runs(options.fork).fork(
          {
            ...fields,
            ...(freshEnvironments === undefined
              ? {}
              : { fresh_environments: freshEnvironments }),
            ...(memories === undefined ? {} : { memories }),
            ...(environments === undefined ? {} : { environments }),
          },
          request,
        );
      }
      if (options.thread !== undefined)
        return this.raw.threads(options.thread).inbox.create(fields, request);
      return this.raw.threads.create(
        { ...startFields(options), ...fields },
        request,
      );
    })();
    const entry = this.entry(result.data, idempotencyKey);
    if (options.thread !== undefined && entry.threadId !== options.thread)
      throw new UnknownOutcomeError(
        idempotencyKey,
        new UnexpectedResponseError("Service acknowledged a different thread."),
        result.response,
      );
    return entry;
  }
  private agent(id: string): AgentMethods {
    const submit = (input: MessageInput, options?: InvocationOptions) =>
      this.submit(id, input, options);
    const run: AgentMethods["run"] = async (input, options) =>
      (await submit(input, options)).wait(options);
    const stream: AgentMethods["stream"] = (input, options) =>
      new RunStream(submit(input, options), this, options);
    return {
      run,
      stream,
      submit,
      chat: (settings = {}) => {
        let threadId = settings.thread;
        let initial: Promise<InboxEntryHandle> | undefined;
        const send = (
          input: MessageInput,
          options: StartOptions & WaitOptions = {},
        ) => {
          if (threadId !== undefined)
            return submit(input, { ...options, thread: threadId });
          if (initial)
            return initial.then((entry) =>
              submit(input, { ...options, thread: entry.threadId }),
            );
          initial = submit(input, options)
            .then((entry) => {
              threadId = entry.threadId;
              return entry;
            })
            .finally(() => {
              initial = undefined;
            });
          return initial;
        };
        return {
          get threadId() {
            return threadId;
          },
          submit: send,
          async run(input, options) {
            return (await send(input, options)).wait(options);
          },
          stream: (input, options) =>
            new RunStream(send(input, options), this, options),
        };
      },
      runTools: async (input, options) => {
        const max = options.maxRounds ?? 10;
        if (!Number.isSafeInteger(max) || max < 0)
          throw new RangeError("maxRounds must be a nonnegative integer.");
        let current = await run(input, options);
        for (let round = 0; ; round++) {
          await options.onStep?.(current, round);
          if (
            current.status !== "waiting" ||
            round === max ||
            (!current.pendingCalls.length && !current.pendingApprovals.length)
          )
            return current;
          if (
            (current.pendingApprovals.length && !options.onApproval) ||
            current.pendingCalls.some(
              (call) => !Object.hasOwn(options.tools, call.tool_name),
            )
          )
            return current;
          const answers: Record<string, ResumeAnswers[string]> =
            Object.create(null);
          for (const approval of current.pendingApprovals) {
            options.signal?.throwIfAborted();
            const result = await options.onApproval!(approval, current);
            answers[approval.tool_call_id] =
              typeof result === "boolean"
                ? result
                  ? approve()
                  : { action: "deny" }
                : result;
          }
          for (const call of current.pendingCalls) {
            options.signal?.throwIfAborted();
            try {
              answers[call.tool_call_id] = returned(
                await options.tools[call.tool_name]!(call.arguments, call),
              );
            } catch (cause) {
              answers[call.tool_call_id] = failed(
                cause instanceof Error ? cause.message : String(cause),
              );
            }
          }
          const next = await this.resources()
            .runs(current.id)
            .resume(answers, options.signal ? { signal: options.signal } : {});
          current = await next.result(options);
        }
      },
    };
  }
  extras = (
    path: string,
    ids: Readonly<Record<string, string>>,
  ): Record<string, unknown> | undefined => {
    switch (path) {
      case "agents.{agent_id}":
        return this.agent(ids.agent_id!);
      case "runs.{run_id}": {
        const id = ids.run_id!;
        const methods: RunMethods = {
          id,
          result: (options = {}) => this.waitRun(id, options),
          resume: async (answers, options = {}) => {
            const idempotencyKey = submissionKey(options.idempotencyKey);
            const { data, response } = await this.raw
              .runs(id)
              .resume(resumePayload(answers, options.input), {
                idempotencyKey,
                signal: options.signal,
              });
            if (typeof data?.id !== "string" || data.id === id)
              throw new UnknownOutcomeError(
                idempotencyKey,
                new UnexpectedResponseError(
                  "Service did not identify the successor Run.",
                ),
                response,
              );
            return this.resources().runs(data.id);
          },
        };
        return { ...methods };
      }
      case "threads.{thread_id}.inbox.{entry_id}":
        return { ...this.inbox(ids.thread_id!, ids.entry_id!) };
      case "threads.{thread_id}": {
        const methods: ThreadMethods = {
          stream: (options) => this.thread(ids.thread_id!, options),
        };
        return { ...methods };
      }
      case "sessions.{session_id}": {
        const methods: SessionMethods = {
          stream: (options) =>
            sessionStream(
              async (signal) =>
                (await this.raw.sessions(ids.session_id!).stream({ signal }))
                  .data,
              this.shutdown,
              options,
            ),
        };
        return { ...methods };
      }
      case "threads.{thread_id}.toolExecutions.{execution_id}": {
        const endpoint = this.raw
          .threads(ids.thread_id!)
          .toolExecutions(ids.execution_id!);
        const methods: ToolExecutionMethods = {
          succeed: async (value, options) =>
            (await endpoint.respond({ status: "succeeded", value }, options))
              .data,
          fail: async (error, options) =>
            (await endpoint.respond({ status: "failed", error }, options)).data,
        };
        return { ...methods };
      }
      case "runs.{run_id}.mcpInputs.{request_id}": {
        const endpoint = this.raw.runs(ids.run_id!).mcpInputs(ids.request_id!);
        const methods: McpInputMethods = {
          accept: async (content, options) =>
            (await endpoint.respond({ action: "accept", content }, options))
              .data,
          decline: async (options) =>
            (await endpoint.respond({ action: "decline" }, options)).data,
          cancel: async (options) =>
            (await endpoint.respond({ action: "cancel" }, options)).data,
        };
        return { ...methods };
      }
      case "assets": {
        const methods: AssetMethods = {
          upload: async (input, options = {}) => {
            const filename =
              options.filename ??
              (input instanceof Blob &&
              "name" in input &&
              typeof input.name === "string"
                ? input.name
                : "upload");
            const contentType =
              options.contentType ??
              ((input instanceof Blob ? input.type : "") ||
                MIME[filename.split(".").at(-1)!.toLowerCase()] ||
                "application/octet-stream");
            const file = new File(
              [input instanceof Uint8Array ? new Uint8Array(input) : input],
              filename,
              { type: contentType },
            );
            const key = submissionKey(options.idempotencyKey);
            const { data: upload } = await this.raw.assets.uploads.create(
              { file },
              { idempotencyKey: `${key}:upload`, signal: options.signal },
            );
            // Asset creation is a native replay by upload identity, without an idempotency header.
            return (
              await this.raw.assets.create(
                { upload_id: upload.upload_id, name: options.name ?? filename },
                { signal: options.signal },
              )
            ).data;
          },
        };
        return { ...methods };
      }
      default:
        return undefined;
    }
  };
}
