# Resources and Client Lifetime

In Node.js, `new Client()` reads `A13N_SERVICE_URL` and `A13N_API_KEY` and rejects missing credentials. An explicit `serviceUrl` disables environment key discovery. API keys select their own workspace; `Client.public(serviceUrl)` sends no key. A browser or browser worker must use a login session or explicitly enable static keys with `dangerouslyAllowBrowser`.

`Client.loginSession` obtains a session cookie and CSRF token. Browser Fetch owns cookies and Origin and uses `credentials: "include"`. A server transport reuses the Service's returned session cookie on that Service and sends its configured Service Origin. Mutations carry the session's CSRF token. Credentials never follow HTTP redirects. `withOptions({ workspace })` is session-only and derives a workspace selection without changing sibling clients. Only workspace-scoped operations receive `X-Workspace-ID`, including Provider type and Model catalog reads. An unscoped session fails locally when calling a workspace-scoped operation.

Native device pairing claim and recognition take a per-operation `deviceCredential`. They send `X-A13n-Device-Credential: Bearer <token>` without API-key, cookie, CSRF or workspace headers. These operations reject in browsers and browser workers. Use HTTPS, or plain HTTP on loopback when Service allows it.

`fetch` injection and `AbortSignal` apply throughout HTTP operations; transports support reverse-proxy URL prefixes. Closing a client aborts local requests using the shared transport. Local closure never requests remote cancellation. Resource selectors are synchronous local bindings and confer no authority.

Each normal resource method returns its model or owned binary body. `withRawResponse` preserves a native operation's response status, headers, request ID, response and parsed data. Its `etag` getter reads the HTTP `ETag` response header and returns `null` if absent. Model `etag` helpers remain available on represented resources independently. It opens one HTTP response per operation, even for cursor endpoints. Binary bodies and raw streams remain unbuffered and callers own consumption or `close()`.
