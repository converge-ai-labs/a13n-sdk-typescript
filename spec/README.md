# TypeScript SDK Contract

This repository owns the `@converge.ai/a13n` TypeScript SDK: one Fetch transport, an overlay-projected resource surface, Agent workflows, realtime and streaming readers, and its npm packaging. Service owns authorization, durable execution, identities, versioning and wire schemas. The SDK's generated types and resource bindings use the [pinned Service contract](../contract/README.md).

| Contract                                                       | Responsibility                                         |
| -------------------------------------------------------------- | ------------------------------------------------------ |
| [Overview](00-overview.md)                                     | Resource surface and ownership boundaries              |
| [Resources and lifetime](01-resources-and-client-lifetime.md)  | Authentication, scope and transport lifetime           |
| [Interaction and control](02-interaction-and-control.md)       | Conversation verbs, exact result and independent tools |
| [Observation](03-observation-and-data-access.md)               | Run, Thread and Session streams, Realtime and readback |
| [Resource management](04-resource-management.md)               | Model projection, pagination, ETags and administration |
| [Protocol and compatibility](05-protocol-and-compatibility.md) | Overlay, errors, retries, webhooks and verification    |

[Contributing](../CONTRIBUTING.md) owns development, acceptance and releases.
