export type paths = Record<string, never>;
export type webhooks = Record<string, never>;
export interface components {
  schemas: {
    /** Accepted */
    Accepted: {
      /** Run Id */
      run_id: string;
      /** Session Id */
      session_id: string;
      /** Thread Id */
      thread_id: string;
      /**
       * Type
       * @constant
       */
      type: "accepted";
    };
    /** Approval */
    Approval: {
      /** Approve */
      approve: boolean;
      /** Call Id */
      call_id: string;
      /**
       * Type
       * @constant
       */
      type: "approval";
    };
    /** ApprovalExpired */
    ApprovalExpired: {
      /** Call Id */
      call_id: string;
      /**
       * Type
       * @constant
       */
      type: "approval_expired";
    };
    /** ApprovalRequired */
    ApprovalRequired: {
      /** Arguments */
      arguments: string;
      /** Call Id */
      call_id: string;
      /** Name */
      name: string;
      /**
       * Type
       * @constant
       */
      type: "approval_required";
    };
    /** ClientMedia */
    ClientMedia: {
      /**
       * Played Bytes
       * @default 0
       */
      played_bytes?: number;
      /**
       * Type
       * @enum {string}
       */
      type: "interrupt" | "audio_commit";
    };
    /** DesktopOverlayFrame */
    DesktopOverlayFrame: {
      snapshot: components["schemas"]["DesktopOverlaySnapshot"];
      /**
       * Type
       * @default desktop_overlay
       * @constant
       */
      type: "desktop_overlay";
    };
    /** DesktopOverlaySnapshot */
    DesktopOverlaySnapshot: {
      /** Items */
      items: (
        | components["schemas"]["OverlayPoint"]
        | components["schemas"]["OverlayLabel"]
        | components["schemas"]["OverlayShape"]
        | components["schemas"]["OverlayArrow"]
      )[];
      /** Revision */
      revision: number;
      target: components["schemas"]["OverlayTarget"] | null;
      /** Ttl Ms */
      ttl_ms: number | null;
      virtual_cursor: components["schemas"]["OverlayCursor"] | null;
    };
    /** Draining */
    Draining: {
      /**
       * Code
       * @constant
       */
      code: "worker_draining";
      /**
       * Type
       * @constant
       */
      type: "draining";
    };
    /** Ending */
    Ending: {
      reason: components["schemas"]["LimitReason"];
      /**
       * Type
       * @constant
       */
      type: "ending";
    };
    /** ErrorFrame */
    ErrorFrame: {
      /** Code */
      code: string;
      /** Message */
      message: string;
      /**
       * Recoverable
       * @default null
       */
      recoverable?: true | null;
      /**
       * Type
       * @constant
       */
      type: "error";
    };
    /** Input */
    Input: {
      /**
       * Text
       * @default
       */
      text?: string;
      /**
       * Type
       * @enum {string}
       */
      type: "text" | "stop";
    };
    LimitReason:
      | components["schemas"]["RealtimeCompletionReason"]
      | "usage_limit_exceeded";
    /** LimitWarning */
    LimitWarning: {
      /**
       * Reason
       * @constant
       */
      reason: "duration_limit";
      /** Remaining Seconds */
      remaining_seconds: number;
      /**
       * Type
       * @constant
       */
      type: "limit_warning";
    };
    /** MediaSignal */
    MediaSignal: {
      /**
       * Type
       * @enum {string}
       */
      type:
        | "input_discontinuity"
        | "playback_start"
        | "playback_end"
        | "barge_in"
        | "interrupted";
    };
    MessageInput:
      | {
          /**
           * Asset Ids
           * @default []
           */
          asset_ids?: string[];
          /**
           * Respond
           * @default true
           */
          respond?: boolean;
          /**
           * Text
           * @default
           */
          text: string;
          /**
           * Type
           * @constant
           */
          type: "input";
        }
      | {
          /**
           * Asset Ids
           * @default []
           */
          asset_ids: string[];
          /**
           * Respond
           * @default true
           */
          respond?: boolean;
          /**
           * Text
           * @default
           */
          text?: string;
          /**
           * Type
           * @constant
           */
          type: "input";
        };
    /** OverlayArrow */
    OverlayArrow: {
      /** Id */
      id: string;
      /**
       * @description discriminator enum property added by openapi-typescript
       * @enum {string}
       */
      kind: "arrow";
      label: components["schemas"]["_OverlayLabel"] | null;
      /**
       * Tone
       * @enum {string}
       */
      tone: "accent" | "info" | "warning" | "success";
      x1: components["schemas"]["_OverlayCoordinate"];
      x2: components["schemas"]["_OverlayCoordinate"];
      y1: components["schemas"]["_OverlayCoordinate"];
      y2: components["schemas"]["_OverlayCoordinate"];
    };
    /** OverlayCursor */
    OverlayCursor: {
      /** Action */
      action: string;
      x: components["schemas"]["_OverlayCoordinate"];
      y: components["schemas"]["_OverlayCoordinate"];
    };
    /** OverlayLabel */
    OverlayLabel: {
      /** Id */
      id: string;
      /**
       * @description discriminator enum property added by openapi-typescript
       * @enum {string}
       */
      kind: "label";
      label: components["schemas"]["_OverlayLabel"] | null;
      text: components["schemas"]["_OverlayLabel"];
      /**
       * Tone
       * @enum {string}
       */
      tone: "accent" | "info" | "warning" | "success";
      x: components["schemas"]["_OverlayCoordinate"];
      y: components["schemas"]["_OverlayCoordinate"];
    };
    /** OverlayPoint */
    OverlayPoint: {
      /** Id */
      id: string;
      /**
       * @description discriminator enum property added by openapi-typescript
       * @enum {string}
       */
      kind: "point";
      label: components["schemas"]["_OverlayLabel"] | null;
      /**
       * Tone
       * @enum {string}
       */
      tone: "accent" | "info" | "warning" | "success";
      x: components["schemas"]["_OverlayCoordinate"];
      y: components["schemas"]["_OverlayCoordinate"];
    };
    /** OverlayShape */
    OverlayShape: {
      height: components["schemas"]["_OverlayCoordinate"];
      /** Id */
      id: string;
      /**
       * @description discriminator enum property added by openapi-typescript
       * @enum {string}
       */
      kind: "box" | "ellipse";
      label: components["schemas"]["_OverlayLabel"] | null;
      /**
       * Tone
       * @enum {string}
       */
      tone: "accent" | "info" | "warning" | "success";
      width: components["schemas"]["_OverlayCoordinate"];
      x: components["schemas"]["_OverlayCoordinate"];
      y: components["schemas"]["_OverlayCoordinate"];
    };
    /** OverlayTarget */
    OverlayTarget: {
      /** Mount */
      mount: string | null;
      /** Share Epoch */
      share_epoch: number;
      /** Target Id */
      target_id: string | null;
    };
    /** PCMReady */
    PCMReady: {
      /**
       * Accepts Text
       * @constant
       */
      accepts_text: true;
      /** Audio Hz */
      audio_hz: number;
      /** Audio Input Hz */
      audio_input_hz: number;
      /** Audio Output Hz */
      audio_output_hz: number;
      /** Supports Interruption */
      supports_interruption: boolean;
      /**
       * Type
       * @constant
       */
      type: "ready";
    };
    /** PlaybackPosition */
    PlaybackPosition: {
      /** Offset */
      offset: number;
      /**
       * Type
       * @constant
       */
      type: "playback_position";
    };
    /** @enum {string} */
    RealtimeCompletionReason: "duration_limit" | "idle_timeout";
    /** Sealed */
    Sealed: {
      /**
       * Reason
       * @default null
       */
      reason?: string | null;
      /** Run Id */
      run_id: string;
      /**
       * Status
       * @enum {string}
       */
      status: "completed" | "failed" | "cancelled";
      /**
       * Type
       * @constant
       */
      type: "sealed";
    };
    /** Transcript */
    Transcript: {
      /** Final */
      final: boolean;
      /** Message Id */
      message_id: string;
      /**
       * Role
       * @enum {string}
       */
      role: "user" | "assistant";
      /** Text */
      text: string;
      /**
       * Type
       * @constant
       */
      type: "transcript";
    };
    /** WebRTCAnswer */
    WebRTCAnswer: {
      /** Sdp */
      sdp: string;
      /**
       * Type
       * @constant
       */
      type: "answer";
    };
    /** WebRTCOffer */
    WebRTCOffer: {
      /** Sdp */
      sdp: string;
      /**
       * Type
       * @constant
       */
      type: "offer";
    };
    /** WebRTCReady */
    WebRTCReady: {
      /**
       * Accepts Text
       * @constant
       */
      accepts_text: true;
      /** Audio Input Hz */
      audio_input_hz: number;
      /** Audio Output Hz */
      audio_output_hz: number;
      /** Supports Interruption */
      supports_interruption: boolean;
      /**
       * Transport
       * @constant
       */
      transport: "webrtc";
      /**
       * Type
       * @constant
       */
      type: "ready";
    };
    _OverlayCoordinate: number;
    _OverlayLabel: string;
    ServerFrame:
      | components["schemas"]["Accepted"]
      | components["schemas"]["WebRTCAnswer"]
      | components["schemas"]["ApprovalExpired"]
      | components["schemas"]["ApprovalRequired"]
      | {
          /** @constant */
          type: "barge_in";
        }
      | components["schemas"]["DesktopOverlayFrame"]
      | components["schemas"]["Draining"]
      | components["schemas"]["Ending"]
      | components["schemas"]["ErrorFrame"]
      | {
          /** @constant */
          type: "input_discontinuity";
        }
      | {
          /** @constant */
          type: "interrupted";
        }
      | components["schemas"]["LimitWarning"]
      | {
          /** @constant */
          type: "playback_end";
        }
      | components["schemas"]["PlaybackPosition"]
      | {
          /** @constant */
          type: "playback_start";
        }
      | (
          | components["schemas"]["PCMReady"]
          | components["schemas"]["WebRTCReady"]
        )
      | components["schemas"]["Sealed"]
      | components["schemas"]["Transcript"];
  };
  responses: never;
  parameters: never;
  requestBodies: never;
  headers: never;
  pathItems: never;
}
export type $defs = Record<string, never>;
export type operations = Record<string, never>;

export type RealtimeServerFrame = components["schemas"]["ServerFrame"];
export const realtimeServerTypes = [
  "accepted",
  "answer",
  "approval_expired",
  "approval_required",
  "barge_in",
  "desktop_overlay",
  "draining",
  "ending",
  "error",
  "input_discontinuity",
  "interrupted",
  "limit_warning",
  "playback_end",
  "playback_position",
  "playback_start",
  "ready",
  "sealed",
  "transcript",
] as const;
export const realtimeSubprotocol = "a13n.realtime.v1";
