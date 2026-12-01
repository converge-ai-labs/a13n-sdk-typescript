# Resources and Client Lifetime

In Node.js, `new Client()` reads `A13N_SERVICE_URL` and `A13N_API_KEY` and rejects missing credentials. An explicit `serviceUrl` disables environment key discovery. API keys select their own workspace; `Client.public(serviceUrl)` sends no key. A browser or browser worker must use a login session or explicitly enable static keys with `dangerouslyAllowBrowser`.

`Client.loginSession` obtains a session cookie and CSRF token. Browser Fetch owns cookies and Origin and uses `credentials: "include"`. A server transport reuses the Service's returned session cookie on that Service and sends its configured Service Origin. Mutations carry the session's CSRF token. Credentials never follow HTTP redirects. `withOptions({ workspace })` is session-only and derives a workspace selection without changing sibling clients. Only workspace-scoped operations receive `X-Workspace-ID`.

`fetch` injection and `AbortSignal` apply throughout HTTP operations; transports support reverse-proxy URL prefixes. Closing a client aborts local requests using the shared transport. Local closure never requests remote cancellation. Resource selectors are synchronous local bindings and confer no authority.

Each normal resource method returns its model or owned binary body. `withRawResponse` preserves a native operation's response status, headers, request ID, response and parsed data. It opens one HTTP response per operation, even for cursor endpoints. Binary bodies and raw streams remain unbuffered and callers own consumption or `close()`.
