# Observation and Data Access

A `RunStream` presents typed Thread events for the exact consumed-entry Run. `textStream` projects root assistant text and excludes hidden display events and inline child output. `result()` reads the authoritative Run independently of preview. Observation stops locally on signal abort or closure and never interrupts Service execution. The preview can be partial or empty when retained output no longer covers the Run, or when Service reports a gap or reset. The preview ends after terminal readback and a bounded idle window for pending events. A checkpoint boundary alone does not end preview. Committed readback is the recovery boundary.

`threads(id).stream()` observes native Thread frames. Delta and boundary frames advance a Redis replay cursor; `changed`, `reset` and `gap` do not. An explicit progress claim provides both `run` and canonical `position`. Only applied output advances reconnect progress. Invalid UTF-8 or malformed complete frames are protocol errors. Truncated transport reads reconnect boundedly from the last applied cursor. `gap` can identify the missing position when Service knows it.

## Committed Run Items

`runs(id).items.get({ before, after, limit })` reads native ordinal windows. Recent reads include the newest limit and the full mutable tail; historical windows use `before` or `after`. `complete` identifies a sealed display, not a fully loaded history. Ordinal windows provide no replay cursor. `runs(id).contents(contentId).get()` reads retained content using the ID in `Item.content_refs`. Respect media type, size and truncation when reading externalized content.

## Session streams

`sessions(id).stream()` observes the eight canonical frame kinds: `thread`, `items`, `delta`, `gap`, `interactions`, `app_ready`, `schedule` and `occurrence`. The opening snapshot replaces current Thread state and its named retained Items. Each `items` frame replaces Items from `first` onward for that Run; snapshots carry no continuation. `interactions` replaces the pending rail. `app_ready` references committed App state but does not grant access or establish one-shot delivery.

A Session connection never supplies a Thread replay cursor. Optional reconnect surfaces `snapshot_reset` before opening the next fresh snapshot, with capped jitter or Service `Retry-After`. Invalid frames and terminal client refusals stop reconnection. The parser checks envelope shape, assembles `a13n.stream.fragment` using bounded per-Run state, preserves typed AG-UI and citations, and wraps unrecognized AG-UI events without losing their raw data. Read Items for a Run that sealed during a gap. Thread and Session deltas carry an `ItemPatch` or `null` independently of their raw event. `applyItemPatch` applies ordered creation and update changes to caller-owned Items, returns only changed Items, and keeps referenced previews until a set, unset, or snapshot replaces them. Missing Item or text bases are protocol errors; recover from an Items snapshot.

An `occurrence` frame preserves every nonempty string in `data.occurrence.status`, including values outside the current vocabulary. A missing, empty, or non-string status raises `UnexpectedResponseError` and stops the Session reader without reconnecting.

## Realtime

`realtime.availability` reads admission capabilities; `createSession` produces a single-use connection ticket with preallocated identities. The SDK redeems the ticket using the Service's WebSocket path and `a13n.realtime.v1` plus the ticket as subprotocols. Core WebSocket mode exchanges mono PCM16LE bytes and typed JSON control. Browser WebRTC uses an audio-only SDP offer, ordered accepted/answer/ready control frames, and native media readiness. The browser module owns its peer, not caller-provided microphone tracks.

`desktop_overlay` is a typed JSON server frame carrying a `DesktopOverlaySnapshot`; both `box` and `ellipse` select `OverlayShape`. Thread and Session streams preserve the corresponding AG-UI `CUSTOM` event named `a13n.desktop.overlay`. These transient observations do not produce a committed Item patch.

`stop()` requests the remote stop; `close()` ends local transport. Run GET readback supplies the durable outcome when the socket drops without a `sealed` frame. Ticket redemption and retry eligibility remain Service-owned.
