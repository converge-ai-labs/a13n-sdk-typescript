import type { OpenString } from "./schema.js";
export type paths = Record<string, never>;
export type webhooks = Record<string, never>;
export interface components {
  schemas: {
    /**
     * AgentModelCharacteristics
     * @description The agent's context policy, layered over what the model declares.
     */
    AgentModelCharacteristics: {
      /**
       * Compact Threshold
       * @default 0.9
       */
      compact_threshold?: number;
      /**
       * Context Window Tokens
       * @default null
       */
      context_window_tokens?: number | null;
      /**
       * Proactive Context Management Threshold
       * @default 0.65
       */
      proactive_context_management_threshold?: number | null;
    };
    /**
     * AgentOverride
     * @description Configuration overrides for one run. Omitted fields inherit the revision's values.
     *
     *     An explicit null clears `compaction_model` and preserves the revision's value for other fields.
     *     `toolsets` replaces whole toolsets; `retries` replaces supplied members.
     *     Every other field, including `subagents`, replaces the whole value.
     */
    AgentOverride: {
      /**
       * Builtin Skills
       * @default null
       */
      builtin_skills?: components["schemas"]["BuiltinSkillName"][] | null;
      /**
       * Client Tools
       * @default null
       */
      client_tools?: components["schemas"]["ClientToolDefinition"][] | null;
      /** Compaction Model */
      compaction_model?: string | null;
      /**
       * Connection Tools
       * @default null
       */
      connection_tools?: components["schemas"]["ConnectionSelection"][] | null;
      /**
       * Instructions
       * @default null
       */
      instructions?: string | null;
      /**
       * Lazy Environment
       * @default null
       */
      lazy_environment?: ("on_demand" | "warmup" | "eager") | boolean | null;
      /** @default null */
      media_understanding?:
        components["schemas"]["MediaUnderstandingSelection"] | null;
      /**
       * Model
       * @default null
       */
      model?: string | null;
      /** @default null */
      model_characteristics?:
        components["schemas"]["AgentModelCharacteristics"] | null;
      /**
       * Model Settings
       * @default null
       */
      model_settings?: {
        [key: string]: components["schemas"]["JsonValue"];
      } | null;
      /** @default null */
      output_spec?: components["schemas"]["OutputSpec"] | null;
      /**
       * Plugins
       * @default null
       */
      plugins?: components["schemas"]["PluginSelection"][] | null;
      /**
       * Reference Duplicate Images
       * @default null
       */
      reference_duplicate_images?: boolean | null;
      /** @default null */
      retries?: components["schemas"]["RetryOverride"] | null;
      /** @default null */
      reviewer?: components["schemas"]["AgentReviewer"] | null;
      /** @default null */
      skill_policy?: components["schemas"]["SkillPolicy"] | null;
      /**
       * Skill Sync
       * @default null
       */
      skill_sync?:
        | (
            | components["schemas"]["SharedSkillSync"]
            | components["schemas"]["IsolatedSkillSync"]
          )
        | null;
      /**
       * Skills
       * @default null
       */
      skills?: components["schemas"]["SkillSelection"][] | null;
      /** @default null */
      subagents?: components["schemas"]["Subagents"] | null;
      /**
       * Tool Search
       * @default null
       */
      tool_search?:
        | components["schemas"]["ToolSearch"]
        | components["schemas"]["NativeToolSearch"]
        | null;
      /**
       * Toolsets
       * @default null
       */
      toolsets?: {
        [key: string]: components["schemas"]["ToolsetSelection"];
      } | null;
    };
    /**
     * AgentReviewer
     * @description The model reviewing calls whose permission is `review`, selected by model key.
     */
    AgentReviewer: {
      /**
       * Instruction
       * @default null
       */
      instruction?: string | null;
      /** Model */
      model: string;
      /**
       * Model Settings
       * @default null
       */
      model_settings?: {
        [key: string]: components["schemas"]["JsonValue"];
      } | null;
      /**
       * On Error
       * @default approval_required
       * @enum {string}
       */
      on_error?: "deny" | "approval_required" | "allow";
      /**
       * On Flagged
       * @default deny
       * @enum {string}
       */
      on_flagged?: "deny" | "approval_required";
      /** @default extra_high */
      risk_threshold?: components["schemas"]["ToolRiskLevel"];
      /** Rules */
      rules?: {
        [key: string]: components["schemas"]["ToolReviewRule"];
      };
      /**
       * Shell Instruction
       * @default null
       */
      shell_instruction?: string | null;
      /**
       * Timeout Seconds
       * @default 120
       */
      timeout_seconds?: number;
    };
    /** AllowlistDestinations */
    AllowlistDestinations: {
      /**
       * Hosts
       * @default []
       */
      hosts?: string[];
      /**
       * @description discriminator enum property added by openapi-typescript
       * @enum {string}
       */
      mode: "allowlist";
    };
    /**
     * AppReady
     * @description App originals and references are committed; opening still checks access and fetches current HTML.
     */
    AppReady: {
      /** Apps */
      apps: components["schemas"]["AppReference"][];
      /** Run Id */
      run_id: string;
      /** Thread Id */
      thread_id: string;
    };
    /** AppReference */
    AppReference: {
      /** Agent Definition Id */
      agent_definition_id: string;
      /** App Id */
      app_id: string;
      /** Connection Id */
      connection_id: string;
      /** Resource Uri */
      resource_uri: string;
      /** Source Run Id */
      source_run_id: string;
      /** Tool Call Id */
      tool_call_id: string;
      /** Tool Name */
      tool_name: string;
      /**
       * Unavailable
       * @default false
       */
      unavailable?: boolean;
    };
    ApprovalDecision:
      components["schemas"]["Approve"] | components["schemas"]["Deny"];
    /** Approve */
    Approve: {
      /**
       * @description discriminator enum property added by openapi-typescript
       * @enum {string}
       */
      action: "approve";
      reason?: never;
    };
    /** AssetPart */
    AssetPart: {
      /** Asset Id */
      asset_id: string;
      /**
       * @description discriminator enum property added by openapi-typescript
       * @enum {string}
       */
      type: "asset";
      text?: never;
      url?: never;
      value?: never;
    };
    /**
     * AutomaticToolSearch
     * @description Select Service-owned sources for on-demand discovery.
     */
    AutomaticToolSearch: {
      /**
       * Capabilities
       * @default [
       *       "browser",
       *       "computer"
       *     ]
       */
      capabilities?: components["schemas"]["BuiltinToolsetKey"][];
      /**
       * Connections
       * @default true
       */
      connections?: boolean;
      /**
       * Exclude Connections
       * @default []
       */
      exclude_connections?: string[];
      /**
       * Exclude Platform
       * @default false
       */
      exclude_platform?: boolean;
    };
    /** BrowserBinding */
    BrowserBinding: {
      /** Browser Id */
      browser_id: string;
      /**
       * Preparation
       * @default first_use
       * @enum {string}
       */
      preparation?: "first_use" | "run_start";
      /**
       * Tab Access
       * @default thread
       * @enum {string}
       */
      tab_access?: "global" | "thread";
    };
    /** @constant */
    BuiltinSkillName: "platform-operations";
    /** @enum {string} */
    BuiltinToolsetKey:
      | "files"
      | "shell"
      | "computer"
      | "browser"
      | "web"
      | "memory"
      | "assets"
      | "object_store";
    CallResult:
      components["schemas"]["Returned"] | components["schemas"]["Failed"];
    /**
     * ChildEnvironmentPolicy
     * @description What a child run mounts: no environment, the parent's, or a new one from `template_id`.
     */
    ChildEnvironmentPolicy: {
      /**
       * Mode
       * @default shared
       * @enum {string}
       */
      mode?: "none" | "shared" | "dedicated";
      /**
       * Template Id
       * @default null
       */
      template_id?: string | null;
    };
    /** ClientOutputAlternative */
    ClientOutputAlternative: {
      /**
       * Description
       * @default null
       */
      description?: string | null;
      /**
       * @description discriminator enum property added by openapi-typescript
       * @enum {string}
       */
      kind: "client_tool";
      /**
       * Mode
       * @default blocking
       * @constant
       */
      mode?: "blocking";
      /** Name */
      name: string;
      /** Resources */
      resources?: {
        [key: string]: {
          [key: string]: components["schemas"]["JsonValue"];
        };
      };
      /** Schema */
      schema: {
        [key: string]: components["schemas"]["JsonValue"];
      };
    };
    /**
     * ClientToolDefinition
     * @description Portable model guidance for one externally executed client tool.
     */
    ClientToolDefinition: {
      /** Description */
      description: string;
      /**
       * Instruction
       * @default null
       */
      instruction?: string | null;
      /** Metadata */
      metadata?: {
        [key: string]: components["schemas"]["JsonValue"];
      };
      /**
       * Mode
       * @default blocking
       * @enum {string}
       */
      mode?: "blocking" | "async";
      /** Name */
      name: string;
      /** Parameters Json Schema */
      parameters_json_schema: {
        [key: string]: components["schemas"]["JsonValue"];
      };
      /**
       * Permission
       * @default inherit
       * @enum {string}
       */
      permission?: "inherit" | "allow" | "deny";
    };
    /** Configuration */
    Configuration: {
      /** Id */
      id: string;
      /** Max Lateness Seconds */
      max_lateness_seconds: number;
      /** Name */
      name: string;
      /** Pause Reason */
      pause_reason: string | null;
      /** Principal Id */
      principal_id: string;
      schedule: components["schemas"]["ScheduleRule"];
      /** Session Id */
      session_id: string;
      state: components["schemas"]["ScheduleState"];
      /** Version */
      version: number;
    };
    /**
     * ConnectionSelection
     * @description An agent's selected tools and permissions.
     */
    ConnectionSelection: {
      /** Connection Id */
      connection_id: string;
      /** @default inherit */
      permission?: components["schemas"]["ToolPermissionSetting"];
      /** Permissions */
      permissions?: {
        [key: string]: components["schemas"]["ToolPermissionSetting"];
      };
      /**
       * Tool Prefix
       * @default null
       */
      tool_prefix?: string | boolean | null;
      /**
       * Tool Prefix Explicit
       * @default null
       */
      tool_prefix_explicit?: boolean | null;
      /**
       * Tools
       * @default null
       */
      tools?: string[] | null;
    };
    /**
     * ContentRef
     * @description An immutable Host-owned value, loaded through that Host's authorized content API.
     */
    ContentRef: {
      /** Id */
      id: string;
      /**
       * Media Type
       * @enum {string}
       */
      media_type: "text/plain" | "application/json";
      /** Preview */
      preview: string;
      /** Size Bytes */
      size_bytes: number;
      /**
       * Truncated
       * @default false
       */
      truncated?: boolean;
    };
    /** CronSchedule */
    CronSchedule: {
      /** Expression */
      expression: string;
      /** Timezone */
      timezone: string;
      /**
       * Type
       * @default cron
       * @constant
       */
      type?: "cron";
    };
    /** DelegationContextPolicy */
    DelegationContextPolicy: {
      /**
       * History
       * @default none
       * @enum {string}
       */
      history?: "none" | "summary" | "selected";
      /**
       * Include Task
       * @default true
       */
      include_task?: boolean;
      /**
       * Task State
       * @default shared
       * @enum {string}
       */
      task_state?: "shared" | "isolated";
    };
    /** @enum {string} */
    Delivery: "steer" | "next_run";
    /**
     * Delta
     * @description One sequenced AG-UI event and its ordered display changes.
     */
    Delta: {
      /** Attempt */
      attempt: number;
      /** Event */
      event: {
        [key: string]: unknown;
      };
      item: components["schemas"]["ItemPatch"] | null;
      /** Run Id */
      run_id: string;
      /** Sequence */
      sequence: number;
      /** Thread Id */
      thread_id: string;
    };
    /** Deny */
    Deny: {
      /**
       * @description discriminator enum property added by openapi-typescript
       * @enum {string}
       */
      action: "deny";
      /**
       * Reason
       * @default null
       */
      reason?: string | null;
    };
    /** DisabledSandbox */
    DisabledSandbox: {
      /**
       * @description discriminator enum property added by openapi-typescript
       * @enum {string}
       */
      mode: "disabled";
      full_disk_read?: never;
      grants?: never;
    };
    /**
     * DynamicSubagents
     * @description Root-only task-specific delegation within the parent's capability boundary.
     */
    DynamicSubagents: {
      /** Allowed Models */
      allowed_models?: string[];
      /**
       * Default Model
       * @default null
       */
      default_model?: string | null;
      /**
       * Default Thinking
       * @default null
       */
      default_thinking?: string | boolean | null;
      /**
       * Enabled
       * @default false
       */
      enabled?: boolean;
    };
    /** EgressConfiguration */
    EgressConfiguration: {
      destinations: components["schemas"]["EgressDestinations"];
      /**
       * Secrets
       * @default []
       */
      secrets?: components["schemas"]["SecretReference"][];
    };
    EgressDestinations:
      | components["schemas"]["PublicDestinations"]
      | components["schemas"]["AllowlistDestinations"];
    /**
     * EgressMode
     * @enum {string}
     */
    EgressMode: "inherit" | "deny" | "controlled";
    /** @enum {string} */
    EntryKind:
      | "message"
      | "child_result"
      | "child_message"
      | "tool_result"
      | "browser_handback"
      | "desktop_handback";
    /** @enum {string} */
    EntryStatus: "pending" | "assigned" | "consumed" | "failed" | "withdrawn";
    /** EntryView */
    EntryView: {
      /** Agent Id */
      agent_id: string | null;
      /** Agent Revision Id */
      agent_revision_id: string | null;
      /**
       * App Id
       * @default null
       */
      readonly app_id?: string | null;
      /** Assigned Run Id */
      assigned_run_id: string | null;
      /**
       * Blocked By Run Id
       * @default null
       */
      blocked_by_run_id?: string | null;
      /** Child Run Id */
      child_run_id: string | null;
      /**
       * Created At
       * Format: date-time
       */
      created_at: string;
      delivery: components["schemas"]["Delivery"];
      failure: components["schemas"]["Failure"] | null;
      /** Finished At */
      finished_at: string | null;
      /** Id */
      id: string;
      /** Incorporated Checkpoint Seq */
      incorporated_checkpoint_seq: number | null;
      /** Input */
      input: {
        [key: string]: components["schemas"]["JsonValue"];
      };
      kind: components["schemas"]["EntryKind"];
      options: components["schemas"]["RunOptionsInput"];
      /** Origin Run Id */
      origin_run_id: string | null;
      /** Position */
      position: number;
      /** Principal Id */
      principal_id: string;
      status: components["schemas"]["EntryStatus"];
      /** Thread Id */
      thread_id: string;
    };
    /**
     * EnvironmentAction
     * @description Exact authorization values in the locked first-party catalog.
     * @enum {string}
     */
    EnvironmentAction:
      | "environment.file.stat"
      | "environment.file.read_text"
      | "environment.file.read_bytes"
      | "environment.file.write_text"
      | "environment.file.patch_text"
      | "environment.file.list"
      | "environment.file.query"
      | "environment.file.search_text"
      | "environment.file.mkdir"
      | "environment.file.move"
      | "environment.file.remove"
      | "environment.file.write_bytes"
      | "environment.file.copy_source"
      | "environment.file.copy_destination"
      | "environment.shell.exec"
      | "environment.process.list"
      | "environment.process.start"
      | "environment.process.inspect"
      | "environment.process.read_output"
      | "environment.process.write_stdin"
      | "environment.process.close_stdin"
      | "environment.process.signal"
      | "environment.process.wait"
      | "environment.process.kill"
      | "environment.process.release"
      | "environment.output.read"
      | "environment.output.release"
      | "environment.port.inspect"
      | "environment.port.wait"
      | "environment.state.export"
      | "environment.state.restore"
      | "environment.computer.describe"
      | "environment.computer.observe"
      | "environment.computer.zoom"
      | "environment.computer.click"
      | "environment.computer.move"
      | "environment.computer.drag"
      | "environment.computer.scroll"
      | "environment.computer.type_text"
      | "environment.computer.press_keys"
      | "environment.computer.read_clipboard"
      | "environment.computer.write_clipboard"
      | "environment.computer.a11y_describe"
      | "environment.computer.a11y_roots"
      | "environment.computer.a11y_inspect"
      | "environment.computer.a11y_find"
      | "environment.computer.a11y_read"
      | "environment.computer.a11y_range"
      | "environment.computer.a11y_range_read"
      | "environment.computer.ax_disclosing_set"
      | "environment.computer.ax_expanded_set"
      | "environment.computer.ax_focus"
      | "environment.computer.ax_focused_window_set"
      | "environment.computer.ax_main_set"
      | "environment.computer.ax_minimized_set"
      | "environment.computer.ax_perform_action"
      | "environment.computer.ax_position_set"
      | "environment.computer.ax_selected_children_set"
      | "environment.computer.ax_selected_columns_set"
      | "environment.computer.ax_selected_rows_set"
      | "environment.computer.ax_selected_set"
      | "environment.computer.ax_selected_text_set"
      | "environment.computer.ax_size_set"
      | "environment.computer.ax_text_range_select"
      | "environment.computer.ax_text_ranges_select"
      | "environment.computer.ax_value_number_set"
      | "environment.computer.ax_value_string_set"
      | "environment.computer.ax_visible_text_range_set"
      | "environment.computer.uia_collapse"
      | "environment.computer.uia_dock_set"
      | "environment.computer.uia_expand"
      | "environment.computer.uia_focus"
      | "environment.computer.uia_invoke"
      | "environment.computer.uia_legacy_default_action"
      | "environment.computer.uia_legacy_select"
      | "environment.computer.uia_legacy_value_set"
      | "environment.computer.uia_range_add_selection"
      | "environment.computer.uia_range_remove_selection"
      | "environment.computer.uia_range_scroll_into_view"
      | "environment.computer.uia_range_select"
      | "environment.computer.uia_range_show_context_menu"
      | "environment.computer.uia_range_value_set"
      | "environment.computer.uia_realize"
      | "environment.computer.uia_scroll_amount"
      | "environment.computer.uia_scroll_into_view"
      | "environment.computer.uia_scroll_percent"
      | "environment.computer.uia_selection_add"
      | "environment.computer.uia_selection_remove"
      | "environment.computer.uia_selection_select"
      | "environment.computer.uia_show_context_menu"
      | "environment.computer.uia_toggle"
      | "environment.computer.uia_transform_move"
      | "environment.computer.uia_transform_resize"
      | "environment.computer.uia_transform_rotate"
      | "environment.computer.uia_transform_zoom"
      | "environment.computer.uia_transform_zoom_unit"
      | "environment.computer.uia_value_set"
      | "environment.computer.uia_view_set"
      | "environment.computer.uia_window_close"
      | "environment.computer.uia_window_state_set"
      | "environment.computer.atspi_caret_set"
      | "environment.computer.atspi_component_extents_set"
      | "environment.computer.atspi_component_position_set"
      | "environment.computer.atspi_component_size_set"
      | "environment.computer.atspi_do_action"
      | "environment.computer.atspi_document_selections_set"
      | "environment.computer.atspi_focus"
      | "environment.computer.atspi_range_scroll_to"
      | "environment.computer.atspi_range_scroll_to_point"
      | "environment.computer.atspi_scroll_to"
      | "environment.computer.atspi_scroll_to_point"
      | "environment.computer.atspi_selection_add_child"
      | "environment.computer.atspi_selection_all"
      | "environment.computer.atspi_selection_clear"
      | "environment.computer.atspi_selection_remove_child"
      | "environment.computer.atspi_selection_remove_selected"
      | "environment.computer.atspi_table_column_select"
      | "environment.computer.atspi_table_column_unselect"
      | "environment.computer.atspi_table_row_select"
      | "environment.computer.atspi_table_row_unselect"
      | "environment.computer.atspi_text_contents_set"
      | "environment.computer.atspi_text_copy"
      | "environment.computer.atspi_text_cut"
      | "environment.computer.atspi_text_delete"
      | "environment.computer.atspi_text_insert"
      | "environment.computer.atspi_text_paste"
      | "environment.computer.atspi_text_selection_add"
      | "environment.computer.atspi_text_selection_remove"
      | "environment.computer.atspi_text_selection_set"
      | "environment.computer.atspi_value_set";
    /** EnvironmentMount */
    EnvironmentMount: {
      /** Environment Id */
      environment_id: string;
      /** Name */
      name: string;
      /**
       * @default {
       *       "operations": [
       *         "environment.file.copy_destination",
       *         "environment.file.copy_source",
       *         "environment.file.list",
       *         "environment.file.mkdir",
       *         "environment.file.move",
       *         "environment.file.patch_text",
       *         "environment.file.query",
       *         "environment.file.read_bytes",
       *         "environment.file.read_text",
       *         "environment.file.remove",
       *         "environment.file.search_text",
       *         "environment.file.stat",
       *         "environment.file.write_bytes",
       *         "environment.file.write_text",
       *         "environment.output.read",
       *         "environment.output.release",
       *         "environment.port.inspect",
       *         "environment.port.wait",
       *         "environment.process.close_stdin",
       *         "environment.process.inspect",
       *         "environment.process.kill",
       *         "environment.process.list",
       *         "environment.process.read_output",
       *         "environment.process.release",
       *         "environment.process.signal",
       *         "environment.process.start",
       *         "environment.process.wait",
       *         "environment.process.write_stdin",
       *         "environment.shell.exec",
       *         "environment.state.export",
       *         "environment.state.restore"
       *       ]
       *     }
       */
      permission_ceiling?: components["schemas"]["EnvironmentPermissionSet"];
      /**
       * Session Binding
       * @default default
       */
      session_binding?: string;
      session_configuration?: components["schemas"]["SessionConfiguration"];
      /**
       * Session Version
       * @default 0
       */
      session_version?: number;
      /**
       * Working Directory
       * @default null
       */
      working_directory?: string | null;
    };
    /** EnvironmentPermissionSet */
    EnvironmentPermissionSet: {
      /** Operations */
      operations?: components["schemas"]["EnvironmentAction"][];
    };
    /** @description Default variables for Agent commands. Ordinary readable configuration, not secret storage. Command variables override these defaults. */
    EnvironmentVariables: {
      [key: string]: string;
    };
    /**
     * ExecutionOverride
     * @description Sparse choices: null inherits; Thread PATCH distinguishes omission from null.
     */
    ExecutionOverride: {
      /** @default null */
      environment?: components["schemas"]["EnvironmentVariables"] | null;
      /** @default null */
      steering?: components["schemas"]["Steering"] | null;
      /** @default null */
      tools?: components["schemas"]["ToolExecutionOverride"] | null;
    };
    /**
     * ExistingRunEnvironment
     * @description Use this exact primary instance for the Run; absence never triggers allocation.
     */
    ExistingRunEnvironment: {
      /** Environment Id */
      environment_id: string;
      /**
       * @description discriminator enum property added by openapi-typescript
       * @enum {string}
       */
      mode: "existing";
      /**
       * @default {
       *       "operations": [
       *         "environment.file.copy_destination",
       *         "environment.file.copy_source",
       *         "environment.file.list",
       *         "environment.file.mkdir",
       *         "environment.file.move",
       *         "environment.file.patch_text",
       *         "environment.file.query",
       *         "environment.file.read_bytes",
       *         "environment.file.read_text",
       *         "environment.file.remove",
       *         "environment.file.search_text",
       *         "environment.file.stat",
       *         "environment.file.write_bytes",
       *         "environment.file.write_text",
       *         "environment.output.read",
       *         "environment.output.release",
       *         "environment.port.inspect",
       *         "environment.port.wait",
       *         "environment.process.close_stdin",
       *         "environment.process.inspect",
       *         "environment.process.kill",
       *         "environment.process.list",
       *         "environment.process.read_output",
       *         "environment.process.release",
       *         "environment.process.signal",
       *         "environment.process.start",
       *         "environment.process.wait",
       *         "environment.process.write_stdin",
       *         "environment.shell.exec",
       *         "environment.state.export",
       *         "environment.state.restore"
       *       ]
       *     }
       */
      permission_ceiling?: components["schemas"]["EnvironmentPermissionSet"];
      /**
       * Session Binding
       * @default default
       */
      session_binding?: string;
      /** @default null */
      session_configuration?:
        components["schemas"]["SessionConfiguration"] | null;
      /**
       * Working Directory
       * @default null
       */
      working_directory?: string | null;
      template_id?: never;
    };
    /**
     * Failed
     * @description An explicit external tool failure, including an intentional unanswered question.
     */
    Failed: {
      /** Message */
      message: string;
      /**
       * @description discriminator enum property added by openapi-typescript
       * @enum {string}
       */
      status: "failed";
      value?: never;
    };
    /** Failure */
    Failure: {
      /** Code */
      code: string;
      /** Message */
      message: string;
    };
    /**
     * FilePathTrigger
     * @description Match a logical path or a glob anchored by a literal component.
     */
    FilePathTrigger: {
      /**
       * Alias
       * @default null
       */
      alias?: string | null;
      /**
       * @description discriminator enum property added by openapi-typescript
       * @enum {string}
       */
      kind: "file_path";
      /** Path */
      path: string;
      executable?: never;
      subcommands?: never;
      tool_id?: never;
      group?: never;
    };
    /** FilesystemSandbox */
    FilesystemSandbox: {
      /**
       * Grants
       * @default []
       */
      grants?: components["schemas"]["SandboxGrant"][];
      /**
       * @description discriminator enum property added by openapi-typescript
       * @enum {string}
       */
      mode: "filesystem";
      full_disk_read?: never;
    };
    /**
     * FreshRunEnvironment
     * @description Reserve a primary instance for this accepted Run without changing Thread mounts.
     */
    FreshRunEnvironment: {
      /**
       * @description discriminator enum property added by openapi-typescript
       * @enum {string}
       */
      mode: "fresh";
      /**
       * @default {
       *       "operations": [
       *         "environment.file.copy_destination",
       *         "environment.file.copy_source",
       *         "environment.file.list",
       *         "environment.file.mkdir",
       *         "environment.file.move",
       *         "environment.file.patch_text",
       *         "environment.file.query",
       *         "environment.file.read_bytes",
       *         "environment.file.read_text",
       *         "environment.file.remove",
       *         "environment.file.search_text",
       *         "environment.file.stat",
       *         "environment.file.write_bytes",
       *         "environment.file.write_text",
       *         "environment.output.read",
       *         "environment.output.release",
       *         "environment.port.inspect",
       *         "environment.port.wait",
       *         "environment.process.close_stdin",
       *         "environment.process.inspect",
       *         "environment.process.kill",
       *         "environment.process.list",
       *         "environment.process.read_output",
       *         "environment.process.release",
       *         "environment.process.signal",
       *         "environment.process.start",
       *         "environment.process.wait",
       *         "environment.process.write_stdin",
       *         "environment.shell.exec",
       *         "environment.state.export",
       *         "environment.state.restore"
       *       ]
       *     }
       */
      permission_ceiling?: components["schemas"]["EnvironmentPermissionSet"];
      /**
       * Session Binding
       * @default default
       */
      session_binding?: string;
      /** @default null */
      session_configuration?:
        components["schemas"]["SessionConfiguration"] | null;
      /** Template Id */
      template_id: string;
      /**
       * Working Directory
       * @default null
       */
      working_directory?: string | null;
      environment_id?: never;
    };
    /**
     * Gap
     * @description Output of a followed run was lost: its deltas are held until an `items` frame repairs it.
     */
    Gap: {
      /** Run Id */
      run_id: string;
      /** Thread Id */
      thread_id: string;
    };
    /**
     * GrantAccess
     * @enum {string}
     */
    GrantAccess: "read_only" | "read_write";
    /**
     * HistoricalDesktopPending
     * @description Read-only projection of sealed desktop suspensions predating Computer-scoped control.
     */
    HistoricalDesktopPending: {
      /** Approvals */
      approvals: components["schemas"]["PendingCall"][];
      /** Calls */
      calls: components["schemas"]["PendingCall"][];
      /** Desktop Control Id */
      desktop_control_id: string;
    };
    Hosts: string[];
    /** InitialRun */
    InitialRun: {
      /** Id */
      id: string;
      status: components["schemas"]["RunStatus"];
    };
    /**
     * IsolatedSkillSync
     * @description Reuse immutable package directories, with a soft count budget.
     */
    IsolatedSkillSync: {
      /**
       * Cache Count
       * @default 128
       */
      cache_count?: number;
      /**
       * @description discriminator enum property added by openapi-typescript
       * @enum {string}
       */
      mode: "isolated";
    };
    /** Item */
    Item: {
      /** Content */
      content: {
        [key: string]: components["schemas"]["JsonValue"];
      };
      /** Content Refs */
      content_refs?: {
        [key: string]: components["schemas"]["ContentRef"];
      };
      /**
       * Ended At
       * @default null
       */
      ended_at?: string | null;
      /** First Stream Id */
      first_stream_id: string;
      /** Id */
      id: string;
      kind: components["schemas"]["ItemKind"];
      /** Last Stream Id */
      last_stream_id: string;
      /** Ordinal */
      ordinal: number;
      /**
       * Started At
       * Format: date-time
       */
      started_at: string;
      state: components["schemas"]["ItemState"];
    };
    /** ItemAppend */
    ItemAppend: {
      /** Path */
      path: string[];
      /** Text */
      text: string;
    };
    ItemChange:
      | components["schemas"]["ItemCreation"]
      | components["schemas"]["ItemUpdate"];
    /** ItemCreation */
    ItemCreation: {
      item: components["schemas"]["Item"];
      /**
       * @description discriminator enum property added by openapi-typescript
       * @enum {string}
       */
      op: "create";
    };
    /** ItemFields */
    ItemFields: {
      /** Ended At */
      ended_at?: string | null;
      kind?: components["schemas"]["ItemKind"];
      /** Last Stream Id */
      last_stream_id?: string;
      state?: components["schemas"]["ItemState"];
    };
    /** @enum {string} */
    ItemKind:
      "text_message" | "reasoning_message" | "tool_call" | "observation";
    /**
     * ItemPatch
     * @description The ordered display changes produced by one event.
     */
    ItemPatch: {
      /** Changes */
      changes: components["schemas"]["ItemChange"][];
    };
    /** @enum {string} */
    ItemState:
      "in_progress" | "waiting" | "completed" | "interrupted" | "failed";
    /** ItemUpdate */
    ItemUpdate: {
      /**
       * Append
       * @default []
       */
      append?: components["schemas"]["ItemAppend"][];
      fields?: components["schemas"]["ItemFields"];
      /** Id */
      id: string;
      /**
       * @description discriminator enum property added by openapi-typescript
       * @enum {string}
       */
      op: "update";
      /** Set */
      set?: {
        [key: string]: components["schemas"]["JsonValue"];
      };
      /**
       * Unset
       * @default []
       */
      unset?: string[];
    };
    /** JsonPart */
    JsonPart: {
      /**
       * @description discriminator enum property added by openapi-typescript
       * @enum {string}
       */
      type: "json";
      value: components["schemas"]["JsonValue"];
      text?: never;
      asset_id?: never;
      url?: never;
    };
    JsonValue: unknown;
    /** @enum {string} */
    Lineage: "root" | "continue" | "fork";
    /** McpElicitation */
    McpElicitation: {
      /**
       * Expires At
       * Format: date-time
       */
      expires_at: string;
      /**
       * Kind
       * @default mcp_elicitation
       * @constant
       */
      kind?: "mcp_elicitation";
      /** Message */
      message: string;
      /**
       * Mode
       * @enum {string}
       */
      mode: "form" | "url";
      /** Request Id */
      request_id: string;
      /**
       * Run Id
       * @default null
       */
      run_id?: string | null;
      /**
       * Schema
       * @default null
       */
      schema?: {
        [key: string]: components["schemas"]["JsonValue"];
      } | null;
      /** Server Id */
      server_id: string;
      /**
       * Server Name
       * @default null
       */
      server_name?: string | null;
      /** Thread Id */
      thread_id: string;
      /**
       * Tool Call Id
       * @default null
       */
      tool_call_id?: string | null;
      /**
       * Url
       * @default null
       */
      url?: string | null;
      /**
       * Url Host
       * @default null
       */
      url_host?: string | null;
    };
    /**
     * MediaUnderstandingSelection
     * @description The model, by key, describing each media kind a model cannot read; a kind without one is unavailable.
     */
    MediaUnderstandingSelection: {
      /**
       * Audio
       * @default null
       */
      audio?: string | null;
      /**
       * Document
       * @default null
       */
      document?: string | null;
      /**
       * Image
       * @default null
       */
      image?: string | null;
      /**
       * Video
       * @default null
       */
      video?: string | null;
    };
    /** @enum {string} */
    MemoryAccess: "read" | "write";
    /**
     * MemoryMount
     * @description A memory under the name the model addresses it by, exposing the tools its access allows. `recall` lets a
     *     record memory recall records into each run's first input; file memories ignore it.
     */
    MemoryMount: {
      access: components["schemas"]["MemoryAccess"];
      /** Memory Id */
      memory_id: string;
      /** Name */
      name: string;
      /**
       * Recall
       * @default true
       */
      recall?: boolean;
    };
    /** MessagePayload */
    MessagePayload: {
      /** Content */
      content: components["schemas"]["Part"][];
    };
    /** NativeIsolation */
    NativeIsolation: {
      /**
       * @description discriminator enum property added by openapi-typescript
       * @enum {string}
       */
      mode: "native";
      backend?: never;
      cpus?: never;
      image?: never;
      memory_mib?: never;
      mounts?: never;
    };
    /**
     * NativeToolSearch
     * @description Ungrouped native discovery of selected Service tools; plugins keep their own settings.
     */
    NativeToolSearch: {
      /**
       * Mode
       * @constant
       */
      mode: "native";
      sources?: components["schemas"]["AutomaticToolSearch"];
    };
    /**
     * NoPrimaryEnvironment
     * @description Skip the primary mount for this Run. Named mounts remain available.
     */
    NoPrimaryEnvironment: {
      /**
       * @description discriminator enum property added by openapi-typescript
       * @enum {string}
       */
      mode: "none";
      permission_ceiling?: never;
      session_binding?: never;
      session_configuration?: never;
      template_id?: never;
      working_directory?: never;
      environment_id?: never;
    };
    /** OccurrenceEvent */
    OccurrenceEvent: {
      occurrence: components["schemas"]["OccurrenceSummary"];
      /** Schedule Id */
      schedule_id: string;
      /** Session Id */
      session_id: string;
    };
    /**
     * OccurrenceExecution
     * @description Current execution observations alongside the durable occurrence completion facts.
     */
    OccurrenceExecution: {
      /** Has Unfinished Work */
      has_unfinished_work: boolean;
      initial_entry_status: components["schemas"]["EntryStatus"] | null;
      initial_run: components["schemas"]["InitialRun"] | null;
      /**
       * Observed At
       * Format: date-time
       */
      observed_at: string;
    };
    /** @enum {string} */
    OccurrenceStatus:
      | "pending"
      | "submitted"
      | "completed"
      | "skipped"
      | "failed"
      | "cancelled"
      | OpenString;
    /** OccurrenceSummary */
    OccurrenceSummary: {
      /**
       * App Id
       * @default null
       */
      readonly app_id?: string | null;
      /**
       * Completed At
       * @default null
       */
      completed_at?: string | null;
      /**
       * Completion Run Id
       * @default null
       */
      completion_run_id?: string | null;
      /** Covered From At */
      covered_from_at: string | null;
      /**
       * Created At
       * Format: date-time
       */
      created_at: string;
      /**
       * Deadline At
       * Format: date-time
       */
      deadline_at: string;
      /** Dispatch Attempts */
      dispatch_attempts: number;
      /** Entry Id */
      entry_id: string | null;
      /** @default null */
      execution?: components["schemas"]["OccurrenceExecution"] | null;
      /**
       * Execution Outcome
       * @default null
       */
      execution_outcome?: ("succeeded" | "failed" | "cancelled") | null;
      /** Finished At */
      finished_at: string | null;
      /** Id */
      id: string;
      /** Last Error */
      last_error: string | null;
      /** Next Attempt At */
      next_attempt_at: string | null;
      /** Reason */
      reason: string | null;
      /** Schedule Id */
      schedule_id: string;
      /** Schedule Version */
      schedule_version: number;
      /** Scheduled At */
      scheduled_at: string | null;
      /** Session Id */
      session_id: string;
      status: components["schemas"]["OccurrenceStatus"];
      /** Thread Id */
      thread_id: string | null;
      trigger: components["schemas"]["ScheduleTrigger"];
      /**
       * Updated At
       * Format: date-time
       */
      updated_at: string;
      /** Version */
      version: number;
    };
    /** OnceSchedule */
    OnceSchedule: {
      /**
       * Run At
       * Format: date-time
       */
      run_at: string;
      /**
       * Type
       * @constant
       */
      type: "once";
    };
    OutputAlternative:
      | components["schemas"]["OutputReference"]
      | components["schemas"]["OutputDefinition"];
    OutputDefinition:
      | components["schemas"]["StructuredOutputAlternative"]
      | components["schemas"]["ClientOutputAlternative"];
    OutputReference: string;
    /**
     * OutputSpec
     * @description Plain text without a schema, one structured output, or at least two named variants.
     *
     *     `resources` are the schemas `$ref`s may name besides the schema's own definitions.
     */
    OutputSpec: {
      /**
       * Alternatives
       * @default null
       */
      alternatives?: components["schemas"]["OutputAlternative"][] | null;
      /**
       * Description
       * @default null
       */
      description?: string | null;
      /**
       * Name
       * @default null
       */
      name?: string | null;
      /** Resources */
      resources?: {
        [key: string]: {
          [key: string]: components["schemas"]["JsonValue"];
        };
      };
      /**
       * Schema
       * @default null
       */
      schema?: {
        [key: string]: components["schemas"]["JsonValue"];
      } | null;
      /**
       * Variants
       * @default null
       */
      variants?: components["schemas"]["OutputVariant"][] | null;
    };
    /** OutputVariant */
    OutputVariant: {
      /**
       * Description
       * @default null
       */
      description?: string | null;
      /** Name */
      name: string;
      /** Resources */
      resources?: {
        [key: string]: {
          [key: string]: components["schemas"]["JsonValue"];
        };
      };
      /** Schema */
      schema: {
        [key: string]: components["schemas"]["JsonValue"];
      };
    };
    Part:
      | components["schemas"]["TextPart"]
      | components["schemas"]["AssetPart"]
      | components["schemas"]["UrlPart"]
      | components["schemas"]["JsonPart"];
    /**
     * Pending
     * @description Public projection; complete native requests and private metadata stay in the checkpoint.
     */
    Pending: {
      /** Approvals */
      approvals: components["schemas"]["PendingCall"][];
      /** Calls */
      calls: components["schemas"]["PendingCall"][];
    };
    /** PendingCall */
    PendingCall: {
      /** Arguments */
      arguments: {
        [key: string]: components["schemas"]["JsonValue"];
      };
      /**
       * Presentation
       * @default null
       */
      presentation?: {
        [key: string]: components["schemas"]["JsonValue"];
      } | null;
      /**
       * Terminal
       * @default false
       */
      terminal?: boolean;
      tool_call_id: components["schemas"]["ToolCallId"];
      /** Tool Name */
      tool_name: string;
    };
    /**
     * PendingInteractions
     * @description Replace the pending interactions for this thread, including with an empty list.
     */
    PendingInteractions: {
      /** Requests */
      requests: components["schemas"]["McpElicitation"][];
      /** Thread Id */
      thread_id: string;
    };
    /** @enum {string} */
    PlatformGroup:
      | "agents"
      | "models"
      | "connections"
      | "skills"
      | "environment_templates"
      | "environments"
      | "providers"
      | "execution"
      | "execution_control"
      | "schedules"
      | "usage"
      | "subscriptions"
      | "egress_credentials";
    /**
     * PluginSelection
     * @description One instance of a Harness plugin factory the deployment installed.
     */
    PluginSelection: {
      /** Config */
      config?: {
        [key: string]: components["schemas"]["JsonValue"];
      };
      /** Instance Name */
      instance_name: string;
      /** Plugin Key */
      plugin_key: string;
    };
    /** @enum {string} */
    PrivateNetworkAccess: "deny" | "allow_local";
    /** Progress */
    Progress: {
      /** Last Occurrence Id */
      last_occurrence_id: string | null;
      /** Next Fire At */
      next_fire_at: string | null;
      /** Pending Occurrence Id */
      pending_occurrence_id: string | null;
    };
    /** PublicDestinations */
    PublicDestinations: {
      /**
       * @description discriminator enum property added by openapi-typescript
       * @enum {string}
       */
      mode: "public";
      hosts?: never;
    };
    /**
     * RequestContext
     * @description Explicit business headers, frozen in accepted Run options and kept out of model projections.
     */
    RequestContext: {
      /** Headers */
      headers?: {
        [key: string]: string;
      };
    };
    /** RestrictedSandbox */
    RestrictedSandbox: {
      /**
       * Full Disk Read
       * @default false
       */
      full_disk_read?: boolean;
      /**
       * Grants
       * @default []
       */
      grants?: components["schemas"]["SandboxGrant"][];
      /**
       * @description discriminator enum property added by openapi-typescript
       * @enum {string}
       */
      mode: "restricted";
    };
    /**
     * Resume
     * @description The complete result batch, submitted and stored on the successor without omission defaults.
     */
    Resume: {
      /** Approvals */
      approvals: {
        [key: string]: components["schemas"]["ApprovalDecision"];
      };
      /** Calls */
      calls: {
        [key: string]: components["schemas"]["CallResult"];
      };
      /** @default null */
      input?: components["schemas"]["MessagePayload"] | null;
    };
    /** RetryOverride */
    RetryOverride: {
      /**
       * Output
       * @default null
       */
      output?: number | null;
      /**
       * Tools
       * @default null
       */
      tools?: number | null;
    };
    /**
     * Returned
     * @description A JSON tool result. Built-in question values are validated by the Harness.
     */
    Returned: {
      /**
       * @description discriminator enum property added by openapi-typescript
       * @enum {string}
       */
      status: "returned";
      value: components["schemas"]["JsonValue"];
      message?: never;
    };
    /**
     * RunConfiguration
     * @description An accepted snapshot, independent of Agent definitions and Capability configuration.
     *
     *     Consumers explicitly opt into namespaced extensions and own their validation.
     *     Extension lookups return detached values, not mutable shared state.
     */
    RunConfiguration: {
      /**
       * Allowed Hosts
       * @description Allowed normalized hostnames/IP literals or regex:<Python pattern> rules matched against the entire normalized hostname. Null is unrestricted; an empty array denies all.
       */
      allowed_hosts?: string[] | null;
      /** Extensions */
      extensions?: {
        [key: string]: components["schemas"]["JsonValue"];
      };
      /** @default deny */
      private_network_access?: components["schemas"]["PrivateNetworkAccess"];
    };
    /**
     * RunConfigurationInput
     * @description Submitted Run options; null or omitted private network access inherits a host-selected default.
     */
    RunConfigurationInput: {
      /**
       * Allowed Hosts
       * @description Allowed normalized hostnames/IP literals or regex:<Python pattern> rules matched against the entire normalized hostname. Null is unrestricted; an empty array denies all.
       */
      allowed_hosts?: string[] | null;
      /** Extensions */
      extensions?: {
        [key: string]: components["schemas"]["JsonValue"];
      };
      /** @default null */
      private_network_access?:
        components["schemas"]["PrivateNetworkAccess"] | null;
    };
    RunEnvironment:
      | components["schemas"]["FreshRunEnvironment"]
      | components["schemas"]["ExistingRunEnvironment"]
      | components["schemas"]["NoPrimaryEnvironment"];
    /**
     * RunMemoryMount
     * @description Host-resolved Space identity and roots, never accepted from a mount request.
     */
    RunMemoryMount: {
      access: components["schemas"]["MemoryAccess"];
      /** Memory Id */
      memory_id: string;
      /** Name */
      name: string;
      /**
       * Recall
       * @default true
       */
      recall?: boolean;
      /**
       * Roots
       * @default []
       */
      roots?: string[];
      /**
       * Space Id
       * @default null
       */
      space_id?: string | null;
    };
    /**
     * RunOptions
     * @description Options frozen at acceptance; older Runs may omit the configuration.
     */
    RunOptions: {
      /** @default null */
      configuration?: components["schemas"]["RunConfiguration"] | null;
      /** @default null */
      context?: components["schemas"]["RequestContext"] | null;
      /** @default null */
      environment?: components["schemas"]["RunEnvironment"] | null;
      /** @default null */
      execution?: components["schemas"]["ExecutionOverride"] | null;
      /** Labels */
      labels?: {
        [key: string]: string;
      };
      /** @default null */
      max_usage?: components["schemas"]["UsageLimit"] | null;
      /** @default null */
      overrides?: components["schemas"]["AgentOverride"] | null;
    };
    /**
     * RunOptionsInput
     * @description What a message may choose for the run it starts. A steer joins a run with the defaults or equal options.
     */
    RunOptionsInput: {
      /** @default null */
      configuration?: components["schemas"]["RunConfigurationInput"] | null;
      /** @default null */
      context?: components["schemas"]["RequestContext"] | null;
      /** @default null */
      environment?: components["schemas"]["RunEnvironment"] | null;
      /** @default null */
      execution?: components["schemas"]["ExecutionOverride"] | null;
      /** Labels */
      labels?: {
        [key: string]: string;
      };
      /** @default null */
      max_usage?: components["schemas"]["UsageLimit"] | null;
      /** @default null */
      overrides?: components["schemas"]["AgentOverride"] | null;
    };
    /**
     * RunSnapshot
     * @description A run's committed items from ordinal `first` on. The receiver deletes the items it holds from `first` on and
     *     inserts these; earlier items are final. `complete` marks the run's final display.
     */
    RunSnapshot: {
      /** Complete */
      complete: boolean;
      /** First */
      first: number;
      /** Items */
      items: components["schemas"]["Item"][];
      /** Run Id */
      run_id: string;
      /** Thread Id */
      thread_id: string;
    };
    /** @enum {string} */
    RunStatus:
      "accepted" | "running" | "waiting" | "completed" | "failed" | "cancelled";
    /** RunView */
    RunView: {
      /** Agent Id */
      agent_id: string;
      /** Agent Revision Id */
      agent_revision_id: string | null;
      /**
       * App Id
       * @default null
       */
      readonly app_id?: string | null;
      /** Attempts */
      attempts: number;
      /** @default null */
      browser_binding?: components["schemas"]["BrowserBinding"] | null;
      /** Browser Bindings */
      browser_bindings?: components["schemas"]["BrowserBinding"][];
      /** Cancel Requested At */
      cancel_requested_at: string | null;
      /**
       * Created At
       * Format: date-time
       */
      created_at: string;
      /** Current Attempt Id */
      current_attempt_id: string | null;
      /** Environment Mounts */
      environment_mounts: components["schemas"]["EnvironmentMount"][];
      failure: components["schemas"]["Failure"] | null;
      /**
       * Finding Analysis Id
       * @default null
       */
      finding_analysis_id?: string | null;
      /** Id */
      id: string;
      /**
       * Input
       * @default null
       */
      input?: {
        [key: string]: components["schemas"]["JsonValue"];
      } | null;
      /** Labels */
      labels: {
        [key: string]: string;
      };
      lineage: components["schemas"]["Lineage"];
      /** Max Attempts */
      max_attempts: number;
      /** Memory Mounts */
      memory_mounts: (
        | components["schemas"]["MemoryMount"]
        | components["schemas"]["RunMemoryMount"]
      )[];
      options: components["schemas"]["RunOptions"];
      output: components["schemas"]["JsonValue"] | null;
      /** Parent Run Id */
      parent_run_id: string | null;
      /** Pending */
      pending:
        | components["schemas"]["Pending"]
        | components["schemas"]["HistoricalDesktopPending"]
        | null;
      /** Principal Id */
      principal_id: string;
      resume: components["schemas"]["Resume"] | null;
      /** Resumed By Id */
      resumed_by_id: string | null;
      /**
       * Revision Selection
       * @enum {string}
       */
      revision_selection: "pinned" | "default" | "inherited" | "snapshot";
      /** @default null */
      schedule_origin?: components["schemas"]["ScheduleOrigin"] | null;
      /** Sealed At */
      sealed_at: string | null;
      /** Session Id */
      session_id: string;
      /** Source Entry Id */
      source_entry_id: string | null;
      /** Started At */
      started_at: string | null;
      status: components["schemas"]["RunStatus"];
      /** Thread Id */
      thread_id: string;
      trigger: components["schemas"]["Trigger"];
      /**
       * Trigger App Id
       * @default null
       */
      readonly trigger_app_id?: string | null;
      /**
       * Updated At
       * Format: date-time
       */
      updated_at: string;
      /** Usage At Seal */
      usage_at_seal: {
        [key: string]: components["schemas"]["JsonValue"];
      } | null;
      /** Version */
      version: number;
      wait_reason: components["schemas"]["WaitReason"] | null;
      /** Workspace Id */
      workspace_id: string;
    };
    /** SandboxGrant */
    SandboxGrant: {
      access: components["schemas"]["GrantAccess"];
      /**
       * Path
       * Format: eip-absolute-path
       */
      path: string;
    };
    SandboxPolicy:
      | components["schemas"]["DisabledSandbox"]
      | components["schemas"]["RestrictedSandbox"]
      | components["schemas"]["FilesystemSandbox"];
    /** ScheduleEvent */
    ScheduleEvent: {
      configuration: components["schemas"]["Configuration"];
      progress: components["schemas"]["Progress"];
      /** Schedule Id */
      schedule_id: string;
      /** Session Id */
      session_id: string;
    };
    /** ScheduleOrigin */
    ScheduleOrigin: {
      /** Occurrence Id */
      occurrence_id: string;
      /** Schedule Id */
      schedule_id: string;
    };
    ScheduleRule:
      | components["schemas"]["CronSchedule"]
      | components["schemas"]["OnceSchedule"];
    /** @enum {string} */
    ScheduleState: "paused" | "enabled" | "completed" | "archived";
    /** @enum {string} */
    ScheduleTrigger: "scheduled" | "manual";
    /** SecretReference */
    SecretReference: {
      /** Credential Id */
      credential_id: string;
      /** Env */
      env: string;
      inject_hosts: components["schemas"]["Hosts"];
    };
    /**
     * SessionConfiguration
     * @description Tenant-authored Session policy; Service credentials are not process-environment references.
     */
    SessionConfiguration: {
      /**
       * Commands
       * @default null
       */
      commands?: boolean | null;
      /** @default null */
      egress?: components["schemas"]["EgressConfiguration"] | null;
      /** @default null */
      egress_mode?: components["schemas"]["EgressMode"] | null;
      /** @default null */
      isolation?: components["schemas"]["SessionIsolation"] | null;
      /** @default null */
      lifecycle?: components["schemas"]["SessionLifecyclePolicy"] | null;
      /** @default null */
      sandbox?: components["schemas"]["SandboxPolicy"] | null;
      /**
       * Working Directory
       * @default null
       */
      working_directory?: string | null;
    };
    SessionIsolation:
      | components["schemas"]["NativeIsolation"]
      | components["schemas"]["VmIsolation"];
    /** SessionLifecyclePolicy */
    SessionLifecyclePolicy: {
      /** Idle Timeout Ms */
      idle_timeout_ms: number;
      /**
       * Max Lifetime Ms
       * @default null
       */
      max_lifetime_ms?: number | null;
    };
    /**
     * SharedSkillSync
     * @description Publish mutable conventional names; the last completed publication wins.
     */
    SharedSkillSync: {
      /**
       * Cleanup
       * @default false
       */
      cleanup?: boolean;
      /**
       * @description discriminator enum property added by openapi-typescript
       * @enum {string}
       */
      mode: "shared";
      /**
       * Overwrite
       * @default true
       */
      overwrite?: boolean;
    };
    /**
     * ShellCommandTrigger
     * @description Match the executable basename and an optional literal argument prefix.
     */
    ShellCommandTrigger: {
      /** Executable */
      executable: string;
      /**
       * @description discriminator enum property added by openapi-typescript
       * @enum {string}
       */
      kind: "shell_command";
      /**
       * Subcommands
       * @default []
       */
      subcommands?: string[];
      alias?: never;
      path?: never;
      tool_id?: never;
      group?: never;
    };
    /** SkillOverride */
    SkillOverride: {
      /**
       * Expose In Instructions
       * @default null
       */
      expose_in_instructions?: boolean | null;
      /** @default null */
      trigger_override?: components["schemas"]["SkillTriggerOverride"] | null;
    };
    /**
     * SkillPolicy
     * @description Instruction catalog and review delivery for the Agent's bound skills.
     */
    SkillPolicy: {
      /** Builtin Overrides */
      builtin_overrides?: {
        [key: string]: components["schemas"]["SkillOverride"];
      };
      /**
       * Gate Mode
       * @default reject
       * @enum {string}
       */
      gate_mode?: "off" | "reject" | "reject_and_inline";
      /**
       * Instruction Catalog
       * @default null
       */
      instruction_catalog?: ("all" | "none" | "untriggered") | null;
      /**
       * Max Blocks Per Skill
       * @default 4
       */
      max_blocks_per_skill?: number;
      /**
       * Max Inline Bytes
       * @default 8192
       */
      max_inline_bytes?: number;
      /**
       * Max Skills Per Checkpoint
       * @default 8
       */
      max_skills_per_checkpoint?: number;
    };
    /** SkillSelection */
    SkillSelection: {
      /**
       * Expose In Instructions
       * @default null
       */
      expose_in_instructions?: boolean | null;
      /**
       * Revision Id
       * @default null
       */
      revision_id?: string | null;
      /** Skill Id */
      skill_id: string;
      /** @default null */
      trigger_override?: components["schemas"]["SkillTriggerOverride"] | null;
    };
    SkillTrigger:
      | components["schemas"]["ShellCommandTrigger"]
      | components["schemas"]["FilePathTrigger"]
      | components["schemas"]["ToolTrigger"]
      | components["schemas"]["ToolGroupTrigger"];
    /**
     * SkillTriggerOverride
     * @description Inherit, clear, replace, or append to a skill's declared triggers.
     */
    SkillTriggerOverride: {
      /**
       * Mode
       * @default inherit
       * @enum {string}
       */
      mode?: "inherit" | "none" | "replace" | "append";
      /**
       * Rules
       * @default []
       */
      rules?: components["schemas"]["SkillTrigger"][];
    };
    /** @enum {string} */
    Steering: "boundary" | "immediate";
    /** StructuredOutputAlternative */
    StructuredOutputAlternative: {
      /**
       * Description
       * @default null
       */
      description?: string | null;
      /**
       * @description discriminator enum property added by openapi-typescript
       * @enum {string}
       */
      kind: "structured";
      /** Name */
      name: string;
      /** Resources */
      resources?: {
        [key: string]: {
          [key: string]: components["schemas"]["JsonValue"];
        };
      };
      /** Schema */
      schema: {
        [key: string]: components["schemas"]["JsonValue"];
      };
      mode?: never;
    };
    /** SubagentSelection */
    SubagentSelection: {
      /** Agent Id */
      agent_id: string;
      context?: components["schemas"]["DelegationContextPolicy"];
      /**
       * Description
       * @default null
       */
      description?: string | null;
      environment?: components["schemas"]["ChildEnvironmentPolicy"];
      /**
       * Revision Id
       * @default null
       */
      revision_id?: string | null;
      /** @default null */
      usage_limits?: components["schemas"]["UsageLimits"] | null;
    };
    /** Subagents */
    Subagents: {
      dynamic?: components["schemas"]["DynamicSubagents"];
      /**
       * Mode
       * @default async
       * @enum {string}
       */
      mode?: "inline" | "async";
      /** Named */
      named?: {
        [key: string]: components["schemas"]["SubagentSelection"];
      };
    };
    /** TextPart */
    TextPart: {
      /** Text */
      text: string;
      /**
       * @description discriminator enum property added by openapi-typescript
       * @enum {string}
       */
      type: "text";
      asset_id?: never;
      url?: never;
      value?: never;
    };
    /**
     * ThreadState
     * @description A thread's current state: the thread, the runs its pointers name and its open inbox entries.
     */
    ThreadState: {
      current_run: components["schemas"]["RunView"] | null;
      /** Entries */
      entries: components["schemas"]["EntryView"][];
      last_run: components["schemas"]["RunView"] | null;
      thread: components["schemas"]["ThreadView"];
      /** Unavailable */
      unavailable?: components["schemas"]["UnavailableConfiguration"][];
    };
    /** ThreadView */
    ThreadView: {
      /**
       * App Id
       * @default null
       */
      readonly app_id?: string | null;
      /** Archived At */
      archived_at: string | null;
      /**
       * Created At
       * Format: date-time
       */
      created_at: string;
      /** Current Run Id */
      current_run_id: string | null;
      /** @default null */
      execution?: components["schemas"]["ExecutionOverride"] | null;
      /** Id */
      id: string;
      /** Labels */
      labels: {
        [key: string]: string;
      };
      /** Last Run Id */
      last_run_id: string | null;
      /** Mcp Headers */
      mcp_headers: {
        [key: string]: {
          [key: string]: string;
        };
      };
      /**
       * Origin
       * @enum {string}
       */
      origin: "new" | "fork" | "child";
      /** Origin Run Id */
      origin_run_id: string | null;
      /** Origin Thread Id */
      origin_thread_id: string | null;
      /** Origin Tool Call Id */
      origin_tool_call_id: string | null;
      /**
       * Purpose
       * @default conversation
       * @enum {string}
       */
      purpose?: "conversation" | "memory_organization";
      /**
       * Schedule Occurrence Id
       * @default null
       */
      schedule_occurrence_id?: string | null;
      /** Session Id */
      session_id: string;
      /** Subagent */
      subagent: string | null;
      /**
       * Updated At
       * Format: date-time
       */
      updated_at: string;
      /** Version */
      version: number;
      /** Workspace Id */
      workspace_id: string;
    };
    ToolCallId: string;
    /** ToolExecutionOverride */
    ToolExecutionOverride: {
      /**
       * Foreground Wait Seconds
       * @default null
       */
      foreground_wait_seconds?: number | null;
      /**
       * Mode
       * @default null
       */
      mode?: ("inline" | "auto") | null;
    };
    /**
     * ToolGroupTrigger
     * @description Match a prepared tool's ToolSearch group membership.
     */
    ToolGroupTrigger: {
      /** Group */
      group: string;
      /**
       * @description discriminator enum property added by openapi-typescript
       * @enum {string}
       */
      kind: "tool_group";
      executable?: never;
      subcommands?: never;
      alias?: never;
      path?: never;
      tool_id?: never;
    };
    /** @enum {string} */
    ToolPermissionMode: "allow" | "deny" | "ask" | "review";
    ToolPermissionSetting:
      components["schemas"]["ToolPermissionMode"] | "inherit";
    /**
     * ToolReviewRule
     * @description A matching rule overrides the supplied fields of the global policy.
     */
    ToolReviewRule: {
      /**
       * On Flagged
       * @default null
       */
      on_flagged?: ("deny" | "approval_required") | null;
      /** @default null */
      risk_threshold?: components["schemas"]["ToolRiskLevel"] | null;
    };
    /**
     * ToolRiskLevel
     * @enum {string}
     */
    ToolRiskLevel: "low" | "medium" | "high" | "extra_high";
    /**
     * ToolSearch
     * @description Presentation of already-selected sources, composed by Harness once per agent.
     */
    ToolSearch: {
      /** @default null */
      automatic?: components["schemas"]["AutomaticToolSearch"] | null;
      config?: components["schemas"]["ToolSearchConfig"];
      /** Groups */
      groups?: {
        [key: string]: components["schemas"]["ToolSearchGroup"];
      };
    };
    /**
     * ProxyToolSearchConfig
     * @description Names and bounded discovery settings for one Agent's proxy surface.
     */
    ToolSearchConfig: {
      /**
       * Call Name
       * @default call_tool
       */
      call_name?: string;
      /**
       * Describe Name
       * @default describe_tool
       */
      describe_name?: string;
      /**
       * Groups Name
       * @default list_tool_groups
       */
      groups_name?: string;
      /**
       * List Name
       * @default list_tools
       */
      list_name?: string;
      /**
       * Max Results
       * @default 10
       */
      max_results?: number;
      /**
       * Max Search Bytes
       * @default 32768
       */
      max_search_bytes?: number;
      /**
       * Mode
       * @default proxy
       * @constant
       */
      mode?: "proxy";
      /**
       * Search Name
       * @default discover_tools
       */
      search_name?: string;
    };
    /** ToolSearchGroup */
    ToolSearchGroup: {
      /**
       * Capabilities
       * @default []
       */
      capabilities?: components["schemas"]["BuiltinToolsetKey"][];
      /**
       * Connections
       * @default []
       */
      connections?: string[];
      /** Description */
      description: string;
      /**
       * Platform
       * @default false
       */
      platform?: boolean;
      /**
       * Platform Groups
       * @default []
       */
      platform_groups?: components["schemas"]["PlatformGroup"][];
      /**
       * Plugins
       * @default []
       */
      plugins?: string[];
    };
    /** ToolSelection */
    ToolSelection: {
      /** Config */
      config?: {
        [key: string]: components["schemas"]["JsonValue"];
      };
      /**
       * Enabled
       * @default true
       */
      enabled?: boolean;
      /** @default inherit */
      permission?: components["schemas"]["ToolPermissionSetting"];
    };
    /**
     * ToolTrigger
     * @description Match an exact stable tool ID or an explicit namespace prefix.
     */
    ToolTrigger: {
      /**
       * @description discriminator enum property added by openapi-typescript
       * @enum {string}
       */
      kind: "tool";
      /** Tool Id */
      tool_id: string;
      executable?: never;
      subcommands?: never;
      alias?: never;
      path?: never;
      group?: never;
    };
    ToolsetKey:
      | components["schemas"]["BuiltinToolsetKey"]
      | components["schemas"]["PlatformGroup"];
    /** ToolsetSelection */
    ToolsetSelection: {
      /** Config */
      config?: {
        [key: string]: components["schemas"]["JsonValue"];
      };
      /**
       * Enabled
       * @default true
       */
      enabled?: boolean;
      /** Tools */
      tools?: {
        [key: string]: components["schemas"]["ToolSelection"];
      };
    };
    /** @enum {string} */
    Trigger:
      | "realtime"
      | "input"
      | "queued"
      | "resume"
      | "child_result"
      | "child_message"
      | "tool_result"
      | "browser_handback"
      | "desktop_handback"
      | "spawned";
    /**
     * UnavailableConfiguration
     * @description A collection member whose stored configuration requires operator repair.
     */
    UnavailableConfiguration: {
      /** Id */
      id: string;
      /** Kind */
      kind: string;
      /**
       * Reason
       * @default configuration_unavailable
       * @constant
       */
      reason?: "configuration_unavailable";
    };
    /** UrlPart */
    UrlPart: {
      /**
       * @description discriminator enum property added by openapi-typescript
       * @enum {string}
       */
      type: "url";
      /** Url */
      url: string;
      text?: never;
      asset_id?: never;
      value?: never;
    };
    /** UsageLimit */
    UsageLimit: {
      /** Requests */
      requests: number;
    };
    /**
     * UsageLimits
     * @description Limits on model usage.
     *
     *     The request count is tracked by Pydantic AI, and the request limit is checked at the start of each step of the
     *     agent loop. Token counts are provided in responses from the model: response-token limits are checked after each
     *     response, and output usage carried into the next request is also checked against the output-token limit before
     *     the request.
     *
     *     The limits are checked against the run's [`RunUsage`][pydantic_ai.usage.RunUsage], which starts from the usage
     *     the run carries in. A run given `conversation=` or `usage=` counts on from that usage, so the limits cover the
     *     earlier runs as well as this one. A run given only `message_history=` starts from zero. To limit what each turn of
     *     a conversation adds, see [Limiting each turn of a conversation](../agent.md#limiting-each-turn-of-a-conversation).
     *
     *     Each of the limits can be set to `None` to disable that limit.
     */
    UsageLimits: {
      /**
       * Cost Limit
       * @default null
       */
      cost_limit?: string | null;
      /**
       * Count Tokens Before Request
       * @default false
       */
      count_tokens_before_request?: boolean;
      /**
       * Input Tokens Limit
       * @default null
       */
      input_tokens_limit?: number | null;
      /**
       * Output Tokens Limit
       * @default null
       */
      output_tokens_limit?: number | null;
      /**
       * Per Request Input Tokens Limit
       * @default null
       */
      per_request_input_tokens_limit?: number | null;
      /**
       * Request Limit
       * @default 50
       */
      request_limit?: number | null;
      /**
       * Tool Calls Limit
       * @default null
       */
      tool_calls_limit?: number | null;
      /**
       * Total Tokens Limit
       * @default null
       */
      total_tokens_limit?: number | null;
    };
    /**
     * VmBackend
     * @enum {string}
     */
    VmBackend: "boxlite" | "microsandbox";
    /** VmIsolation */
    VmIsolation: {
      backend: components["schemas"]["VmBackend"];
      /** Cpus */
      cpus: number;
      /** Image */
      image: string;
      /** Memory Mib */
      memory_mib: number;
      /**
       * @description discriminator enum property added by openapi-typescript
       * @enum {string}
       */
      mode: "vm";
      /**
       * Mounts
       * @default []
       */
      mounts?: components["schemas"]["VmMount"][];
    };
    /** VmMount */
    VmMount: {
      access: components["schemas"]["GrantAccess"];
      /**
       * Source
       * Format: eip-absolute-path
       */
      source: string;
      /**
       * Target
       * Format: eip-absolute-path
       */
      target: string;
    };
    /** @enum {string} */
    WaitReason: "approval" | "call" | "multiple" | "desktop_control";
  };
  responses: never;
  parameters: never;
  requestBodies: never;
  headers: never;
  pathItems: never;
}
export type $defs = Record<string, never>;
export type operations = Record<string, never>;

