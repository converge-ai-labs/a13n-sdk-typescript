# Pinned Service contract

`source.json` records the immutable source commit for the Service contract and upstream paths for the byte-preserved OpenAPI, SDK overlay, Thread, Session and Realtime stream schemas, and four semantic documents. The Service `1.0.0` overlay maps 464 callable operations and four excluded ingress operations. Generation checks the projection against the OpenAPI wire contract and uses only local files. The empty `schema_merges` policy retains separate input and output schemas.

`tests/fixtures/item-patches.json` is the cross-language fixture from `packages/a13n-stream-protocol/tests/fixtures/item-patches.json` at the same commit.

Follow the [contributor guide](../CONTRIBUTING.md#service-contract-updates) to synchronize and verify a new snapshot.
