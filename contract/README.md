# Pinned Service contract

`source.json` records the immutable Service 0.8.0 commit and original paths for seven byte-preserved inputs: OpenAPI; Thread and Session stream schemas; and the API Conventions, Runs, Facts and Delivery, and API semantic documents. Generation uses these local files only.

`sdk-overlay.json` records resource projection and transport policy for each of the 430 operations at that pin. It belongs to the SDK projection rather than the upstream blob manifest. Refresh it alongside the pinned source inputs; generation checks their commit agreement, coverage, status rules and name conflicts.

Follow the [contributor guide](../CONTRIBUTING.md#service-contract-updates) for synchronization and verification.