// The legacy names accept both the Entry echo and the resolved Run options.
// Frame data keeps the producer's distinct wire schemas.
type SessionSchemas = components["schemas"];
export type SessionStreamSchemas = Omit<
  SessionSchemas,
  "RunOptions" | "RunConfiguration"
> & {
  RunOptions: SessionSchemas["RunOptionsInput"];
  RunConfiguration: SessionSchemas["RunConfigurationInput"];
};
export type SessionStreamFrame =
  | { type: "app_ready"; data: components["schemas"]["AppReady"] }
  | { type: "delta"; data: components["schemas"]["Delta"] }
  | { type: "gap"; data: components["schemas"]["Gap"] }
  | { type: "interactions"; data: components["schemas"]["PendingInteractions"] }
  | { type: "items"; data: components["schemas"]["RunSnapshot"] }
  | { type: "occurrence"; data: components["schemas"]["OccurrenceEvent"] }
  | { type: "schedule"; data: components["schemas"]["ScheduleEvent"] }
  | { type: "thread"; data: components["schemas"]["ThreadState"] };
export const sessionFrameFields = {
  app_ready: ["thread_id", "run_id", "apps"],
  delta: ["thread_id", "run_id", "attempt", "sequence", "event", "item"],
  gap: ["thread_id", "run_id"],
  interactions: ["thread_id", "requests"],
  items: ["thread_id", "run_id", "first", "items", "complete"],
  occurrence: ["session_id", "schedule_id", "occurrence"],
  schedule: ["session_id", "schedule_id", "configuration", "progress"],
  thread: ["thread", "current_run", "last_run", "entries"],
} as const;
