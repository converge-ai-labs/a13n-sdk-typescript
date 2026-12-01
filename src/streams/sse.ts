import { UnexpectedResponseError } from "../errors.js";

export interface SseFrame {
  id: string;
  event: string;
  data: string;
}
export interface DetailedSseFrame extends SseFrame {
  idPresent: boolean;
}
const defaultMaxFrameCharacters = 1024 * 1024;

/** The response ended cleanly inside an SSE frame; the incomplete frame was discarded, never dispatched. */
export class TruncatedStreamError extends UnexpectedResponseError {}

/** Decode incremental UTF-8 and LF/CRLF/CR framing, including split delimiters. */
export async function* decodeSse(
  body: ReadableStream<Uint8Array>,
  signal?: AbortSignal,
): AsyncGenerator<SseFrame> {
  for await (const frame of decodeSseDetailed(body, signal)) {
    // Thread signal frames carry no cursor even when the SSE parser retains a previous ID.
    yield {
      id: frame.idPresent ? frame.id : "",
      event: frame.event,
      data: frame.data,
    };
  }
}

/** Internal framing details retain whether this event carried an explicit id field. */
export async function* decodeSseDetailed(
  body: ReadableStream<Uint8Array>,
  signal?: AbortSignal,
  maxFrameCharacters = defaultMaxFrameCharacters,
): AsyncGenerator<DetailedSseFrame> {
  const reader = body.getReader();
  const abort = () => {
    void reader.cancel(signal?.reason).catch(() => undefined);
  };
  signal?.addEventListener("abort", abort, { once: true });
  const decoder = new TextDecoder("utf-8", { fatal: true });
  let buffer = "",
    id = "",
    event = "",
    idPresent = false,
    values: string[] = [],
    size = 0;
  try {
    signal?.throwIfAborted();
    while (true) {
      const chunk = await reader.read();
      signal?.throwIfAborted();
      try {
        buffer += decoder.decode(chunk.value, { stream: !chunk.done });
      } catch {
        // Fatal streaming decoders reject invalid bytes immediately and buffer an
        // incomplete trailing sequence, so only the EOF flush can signal truncation.
        if (chunk.done)
          throw new TruncatedStreamError(
            "The stream ended inside a UTF-8 sequence.",
          );
        throw new UnexpectedResponseError(
          "The SSE stream contains invalid UTF-8.",
        );
      }
      let boundary: number;
      while ((boundary = buffer.search(/[\r\n]/)) >= 0) {
        if (
          buffer[boundary] === "\r" &&
          boundary === buffer.length - 1 &&
          !chunk.done
        )
          break;
        const line = buffer.slice(0, boundary);
        const width =
          buffer[boundary] === "\r" && buffer[boundary + 1] === "\n" ? 2 : 1;
        buffer = buffer.slice(boundary + width);
        size += line.length;
        if (size > maxFrameCharacters)
          throw new UnexpectedResponseError(
            "SSE frame exceeds the size limit.",
          );
        if (!line) {
          if (values.length) {
            signal?.throwIfAborted();
            yield {
              id,
              event: event || "message",
              data: values.join("\n"),
              idPresent,
            };
          }
          values = [];
          event = "";
          idPresent = false;
          size = 0;
          continue;
        }
        if (line.startsWith(":")) continue;
        const separator = line.indexOf(":");
        const field = separator < 0 ? line : line.slice(0, separator);
        const value =
          separator < 0 ? "" : line.slice(separator + 1).replace(/^ /, "");
        if (field === "data") values.push(value);
        if (field === "event") event = value;
        if (field === "id" && !value.includes("\0")) {
          id = value;
          idPresent = true;
        }
      }
      if (buffer.length + size > maxFrameCharacters)
        throw new UnexpectedResponseError("SSE frame exceeds the size limit.");
      if (chunk.done) {
        signal?.throwIfAborted();
        if (buffer || values.length)
          throw new TruncatedStreamError(
            "The stream ended inside an SSE frame.",
          );
        return;
      }
    }
  } finally {
    signal?.removeEventListener("abort", abort);
    await reader.cancel().catch(() => undefined);
    reader.releaseLock();
  }
}
