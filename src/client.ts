import { Conversations } from "./conversations.js";
import { UnexpectedResponseError } from "./errors.js";
import { connectTransport } from "./realtime/core.js";
import { createResources } from "./resources/base.js";
import type { ServiceResources } from "./resources/generated.js";
import {
  serviceUrl,
  Transport,
  type Credentials,
  type TransportOptions,
} from "./transport.js";

export interface ClientOptions extends TransportOptions {
  serviceUrl?: string;
  apiKey?: string;
  dangerouslyAllowBrowser?: boolean;
}
export interface LoginSessionOptions extends TransportOptions {
  serviceUrl: string;
  email: string;
  password: string;
  workspace?: string;
  signal?: AbortSignal;
}
interface NodeProcess {
  versions?: { node?: string };
  env?: Record<string, string | undefined>;
}
function environment() {
  const process = (globalThis as typeof globalThis & { process?: NodeProcess })
    .process;
  return process?.versions?.node ? process.env : undefined;
}
function browserRuntime() {
  return typeof window !== "undefined" || "WorkerGlobalScope" in globalThis;
}

const transports = new WeakMap<Client, Transport>();

/** Internal lifecycle signal shared by the core and browser Realtime clients. */
export function clientSignal(
  client: Client,
  signal?: AbortSignal,
): AbortSignal {
  const shutdown = transports.get(client)!.signal;
  return signal ? AbortSignal.any([shutdown, signal]) : shutdown;
}

// bind() installs exactly the generated ServiceResources on each instance.
// eslint-disable-next-line @typescript-eslint/no-empty-object-type, @typescript-eslint/no-unsafe-declaration-merging
export interface Client extends ServiceResources {}
// eslint-disable-next-line @typescript-eslint/no-unsafe-declaration-merging
export class Client {
  declare readonly withRawResponse: ServiceResources<true>;
  declare readonly serviceUrl: string;
  constructor(options: ClientOptions = {}) {
    const env = options.serviceUrl === undefined ? environment() : undefined;
    const url = options.serviceUrl ?? env?.A13N_SERVICE_URL;
    const apiKey = options.apiKey ?? env?.A13N_API_KEY;
    if (!url) throw new TypeError("Set A13N_SERVICE_URL or pass serviceUrl.");
    if (!apiKey)
      throw new TypeError(
        options.serviceUrl === undefined
          ? "Set A13N_API_KEY or pass apiKey."
          : "Pass apiKey with an explicit serviceUrl, or use Client.public(serviceUrl).",
      );
    if (browserRuntime() && !options.dangerouslyAllowBrowser)
      throw new TypeError(
        "Static API keys are disabled in browsers. Use Client.loginSession() or explicitly set dangerouslyAllowBrowser: true.",
      );
    this.bind(new Transport(url, { type: "key", apiKey }, options));
  }
  static public(url: string, options: TransportOptions = {}): Client {
    return Client.withTransport(
      new Transport(url, { type: "public" }, options),
    );
  }
  static async loginSession(options: LoginSessionOptions): Promise<Client> {
    const url = serviceUrl(options.serviceUrl);
    const auth: Credentials = {
      type: "session",
      origin: new URL(url).origin,
      browser: browserRuntime(),
    };
    const transport = new Transport(url, auth, options);
    const client = Client.withTransport(transport, options.workspace);
    const { data } = await client.withRawResponse.auth.login(
      { email: options.email, password: options.password },
      { signal: options.signal },
    );
    if (typeof data?.csrf_token !== "string" || (!auth.browser && !auth.cookie))
      throw new UnexpectedResponseError(
        "Login did not return a CSRF token and session cookie.",
      );
    auth.csrf = data.csrf_token;
    return client;
  }
  private static withTransport(
    transport: Transport,
    workspace?: string,
  ): Client {
    const client = Object.create(Client.prototype) as Client;
    client.bind(transport, workspace);
    return client;
  }
  private bind(transport: Transport, workspace?: string) {
    transports.set(this, transport);
    Object.defineProperty(this, "serviceUrl", {
      value: transport.baseUrl,
      enumerable: true,
    });
    const raw = createResources(transport, workspace, true);
    Object.defineProperty(this, "withRawResponse", {
      value: raw,
      enumerable: true,
    });
    const conversations = new Conversations(raw, transport.signal, () => this);
    const resources = createResources(
      transport,
      workspace,
      false,
      (path, ids) => {
        if (path !== "realtime") return conversations.extras(path, ids);
        return {
          connect: (
            ticket: import("./public-models.js").RealtimeSessionTicket,
            options: import("./realtime/core.js").RealtimeConnectOptions = {},
          ) =>
            connectTransport(
              transport.baseUrl,
              ticket,
              (id, wait) => this.runs(id).result(wait),
              {
                ...options,
                signal: clientSignal(this, options.signal),
              },
            ),
        };
      },
      (receipt, key) => conversations.entry(receipt, key),
    );
    Object.defineProperties(this, Object.getOwnPropertyDescriptors(resources));
  }
  withOptions(options: { workspace: string }): Client {
    const transport = transports.get(this)!;
    if (transport.auth.type !== "session")
      throw new TypeError(
        "Workspace selection is available only on login-session clients.",
      );
    return Client.withTransport(transport, options.workspace);
  }
  /** Abort local I/O for this client and clients sharing its login session. */
  close(): void {
    transports.get(this)!.shutdown.abort();
  }
}
