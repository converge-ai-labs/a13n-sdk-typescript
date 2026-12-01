# Use a browser session

For a browser application, authenticate with a Service login session and select the workspace. Prefer the same origin where Service is deployed.

```ts
import { Client } from "@converge.ai/a13n";

const session = await Client.loginSession({
  serviceUrl,
  email,
  password,
  signal,
});
const client = session.withOptions({ workspace: workspaceId });
const page = await client.agents.list({ limit: 20, signal });
```

Fetch includes the Service cookie and supplies the browser's Origin where applicable. The SDK attaches the login CSRF token to mutations and workspace selection to scoped requests. Service still validates origin and workspace access. Static API keys in browsers are disabled unless the caller explicitly sets `dangerouslyAllowBrowser: true`.

## Realtime over WebRTC

```ts
import { connect } from "@converge.ai/a13n/realtime/browser";

const ticket = await client.realtime.createSession({
  agent_id: agentId,
  transport: "webrtc",
});
const call = await connect(client, ticket, {
  audio: microphone,
  onTrack,
  signal,
});
call.input("Can you hear me?");
const run = await call.stop();
```

`connect` sends a local SDP offer, applies Service's answer, and waits for control and media readiness. Keep ownership of your microphone tracks and stop them when your UI is done. Use `client.realtime.connect(ticket)` for the core WebSocket PCM16LE transport from Node, Edge, or a browser. Tickets are single-use credentials; request one per connection and keep it out of logs.
