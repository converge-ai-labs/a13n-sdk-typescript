# Pinned Service contract

`source.json` records the immutable Service 0.9.0 commit and upstream paths for the byte-preserved OpenAPI, SDK overlay, Thread, Session and Realtime stream schemas, and four semantic documents. The overlay maps 429 callable operations and four excluded ingress operations. Generation checks the projection against the OpenAPI wire contract and uses only local files.

`tests/fixtures/item-patches.json` is the cross-language fixture from `packages/a13n-stream-protocol/tests/fixtures/item-patches.json` at the same commit.

Follow the [contributor guide](../CONTRIBUTING.md#service-contract-updates) to synchronize and verify a new snapshot.
