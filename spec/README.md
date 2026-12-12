# TypeScript SDK Contract

This repository owns the `@converge.ai/a13n` TypeScript SDK: one Fetch transport, an overlay-projected resource surface, Agent workflows, realtime and streaming readers, and its npm packaging. Service owns authorization, durable execution, identities, versioning and wire schemas. [Pinned inputs](../contract/README.md) bind the SDK to the Service 1.0 pre-release contract.

| Contract                                                       | Responsibility                                         |
| -------------------------------------------------------------- | ------------------------------------------------------ |
| [Overview](00-overview.md)                                     | Resource surface and ownership boundaries              |
| [Resources and lifetime](01-resources-and-client-lifetime.md)  | Authentication, scope and transport lifetime           |
| [Interaction and control](02-interaction-and-control.md)       | Conversation verbs, exact result and independent tools |
| [Observation](03-observation-and-data-access.md)               | Run, Thread and Session streams, Realtime and readback |
| [Resource management](04-resource-management.md)               | Model projection, pagination, ETags and administration |
| [Protocol and compatibility](05-protocol-and-compatibility.md) | Overlay, errors, retries, webhooks and verification    |

[Contributing](../CONTRIBUTING.md) owns development, acceptance and releases.
