# TypeScript SDK Overview

`@converge.ai/a13n` gives applications a single resource graph on `Client`. Generated methods bind Service HTTP operations. Authored methods compose those bindings into durable conversation and interaction workflows. Both use the same Fetch transport, errors and cancellation semantics.

```mermaid
flowchart LR
  App[Application] --> Client[Client domain resources]
  Client --> Workflow[Conversation helpers]
  Client --> Native[Generated HTTP operations]
  Workflow --> Native
  Native --> Fetch[Shared Fetch transport]
  Fetch --> Service[Service]
  Overlay[OpenAPI and SDK overlay] --> Native
```

Ordinary callers select an Agent by ID and call `run`, `stream`, or `submit`. A conversation submission creates or selects a Thread and records an inbox entry. Only consumption binds it to the incorporating Run. The SDK reads the Run's authoritative result and presents live updates as a preview. Resource models are structural JSON data.

The generated graph has 24 domain resources and `health()` and `ready()`; callable collections preserve methods on the collection and selectors on the call signature. `withRawResponse` exposes the HTTP boundary for advanced use without changing the ordinary model-first return value. The package has no runtime npm dependencies. WebRTC is isolated in the browser entrypoint.
