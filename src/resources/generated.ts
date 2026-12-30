/** Generated from the pinned OpenAPI and SDK overlay. */
import type {
  Binary,
  components,
  operations as Operations,
} from "../schema.js";
import type {
  Decoded,
  BinaryBody,
  PagePromise,
  RawResponse,
  OperationSpec,
} from "./base.js";
import type {
  AgentMethods,
  RunMethods,
  SessionMethods,
  ThreadMethods,
  InboxEntryHandle,
  ToolExecutionMethods,
  McpInputMethods,
  AssetMethods,
} from "../conversations.js";
import type { RealtimeMethods } from "../realtime/core.js";
import type { ModelProjection } from "../models.js";
type Schemas = components["schemas"];
type Options0 = { signal?: AbortSignal | undefined };
type Options1 = {
  signal?: AbortSignal | undefined;
  label?: NonNullable<
    Operations["list_agents"]["parameters"]["query"]
  >["label"];
  q?: NonNullable<Operations["list_agents"]["parameters"]["query"]>["q"];
  archived?: NonNullable<
    Operations["list_agents"]["parameters"]["query"]
  >["archived"];
  source?: NonNullable<
    Operations["list_agents"]["parameters"]["query"]
  >["source"];
  presetKind?: NonNullable<
    Operations["list_agents"]["parameters"]["query"]
  >["preset_kind"];
  skillId?: NonNullable<
    Operations["list_agents"]["parameters"]["query"]
  >["skill_id"];
  skillRevisionId?: NonNullable<
    Operations["list_agents"]["parameters"]["query"]
  >["skill_revision_id"];
  limit?: NonNullable<
    Operations["list_agents"]["parameters"]["query"]
  >["limit"];
  cursor?: NonNullable<
    Operations["list_agents"]["parameters"]["query"]
  >["cursor"];
};
type Options2 = { signal?: AbortSignal | undefined };
type Options3 = { signal?: AbortSignal | undefined };
type Options4 = { signal?: AbortSignal | undefined };
type Options5 = {
  signal?: AbortSignal | undefined;
  ifMatch: NonNullable<
    NonNullable<Operations["update_agent"]["parameters"]["header"]>["If-Match"]
  >;
};
type Options6 = {
  signal?: AbortSignal | undefined;
  ifMatch: NonNullable<
    NonNullable<Operations["archive_agent"]["parameters"]["header"]>["If-Match"]
  >;
};
type Options7 = {
  signal?: AbortSignal | undefined;
  ifMatch: NonNullable<
    NonNullable<
      Operations["delete_agent_avatar"]["parameters"]["header"]
    >["If-Match"]
  >;
};
type Options8 = { signal?: AbortSignal | undefined };
type Options9 = {
  signal?: AbortSignal | undefined;
  ifMatch: NonNullable<
    NonNullable<
      Operations["put_agent_avatar"]["parameters"]["header"]
    >["If-Match"]
  >;
  contentType: "image/jpeg" | "image/png" | "image/webp";
};
type Options10 = { signal?: AbortSignal | undefined };
type Options11 = {
  signal?: AbortSignal | undefined;
  view?: NonNullable<
    Operations["list_agent_revisions"]["parameters"]["query"]
  >["view"];
  limit?: NonNullable<
    Operations["list_agent_revisions"]["parameters"]["query"]
  >["limit"];
  cursor?: NonNullable<
    Operations["list_agent_revisions"]["parameters"]["query"]
  >["cursor"];
};
type Options12 = {
  signal?: AbortSignal | undefined;
  ifMatch: NonNullable<
    NonNullable<
      Operations["create_agent_revision"]["parameters"]["header"]
    >["If-Match"]
  >;
};
type Options13 = {
  signal?: AbortSignal | undefined;
  view?: NonNullable<
    Operations["get_agent_revision"]["parameters"]["query"]
  >["view"];
  section?: NonNullable<
    Operations["get_agent_revision"]["parameters"]["query"]
  >["section"];
  offset?: NonNullable<
    Operations["get_agent_revision"]["parameters"]["query"]
  >["offset"];
  limit?: NonNullable<
    Operations["get_agent_revision"]["parameters"]["query"]
  >["limit"];
  version?: NonNullable<
    Operations["get_agent_revision"]["parameters"]["query"]
  >["version"];
  query?: NonNullable<
    Operations["get_agent_revision"]["parameters"]["query"]
  >["query"];
};
type Options14 = {
  signal?: AbortSignal | undefined;
  baseRevisionId: NonNullable<
    Operations["compare_agent_revisions"]["parameters"]["query"]
  >["base_revision_id"];
  section?: NonNullable<
    Operations["compare_agent_revisions"]["parameters"]["query"]
  >["section"];
  offset?: NonNullable<
    Operations["compare_agent_revisions"]["parameters"]["query"]
  >["offset"];
  limit?: NonNullable<
    Operations["compare_agent_revisions"]["parameters"]["query"]
  >["limit"];
  version?: NonNullable<
    Operations["compare_agent_revisions"]["parameters"]["query"]
  >["version"];
  query?: NonNullable<
    Operations["compare_agent_revisions"]["parameters"]["query"]
  >["query"];
};
type Options15 = {
  signal?: AbortSignal | undefined;
  ifMatch: NonNullable<
    NonNullable<
      Operations["set_default_agent_revision"]["parameters"]["header"]
    >["If-Match"]
  >;
};
type Options16 = {
  signal?: AbortSignal | undefined;
  ifMatch: NonNullable<
    NonNullable<
      Operations["unarchive_agent"]["parameters"]["header"]
    >["If-Match"]
  >;
};
type Options17 = {
  signal?: AbortSignal | undefined;
  limit?: NonNullable<
    Operations["list_assets"]["parameters"]["query"]
  >["limit"];
  cursor?: NonNullable<
    Operations["list_assets"]["parameters"]["query"]
  >["cursor"];
  query?: NonNullable<
    Operations["list_assets"]["parameters"]["query"]
  >["query"];
  createdById?: NonNullable<
    Operations["list_assets"]["parameters"]["query"]
  >["created_by_id"];
  sourceKind?: NonNullable<
    Operations["list_assets"]["parameters"]["query"]
  >["source_kind"];
  status?: NonNullable<
    Operations["list_assets"]["parameters"]["query"]
  >["status"];
  order?: NonNullable<
    Operations["list_assets"]["parameters"]["query"]
  >["order"];
};
type Options18 = { signal?: AbortSignal | undefined };
type Options19 = { signal?: AbortSignal | undefined };
type Options20 = { signal?: AbortSignal | undefined };
type Options21 = {
  signal?: AbortSignal | undefined;
  ifMatch: NonNullable<
    NonNullable<Operations["retire_asset"]["parameters"]["header"]>["If-Match"]
  >;
};
type Options22 = { signal?: AbortSignal | undefined };
type Options23 = { signal?: AbortSignal | undefined };
type Options24 = { signal?: AbortSignal | undefined };
type Options25 = { signal?: AbortSignal | undefined };
type Options26 = { signal?: AbortSignal | undefined };
type Options27 = { signal?: AbortSignal | undefined };
type Options28 = { signal?: AbortSignal | undefined };
type Options29 = { signal?: AbortSignal | undefined };
type Options30 = {
  signal?: AbortSignal | undefined;
  limit?: NonNullable<
    Operations["list_browser_providers"]["parameters"]["query"]
  >["limit"];
  cursor?: NonNullable<
    Operations["list_browser_providers"]["parameters"]["query"]
  >["cursor"];
};
type Options31 = { signal?: AbortSignal | undefined };
type Options32 = {
  signal?: AbortSignal | undefined;
  ifMatch: NonNullable<
    NonNullable<
      Operations["delete_browser_provider"]["parameters"]["header"]
    >["If-Match"]
  >;
};
type Options33 = { signal?: AbortSignal | undefined };
type Options34 = {
  signal?: AbortSignal | undefined;
  ifMatch: NonNullable<
    NonNullable<
      Operations["update_browser_provider"]["parameters"]["header"]
    >["If-Match"]
  >;
};
type Options35 = { signal?: AbortSignal | undefined };
type Options36 = {
  signal?: AbortSignal | undefined;
  limit?: NonNullable<
    Operations["list_browsers"]["parameters"]["query"]
  >["limit"];
  cursor?: NonNullable<
    Operations["list_browsers"]["parameters"]["query"]
  >["cursor"];
  appId?: NonNullable<
    Operations["list_browsers"]["parameters"]["query"]
  >["app_id"];
};
type Options37 = { signal?: AbortSignal | undefined };
type Options38 = { signal?: AbortSignal | undefined };
type Options39 = { signal?: AbortSignal | undefined };
type Options40 = { signal?: AbortSignal | undefined };
type Options41 = {
  signal?: AbortSignal | undefined;
  ifMatch: NonNullable<
    NonNullable<
      Operations["handback_browser"]["parameters"]["header"]
    >["If-Match"]
  >;
};
type Options42 = { signal?: AbortSignal | undefined };
type Options43 = {
  signal?: AbortSignal | undefined;
  ifMatch: NonNullable<
    NonNullable<
      Operations["release_browser"]["parameters"]["header"]
    >["If-Match"]
  >;
};
type Options44 = { signal?: AbortSignal | undefined };
type Options45 = {
  signal?: AbortSignal | undefined;
  ifMatch: NonNullable<
    NonNullable<Operations["stop_browser"]["parameters"]["header"]>["If-Match"]
  >;
};
type Options46 = {
  signal?: AbortSignal | undefined;
  ifMatch: NonNullable<
    NonNullable<
      Operations["takeover_browser"]["parameters"]["header"]
    >["If-Match"]
  >;
};
type Options47 = { signal?: AbortSignal | undefined };
type Options48 = {
  signal?: AbortSignal | undefined;
  scope?: NonNullable<
    Operations["list_budgets"]["parameters"]["query"]
  >["scope"];
  agentId?: NonNullable<
    Operations["list_budgets"]["parameters"]["query"]
  >["agent_id"];
  principalId?: NonNullable<
    Operations["list_budgets"]["parameters"]["query"]
  >["principal_id"];
  limit?: NonNullable<
    Operations["list_budgets"]["parameters"]["query"]
  >["limit"];
  cursor?: NonNullable<
    Operations["list_budgets"]["parameters"]["query"]
  >["cursor"];
};
type Options49 = { signal?: AbortSignal | undefined };
type Options50 = {
  signal?: AbortSignal | undefined;
  ifMatch: NonNullable<
    NonNullable<Operations["delete_budget"]["parameters"]["header"]>["If-Match"]
  >;
};
type Options51 = { signal?: AbortSignal | undefined };
type Options52 = {
  signal?: AbortSignal | undefined;
  ifMatch: NonNullable<
    NonNullable<Operations["update_budget"]["parameters"]["header"]>["If-Match"]
  >;
};
type Options53 = {
  signal?: AbortSignal | undefined;
  ifMatch: NonNullable<
    NonNullable<Operations["reset_budget"]["parameters"]["header"]>["If-Match"]
  >;
};
type Options54 = { signal?: AbortSignal | undefined };
type Options55 = { signal?: AbortSignal | undefined };
type Options56 = {
  signal?: AbortSignal | undefined;
  packageDigest?: NonNullable<
    Operations["read_builtin_skill_archive"]["parameters"]["query"]
  >["package_digest"];
};
type Options57 = { signal?: AbortSignal | undefined };
type Options58 = { signal?: AbortSignal | undefined };
type Options59 = { signal?: AbortSignal | undefined };
type Options60 = { signal?: AbortSignal | undefined };
type Options61 = { signal?: AbortSignal | undefined };
type Options62 = { signal?: AbortSignal | undefined };
type Options63 = { signal?: AbortSignal | undefined; deviceCredential: string };
type Options64 = { signal?: AbortSignal | undefined; deviceCredential: string };
type Options65 = { signal?: AbortSignal | undefined };
type Options66 = {
  signal?: AbortSignal | undefined;
  ifMatch: NonNullable<
    NonNullable<
      Operations["revoke_client_environment_credential"]["parameters"]["header"]
    >["If-Match"]
  >;
};
type Options67 = {
  signal?: AbortSignal | undefined;
  ifMatch: NonNullable<
    NonNullable<
      Operations["rotate_client_environment_credential"]["parameters"]["header"]
    >["If-Match"]
  >;
};
type Options68 = {
  signal?: AbortSignal | undefined;
  ifMatch: NonNullable<
    NonNullable<
      Operations["change_client_environment_status"]["parameters"]["header"]
    >["If-Match"]
  >;
};
type Options69 = {
  signal?: AbortSignal | undefined;
  limit?: NonNullable<
    Operations["list_cloudflare_deployments"]["parameters"]["query"]
  >["limit"];
  cursor?: NonNullable<
    Operations["list_cloudflare_deployments"]["parameters"]["query"]
  >["cursor"];
};
type Options70 = { signal?: AbortSignal | undefined };
type Options71 = { signal?: AbortSignal | undefined };
type Options72 = {
  signal?: AbortSignal | undefined;
  ifMatch: NonNullable<
    NonNullable<
      Operations["cancel_cloudflare_deployment_upgrade"]["parameters"]["header"]
    >["If-Match"]
  >;
};
type Options73 = {
  signal?: AbortSignal | undefined;
  ifMatch: NonNullable<
    NonNullable<
      Operations["retire_cloudflare_deployment"]["parameters"]["header"]
    >["If-Match"]
  >;
};
type Options74 = {
  signal?: AbortSignal | undefined;
  ifMatch: NonNullable<
    NonNullable<
      Operations["retry_cloudflare_deployment"]["parameters"]["header"]
    >["If-Match"]
  >;
};
type Options75 = {
  signal?: AbortSignal | undefined;
  ifMatch: NonNullable<
    NonNullable<
      Operations["upgrade_cloudflare_deployment"]["parameters"]["header"]
    >["If-Match"]
  >;
};
type Options76 = {
  signal?: AbortSignal | undefined;
  limit?: NonNullable<
    Operations["list_connections"]["parameters"]["query"]
  >["limit"];
  cursor?: NonNullable<
    Operations["list_connections"]["parameters"]["query"]
  >["cursor"];
  archiveView?: NonNullable<
    Operations["list_connections"]["parameters"]["query"]
  >["archive_view"];
};
type Options77 = { signal?: AbortSignal | undefined };
type Options78 = {
  signal?: AbortSignal | undefined;
  state: NonNullable<
    Operations["complete_authorization"]["parameters"]["query"]
  >["state"];
  code?: NonNullable<
    Operations["complete_authorization"]["parameters"]["query"]
  >["code"];
  error?: NonNullable<
    Operations["complete_authorization"]["parameters"]["query"]
  >["error"];
  iss?: NonNullable<
    Operations["complete_authorization"]["parameters"]["query"]
  >["iss"];
  sessionUri?: NonNullable<
    Operations["complete_authorization"]["parameters"]["query"]
  >["session_uri"];
};
type Options79 = { signal?: AbortSignal | undefined };
type Options80 = { signal?: AbortSignal | undefined };
type Options81 = {
  signal?: AbortSignal | undefined;
  ifMatch: NonNullable<
    NonNullable<
      Operations["update_connection"]["parameters"]["header"]
    >["If-Match"]
  >;
};
type Options82 = {
  signal?: AbortSignal | undefined;
  ifMatch: NonNullable<
    NonNullable<
      Operations["authorize_connection"]["parameters"]["header"]
    >["If-Match"]
  >;
};
type Options83 = {
  signal?: AbortSignal | undefined;
  ifMatch: NonNullable<
    NonNullable<
      Operations["revoke_connection"]["parameters"]["header"]
    >["If-Match"]
  >;
};
type Options84 = { signal?: AbortSignal | undefined };
type Options85 = { signal?: AbortSignal | undefined };
type Options86 = {
  signal?: AbortSignal | undefined;
  name: NonNullable<
    Operations["define_connection_tools"]["parameters"]["query"]
  >["name"];
  offset?: NonNullable<
    Operations["define_connection_tools"]["parameters"]["query"]
  >["offset"];
  limit?: NonNullable<
    Operations["define_connection_tools"]["parameters"]["query"]
  >["limit"];
  version?: NonNullable<
    Operations["define_connection_tools"]["parameters"]["query"]
  >["version"];
  query?: NonNullable<
    Operations["define_connection_tools"]["parameters"]["query"]
  >["query"];
};
type Options87 = {
  signal?: AbortSignal | undefined;
  query?: NonNullable<
    Operations["index_connection_tools"]["parameters"]["query"]
  >["query"];
  limit?: NonNullable<
    Operations["index_connection_tools"]["parameters"]["query"]
  >["limit"];
  cursor?: NonNullable<
    Operations["index_connection_tools"]["parameters"]["query"]
  >["cursor"];
};
type Options88 = { signal?: AbortSignal | undefined };
type Options89 = {
  signal?: AbortSignal | undefined;
  triggerId?: NonNullable<
    Operations["list_connector_events"]["parameters"]["query"]
  >["trigger_id"];
  limit?: NonNullable<
    Operations["list_connector_events"]["parameters"]["query"]
  >["limit"];
  cursor?: NonNullable<
    Operations["list_connector_events"]["parameters"]["query"]
  >["cursor"];
};
type Options90 = { signal?: AbortSignal | undefined };
type Options91 = {
  signal?: AbortSignal | undefined;
  ifMatch: NonNullable<
    NonNullable<
      Operations["retry_connector_event"]["parameters"]["header"]
    >["If-Match"]
  >;
};
type Options92 = {
  signal?: AbortSignal | undefined;
  limit?: NonNullable<
    Operations["list_connector_providers"]["parameters"]["query"]
  >["limit"];
  cursor?: NonNullable<
    Operations["list_connector_providers"]["parameters"]["query"]
  >["cursor"];
};
type Options93 = { signal?: AbortSignal | undefined };
type Options94 = {
  signal?: AbortSignal | undefined;
  ifMatch: NonNullable<
    NonNullable<
      Operations["delete_connector_provider"]["parameters"]["header"]
    >["If-Match"]
  >;
};
type Options95 = { signal?: AbortSignal | undefined };
type Options96 = {
  signal?: AbortSignal | undefined;
  ifMatch: NonNullable<
    NonNullable<
      Operations["update_connector_provider"]["parameters"]["header"]
    >["If-Match"]
  >;
};
type Options97 = {
  signal?: AbortSignal | undefined;
  query?: NonNullable<
    Operations["list_connector_apps"]["parameters"]["query"]
  >["query"];
  limit?: NonNullable<
    Operations["list_connector_apps"]["parameters"]["query"]
  >["limit"];
  cursor?: NonNullable<
    Operations["list_connector_apps"]["parameters"]["query"]
  >["cursor"];
  refresh?: NonNullable<
    Operations["list_connector_apps"]["parameters"]["query"]
  >["refresh"];
};
type Options98 = { signal?: AbortSignal | undefined };
type Options99 = { signal?: AbortSignal | undefined };
type Options100 = {
  signal?: AbortSignal | undefined;
  name: NonNullable<
    Operations["define_connector_actions"]["parameters"]["query"]
  >["name"];
  offset?: NonNullable<
    Operations["define_connector_actions"]["parameters"]["query"]
  >["offset"];
  limit?: NonNullable<
    Operations["define_connector_actions"]["parameters"]["query"]
  >["limit"];
  version?: NonNullable<
    Operations["define_connector_actions"]["parameters"]["query"]
  >["version"];
  query?: NonNullable<
    Operations["define_connector_actions"]["parameters"]["query"]
  >["query"];
};
type Options101 = {
  signal?: AbortSignal | undefined;
  query?: NonNullable<
    Operations["index_connector_actions"]["parameters"]["query"]
  >["query"];
  limit?: NonNullable<
    Operations["index_connector_actions"]["parameters"]["query"]
  >["limit"];
  cursor?: NonNullable<
    Operations["index_connector_actions"]["parameters"]["query"]
  >["cursor"];
};
type Options102 = {
  signal?: AbortSignal | undefined;
  refresh?: NonNullable<
    Operations["list_connector_event_types"]["parameters"]["query"]
  >["refresh"];
};
type Options103 = { signal?: AbortSignal | undefined };
type Options104 = {
  signal?: AbortSignal | undefined;
  ifMatch: NonNullable<
    NonNullable<
      Operations["delete_connector_event_webhook"]["parameters"]["header"]
    >["If-Match"]
  >;
};
type Options105 = { signal?: AbortSignal | undefined };
type Options106 = {
  signal?: AbortSignal | undefined;
  rotate?: NonNullable<
    Operations["configure_connector_event_webhook"]["parameters"]["query"]
  >["rotate"];
  ifMatch: NonNullable<
    NonNullable<
      Operations["configure_connector_event_webhook"]["parameters"]["header"]
    >["If-Match"]
  >;
};
type Options107 = { signal?: AbortSignal | undefined };
type Options108 = {
  signal?: AbortSignal | undefined;
  connectionId?: NonNullable<
    Operations["list_connector_triggers"]["parameters"]["query"]
  >["connection_id"];
  limit?: NonNullable<
    Operations["list_connector_triggers"]["parameters"]["query"]
  >["limit"];
  cursor?: NonNullable<
    Operations["list_connector_triggers"]["parameters"]["query"]
  >["cursor"];
};
type Options109 = {
  signal?: AbortSignal | undefined;
  idempotencyKey: NonNullable<
    NonNullable<
      Operations["create_connector_trigger"]["parameters"]["header"]
    >["Idempotency-Key"]
  >;
};
type Options110 = { signal?: AbortSignal | undefined };
type Options111 = {
  signal?: AbortSignal | undefined;
  ifMatch: NonNullable<
    NonNullable<
      Operations["update_connector_trigger"]["parameters"]["header"]
    >["If-Match"]
  >;
};
type Options112 = {
  signal?: AbortSignal | undefined;
  ifMatch: NonNullable<
    NonNullable<
      Operations["enable_connector_trigger"]["parameters"]["header"]
    >["If-Match"]
  >;
};
type Options113 = {
  signal?: AbortSignal | undefined;
  ifMatch: NonNullable<
    NonNullable<
      Operations["pause_connector_trigger"]["parameters"]["header"]
    >["If-Match"]
  >;
};
type Options114 = {
  signal?: AbortSignal | undefined;
  ifMatch: NonNullable<
    NonNullable<
      Operations["reconcile_connector_trigger"]["parameters"]["header"]
    >["If-Match"]
  >;
};
type Options115 = {
  signal?: AbortSignal | undefined;
  ifMatch: NonNullable<
    NonNullable<
      Operations["retire_connector_trigger"]["parameters"]["header"]
    >["If-Match"]
  >;
};
type Options116 = {
  signal?: AbortSignal | undefined;
  limit?: NonNullable<
    Operations["list_devices"]["parameters"]["query"]
  >["limit"];
  cursor?: NonNullable<
    Operations["list_devices"]["parameters"]["query"]
  >["cursor"];
};
type Options117 = { signal?: AbortSignal | undefined };
type Options118 = {
  signal?: AbortSignal | undefined;
  ifMatch: NonNullable<
    NonNullable<Operations["delete_device"]["parameters"]["header"]>["If-Match"]
  >;
};
type Options119 = { signal?: AbortSignal | undefined };
type Options120 = {
  signal?: AbortSignal | undefined;
  ifMatch: NonNullable<
    NonNullable<Operations["update_device"]["parameters"]["header"]>["If-Match"]
  >;
};
type Options121 = { signal?: AbortSignal | undefined };
type Options122 = {
  signal?: AbortSignal | undefined;
  ifMatch: NonNullable<
    NonNullable<
      Operations["rotate_device_credential"]["parameters"]["header"]
    >["If-Match"]
  >;
};
type Options123 = {
  signal?: AbortSignal | undefined;
  limit?: NonNullable<
    Operations["list_egress_credentials"]["parameters"]["query"]
  >["limit"];
  cursor?: NonNullable<
    Operations["list_egress_credentials"]["parameters"]["query"]
  >["cursor"];
  appId?: NonNullable<
    Operations["list_egress_credentials"]["parameters"]["query"]
  >["app_id"];
};
type Options124 = { signal?: AbortSignal | undefined };
type Options125 = { signal?: AbortSignal | undefined };
type Options126 = {
  signal?: AbortSignal | undefined;
  ifMatch: NonNullable<
    NonNullable<
      Operations["update_egress_credential"]["parameters"]["header"]
    >["If-Match"]
  >;
};
type Options127 = { signal?: AbortSignal | undefined };
type Options128 = {
  signal?: AbortSignal | undefined;
  ifMatch: NonNullable<
    NonNullable<
      Operations["revoke_egress_credential"]["parameters"]["header"]
    >["If-Match"]
  >;
};
type Options129 = {
  signal?: AbortSignal | undefined;
  limit?: NonNullable<
    Operations["list_credential_sessions"]["parameters"]["query"]
  >["limit"];
  cursor?: NonNullable<
    Operations["list_credential_sessions"]["parameters"]["query"]
  >["cursor"];
};
type Options130 = { signal?: AbortSignal | undefined };
type Options131 = {
  signal?: AbortSignal | undefined;
  ifMatch: NonNullable<
    NonNullable<
      Operations["rotate_egress_credential"]["parameters"]["header"]
    >["If-Match"]
  >;
};
type Options132 = { signal?: AbortSignal | undefined };
type Options133 = {
  signal?: AbortSignal | undefined;
  limit?: NonNullable<
    Operations["list_environment_providers"]["parameters"]["query"]
  >["limit"];
  cursor?: NonNullable<
    Operations["list_environment_providers"]["parameters"]["query"]
  >["cursor"];
};
type Options134 = { signal?: AbortSignal | undefined };
type Options135 = {
  signal?: AbortSignal | undefined;
  ifMatch: NonNullable<
    NonNullable<
      Operations["delete_environment_provider"]["parameters"]["header"]
    >["If-Match"]
  >;
};
type Options136 = { signal?: AbortSignal | undefined };
type Options137 = {
  signal?: AbortSignal | undefined;
  ifMatch: NonNullable<
    NonNullable<
      Operations["update_environment_provider"]["parameters"]["header"]
    >["If-Match"]
  >;
};
type Options138 = { signal?: AbortSignal | undefined };
type Options139 = { signal?: AbortSignal | undefined };
type Options140 = {
  signal?: AbortSignal | undefined;
  label?: NonNullable<
    Operations["list_environment_templates"]["parameters"]["query"]
  >["label"];
  limit?: NonNullable<
    Operations["list_environment_templates"]["parameters"]["query"]
  >["limit"];
  cursor?: NonNullable<
    Operations["list_environment_templates"]["parameters"]["query"]
  >["cursor"];
};
type Options141 = { signal?: AbortSignal | undefined };
type Options142 = { signal?: AbortSignal | undefined };
type Options143 = {
  signal?: AbortSignal | undefined;
  ifMatch: NonNullable<
    NonNullable<
      Operations["update_environment_template"]["parameters"]["header"]
    >["If-Match"]
  >;
};
type Options144 = { signal?: AbortSignal | undefined };
type Options145 = {
  signal?: AbortSignal | undefined;
  status?: NonNullable<
    Operations["list_environments"]["parameters"]["query"]
  >["status"];
  appId?: NonNullable<
    Operations["list_environments"]["parameters"]["query"]
  >["app_id"];
  limit?: NonNullable<
    Operations["list_environments"]["parameters"]["query"]
  >["limit"];
  cursor?: NonNullable<
    Operations["list_environments"]["parameters"]["query"]
  >["cursor"];
};
type Options146 = { signal?: AbortSignal | undefined };
type Options147 = {
  signal?: AbortSignal | undefined;
  ifMatch: NonNullable<
    NonNullable<
      Operations["delete_environment"]["parameters"]["header"]
    >["If-Match"]
  >;
};
type Options148 = { signal?: AbortSignal | undefined };
type Options149 = {
  signal?: AbortSignal | undefined;
  ifMatch: NonNullable<
    NonNullable<
      Operations["update_environment"]["parameters"]["header"]
    >["If-Match"]
  >;
};
type Options150 = { signal?: AbortSignal | undefined };
type Options151 = { signal?: AbortSignal | undefined };
type Options152 = {
  signal?: AbortSignal | undefined;
  limit?: NonNullable<
    Operations["list_environment_credential_sessions"]["parameters"]["query"]
  >["limit"];
  cursor?: NonNullable<
    Operations["list_environment_credential_sessions"]["parameters"]["query"]
  >["cursor"];
};
type Options153 = {
  signal?: AbortSignal | undefined;
  ifMatch: NonNullable<
    NonNullable<
      Operations["set_environment_debug_hold"]["parameters"]["header"]
    >["If-Match"]
  >;
};
type Options154 = { signal?: AbortSignal | undefined };
type Options155 = {
  signal?: AbortSignal | undefined;
  ifMatch: NonNullable<
    NonNullable<
      Operations["return_desktop_control"]["parameters"]["header"]
    >["If-Match"]
  >;
};
type Options156 = { signal?: AbortSignal | undefined };
type Options157 = {
  signal?: AbortSignal | undefined;
  ifMatch: NonNullable<
    NonNullable<
      Operations["take_over_desktop"]["parameters"]["header"]
    >["If-Match"]
  >;
};
type Options158 = { signal?: AbortSignal | undefined };
type Options159 = { signal?: AbortSignal | undefined };
type Options160 = { signal?: AbortSignal | undefined };
type Options161 = { signal?: AbortSignal | undefined };
type Options162 = {
  signal?: AbortSignal | undefined;
  container?: NonNullable<
    Operations["get_kubernetes_environment_logs"]["parameters"]["query"]
  >["container"];
  previous?: NonNullable<
    Operations["get_kubernetes_environment_logs"]["parameters"]["query"]
  >["previous"];
  tailLines?: NonNullable<
    Operations["get_kubernetes_environment_logs"]["parameters"]["query"]
  >["tail_lines"];
};
type Options163 = {
  signal?: AbortSignal | undefined;
  ifMatch: NonNullable<
    NonNullable<
      Operations["select_metrics_source"]["parameters"]["header"]
    >["If-Match"]
  >;
};
type Options164 = { signal?: AbortSignal | undefined };
type Options165 = { signal?: AbortSignal | undefined };
type Options166 = {
  signal?: AbortSignal | undefined;
  ifMatch: NonNullable<
    NonNullable<
      Operations["retry_environment_creation"]["parameters"]["header"]
    >["If-Match"]
  >;
};
type Options167 = {
  signal?: AbortSignal | undefined;
  ifMatch: NonNullable<
    NonNullable<
      Operations["start_environment"]["parameters"]["header"]
    >["If-Match"]
  >;
};
type Options168 = {
  signal?: AbortSignal | undefined;
  ifMatch: NonNullable<
    NonNullable<
      Operations["stop_environment"]["parameters"]["header"]
    >["If-Match"]
  >;
};
type Options169 = { signal?: AbortSignal | undefined };
type Options170 = {
  signal?: AbortSignal | undefined;
  limit?: NonNullable<
    Operations["list_finding_analyses"]["parameters"]["query"]
  >["limit"];
  cursor?: NonNullable<
    Operations["list_finding_analyses"]["parameters"]["query"]
  >["cursor"];
};
type Options171 = {
  signal?: AbortSignal | undefined;
  idempotencyKey: NonNullable<
    NonNullable<
      Operations["start_analysis"]["parameters"]["header"]
    >["Idempotency-Key"]
  >;
};
type Options172 = { signal?: AbortSignal | undefined };
type Options173 = { signal?: AbortSignal | undefined };
type Options174 = {
  signal?: AbortSignal | undefined;
  ifMatch: NonNullable<
    NonNullable<
      Operations["configure_finding_automation"]["parameters"]["header"]
    >["If-Match"]
  >;
};
type Options175 = {
  signal?: AbortSignal | undefined;
  idempotencyKey: NonNullable<
    NonNullable<
      Operations["run_finding_automation"]["parameters"]["header"]
    >["Idempotency-Key"]
  >;
};
type Options176 = { signal?: AbortSignal | undefined };
type Options177 = {
  signal?: AbortSignal | undefined;
  agentId?: NonNullable<
    Operations["list_findings"]["parameters"]["query"]
  >["agent_id"];
  category?: NonNullable<
    Operations["list_findings"]["parameters"]["query"]
  >["category"];
  severity?: NonNullable<
    Operations["list_findings"]["parameters"]["query"]
  >["severity"];
  assessment?: NonNullable<
    Operations["list_findings"]["parameters"]["query"]
  >["assessment"];
  closed?: NonNullable<
    Operations["list_findings"]["parameters"]["query"]
  >["closed"];
  limit?: NonNullable<
    Operations["list_findings"]["parameters"]["query"]
  >["limit"];
  cursor?: NonNullable<
    Operations["list_findings"]["parameters"]["query"]
  >["cursor"];
};
type Options178 = { signal?: AbortSignal | undefined };
type Options179 = { signal?: AbortSignal | undefined };
type Options180 = {
  signal?: AbortSignal | undefined;
  ifMatch: NonNullable<
    NonNullable<
      Operations["update_finding"]["parameters"]["header"]
    >["If-Match"]
  >;
};
type Options181 = {
  signal?: AbortSignal | undefined;
  limit?: NonNullable<
    Operations["list_finding_recurrences"]["parameters"]["query"]
  >["limit"];
  cursor?: NonNullable<
    Operations["list_finding_recurrences"]["parameters"]["query"]
  >["cursor"];
};
type Options182 = { signal?: AbortSignal | undefined };
type Options183 = { signal?: AbortSignal | undefined };
type Options184 = { signal?: AbortSignal | undefined };
type Options185 = {
  signal?: AbortSignal | undefined;
  query?: NonNullable<
    Operations["list_mcp_servers"]["parameters"]["query"]
  >["query"];
  limit?: NonNullable<
    Operations["list_mcp_servers"]["parameters"]["query"]
  >["limit"];
  cursor?: NonNullable<
    Operations["list_mcp_servers"]["parameters"]["query"]
  >["cursor"];
};
type Options186 = { signal?: AbortSignal | undefined };
type Options187 = {
  signal?: AbortSignal | undefined;
  ifMatch: NonNullable<
    NonNullable<
      Operations["replace_media_defaults"]["parameters"]["header"]
    >["If-Match"]
  >;
};
type Options188 = {
  signal?: AbortSignal | undefined;
  label?: NonNullable<
    Operations["list_memories"]["parameters"]["query"]
  >["label"];
  kind?: NonNullable<
    Operations["list_memories"]["parameters"]["query"]
  >["kind"];
  type?: NonNullable<
    Operations["list_memories"]["parameters"]["query"]
  >["type"];
  limit?: NonNullable<
    Operations["list_memories"]["parameters"]["query"]
  >["limit"];
  cursor?: NonNullable<
    Operations["list_memories"]["parameters"]["query"]
  >["cursor"];
};
type Options189 = { signal?: AbortSignal | undefined };
type Options190 = { signal?: AbortSignal | undefined };
type Options191 = {
  signal?: AbortSignal | undefined;
  ifMatch: NonNullable<
    NonNullable<Operations["delete_memory"]["parameters"]["header"]>["If-Match"]
  >;
};
type Options192 = { signal?: AbortSignal | undefined };
type Options193 = {
  signal?: AbortSignal | undefined;
  ifMatch: NonNullable<
    NonNullable<Operations["update_memory"]["parameters"]["header"]>["If-Match"]
  >;
};
type Options194 = {
  signal?: AbortSignal | undefined;
  prefix?: NonNullable<
    Operations["list_files"]["parameters"]["query"]
  >["prefix"];
  limit?: NonNullable<Operations["list_files"]["parameters"]["query"]>["limit"];
  cursor?: NonNullable<
    Operations["list_files"]["parameters"]["query"]
  >["cursor"];
};
type Options195 = { signal?: AbortSignal | undefined };
type Options196 = {
  signal?: AbortSignal | undefined;
  ifMatch: NonNullable<
    NonNullable<Operations["move_file"]["parameters"]["header"]>["If-Match"]
  >;
};
type Options197 = {
  signal?: AbortSignal | undefined;
  ifMatch: NonNullable<
    NonNullable<Operations["delete_file"]["parameters"]["header"]>["If-Match"]
  >;
};
type Options198 = { signal?: AbortSignal | undefined };
type Options199 = {
  signal?: AbortSignal | undefined;
  ifMatch: NonNullable<
    NonNullable<Operations["replace_file"]["parameters"]["header"]>["If-Match"]
  >;
};
type Options200 = { signal?: AbortSignal | undefined };
type Options201 = {
  signal?: AbortSignal | undefined;
  ifMatch: NonNullable<
    NonNullable<
      Operations["update_memory_automation"]["parameters"]["header"]
    >["If-Match"]
  >;
};
type Options202 = {
  signal?: AbortSignal | undefined;
  limit?: NonNullable<
    Operations["list_records"]["parameters"]["query"]
  >["limit"];
  cursor?: NonNullable<
    Operations["list_records"]["parameters"]["query"]
  >["cursor"];
};
type Options203 = { signal?: AbortSignal | undefined };
type Options204 = { signal?: AbortSignal | undefined };
type Options205 = { signal?: AbortSignal | undefined };
type Options206 = { signal?: AbortSignal | undefined };
type Options207 = {
  signal?: AbortSignal | undefined;
  path: NonNullable<Operations["purge_history"]["parameters"]["query"]>["path"];
};
type Options208 = {
  signal?: AbortSignal | undefined;
  path?: NonNullable<
    Operations["list_memory_revisions"]["parameters"]["query"]
  >["path"];
  runId?: NonNullable<
    Operations["list_memory_revisions"]["parameters"]["query"]
  >["run_id"];
  limit?: NonNullable<
    Operations["list_memory_revisions"]["parameters"]["query"]
  >["limit"];
  cursor?: NonNullable<
    Operations["list_memory_revisions"]["parameters"]["query"]
  >["cursor"];
};
type Options209 = { signal?: AbortSignal | undefined };
type Options210 = {
  signal?: AbortSignal | undefined;
  ifMatch?: NonNullable<
    Operations["restore_memory_revision"]["parameters"]["header"]
  >["If-Match"];
};
type Options211 = {
  signal?: AbortSignal | undefined;
  limit?: NonNullable<
    Operations["list_memory_organizations"]["parameters"]["query"]
  >["limit"];
  cursor?: NonNullable<
    Operations["list_memory_organizations"]["parameters"]["query"]
  >["cursor"];
};
type Options212 = { signal?: AbortSignal | undefined };
type Options213 = { signal?: AbortSignal | undefined };
type Options214 = { signal?: AbortSignal | undefined };
type Options215 = { signal?: AbortSignal | undefined };
type Options216 = {
  signal?: AbortSignal | undefined;
  path: NonNullable<
    Operations["get_organization_candidate_diff"]["parameters"]["query"]
  >["path"];
};
type Options217 = { signal?: AbortSignal | undefined };
type Options218 = {
  signal?: AbortSignal | undefined;
  path: NonNullable<
    Operations["get_organization_candidate_file"]["parameters"]["query"]
  >["path"];
  candidateSeq: NonNullable<
    Operations["get_organization_candidate_file"]["parameters"]["query"]
  >["candidate_seq"];
};
type Options219 = {
  signal?: AbortSignal | undefined;
  candidateSeq: NonNullable<
    Operations["get_organization_candidate_replacement"]["parameters"]["query"]
  >["candidate_seq"];
  targetSeq: NonNullable<
    Operations["get_organization_candidate_replacement"]["parameters"]["query"]
  >["target_seq"];
};
type Options220 = {
  signal?: AbortSignal | undefined;
  limit?: NonNullable<
    Operations["list_memory_providers"]["parameters"]["query"]
  >["limit"];
  cursor?: NonNullable<
    Operations["list_memory_providers"]["parameters"]["query"]
  >["cursor"];
};
type Options221 = { signal?: AbortSignal | undefined };
type Options222 = {
  signal?: AbortSignal | undefined;
  ifMatch: NonNullable<
    NonNullable<
      Operations["delete_memory_provider"]["parameters"]["header"]
    >["If-Match"]
  >;
};
type Options223 = { signal?: AbortSignal | undefined };
type Options224 = {
  signal?: AbortSignal | undefined;
  ifMatch: NonNullable<
    NonNullable<
      Operations["update_memory_provider"]["parameters"]["header"]
    >["If-Match"]
  >;
};
type Options225 = { signal?: AbortSignal | undefined };
type Options226 = {
  signal?: AbortSignal | undefined;
  label?: NonNullable<
    Operations["list_spaces"]["parameters"]["query"]
  >["label"];
  enabled?: NonNullable<
    Operations["list_spaces"]["parameters"]["query"]
  >["enabled"];
  appId?: NonNullable<
    Operations["list_spaces"]["parameters"]["query"]
  >["app_id"];
  limit?: NonNullable<
    Operations["list_spaces"]["parameters"]["query"]
  >["limit"];
  cursor?: NonNullable<
    Operations["list_spaces"]["parameters"]["query"]
  >["cursor"];
};
type Options227 = { signal?: AbortSignal | undefined };
type Options228 = {
  signal?: AbortSignal | undefined;
  ifMatch: NonNullable<
    NonNullable<Operations["delete_space"]["parameters"]["header"]>["If-Match"]
  >;
};
type Options229 = { signal?: AbortSignal | undefined };
type Options230 = {
  signal?: AbortSignal | undefined;
  ifMatch: NonNullable<
    NonNullable<Operations["update_space"]["parameters"]["header"]>["If-Match"]
  >;
};
type Options231 = { signal?: AbortSignal | undefined };
type Options232 = {
  signal?: AbortSignal | undefined;
  limit?: NonNullable<
    Operations["list_space_organizations"]["parameters"]["query"]
  >["limit"];
  cursor?: NonNullable<
    Operations["list_space_organizations"]["parameters"]["query"]
  >["cursor"];
};
type Options233 = { signal?: AbortSignal | undefined };
type Options234 = {
  signal?: AbortSignal | undefined;
  limit?: NonNullable<
    Operations["list_space_sessions"]["parameters"]["query"]
  >["limit"];
  cursor?: NonNullable<
    Operations["list_space_sessions"]["parameters"]["query"]
  >["cursor"];
};
type Options235 = {
  signal?: AbortSignal | undefined;
  limit?: NonNullable<
    Operations["list_dashboards"]["parameters"]["query"]
  >["limit"];
  cursor?: NonNullable<
    Operations["list_dashboards"]["parameters"]["query"]
  >["cursor"];
};
type Options236 = { signal?: AbortSignal | undefined };
type Options237 = { signal?: AbortSignal | undefined };
type Options238 = {
  signal?: AbortSignal | undefined;
  ifMatch: NonNullable<
    NonNullable<
      Operations["delete_dashboard"]["parameters"]["header"]
    >["If-Match"]
  >;
};
type Options239 = { signal?: AbortSignal | undefined };
type Options240 = {
  signal?: AbortSignal | undefined;
  ifMatch: NonNullable<
    NonNullable<
      Operations["update_dashboard"]["parameters"]["header"]
    >["If-Match"]
  >;
};
type Options241 = {
  signal?: AbortSignal | undefined;
  limit?: NonNullable<
    Operations["list_metrics_data_sources"]["parameters"]["query"]
  >["limit"];
  cursor?: NonNullable<
    Operations["list_metrics_data_sources"]["parameters"]["query"]
  >["cursor"];
};
type Options242 = { signal?: AbortSignal | undefined };
type Options243 = { signal?: AbortSignal | undefined };
type Options244 = { signal?: AbortSignal | undefined };
type Options245 = {
  signal?: AbortSignal | undefined;
  ifMatch: NonNullable<
    NonNullable<
      Operations["delete_metrics_data_source"]["parameters"]["header"]
    >["If-Match"]
  >;
};
type Options246 = { signal?: AbortSignal | undefined };
type Options247 = {
  signal?: AbortSignal | undefined;
  ifMatch: NonNullable<
    NonNullable<
      Operations["update_metrics_data_source"]["parameters"]["header"]
    >["If-Match"]
  >;
};
type Options248 = { signal?: AbortSignal | undefined };
type Options249 = {
  signal?: AbortSignal | undefined;
  provider?: NonNullable<
    Operations["get_model_catalog"]["parameters"]["query"]
  >["provider"];
  model?: NonNullable<
    Operations["get_model_catalog"]["parameters"]["query"]
  >["model"];
  view?: NonNullable<
    Operations["get_model_catalog"]["parameters"]["query"]
  >["view"];
  query?: NonNullable<
    Operations["get_model_catalog"]["parameters"]["query"]
  >["query"];
  capability?: NonNullable<
    Operations["get_model_catalog"]["parameters"]["query"]
  >["capability"];
  limit?: NonNullable<
    Operations["get_model_catalog"]["parameters"]["query"]
  >["limit"];
  cursor?: NonNullable<
    Operations["get_model_catalog"]["parameters"]["query"]
  >["cursor"];
  section?: NonNullable<
    Operations["get_model_catalog"]["parameters"]["query"]
  >["section"];
  offset?: NonNullable<
    Operations["get_model_catalog"]["parameters"]["query"]
  >["offset"];
  textLimit?: NonNullable<
    Operations["get_model_catalog"]["parameters"]["query"]
  >["text_limit"];
  version?: NonNullable<
    Operations["get_model_catalog"]["parameters"]["query"]
  >["version"];
};
type Options250 = {
  signal?: AbortSignal | undefined;
  limit?: NonNullable<
    Operations["list_model_providers"]["parameters"]["query"]
  >["limit"];
  cursor?: NonNullable<
    Operations["list_model_providers"]["parameters"]["query"]
  >["cursor"];
};
type Options251 = { signal?: AbortSignal | undefined };
type Options252 = {
  signal?: AbortSignal | undefined;
  ifMatch: NonNullable<
    NonNullable<
      Operations["delete_model_provider"]["parameters"]["header"]
    >["If-Match"]
  >;
};
type Options253 = { signal?: AbortSignal | undefined };
type Options254 = {
  signal?: AbortSignal | undefined;
  ifMatch: NonNullable<
    NonNullable<
      Operations["update_model_provider"]["parameters"]["header"]
    >["If-Match"]
  >;
};
type Options255 = { signal?: AbortSignal | undefined };
type Options256 = { signal?: AbortSignal | undefined };
type Options257 = { signal?: AbortSignal | undefined };
type Options258 = { signal?: AbortSignal | undefined };
type Options259 = {
  signal?: AbortSignal | undefined;
  modelName: NonNullable<
    Operations["preview_model_catalog_pricing"]["parameters"]["query"]
  >["model_name"];
  modelApi?: NonNullable<
    Operations["preview_model_catalog_pricing"]["parameters"]["query"]
  >["model_api"];
};
type Options260 = { signal?: AbortSignal | undefined };
type Options261 = { signal?: AbortSignal | undefined };
type Options262 = {
  signal?: AbortSignal | undefined;
  limit?: NonNullable<
    Operations["list_models"]["parameters"]["query"]
  >["limit"];
  cursor?: NonNullable<
    Operations["list_models"]["parameters"]["query"]
  >["cursor"];
  includePricingStatus?: NonNullable<
    Operations["list_models"]["parameters"]["query"]
  >["include_pricing_status"];
};
type Options263 = { signal?: AbortSignal | undefined };
type Options264 = { signal?: AbortSignal | undefined };
type Options265 = {
  signal?: AbortSignal | undefined;
  ifMatch: NonNullable<
    NonNullable<Operations["update_model"]["parameters"]["header"]>["If-Match"]
  >;
};
type Options266 = { signal?: AbortSignal | undefined };
type Options267 = { signal?: AbortSignal | undefined };
type Options268 = {
  signal?: AbortSignal | undefined;
  limit?: NonNullable<
    Operations["list_organizations"]["parameters"]["query"]
  >["limit"];
  cursor?: NonNullable<
    Operations["list_organizations"]["parameters"]["query"]
  >["cursor"];
};
type Options269 = { signal?: AbortSignal | undefined };
type Options270 = {
  signal?: AbortSignal | undefined;
  ifMatch: NonNullable<
    NonNullable<
      Operations["update_organization"]["parameters"]["header"]
    >["If-Match"]
  >;
};
type Options271 = { signal?: AbortSignal | undefined };
type Options272 = {
  signal?: AbortSignal | undefined;
  ifMatch: NonNullable<
    NonNullable<
      Operations["update_app_plugin_defaults"]["parameters"]["header"]
    >["If-Match"]
  >;
};
type Options273 = {
  signal?: AbortSignal | undefined;
  ifMatch: NonNullable<
    NonNullable<
      Operations["update_app_plugin"]["parameters"]["header"]
    >["If-Match"]
  >;
};
type Options274 = {
  signal?: AbortSignal | undefined;
  limit?: NonNullable<
    Operations["list_organization_audit_events"]["parameters"]["query"]
  >["limit"];
  cursor?: NonNullable<
    Operations["list_organization_audit_events"]["parameters"]["query"]
  >["cursor"];
};
type Options275 = {
  signal?: AbortSignal | undefined;
  limit?: NonNullable<
    Operations["list_organization_grants"]["parameters"]["query"]
  >["limit"];
  cursor?: NonNullable<
    Operations["list_organization_grants"]["parameters"]["query"]
  >["cursor"];
};
type Options276 = { signal?: AbortSignal | undefined };
type Options277 = { signal?: AbortSignal | undefined };
type Options278 = { signal?: AbortSignal | undefined };
type Options279 = {
  signal?: AbortSignal | undefined;
  ifMatch: NonNullable<
    NonNullable<
      Operations["delete_organization_icon"]["parameters"]["header"]
    >["If-Match"]
  >;
};
type Options280 = { signal?: AbortSignal | undefined };
type Options281 = {
  signal?: AbortSignal | undefined;
  ifMatch: NonNullable<
    NonNullable<
      Operations["put_organization_icon"]["parameters"]["header"]
    >["If-Match"]
  >;
  contentType: "image/jpeg" | "image/png" | "image/webp";
};
type Options282 = {
  signal?: AbortSignal | undefined;
  limit?: NonNullable<
    Operations["list_organization_invitations"]["parameters"]["query"]
  >["limit"];
  cursor?: NonNullable<
    Operations["list_organization_invitations"]["parameters"]["query"]
  >["cursor"];
};
type Options283 = { signal?: AbortSignal | undefined };
type Options284 = {
  signal?: AbortSignal | undefined;
  ifMatch: NonNullable<
    NonNullable<
      Operations["resend_organization_invitation"]["parameters"]["header"]
    >["If-Match"]
  >;
};
type Options285 = {
  signal?: AbortSignal | undefined;
  ifMatch: NonNullable<
    NonNullable<
      Operations["revoke_organization_invitation"]["parameters"]["header"]
    >["If-Match"]
  >;
};
type Options286 = {
  signal?: AbortSignal | undefined;
  limit?: NonNullable<
    Operations["list_organization_invite_links"]["parameters"]["query"]
  >["limit"];
  cursor?: NonNullable<
    Operations["list_organization_invite_links"]["parameters"]["query"]
  >["cursor"];
};
type Options287 = { signal?: AbortSignal | undefined };
type Options288 = {
  signal?: AbortSignal | undefined;
  ifMatch: NonNullable<
    NonNullable<
      Operations["revoke_organization_invite_link"]["parameters"]["header"]
    >["If-Match"]
  >;
};
type Options289 = {
  signal?: AbortSignal | undefined;
  kind?: NonNullable<Operations["list_members"]["parameters"]["query"]>["kind"];
  limit?: NonNullable<
    Operations["list_members"]["parameters"]["query"]
  >["limit"];
  cursor?: NonNullable<
    Operations["list_members"]["parameters"]["query"]
  >["cursor"];
};
type Options290 = { signal?: AbortSignal | undefined };
type Options291 = { signal?: AbortSignal | undefined };
type Options292 = {
  signal?: AbortSignal | undefined;
  limit?: NonNullable<
    Operations["list_organization_workspaces"]["parameters"]["query"]
  >["limit"];
  cursor?: NonNullable<
    Operations["list_organization_workspaces"]["parameters"]["query"]
  >["cursor"];
};
type Options293 = { signal?: AbortSignal | undefined };
type Options294 = { signal?: AbortSignal | undefined };
type Options295 = { signal?: AbortSignal | undefined };
type Options296 = {
  signal?: AbortSignal | undefined;
  agentId: NonNullable<
    Operations["realtime_availability"]["parameters"]["query"]
  >["agent_id"];
  agentRevisionId?: NonNullable<
    Operations["realtime_availability"]["parameters"]["query"]
  >["agent_revision_id"];
  threadId?: NonNullable<
    Operations["realtime_availability"]["parameters"]["query"]
  >["thread_id"];
  forkRunId?: NonNullable<
    Operations["realtime_availability"]["parameters"]["query"]
  >["fork_run_id"];
  model?: NonNullable<
    Operations["realtime_availability"]["parameters"]["query"]
  >["model"];
};
type Options297 = { signal?: AbortSignal | undefined };
type Options298 = {
  signal?: AbortSignal | undefined;
  textQuery?: NonNullable<
    Operations["list_runs"]["parameters"]["query"]
  >["text_query"];
  agentId?: NonNullable<
    Operations["list_runs"]["parameters"]["query"]
  >["agent_id"];
  sessionId?: NonNullable<
    Operations["list_runs"]["parameters"]["query"]
  >["session_id"];
  threadId?: NonNullable<
    Operations["list_runs"]["parameters"]["query"]
  >["thread_id"];
  principalId?: NonNullable<
    Operations["list_runs"]["parameters"]["query"]
  >["principal_id"];
  status?: NonNullable<
    Operations["list_runs"]["parameters"]["query"]
  >["status"];
  createdAfter?: NonNullable<
    Operations["list_runs"]["parameters"]["query"]
  >["created_after"];
  createdBefore?: NonNullable<
    Operations["list_runs"]["parameters"]["query"]
  >["created_before"];
  sealedAfter?: NonNullable<
    Operations["list_runs"]["parameters"]["query"]
  >["sealed_after"];
  sealedBefore?: NonNullable<
    Operations["list_runs"]["parameters"]["query"]
  >["sealed_before"];
  agentRevisionId?: NonNullable<
    Operations["list_runs"]["parameters"]["query"]
  >["agent_revision_id"];
  limit?: NonNullable<Operations["list_runs"]["parameters"]["query"]>["limit"];
  cursor?: NonNullable<
    Operations["list_runs"]["parameters"]["query"]
  >["cursor"];
};
type Options299 = {
  signal?: AbortSignal | undefined;
  sealedAfter: NonNullable<
    Operations["summarize_runs"]["parameters"]["query"]
  >["sealed_after"];
  sealedBefore?: NonNullable<
    Operations["summarize_runs"]["parameters"]["query"]
  >["sealed_before"];
  agentId?: NonNullable<
    Operations["summarize_runs"]["parameters"]["query"]
  >["agent_id"];
  agentRevisionId?: NonNullable<
    Operations["summarize_runs"]["parameters"]["query"]
  >["agent_revision_id"];
  sessionIds?: NonNullable<
    Operations["summarize_runs"]["parameters"]["query"]
  >["session_ids"];
};
type Options300 = {
  signal?: AbortSignal | undefined;
  view?: NonNullable<Operations["get_run"]["parameters"]["query"]>["view"];
  section?: NonNullable<
    Operations["get_run"]["parameters"]["query"]
  >["section"];
  offset?: NonNullable<Operations["get_run"]["parameters"]["query"]>["offset"];
  limit?: NonNullable<Operations["get_run"]["parameters"]["query"]>["limit"];
  version?: NonNullable<
    Operations["get_run"]["parameters"]["query"]
  >["version"];
  query?: NonNullable<Operations["get_run"]["parameters"]["query"]>["query"];
};
type Options301 = {
  signal?: AbortSignal | undefined;
  ifMatch: NonNullable<
    NonNullable<Operations["update_run"]["parameters"]["header"]>["If-Match"]
  >;
};
type Options302 = {
  signal?: AbortSignal | undefined;
  view?: NonNullable<
    Operations["get_run_agent"]["parameters"]["query"]
  >["view"];
  section?: NonNullable<
    Operations["get_run_agent"]["parameters"]["query"]
  >["section"];
  part?: NonNullable<
    Operations["get_run_agent"]["parameters"]["query"]
  >["part"];
  offset?: NonNullable<
    Operations["get_run_agent"]["parameters"]["query"]
  >["offset"];
  limit?: NonNullable<
    Operations["get_run_agent"]["parameters"]["query"]
  >["limit"];
  version?: NonNullable<
    Operations["get_run_agent"]["parameters"]["query"]
  >["version"];
  query?: NonNullable<
    Operations["get_run_agent"]["parameters"]["query"]
  >["query"];
};
type Options303 = { signal?: AbortSignal | undefined };
type Options304 = { signal?: AbortSignal | undefined };
type Options305 = { signal?: AbortSignal | undefined };
type Options306 = { signal?: AbortSignal | undefined };
type Options307 = { signal?: AbortSignal | undefined };
type Options308 = {
  signal?: AbortSignal | undefined;
  view?: NonNullable<
    Operations["list_attempt_spans"]["parameters"]["query"]
  >["view"];
  status?: NonNullable<
    Operations["list_attempt_spans"]["parameters"]["query"]
  >["status"];
  kind?: NonNullable<
    Operations["list_attempt_spans"]["parameters"]["query"]
  >["kind"];
  toolName?: NonNullable<
    Operations["list_attempt_spans"]["parameters"]["query"]
  >["tool_name"];
  limit?: NonNullable<
    Operations["list_attempt_spans"]["parameters"]["query"]
  >["limit"];
  cursor?: NonNullable<
    Operations["list_attempt_spans"]["parameters"]["query"]
  >["cursor"];
};
type Options309 = { signal?: AbortSignal | undefined };
type Options310 = {
  signal?: AbortSignal | undefined;
  view?: NonNullable<
    Operations["get_run_content"]["parameters"]["query"]
  >["view"];
  offset?: NonNullable<
    Operations["get_run_content"]["parameters"]["query"]
  >["offset"];
  limit?: NonNullable<
    Operations["get_run_content"]["parameters"]["query"]
  >["limit"];
  version?: NonNullable<
    Operations["get_run_content"]["parameters"]["query"]
  >["version"];
  query?: NonNullable<
    Operations["get_run_content"]["parameters"]["query"]
  >["query"];
};
type Options311 = {
  signal?: AbortSignal | undefined;
  idempotencyKey: NonNullable<
    NonNullable<
      Operations["fork_run"]["parameters"]["header"]
    >["Idempotency-Key"]
  >;
};
type Options312 = { signal?: AbortSignal | undefined };
type Options313 = {
  signal?: AbortSignal | undefined;
  before?: NonNullable<
    Operations["list_run_items"]["parameters"]["query"]
  >["before"];
  after?: NonNullable<
    Operations["list_run_items"]["parameters"]["query"]
  >["after"];
  limit?: NonNullable<
    Operations["list_run_items"]["parameters"]["query"]
  >["limit"];
  view?: NonNullable<
    Operations["list_run_items"]["parameters"]["query"]
  >["view"];
  kind?: NonNullable<
    Operations["list_run_items"]["parameters"]["query"]
  >["kind"];
  state?: NonNullable<
    Operations["list_run_items"]["parameters"]["query"]
  >["state"];
  toolName?: NonNullable<
    Operations["list_run_items"]["parameters"]["query"]
  >["tool_name"];
};
type Options314 = {
  signal?: AbortSignal | undefined;
  ordinal: NonNullable<
    Operations["read_run_item_content"]["parameters"]["query"]
  >["ordinal"];
  field?: NonNullable<
    Operations["read_run_item_content"]["parameters"]["query"]
  >["field"];
  offset?: NonNullable<
    Operations["read_run_item_content"]["parameters"]["query"]
  >["offset"];
  limit?: NonNullable<
    Operations["read_run_item_content"]["parameters"]["query"]
  >["limit"];
  version?: NonNullable<
    Operations["read_run_item_content"]["parameters"]["query"]
  >["version"];
  query?: NonNullable<
    Operations["read_run_item_content"]["parameters"]["query"]
  >["query"];
};
type Options315 = {
  signal?: AbortSignal | undefined;
  cursor?: NonNullable<
    Operations["get_run_lineage"]["parameters"]["query"]
  >["cursor"];
  limit?: NonNullable<
    Operations["get_run_lineage"]["parameters"]["query"]
  >["limit"];
};
type Options316 = { signal?: AbortSignal | undefined };
type Options317 = { signal?: AbortSignal | undefined };
type Options318 = {
  signal?: AbortSignal | undefined;
  idempotencyKey: NonNullable<
    NonNullable<
      Operations["resume_run"]["parameters"]["header"]
    >["Idempotency-Key"]
  >;
};
type Options319 = {
  signal?: AbortSignal | undefined;
  limit?: NonNullable<
    Operations["list_schedules"]["parameters"]["query"]
  >["limit"];
  appId?: NonNullable<
    Operations["list_schedules"]["parameters"]["query"]
  >["app_id"];
  cursor?: NonNullable<
    Operations["list_schedules"]["parameters"]["query"]
  >["cursor"];
  state?: NonNullable<
    Operations["list_schedules"]["parameters"]["query"]
  >["state"];
  agentId?: NonNullable<
    Operations["list_schedules"]["parameters"]["query"]
  >["agent_id"];
  principalId?: NonNullable<
    Operations["list_schedules"]["parameters"]["query"]
  >["principal_id"];
  label?: NonNullable<
    Operations["list_schedules"]["parameters"]["query"]
  >["label"];
  q?: NonNullable<Operations["list_schedules"]["parameters"]["query"]>["q"];
};
type Options320 = {
  signal?: AbortSignal | undefined;
  idempotencyKey: NonNullable<
    NonNullable<
      Operations["create_schedule"]["parameters"]["header"]
    >["Idempotency-Key"]
  >;
};
type Options321 = { signal?: AbortSignal | undefined };
type Options322 = { signal?: AbortSignal | undefined };
type Options323 = {
  signal?: AbortSignal | undefined;
  ifMatch: NonNullable<
    NonNullable<
      Operations["update_schedule"]["parameters"]["header"]
    >["If-Match"]
  >;
};
type Options324 = {
  signal?: AbortSignal | undefined;
  ifMatch: NonNullable<
    NonNullable<
      Operations["archive_schedule"]["parameters"]["header"]
    >["If-Match"]
  >;
};
type Options325 = {
  signal?: AbortSignal | undefined;
  idempotencyKey: NonNullable<
    NonNullable<
      Operations["dispatch_schedule"]["parameters"]["header"]
    >["Idempotency-Key"]
  >;
  ifMatch: NonNullable<
    NonNullable<
      Operations["dispatch_schedule"]["parameters"]["header"]
    >["If-Match"]
  >;
};
type Options326 = { signal?: AbortSignal | undefined };
type Options327 = {
  signal?: AbortSignal | undefined;
  ifMatch: NonNullable<
    NonNullable<
      Operations["enable_schedule"]["parameters"]["header"]
    >["If-Match"]
  >;
};
type Options328 = {
  signal?: AbortSignal | undefined;
  limit?: NonNullable<
    Operations["list_schedule_occurrences"]["parameters"]["query"]
  >["limit"];
  cursor?: NonNullable<
    Operations["list_schedule_occurrences"]["parameters"]["query"]
  >["cursor"];
  status?: NonNullable<
    Operations["list_schedule_occurrences"]["parameters"]["query"]
  >["status"];
  trigger?: NonNullable<
    Operations["list_schedule_occurrences"]["parameters"]["query"]
  >["trigger"];
  createdAfter?: NonNullable<
    Operations["list_schedule_occurrences"]["parameters"]["query"]
  >["created_after"];
  createdBefore?: NonNullable<
    Operations["list_schedule_occurrences"]["parameters"]["query"]
  >["created_before"];
  unfinished?: NonNullable<
    Operations["list_schedule_occurrences"]["parameters"]["query"]
  >["unfinished"];
  include?: NonNullable<
    Operations["list_schedule_occurrences"]["parameters"]["query"]
  >["include"];
};
type Options329 = {
  signal?: AbortSignal | undefined;
  include?: NonNullable<
    Operations["get_schedule_occurrence"]["parameters"]["query"]
  >["include"];
};
type Options330 = {
  signal?: AbortSignal | undefined;
  ifMatch: NonNullable<
    NonNullable<
      Operations["pause_schedule"]["parameters"]["header"]
    >["If-Match"]
  >;
};
type Options331 = { signal?: AbortSignal | undefined };
type Options332 = { signal?: AbortSignal | undefined };
type Options333 = {
  signal?: AbortSignal | undefined;
  limit?: NonNullable<
    Operations["list_secret_stores"]["parameters"]["query"]
  >["limit"];
  cursor?: NonNullable<
    Operations["list_secret_stores"]["parameters"]["query"]
  >["cursor"];
};
type Options334 = { signal?: AbortSignal | undefined };
type Options335 = {
  signal?: AbortSignal | undefined;
  ifMatch: NonNullable<
    NonNullable<
      Operations["delete_secret_store"]["parameters"]["header"]
    >["If-Match"]
  >;
};
type Options336 = { signal?: AbortSignal | undefined };
type Options337 = {
  signal?: AbortSignal | undefined;
  ifMatch: NonNullable<
    NonNullable<
      Operations["update_secret_store"]["parameters"]["header"]
    >["If-Match"]
  >;
};
type Options338 = { signal?: AbortSignal | undefined };
type Options339 = {
  signal?: AbortSignal | undefined;
  view?: NonNullable<
    Operations["list_sessions"]["parameters"]["query"]
  >["view"];
  title?: NonNullable<
    Operations["list_sessions"]["parameters"]["query"]
  >["title"];
  eventTarget?: NonNullable<
    Operations["list_sessions"]["parameters"]["query"]
  >["event_target"];
  textQuery?: NonNullable<
    Operations["list_sessions"]["parameters"]["query"]
  >["text_query"];
  q?: NonNullable<Operations["list_sessions"]["parameters"]["query"]>["q"];
  application?: NonNullable<
    Operations["list_sessions"]["parameters"]["query"]
  >["application"];
  appId?: NonNullable<
    Operations["list_sessions"]["parameters"]["query"]
  >["app_id"];
  agentId?: NonNullable<
    Operations["list_sessions"]["parameters"]["query"]
  >["agent_id"];
  status?: NonNullable<
    Operations["list_sessions"]["parameters"]["query"]
  >["status"];
  trigger?: NonNullable<
    Operations["list_sessions"]["parameters"]["query"]
  >["trigger"];
  updatedAfter?: NonNullable<
    Operations["list_sessions"]["parameters"]["query"]
  >["updated_after"];
  updatedBefore?: NonNullable<
    Operations["list_sessions"]["parameters"]["query"]
  >["updated_before"];
  label?: NonNullable<
    Operations["list_sessions"]["parameters"]["query"]
  >["label"];
  sort?: NonNullable<
    Operations["list_sessions"]["parameters"]["query"]
  >["sort"];
  direction?: NonNullable<
    Operations["list_sessions"]["parameters"]["query"]
  >["direction"];
  limit?: NonNullable<
    Operations["list_sessions"]["parameters"]["query"]
  >["limit"];
  cursor?: NonNullable<
    Operations["list_sessions"]["parameters"]["query"]
  >["cursor"];
};
type Options340 = { signal?: AbortSignal | undefined };
type Options341 = { signal?: AbortSignal | undefined };
type Options342 = {
  signal?: AbortSignal | undefined;
  ifMatch: NonNullable<
    NonNullable<
      Operations["update_session"]["parameters"]["header"]
    >["If-Match"]
  >;
};
type Options343 = {
  signal?: AbortSignal | undefined;
  entryId: NonNullable<
    Operations["get_message_authors"]["parameters"]["query"]
  >["entry_id"];
};
type Options344 = { signal?: AbortSignal | undefined };
type Options345 = {
  signal?: AbortSignal | undefined;
  origin?: NonNullable<
    Operations["list_session_threads"]["parameters"]["query"]
  >["origin"];
  threadId?: NonNullable<
    Operations["list_session_threads"]["parameters"]["query"]
  >["thread_id"];
  limit?: NonNullable<
    Operations["list_session_threads"]["parameters"]["query"]
  >["limit"];
  cursor?: NonNullable<
    Operations["list_session_threads"]["parameters"]["query"]
  >["cursor"];
};
type Options346 = {
  signal?: AbortSignal | undefined;
  label?: NonNullable<
    Operations["list_skills"]["parameters"]["query"]
  >["label"];
  q?: NonNullable<Operations["list_skills"]["parameters"]["query"]>["q"];
  source?: NonNullable<
    Operations["list_skills"]["parameters"]["query"]
  >["source"];
  archived?: NonNullable<
    Operations["list_skills"]["parameters"]["query"]
  >["archived"];
  limit?: NonNullable<
    Operations["list_skills"]["parameters"]["query"]
  >["limit"];
  cursor?: NonNullable<
    Operations["list_skills"]["parameters"]["query"]
  >["cursor"];
};
type Options347 = { signal?: AbortSignal | undefined };
type Options348 = { signal?: AbortSignal | undefined };
type Options349 = { signal?: AbortSignal | undefined };
type Options350 = {
  signal?: AbortSignal | undefined;
  ifMatch: NonNullable<
    NonNullable<Operations["update_skill"]["parameters"]["header"]>["If-Match"]
  >;
};
type Options351 = {
  signal?: AbortSignal | undefined;
  ifMatch: NonNullable<
    NonNullable<Operations["archive_skill"]["parameters"]["header"]>["If-Match"]
  >;
};
type Options352 = { signal?: AbortSignal | undefined };
type Options353 = {
  signal?: AbortSignal | undefined;
  limit?: NonNullable<
    Operations["list_skill_revisions"]["parameters"]["query"]
  >["limit"];
  cursor?: NonNullable<
    Operations["list_skill_revisions"]["parameters"]["query"]
  >["cursor"];
};
type Options354 = {
  signal?: AbortSignal | undefined;
  ifMatch: NonNullable<
    NonNullable<
      Operations["create_skill_revision"]["parameters"]["header"]
    >["If-Match"]
  >;
};
type Options355 = { signal?: AbortSignal | undefined };
type Options356 = { signal?: AbortSignal | undefined };
type Options357 = { signal?: AbortSignal | undefined };
type Options358 = {
  signal?: AbortSignal | undefined;
  ifMatch: NonNullable<
    NonNullable<
      Operations["set_default_skill_revision"]["parameters"]["header"]
    >["If-Match"]
  >;
};
type Options359 = {
  signal?: AbortSignal | undefined;
  ifMatch: NonNullable<
    NonNullable<
      Operations["unarchive_skill"]["parameters"]["header"]
    >["If-Match"]
  >;
};
type Options360 = { signal?: AbortSignal | undefined };
type Options361 = {
  signal?: AbortSignal | undefined;
  limit?: NonNullable<
    Operations["list_subscriptions"]["parameters"]["query"]
  >["limit"];
  cursor?: NonNullable<
    Operations["list_subscriptions"]["parameters"]["query"]
  >["cursor"];
};
type Options362 = { signal?: AbortSignal | undefined };
type Options363 = {
  signal?: AbortSignal | undefined;
  ifMatch: NonNullable<
    NonNullable<
      Operations["delete_subscription"]["parameters"]["header"]
    >["If-Match"]
  >;
};
type Options364 = { signal?: AbortSignal | undefined };
type Options365 = {
  signal?: AbortSignal | undefined;
  ifMatch: NonNullable<
    NonNullable<
      Operations["update_subscription"]["parameters"]["header"]
    >["If-Match"]
  >;
};
type Options366 = {
  signal?: AbortSignal | undefined;
  limit?: NonNullable<
    Operations["list_deliveries"]["parameters"]["query"]
  >["limit"];
  cursor?: NonNullable<
    Operations["list_deliveries"]["parameters"]["query"]
  >["cursor"];
};
type Options367 = { signal?: AbortSignal | undefined };
type Options368 = { signal?: AbortSignal | undefined };
type Options369 = {
  signal?: AbortSignal | undefined;
  view?: NonNullable<Operations["list_threads"]["parameters"]["query"]>["view"];
  q?: NonNullable<Operations["list_threads"]["parameters"]["query"]>["q"];
  eventTarget?: NonNullable<
    Operations["list_threads"]["parameters"]["query"]
  >["event_target"];
  sessionId?: NonNullable<
    Operations["list_threads"]["parameters"]["query"]
  >["session_id"];
  occurrenceId?: NonNullable<
    Operations["list_threads"]["parameters"]["query"]
  >["occurrence_id"];
  origin?: NonNullable<
    Operations["list_threads"]["parameters"]["query"]
  >["origin"];
  originRunId?: NonNullable<
    Operations["list_threads"]["parameters"]["query"]
  >["origin_run_id"];
  textQuery?: NonNullable<
    Operations["list_threads"]["parameters"]["query"]
  >["text_query"];
  label?: NonNullable<
    Operations["list_threads"]["parameters"]["query"]
  >["label"];
  limit?: NonNullable<
    Operations["list_threads"]["parameters"]["query"]
  >["limit"];
  cursor?: NonNullable<
    Operations["list_threads"]["parameters"]["query"]
  >["cursor"];
};
type Options370 = {
  signal?: AbortSignal | undefined;
  idempotencyKey: NonNullable<
    NonNullable<
      Operations["create_thread"]["parameters"]["header"]
    >["Idempotency-Key"]
  >;
};
type Options371 = { signal?: AbortSignal | undefined };
type Options372 = {
  signal?: AbortSignal | undefined;
  ifMatch: NonNullable<
    NonNullable<Operations["update_thread"]["parameters"]["header"]>["If-Match"]
  >;
};
type Options373 = {
  signal?: AbortSignal | undefined;
  ifMatch: NonNullable<
    NonNullable<
      Operations["archive_thread"]["parameters"]["header"]
    >["If-Match"]
  >;
};
type Options374 = { signal?: AbortSignal | undefined };
type Options375 = {
  signal?: AbortSignal | undefined;
  ifMatch: NonNullable<
    NonNullable<
      Operations["replace_browser_bindings"]["parameters"]["header"]
    >["If-Match"]
  >;
};
type Options376 = { signal?: AbortSignal | undefined };
type Options377 = {
  signal?: AbortSignal | undefined;
  ifMatch: NonNullable<
    NonNullable<
      Operations["add_environment_mount"]["parameters"]["header"]
    >["If-Match"]
  >;
};
type Options378 = {
  signal?: AbortSignal | undefined;
  ifMatch: NonNullable<
    NonNullable<
      Operations["remove_environment_mount"]["parameters"]["header"]
    >["If-Match"]
  >;
};
type Options379 = {
  signal?: AbortSignal | undefined;
  ifMatch: NonNullable<
    NonNullable<
      Operations["update_environment_mount"]["parameters"]["header"]
    >["If-Match"]
  >;
};
type Options380 = { signal?: AbortSignal | undefined };
type Options381 = {
  signal?: AbortSignal | undefined;
  status?: NonNullable<
    Operations["list_inbox"]["parameters"]["query"]
  >["status"];
  view?: NonNullable<Operations["list_inbox"]["parameters"]["query"]>["view"];
  kind?: NonNullable<Operations["list_inbox"]["parameters"]["query"]>["kind"];
  limit?: NonNullable<Operations["list_inbox"]["parameters"]["query"]>["limit"];
  cursor?: NonNullable<
    Operations["list_inbox"]["parameters"]["query"]
  >["cursor"];
};
type Options382 = {
  signal?: AbortSignal | undefined;
  idempotencyKey: NonNullable<
    NonNullable<
      Operations["submit_message"]["parameters"]["header"]
    >["Idempotency-Key"]
  >;
};
type Options383 = {
  signal?: AbortSignal | undefined;
  ifMatch: NonNullable<
    NonNullable<Operations["reorder_inbox"]["parameters"]["header"]>["If-Match"]
  >;
};
type Options384 = {
  signal?: AbortSignal | undefined;
  ifMatch: NonNullable<
    NonNullable<
      Operations["withdraw_entry"]["parameters"]["header"]
    >["If-Match"]
  >;
};
type Options385 = {
  signal?: AbortSignal | undefined;
  view?: NonNullable<
    Operations["get_inbox_entry"]["parameters"]["query"]
  >["view"];
  section?: NonNullable<
    Operations["get_inbox_entry"]["parameters"]["query"]
  >["section"];
  offset?: NonNullable<
    Operations["get_inbox_entry"]["parameters"]["query"]
  >["offset"];
  limit?: NonNullable<
    Operations["get_inbox_entry"]["parameters"]["query"]
  >["limit"];
  version?: NonNullable<
    Operations["get_inbox_entry"]["parameters"]["query"]
  >["version"];
  query?: NonNullable<
    Operations["get_inbox_entry"]["parameters"]["query"]
  >["query"];
};
type Options386 = {
  signal?: AbortSignal | undefined;
  ifMatch: NonNullable<
    NonNullable<Operations["edit_entry"]["parameters"]["header"]>["If-Match"]
  >;
};
type Options387 = { signal?: AbortSignal | undefined };
type Options388 = {
  signal?: AbortSignal | undefined;
  ifMatch: NonNullable<
    NonNullable<
      Operations["add_memory_mount"]["parameters"]["header"]
    >["If-Match"]
  >;
};
type Options389 = {
  signal?: AbortSignal | undefined;
  ifMatch: NonNullable<
    NonNullable<
      Operations["remove_memory_mount"]["parameters"]["header"]
    >["If-Match"]
  >;
};
type Options390 = {
  signal?: AbortSignal | undefined;
  ifMatch: NonNullable<
    NonNullable<
      Operations["update_memory_mount"]["parameters"]["header"]
    >["If-Match"]
  >;
};
type Options391 = {
  signal?: AbortSignal | undefined;
  limit?: NonNullable<
    Operations["list_thread_runs"]["parameters"]["query"]
  >["limit"];
  cursor?: NonNullable<
    Operations["list_thread_runs"]["parameters"]["query"]
  >["cursor"];
  anchor?: NonNullable<
    Operations["list_thread_runs"]["parameters"]["query"]
  >["anchor"];
  sort?: NonNullable<
    Operations["list_thread_runs"]["parameters"]["query"]
  >["sort"];
  direction?: NonNullable<
    Operations["list_thread_runs"]["parameters"]["query"]
  >["direction"];
};
type Options392 = { signal?: AbortSignal | undefined };
type Options393 = {
  signal?: AbortSignal | undefined;
  ifMatch: NonNullable<
    NonNullable<
      Operations["update_session_binding"]["parameters"]["header"]
    >["If-Match"]
  >;
};
type Options394 = {
  signal?: AbortSignal | undefined;
  run?: NonNullable<Operations["thread_stream"]["parameters"]["query"]>["run"];
  position?: NonNullable<
    Operations["thread_stream"]["parameters"]["query"]
  >["position"];
  lastEventId?: NonNullable<
    Operations["thread_stream"]["parameters"]["header"]
  >["Last-Event-ID"];
};
type Options395 = {
  signal?: AbortSignal | undefined;
  runId?: NonNullable<
    Operations["list_tool_executions"]["parameters"]["query"]
  >["run_id"];
  active?: NonNullable<
    Operations["list_tool_executions"]["parameters"]["query"]
  >["active"];
  limit?: NonNullable<
    Operations["list_tool_executions"]["parameters"]["query"]
  >["limit"];
  cursor?: NonNullable<
    Operations["list_tool_executions"]["parameters"]["query"]
  >["cursor"];
  kind?: NonNullable<
    Operations["list_tool_executions"]["parameters"]["query"]
  >["kind"];
};
type Options396 = { signal?: AbortSignal | undefined };
type Options397 = { signal?: AbortSignal | undefined };
type Options398 = { signal?: AbortSignal | undefined };
type Options399 = { signal?: AbortSignal | undefined };
type Options400 = {
  signal?: AbortSignal | undefined;
  offset?: NonNullable<
    Operations["get_tool_execution_result"]["parameters"]["query"]
  >["offset"];
  limit?: NonNullable<
    Operations["get_tool_execution_result"]["parameters"]["query"]
  >["limit"];
  version?: NonNullable<
    Operations["get_tool_execution_result"]["parameters"]["query"]
  >["version"];
};
type Options401 = {
  signal?: AbortSignal | undefined;
  connectionIds?: NonNullable<
    Operations["list_toolsets"]["parameters"]["query"]
  >["connection_ids"];
};
type Options402 = {
  signal?: AbortSignal | undefined;
  name: NonNullable<
    Operations["define_toolsets"]["parameters"]["query"]
  >["name"];
  offset?: NonNullable<
    Operations["define_toolsets"]["parameters"]["query"]
  >["offset"];
  limit?: NonNullable<
    Operations["define_toolsets"]["parameters"]["query"]
  >["limit"];
  version?: NonNullable<
    Operations["define_toolsets"]["parameters"]["query"]
  >["version"];
  query?: NonNullable<
    Operations["define_toolsets"]["parameters"]["query"]
  >["query"];
};
type Options403 = {
  signal?: AbortSignal | undefined;
  query?: NonNullable<
    Operations["index_toolsets"]["parameters"]["query"]
  >["query"];
  limit?: NonNullable<
    Operations["index_toolsets"]["parameters"]["query"]
  >["limit"];
  cursor?: NonNullable<
    Operations["index_toolsets"]["parameters"]["query"]
  >["cursor"];
};
type Options404 = { signal?: AbortSignal | undefined };
type Options405 = {
  signal?: AbortSignal | undefined;
  sessionId?: NonNullable<
    Operations["list_traces"]["parameters"]["query"]
  >["session_id"];
  threadId?: NonNullable<
    Operations["list_traces"]["parameters"]["query"]
  >["thread_id"];
  runId?: NonNullable<
    Operations["list_traces"]["parameters"]["query"]
  >["run_id"];
  agentId?: NonNullable<
    Operations["list_traces"]["parameters"]["query"]
  >["agent_id"];
  skillAvailable?: NonNullable<
    Operations["list_traces"]["parameters"]["query"]
  >["skill_available"];
  skillAccessed?: NonNullable<
    Operations["list_traces"]["parameters"]["query"]
  >["skill_accessed"];
  attribute?: NonNullable<
    Operations["list_traces"]["parameters"]["query"]
  >["attribute"];
  startedAfter?: NonNullable<
    Operations["list_traces"]["parameters"]["query"]
  >["started_after"];
  startedBefore?: NonNullable<
    Operations["list_traces"]["parameters"]["query"]
  >["started_before"];
  view?: NonNullable<Operations["list_traces"]["parameters"]["query"]>["view"];
  status?: NonNullable<
    Operations["list_traces"]["parameters"]["query"]
  >["status"];
  kind?: NonNullable<Operations["list_traces"]["parameters"]["query"]>["kind"];
  toolName?: NonNullable<
    Operations["list_traces"]["parameters"]["query"]
  >["tool_name"];
  limit?: NonNullable<
    Operations["list_traces"]["parameters"]["query"]
  >["limit"];
  cursor?: NonNullable<
    Operations["list_traces"]["parameters"]["query"]
  >["cursor"];
};
type Options406 = {
  signal?: AbortSignal | undefined;
  sessionId?: NonNullable<
    Operations["search_traces"]["parameters"]["query"]
  >["session_id"];
  threadId?: NonNullable<
    Operations["search_traces"]["parameters"]["query"]
  >["thread_id"];
  runId?: NonNullable<
    Operations["search_traces"]["parameters"]["query"]
  >["run_id"];
  agentId?: NonNullable<
    Operations["search_traces"]["parameters"]["query"]
  >["agent_id"];
  skillAvailable?: NonNullable<
    Operations["search_traces"]["parameters"]["query"]
  >["skill_available"];
  skillAccessed?: NonNullable<
    Operations["search_traces"]["parameters"]["query"]
  >["skill_accessed"];
  attribute?: NonNullable<
    Operations["search_traces"]["parameters"]["query"]
  >["attribute"];
  startedAfter: NonNullable<
    Operations["search_traces"]["parameters"]["query"]
  >["started_after"];
  startedBefore: NonNullable<
    Operations["search_traces"]["parameters"]["query"]
  >["started_before"];
  orderBy?: NonNullable<
    Operations["search_traces"]["parameters"]["query"]
  >["order_by"];
  direction?: NonNullable<
    Operations["search_traces"]["parameters"]["query"]
  >["direction"];
  minDurationSeconds?: NonNullable<
    Operations["search_traces"]["parameters"]["query"]
  >["min_duration_seconds"];
  maxDurationSeconds?: NonNullable<
    Operations["search_traces"]["parameters"]["query"]
  >["max_duration_seconds"];
  minCostUsd?: NonNullable<
    Operations["search_traces"]["parameters"]["query"]
  >["min_cost_usd"];
  maxCostUsd?: NonNullable<
    Operations["search_traces"]["parameters"]["query"]
  >["max_cost_usd"];
  limit?: NonNullable<
    Operations["search_traces"]["parameters"]["query"]
  >["limit"];
  cursor?: NonNullable<
    Operations["search_traces"]["parameters"]["query"]
  >["cursor"];
};
type Options407 = {
  signal?: AbortSignal | undefined;
  view?: NonNullable<Operations["get_trace"]["parameters"]["query"]>["view"];
  section?: NonNullable<
    Operations["get_trace"]["parameters"]["query"]
  >["section"];
  offset?: NonNullable<
    Operations["get_trace"]["parameters"]["query"]
  >["offset"];
  limit?: NonNullable<Operations["get_trace"]["parameters"]["query"]>["limit"];
  version?: NonNullable<
    Operations["get_trace"]["parameters"]["query"]
  >["version"];
  query?: NonNullable<Operations["get_trace"]["parameters"]["query"]>["query"];
};
type Options408 = {
  signal?: AbortSignal | undefined;
  view?: NonNullable<
    Operations["list_trace_spans"]["parameters"]["query"]
  >["view"];
  status?: NonNullable<
    Operations["list_trace_spans"]["parameters"]["query"]
  >["status"];
  kind?: NonNullable<
    Operations["list_trace_spans"]["parameters"]["query"]
  >["kind"];
  toolName?: NonNullable<
    Operations["list_trace_spans"]["parameters"]["query"]
  >["tool_name"];
  limit?: NonNullable<
    Operations["list_trace_spans"]["parameters"]["query"]
  >["limit"];
  cursor?: NonNullable<
    Operations["list_trace_spans"]["parameters"]["query"]
  >["cursor"];
};
type Options409 = { signal?: AbortSignal | undefined };
type Options410 = {
  signal?: AbortSignal | undefined;
  section?: NonNullable<
    Operations["read_span_content"]["parameters"]["query"]
  >["section"];
  offset?: NonNullable<
    Operations["read_span_content"]["parameters"]["query"]
  >["offset"];
  limit?: NonNullable<
    Operations["read_span_content"]["parameters"]["query"]
  >["limit"];
  version?: NonNullable<
    Operations["read_span_content"]["parameters"]["query"]
  >["version"];
  query?: NonNullable<
    Operations["read_span_content"]["parameters"]["query"]
  >["query"];
};
type Options411 = {
  signal?: AbortSignal | undefined;
  idempotencyKey: NonNullable<
    NonNullable<
      Operations["create_upload"]["parameters"]["header"]
    >["Idempotency-Key"]
  >;
};
type Options412 = {
  signal?: AbortSignal | undefined;
  runId?: NonNullable<
    Operations["summarize_usage"]["parameters"]["query"]
  >["run_id"];
  threadId?: NonNullable<
    Operations["summarize_usage"]["parameters"]["query"]
  >["thread_id"];
  sessionId?: NonNullable<
    Operations["summarize_usage"]["parameters"]["query"]
  >["session_id"];
  ingestedAfter?: NonNullable<
    Operations["summarize_usage"]["parameters"]["query"]
  >["ingested_after"];
  ingestedBefore?: NonNullable<
    Operations["summarize_usage"]["parameters"]["query"]
  >["ingested_before"];
};
type Options413 = {
  signal?: AbortSignal | undefined;
  start: NonNullable<
    Operations["usage_agents"]["parameters"]["query"]
  >["start"];
  end: NonNullable<Operations["usage_agents"]["parameters"]["query"]>["end"];
  principalId?: NonNullable<
    Operations["usage_agents"]["parameters"]["query"]
  >["principal_id"];
  limit?: NonNullable<
    Operations["usage_agents"]["parameters"]["query"]
  >["limit"];
  cursor?: NonNullable<
    Operations["usage_agents"]["parameters"]["query"]
  >["cursor"];
};
type Options414 = {
  signal?: AbortSignal | undefined;
  threadId?: NonNullable<
    Operations["context_usage"]["parameters"]["query"]
  >["thread_id"];
  runId?: NonNullable<
    Operations["context_usage"]["parameters"]["query"]
  >["run_id"];
  recordId?: NonNullable<
    Operations["context_usage"]["parameters"]["query"]
  >["record_id"];
};
type Options415 = {
  signal?: AbortSignal | undefined;
  start: NonNullable<
    Operations["list_usage_members"]["parameters"]["query"]
  >["start"];
  end: NonNullable<
    Operations["list_usage_members"]["parameters"]["query"]
  >["end"];
  principalId?: NonNullable<
    Operations["list_usage_members"]["parameters"]["query"]
  >["principal_id"];
  limit?: NonNullable<
    Operations["list_usage_members"]["parameters"]["query"]
  >["limit"];
  cursor?: NonNullable<
    Operations["list_usage_members"]["parameters"]["query"]
  >["cursor"];
};
type Options416 = {
  signal?: AbortSignal | undefined;
  start: NonNullable<
    Operations["usage_models"]["parameters"]["query"]
  >["start"];
  end: NonNullable<Operations["usage_models"]["parameters"]["query"]>["end"];
  principalId?: NonNullable<
    Operations["usage_models"]["parameters"]["query"]
  >["principal_id"];
  limit?: NonNullable<
    Operations["usage_models"]["parameters"]["query"]
  >["limit"];
  cursor?: NonNullable<
    Operations["usage_models"]["parameters"]["query"]
  >["cursor"];
};
type Options417 = {
  signal?: AbortSignal | undefined;
  start: NonNullable<
    Operations["usage_overview"]["parameters"]["query"]
  >["start"];
  end: NonNullable<Operations["usage_overview"]["parameters"]["query"]>["end"];
  principalId?: NonNullable<
    Operations["usage_overview"]["parameters"]["query"]
  >["principal_id"];
  groupBy?: NonNullable<
    Operations["usage_overview"]["parameters"]["query"]
  >["group_by"];
  metric?: NonNullable<
    Operations["usage_overview"]["parameters"]["query"]
  >["metric"];
  timezone?: NonNullable<
    Operations["usage_overview"]["parameters"]["query"]
  >["timezone"];
};
type Options418 = { signal?: AbortSignal | undefined };
type Options419 = {
  signal?: AbortSignal | undefined;
  runId?: NonNullable<
    Operations["list_run_usage"]["parameters"]["query"]
  >["run_id"];
  threadId?: NonNullable<
    Operations["list_run_usage"]["parameters"]["query"]
  >["thread_id"];
  sessionId?: NonNullable<
    Operations["list_run_usage"]["parameters"]["query"]
  >["session_id"];
  ingestedAfter?: NonNullable<
    Operations["list_run_usage"]["parameters"]["query"]
  >["ingested_after"];
  ingestedBefore?: NonNullable<
    Operations["list_run_usage"]["parameters"]["query"]
  >["ingested_before"];
  limit?: NonNullable<
    Operations["list_run_usage"]["parameters"]["query"]
  >["limit"];
  cursor?: NonNullable<
    Operations["list_run_usage"]["parameters"]["query"]
  >["cursor"];
};
type Options420 = {
  signal?: AbortSignal | undefined;
  start: NonNullable<
    Operations["list_session_usage"]["parameters"]["query"]
  >["start"];
  end: NonNullable<
    Operations["list_session_usage"]["parameters"]["query"]
  >["end"];
  principalId?: NonNullable<
    Operations["list_session_usage"]["parameters"]["query"]
  >["principal_id"];
  limit?: NonNullable<
    Operations["list_session_usage"]["parameters"]["query"]
  >["limit"];
  cursor?: NonNullable<
    Operations["list_session_usage"]["parameters"]["query"]
  >["cursor"];
  agentId: NonNullable<
    Operations["list_session_usage"]["parameters"]["query"]
  >["agent_id"];
};
type Options421 = { signal?: AbortSignal | undefined };
type Options422 = {
  signal?: AbortSignal | undefined;
  ifMatch: NonNullable<
    NonNullable<
      Operations["update_profile"]["parameters"]["header"]
    >["If-Match"]
  >;
};
type Options423 = {
  signal?: AbortSignal | undefined;
  limit?: NonNullable<
    Operations["list_account_audit_events"]["parameters"]["query"]
  >["limit"];
  cursor?: NonNullable<
    Operations["list_account_audit_events"]["parameters"]["query"]
  >["cursor"];
};
type Options424 = {
  signal?: AbortSignal | undefined;
  ifMatch: NonNullable<
    NonNullable<
      Operations["delete_user_avatar"]["parameters"]["header"]
    >["If-Match"]
  >;
};
type Options425 = {
  signal?: AbortSignal | undefined;
  ifMatch: NonNullable<
    NonNullable<
      Operations["put_user_avatar"]["parameters"]["header"]
    >["If-Match"]
  >;
  contentType: "image/jpeg" | "image/png" | "image/webp";
};
type Options426 = { signal?: AbortSignal | undefined };
type Options427 = {
  signal?: AbortSignal | undefined;
  workspaceId?: NonNullable<
    Operations["list_user_keys"]["parameters"]["query"]
  >["workspace_id"];
  limit?: NonNullable<
    Operations["list_user_keys"]["parameters"]["query"]
  >["limit"];
  cursor?: NonNullable<
    Operations["list_user_keys"]["parameters"]["query"]
  >["cursor"];
};
type Options428 = { signal?: AbortSignal | undefined };
type Options429 = {
  signal?: AbortSignal | undefined;
  ifMatch: NonNullable<
    NonNullable<
      Operations["revoke_user_key"]["parameters"]["header"]
    >["If-Match"]
  >;
};
type Options430 = {
  signal?: AbortSignal | undefined;
  limit?: NonNullable<
    Operations["list_login_sessions"]["parameters"]["query"]
  >["limit"];
  cursor?: NonNullable<
    Operations["list_login_sessions"]["parameters"]["query"]
  >["cursor"];
};
type Options431 = { signal?: AbortSignal | undefined };
type Options432 = { signal?: AbortSignal | undefined };
type Options433 = { signal?: AbortSignal | undefined };
type Options434 = {
  signal?: AbortSignal | undefined;
  limit?: NonNullable<
    Operations["list_web_providers"]["parameters"]["query"]
  >["limit"];
  cursor?: NonNullable<
    Operations["list_web_providers"]["parameters"]["query"]
  >["cursor"];
};
type Options435 = { signal?: AbortSignal | undefined };
type Options436 = {
  signal?: AbortSignal | undefined;
  ifMatch: NonNullable<
    NonNullable<
      Operations["delete_web_provider"]["parameters"]["header"]
    >["If-Match"]
  >;
};
type Options437 = { signal?: AbortSignal | undefined };
type Options438 = {
  signal?: AbortSignal | undefined;
  ifMatch: NonNullable<
    NonNullable<
      Operations["update_web_provider"]["parameters"]["header"]
    >["If-Match"]
  >;
};
type Options439 = { signal?: AbortSignal | undefined };
type Options440 = {
  signal?: AbortSignal | undefined;
  limit?: NonNullable<
    Operations["list_workspaces"]["parameters"]["query"]
  >["limit"];
  cursor?: NonNullable<
    Operations["list_workspaces"]["parameters"]["query"]
  >["cursor"];
};
type Options441 = { signal?: AbortSignal | undefined };
type Options442 = {
  signal?: AbortSignal | undefined;
  ifMatch: NonNullable<
    NonNullable<
      Operations["update_workspace"]["parameters"]["header"]
    >["If-Match"]
  >;
};
type Options443 = {
  signal?: AbortSignal | undefined;
  ifMatch: NonNullable<
    NonNullable<
      Operations["archive_workspace"]["parameters"]["header"]
    >["If-Match"]
  >;
};
type Options444 = {
  signal?: AbortSignal | undefined;
  limit?: NonNullable<
    Operations["list_workspace_audit_events"]["parameters"]["query"]
  >["limit"];
  cursor?: NonNullable<
    Operations["list_workspace_audit_events"]["parameters"]["query"]
  >["cursor"];
};
type Options445 = {
  signal?: AbortSignal | undefined;
  limit?: NonNullable<
    Operations["list_workspace_grants"]["parameters"]["query"]
  >["limit"];
  cursor?: NonNullable<
    Operations["list_workspace_grants"]["parameters"]["query"]
  >["cursor"];
};
type Options446 = { signal?: AbortSignal | undefined };
type Options447 = { signal?: AbortSignal | undefined };
type Options448 = { signal?: AbortSignal | undefined };
type Options449 = {
  signal?: AbortSignal | undefined;
  ifMatch: NonNullable<
    NonNullable<
      Operations["delete_workspace_icon"]["parameters"]["header"]
    >["If-Match"]
  >;
};
type Options450 = { signal?: AbortSignal | undefined };
type Options451 = {
  signal?: AbortSignal | undefined;
  ifMatch: NonNullable<
    NonNullable<
      Operations["put_workspace_icon"]["parameters"]["header"]
    >["If-Match"]
  >;
  contentType: "image/jpeg" | "image/png" | "image/webp";
};
type Options452 = {
  signal?: AbortSignal | undefined;
  limit?: NonNullable<
    Operations["list_workspace_invitations"]["parameters"]["query"]
  >["limit"];
  cursor?: NonNullable<
    Operations["list_workspace_invitations"]["parameters"]["query"]
  >["cursor"];
};
type Options453 = { signal?: AbortSignal | undefined };
type Options454 = {
  signal?: AbortSignal | undefined;
  ifMatch: NonNullable<
    NonNullable<
      Operations["resend_workspace_invitation"]["parameters"]["header"]
    >["If-Match"]
  >;
};
type Options455 = {
  signal?: AbortSignal | undefined;
  ifMatch: NonNullable<
    NonNullable<
      Operations["revoke_workspace_invitation"]["parameters"]["header"]
    >["If-Match"]
  >;
};
type Options456 = {
  signal?: AbortSignal | undefined;
  limit?: NonNullable<
    Operations["list_workspace_invite_links"]["parameters"]["query"]
  >["limit"];
  cursor?: NonNullable<
    Operations["list_workspace_invite_links"]["parameters"]["query"]
  >["cursor"];
};
type Options457 = { signal?: AbortSignal | undefined };
type Options458 = {
  signal?: AbortSignal | undefined;
  ifMatch: NonNullable<
    NonNullable<
      Operations["revoke_workspace_invite_link"]["parameters"]["header"]
    >["If-Match"]
  >;
};
type Options459 = {
  signal?: AbortSignal | undefined;
  principalId?: NonNullable<
    Operations["list_workspace_keys"]["parameters"]["query"]
  >["principal_id"];
  limit?: NonNullable<
    Operations["list_workspace_keys"]["parameters"]["query"]
  >["limit"];
  cursor?: NonNullable<
    Operations["list_workspace_keys"]["parameters"]["query"]
  >["cursor"];
};
type Options460 = {
  signal?: AbortSignal | undefined;
  ifMatch: NonNullable<
    NonNullable<
      Operations["revoke_workspace_key"]["parameters"]["header"]
    >["If-Match"]
  >;
};
type Options461 = {
  signal?: AbortSignal | undefined;
  limit?: NonNullable<
    Operations["list_service_accounts"]["parameters"]["query"]
  >["limit"];
  cursor?: NonNullable<
    Operations["list_service_accounts"]["parameters"]["query"]
  >["cursor"];
};
type Options462 = { signal?: AbortSignal | undefined };
type Options463 = {
  signal?: AbortSignal | undefined;
  ifMatch: NonNullable<
    NonNullable<
      Operations["delete_service_account"]["parameters"]["header"]
    >["If-Match"]
  >;
};
type Options464 = { signal?: AbortSignal | undefined };
type Options465 = {
  signal?: AbortSignal | undefined;
  ifMatch: NonNullable<
    NonNullable<
      Operations["update_service_account"]["parameters"]["header"]
    >["If-Match"]
  >;
};
type Options466 = {
  signal?: AbortSignal | undefined;
  limit?: NonNullable<
    Operations["list_service_account_connections"]["parameters"]["query"]
  >["limit"];
  cursor?: NonNullable<
    Operations["list_service_account_connections"]["parameters"]["query"]
  >["cursor"];
  readyOnly?: NonNullable<
    Operations["list_service_account_connections"]["parameters"]["query"]
  >["ready_only"];
};
type Options467 = { signal?: AbortSignal | undefined };
type Options468 = {
  signal?: AbortSignal | undefined;
  limit?: NonNullable<
    Operations["list_service_account_keys"]["parameters"]["query"]
  >["limit"];
  cursor?: NonNullable<
    Operations["list_service_account_keys"]["parameters"]["query"]
  >["cursor"];
};
type Options469 = { signal?: AbortSignal | undefined };
type Options470 = { signal?: AbortSignal | undefined };
type Options471 = { signal?: AbortSignal | undefined };
type Resource2<A extends boolean = false> = {
  delete: {
    (
      options: Options7,
    ): Decoded<
      A,
      Operations["delete_agent_avatar"]["responses"][200]["content"]["application/json"]
    >;
  };
  get: { (options?: Options8): Decoded<A, BinaryBody> };
  replace: {
    (
      body: Binary,
      options: Options9,
    ): Decoded<
      A,
      Operations["put_agent_avatar"]["responses"][200]["content"]["application/json"]
    >;
  };
};
type Resource5<A extends boolean = false> = {
  get: {
    (
      options: Options14,
    ): Decoded<
      A,
      Operations["compare_agent_revisions"]["responses"][200]["content"]["application/json"]
    >;
  };
};
type Resource4<A extends boolean = false> = {
  get: {
    (
      options?: Omit<Options13, "view" | "section"> & {
        view?: "detailed";
        section?: null;
      },
    ): Decoded<A, Schemas["AgentRevision"]>;
    (
      options?: Options13,
    ): Decoded<
      A,
      Operations["get_agent_revision"]["responses"][200]["content"]["application/json"]
    >;
  };
  setDefault: {
    (
      options: Options15,
    ): Decoded<
      A,
      Operations["set_default_agent_revision"]["responses"][200]["content"]["application/json"]
    >;
  };
  readonly compare: Resource5<A>;
};
type Resource3<A extends boolean = false> = {
  (
    id: Operations["get_agent_revision"]["parameters"]["path"]["revision_id"],
  ): Resource4<A>;
  list: {
    (
      options?: Options11,
    ): A extends true
      ? Promise<
          RawResponse<
            Operations["list_agent_revisions"]["responses"][200]["content"]["application/json"]
          >
        >
      : PagePromise<
          Operations["list_agent_revisions"]["responses"][200]["content"]["application/json"]
        >;
  };
  create: {
    (
      body: NonNullable<
        Operations["create_agent_revision"]["requestBody"]
      >["content"]["application/json"],
      options: Options12,
    ): Decoded<
      A,
      | Operations["create_agent_revision"]["responses"][200]["content"]["application/json"]
      | Operations["create_agent_revision"]["responses"][201]["content"]["application/json"]
    >;
  };
};
type Resource1<A extends boolean = false> = {
  get: {
    (
      options?: Options4,
    ): Decoded<
      A,
      Operations["get_agent"]["responses"][200]["content"]["application/json"]
    >;
  };
  update: {
    (
      body: NonNullable<
        Operations["update_agent"]["requestBody"]
      >["content"]["application/json"],
      options: Options5,
    ): Decoded<
      A,
      Operations["update_agent"]["responses"][200]["content"]["application/json"]
    >;
  };
  archive: {
    (
      options: Options6,
    ): Decoded<
      A,
      Operations["archive_agent"]["responses"][200]["content"]["application/json"]
    >;
  };
  duplicate: {
    (
      body: NonNullable<
        Operations["duplicate_agent"]["requestBody"]
      >["content"]["application/json"],
      options?: Options10,
    ): Decoded<
      A,
      Operations["duplicate_agent"]["responses"][201]["content"]["application/json"]
    >;
  };
  unarchive: {
    (
      options: Options16,
    ): Decoded<
      A,
      Operations["unarchive_agent"]["responses"][200]["content"]["application/json"]
    >;
  };
  readonly avatar: Resource2<A>;
  readonly revisions: Resource3<A>;
} & (A extends true ? unknown : AgentMethods);
type Resource6<A extends boolean = false> = {
  list: {
    (
      options?: Options294,
    ): Decoded<
      A,
      Operations["list_plugins"]["responses"][200]["content"]["application/json"]
    >;
  };
};
type Resource8<A extends boolean = false> = {
  get: {
    (
      options: Options402,
    ): Decoded<
      A,
      Operations["define_toolsets"]["responses"][200]["content"]["application/json"]
    >;
  };
};
type Resource9<A extends boolean = false> = {
  list: {
    (
      options?: Options403,
    ): A extends true
      ? Promise<
          RawResponse<
            Operations["index_toolsets"]["responses"][200]["content"]["application/json"]
          >
        >
      : PagePromise<
          Operations["index_toolsets"]["responses"][200]["content"]["application/json"]
        >;
  };
};
type Resource7<A extends boolean = false> = {
  list: {
    (
      options?: Options401,
    ): Decoded<
      A,
      Operations["list_toolsets"]["responses"][200]["content"]["application/json"]
    >;
  };
  readonly definitions: Resource8<A>;
  readonly index: Resource9<A>;
};
type Resource0<A extends boolean = false> = {
  (id: Operations["get_agent"]["parameters"]["path"]["agent_id"]): Resource1<A>;
  prepareComposer: {
    (
      options?: Options0,
    ): Decoded<
      A,
      Operations["prepare_composer"]["responses"][200]["content"]["application/json"]
    >;
  };
  list: {
    (
      options?: Options1,
    ): A extends true
      ? Promise<
          RawResponse<
            Operations["list_agents"]["responses"][200]["content"]["application/json"]
          >
        >
      : PagePromise<
          Operations["list_agents"]["responses"][200]["content"]["application/json"]
        >;
  };
  create: {
    (
      body: NonNullable<
        Operations["create_agent"]["requestBody"]
      >["content"]["application/json"],
      options?: Options2,
    ): Decoded<
      A,
      Operations["create_agent"]["responses"][201]["content"]["application/json"]
    >;
  };
  validate: {
    (
      body: NonNullable<
        Operations["validate_agent"]["requestBody"]
      >["content"]["application/json"],
      options?: Options3,
    ): Decoded<A, undefined>;
  };
  readonly plugins: Resource6<A>;
  readonly toolsets: Resource7<A>;
};
type Resource12<A extends boolean = false> = {
  get: { (options?: Options20): Decoded<A, BinaryBody> };
};
type Resource11<A extends boolean = false> = {
  get: {
    (
      options?: Options19,
    ): Decoded<
      A,
      Operations["get_asset"]["responses"][200]["content"]["application/json"]
    >;
  };
  retire: {
    (
      options: Options21,
    ): Decoded<
      A,
      Operations["retire_asset"]["responses"][200]["content"]["application/json"]
    >;
  };
  readonly content: Resource12<A>;
};
type Resource13<A extends boolean = false> = {
  get: {
    (
      options?: Options360,
    ): Decoded<
      A,
      Operations["get_workspace_storage"]["responses"][200]["content"]["application/json"]
    >;
  };
};
type Resource14<A extends boolean = false> = {
  create: {
    (
      body: NonNullable<
        Operations["create_upload"]["requestBody"]
      >["content"]["multipart/form-data"],
      options: Options411,
    ): Decoded<
      A,
      | Operations["create_upload"]["responses"][200]["content"]["application/json"]
      | Operations["create_upload"]["responses"][201]["content"]["application/json"]
    >;
  };
};
type Resource10<A extends boolean = false> = {
  (
    id: Operations["get_asset"]["parameters"]["path"]["asset_id"],
  ): Resource11<A>;
  list: {
    (
      options?: Options17,
    ): A extends true
      ? Promise<
          RawResponse<
            Operations["list_assets"]["responses"][200]["content"]["application/json"]
          >
        >
      : PagePromise<
          Operations["list_assets"]["responses"][200]["content"]["application/json"]
        >;
  };
  create: {
    (
      body: NonNullable<
        Operations["create_asset"]["requestBody"]
      >["content"]["application/json"],
      options?: Options18,
    ): Decoded<
      A,
      | Operations["create_asset"]["responses"][200]["content"]["application/json"]
      | Operations["create_asset"]["responses"][201]["content"]["application/json"]
    >;
  };
  readonly storage: Resource13<A>;
  readonly uploads: Resource14<A>;
} & (A extends true ? unknown : AssetMethods);
type Resource16<A extends boolean = false> = {
  get: {
    (
      options?: Options23,
    ): Decoded<
      A,
      Operations["auth_configuration"]["responses"][200]["content"]["application/json"]
    >;
  };
};
type Resource17<A extends boolean = false> = {
  confirm: {
    (
      body: NonNullable<
        Operations["confirm_email_change"]["requestBody"]
      >["content"]["application/json"],
      options?: Options24,
    ): Decoded<A, undefined>;
  };
};
type Resource18<A extends boolean = false> = {
  request: {
    (
      body: NonNullable<
        Operations["request_password_reset"]["requestBody"]
      >["content"]["application/json"],
      options?: Options27,
    ): Decoded<A, undefined>;
  };
  confirm: {
    (
      body: NonNullable<
        Operations["confirm_password_reset"]["requestBody"]
      >["content"]["application/json"],
      options?: Options28,
    ): Decoded<A, undefined>;
  };
};
type Resource19<A extends boolean = false> = {
  get: {
    (
      options?: Options29,
    ): Decoded<
      A,
      Operations["session_profile"]["responses"][200]["content"]["application/json"]
    >;
  };
};
type Resource21<A extends boolean = false> = {
  accept: {
    (
      body: NonNullable<
        Operations["accept"]["requestBody"]
      >["content"]["application/json"],
      options?: Options182,
    ): Decoded<
      A,
      Operations["accept"]["responses"][200]["content"]["application/json"]
    >;
  };
};
type Resource20<A extends boolean = false> = {
  (
    id: Operations["accept"]["parameters"]["path"]["invitation_id"],
  ): Resource21<A>;
};
type Resource23<A extends boolean = false> = {
  redeem: {
    (
      body: NonNullable<
        Operations["redeem_invite_link"]["requestBody"]
      >["content"]["application/json"],
      options?: Options183,
    ): Decoded<
      A,
      Operations["redeem_invite_link"]["responses"][200]["content"]["application/json"]
    >;
  };
  register: {
    (
      body: NonNullable<
        Operations["register_with_invite_link"]["requestBody"]
      >["content"]["application/json"],
      options?: Options184,
    ): Decoded<
      A,
      Operations["register_with_invite_link"]["responses"][200]["content"]["application/json"]
    >;
  };
};
type Resource22<A extends boolean = false> = {
  (
    id: Operations["redeem_invite_link"]["parameters"]["path"]["link_id"],
  ): Resource23<A>;
};
type Resource15<A extends boolean = false> = {
  bootstrap: {
    (
      body: NonNullable<
        Operations["bootstrap_administrator"]["requestBody"]
      >["content"]["application/json"],
      options?: Options22,
    ): Decoded<
      A,
      Operations["bootstrap_administrator"]["responses"][200]["content"]["application/json"]
    >;
  };
  login: {
    (
      body: NonNullable<
        Operations["password_login"]["requestBody"]
      >["content"]["application/json"],
      options?: Options25,
    ): Decoded<
      A,
      Operations["password_login"]["responses"][200]["content"]["application/json"]
    >;
  };
  logout: {
    (
      options?: Options26,
    ): Decoded<
      A,
      | Operations["logout"]["responses"][200]["content"]["application/json"]
      | undefined
    >;
  };
  readonly configuration: Resource16<A>;
  readonly emailChange: Resource17<A>;
  readonly passwordReset: Resource18<A>;
  readonly session: Resource19<A>;
  readonly invitations: Resource20<A>;
  readonly inviteLinks: Resource22<A>;
};
type Resource26<A extends boolean = false> = {
  delete: { (options: Options32): Decoded<A, undefined> };
  get: {
    (
      options?: Options33,
    ): Decoded<
      A,
      Operations["get_browser_provider"]["responses"][200]["content"]["application/json"]
    >;
  };
  update: {
    (
      body: NonNullable<
        Operations["update_browser_provider"]["requestBody"]
      >["content"]["application/json"],
      options: Options34,
    ): Decoded<
      A,
      Operations["update_browser_provider"]["responses"][200]["content"]["application/json"]
    >;
  };
  test: {
    (
      options?: Options35,
    ): Decoded<
      A,
      Operations["test_browser_provider"]["responses"][200]["content"]["application/json"]
    >;
  };
};
type Resource25<A extends boolean = false> = {
  (
    id: Operations["delete_browser_provider"]["parameters"]["path"]["provider_id"],
  ): Resource26<A>;
  list: {
    (
      options?: Options30,
    ): A extends true
      ? Promise<
          RawResponse<
            Operations["list_browser_providers"]["responses"][200]["content"]["application/json"]
          >
        >
      : PagePromise<
          Operations["list_browser_providers"]["responses"][200]["content"]["application/json"]
        >;
  };
  create: {
    (
      body: NonNullable<
        Operations["create_browser_provider"]["requestBody"]
      >["content"]["application/json"],
      options?: Options31,
    ): Decoded<
      A,
      Operations["create_browser_provider"]["responses"][201]["content"]["application/json"]
    >;
  };
};
type Resource28<A extends boolean = false> = {
  get: {
    (
      options?: Options71,
    ): Decoded<
      A,
      Operations["get_cloudflare_deployment"]["responses"][200]["content"]["application/json"]
    >;
  };
  cancelUpgrade: {
    (
      options: Options72,
    ): Decoded<
      A,
      Operations["cancel_cloudflare_deployment_upgrade"]["responses"][202]["content"]["application/json"]
    >;
  };
  retire: {
    (
      options: Options73,
    ): Decoded<
      A,
      Operations["retire_cloudflare_deployment"]["responses"][202]["content"]["application/json"]
    >;
  };
  retry: {
    (
      body: NonNullable<
        Operations["retry_cloudflare_deployment"]["requestBody"]
      >["content"]["application/json"],
      options: Options74,
    ): Decoded<
      A,
      Operations["retry_cloudflare_deployment"]["responses"][202]["content"]["application/json"]
    >;
  };
  upgrade: {
    (
      body: NonNullable<
        Operations["upgrade_cloudflare_deployment"]["requestBody"]
      >["content"]["application/json"],
      options: Options75,
    ): Decoded<
      A,
      Operations["upgrade_cloudflare_deployment"]["responses"][202]["content"]["application/json"]
    >;
  };
};
type Resource27<A extends boolean = false> = {
  (
    id: Operations["get_cloudflare_deployment"]["parameters"]["path"]["deployment_id"],
  ): Resource28<A>;
  list: {
    (
      options?: Options69,
    ): A extends true
      ? Promise<
          RawResponse<
            Operations["list_cloudflare_deployments"]["responses"][200]["content"]["application/json"]
          >
        >
      : PagePromise<
          Operations["list_cloudflare_deployments"]["responses"][200]["content"]["application/json"]
        >;
  };
  create: {
    (
      body: NonNullable<
        Operations["create_cloudflare_deployment"]["requestBody"]
      >["content"]["application/json"],
      options?: Options70,
    ): Decoded<
      A,
      Operations["create_cloudflare_deployment"]["responses"][202]["content"]["application/json"]
    >;
  };
};
type Resource34<A extends boolean = false> = {
  get: {
    (
      options: Options100,
    ): Decoded<
      A,
      Operations["define_connector_actions"]["responses"][200]["content"]["application/json"]
    >;
  };
};
type Resource35<A extends boolean = false> = {
  list: {
    (
      options?: Options101,
    ): A extends true
      ? Promise<
          RawResponse<
            Operations["index_connector_actions"]["responses"][200]["content"]["application/json"]
          >
        >
      : PagePromise<
          Operations["index_connector_actions"]["responses"][200]["content"]["application/json"]
        >;
  };
};
type Resource33<A extends boolean = false> = {
  list: {
    (
      options?: Options99,
    ): Decoded<
      A,
      Operations["list_connector_actions"]["responses"][200]["content"]["application/json"]
    >;
  };
  readonly definitions: Resource34<A>;
  readonly index: Resource35<A>;
};
type Resource37<A extends boolean = false> = {
  get: {
    (
      options?: Options103,
    ): Decoded<
      A,
      Operations["get_connector_event_type"]["responses"][200]["content"]["application/json"]
    >;
  };
};
type Resource36<A extends boolean = false> = {
  (
    id: Operations["get_connector_event_type"]["parameters"]["path"]["event_type"],
  ): Resource37<A>;
  list: {
    (
      options?: Options102,
    ): Decoded<
      A,
      Operations["list_connector_event_types"]["responses"][200]["content"]["application/json"]
    >;
  };
};
type Resource32<A extends boolean = false> = {
  get: {
    (
      options?: Options98,
    ): Decoded<
      A,
      Operations["get_connector_app"]["responses"][200]["content"]["application/json"]
    >;
  };
  readonly actions: Resource33<A>;
  readonly eventTypes: Resource36<A>;
};
type Resource31<A extends boolean = false> = {
  (
    id: Operations["get_connector_app"]["parameters"]["path"]["app"],
  ): Resource32<A>;
  list: {
    (
      options?: Options97,
    ): A extends true
      ? Promise<
          RawResponse<
            Operations["list_connector_apps"]["responses"][200]["content"]["application/json"]
          >
        >
      : PagePromise<
          Operations["list_connector_apps"]["responses"][200]["content"]["application/json"]
        >;
  };
};
type Resource38<A extends boolean = false> = {
  delete: { (options: Options104): Decoded<A, undefined> };
  get: {
    (
      options?: Options105,
    ): Decoded<
      A,
      Operations["get_connector_event_webhook"]["responses"][200]["content"]["application/json"]
    >;
  };
  create: {
    (
      options: Options106,
    ): Decoded<
      A,
      Operations["configure_connector_event_webhook"]["responses"][200]["content"]["application/json"]
    >;
  };
};
type Resource30<A extends boolean = false> = {
  delete: { (options: Options94): Decoded<A, undefined> };
  get: {
    (
      options?: Options95,
    ): Decoded<
      A,
      Operations["get_connector_provider"]["responses"][200]["content"]["application/json"]
    >;
  };
  update: {
    (
      body: NonNullable<
        Operations["update_connector_provider"]["requestBody"]
      >["content"]["application/json"],
      options: Options96,
    ): Decoded<
      A,
      Operations["update_connector_provider"]["responses"][200]["content"]["application/json"]
    >;
  };
  test: {
    (
      options?: Options107,
    ): Decoded<
      A,
      Operations["test_connector_provider"]["responses"][200]["content"]["application/json"]
    >;
  };
  readonly apps: Resource31<A>;
  readonly eventWebhook: Resource38<A>;
};
type Resource29<A extends boolean = false> = {
  (
    id: Operations["delete_connector_provider"]["parameters"]["path"]["provider_id"],
  ): Resource30<A>;
  list: {
    (
      options?: Options92,
    ): A extends true
      ? Promise<
          RawResponse<
            Operations["list_connector_providers"]["responses"][200]["content"]["application/json"]
          >
        >
      : PagePromise<
          Operations["list_connector_providers"]["responses"][200]["content"]["application/json"]
        >;
  };
  create: {
    (
      body: NonNullable<
        Operations["create_connector_provider"]["requestBody"]
      >["content"]["application/json"],
      options?: Options93,
    ): Decoded<
      A,
      Operations["create_connector_provider"]["responses"][201]["content"]["application/json"]
    >;
  };
};
type Resource41<A extends boolean = false> = {
  get: {
    (
      options?: Options138,
    ): Decoded<
      A,
      Operations["environment_provider_references"]["responses"][200]["content"]["application/json"]
    >;
  };
};
type Resource40<A extends boolean = false> = {
  delete: { (options: Options135): Decoded<A, undefined> };
  get: {
    (
      options?: Options136,
    ): Decoded<
      A,
      Operations["get_environment_provider"]["responses"][200]["content"]["application/json"]
    >;
  };
  update: {
    (
      body: NonNullable<
        Operations["update_environment_provider"]["requestBody"]
      >["content"]["application/json"],
      options: Options137,
    ): Decoded<
      A,
      Operations["update_environment_provider"]["responses"][200]["content"]["application/json"]
    >;
  };
  test: {
    (
      options?: Options139,
    ): Decoded<
      A,
      Operations["test_environment_provider"]["responses"][200]["content"]["application/json"]
    >;
  };
  readonly references: Resource41<A>;
};
type Resource39<A extends boolean = false> = {
  (
    id: Operations["delete_environment_provider"]["parameters"]["path"]["provider_id"],
  ): Resource40<A>;
  vercelOptions: {
    (
      body: NonNullable<
        Operations["vercel_provider_options"]["requestBody"]
      >["content"]["application/json"],
      options?: Options132,
    ): Decoded<
      A,
      Operations["vercel_provider_options"]["responses"][200]["content"]["application/json"]
    >;
  };
  list: {
    (
      options?: Options133,
    ): A extends true
      ? Promise<
          RawResponse<
            Operations["list_environment_providers"]["responses"][200]["content"]["application/json"]
          >
        >
      : PagePromise<
          Operations["list_environment_providers"]["responses"][200]["content"]["application/json"]
        >;
  };
  create: {
    (
      body: NonNullable<
        Operations["create_environment_provider"]["requestBody"]
      >["content"]["application/json"],
      options?: Options134,
    ): Decoded<
      A,
      Operations["create_environment_provider"]["responses"][201]["content"]["application/json"]
    >;
  };
};
type Resource43<A extends boolean = false> = {
  delete: { (options: Options222): Decoded<A, undefined> };
  get: {
    (
      options?: Options223,
    ): Decoded<
      A,
      Operations["get_memory_provider"]["responses"][200]["content"]["application/json"]
    >;
  };
  update: {
    (
      body: NonNullable<
        Operations["update_memory_provider"]["requestBody"]
      >["content"]["application/json"],
      options: Options224,
    ): Decoded<
      A,
      Operations["update_memory_provider"]["responses"][200]["content"]["application/json"]
    >;
  };
  test: {
    (
      options?: Options225,
    ): Decoded<
      A,
      Operations["test_memory_provider"]["responses"][200]["content"]["application/json"]
    >;
  };
};
type Resource42<A extends boolean = false> = {
  (
    id: Operations["delete_memory_provider"]["parameters"]["path"]["provider_id"],
  ): Resource43<A>;
  list: {
    (
      options?: Options220,
    ): A extends true
      ? Promise<
          RawResponse<
            Operations["list_memory_providers"]["responses"][200]["content"]["application/json"]
          >
        >
      : PagePromise<
          Operations["list_memory_providers"]["responses"][200]["content"]["application/json"]
        >;
  };
  create: {
    (
      body: NonNullable<
        Operations["create_memory_provider"]["requestBody"]
      >["content"]["application/json"],
      options?: Options221,
    ): Decoded<
      A,
      Operations["create_memory_provider"]["responses"][201]["content"]["application/json"]
    >;
  };
};
type Resource47<A extends boolean = false> = {
  create: {
    (
      body: NonNullable<
        Operations["complete_model_authorization"]["requestBody"]
      >["content"]["application/json"],
      options?: Options257,
    ): Decoded<
      A,
      Operations["complete_model_authorization"]["responses"][200]["content"]["application/json"]
    >;
  };
};
type Resource46<A extends boolean = false> = {
  delete: {
    (
      options?: Options255,
    ): Decoded<
      A,
      Operations["disconnect_model_authorization"]["responses"][200]["content"]["application/json"]
    >;
  };
  get: {
    (
      options?: Options256,
    ): Decoded<
      A,
      Operations["model_authorization"]["responses"][200]["content"]["application/json"]
    >;
  };
  readonly callback: Resource47<A>;
};
type Resource48<A extends boolean = false> = {
  get: {
    (
      options?: Options260,
    ): Decoded<
      A,
      Operations["discover_model_provider_models"]["responses"][200]["content"]["application/json"]
    >;
  };
};
type Resource45<A extends boolean = false> = {
  delete: { (options: Options252): Decoded<A, undefined> };
  get: {
    (
      options?: Options253,
    ): Decoded<
      A,
      Operations["get_model_provider"]["responses"][200]["content"]["application/json"]
    >;
  };
  update: {
    (
      body: NonNullable<
        Operations["update_model_provider"]["requestBody"]
      >["content"]["application/json"],
      options: Options254,
    ): Decoded<
      A,
      Operations["update_model_provider"]["responses"][200]["content"]["application/json"]
    >;
  };
  authorize: {
    (
      body: NonNullable<
        Operations["authorize_model"]["requestBody"]
      >["content"]["application/json"],
      options?: Options258,
    ): Decoded<
      A,
      Operations["authorize_model"]["responses"][200]["content"]["application/json"]
    >;
  };
  catalogPricing: {
    (
      options: Options259,
    ): Decoded<
      A,
      Operations["preview_model_catalog_pricing"]["responses"][200]["content"]["application/json"]
    >;
  };
  test: {
    (
      options?: Options261,
    ): Decoded<
      A,
      Operations["test_model_provider"]["responses"][200]["content"]["application/json"]
    >;
  };
  readonly authorization: Resource46<A>;
  readonly models: Resource48<A>;
};
type Resource44<A extends boolean = false> = {
  (
    id: Operations["delete_model_provider"]["parameters"]["path"]["provider_id"],
  ): Resource45<A>;
  list: {
    (
      options?: Options250,
    ): A extends true
      ? Promise<
          RawResponse<
            Operations["list_model_providers"]["responses"][200]["content"]["application/json"]
          >
        >
      : PagePromise<
          Operations["list_model_providers"]["responses"][200]["content"]["application/json"]
        >;
  };
  create: {
    (
      body: NonNullable<
        Operations["create_model_provider"]["requestBody"]
      >["content"]["application/json"],
      options?: Options251,
    ): Decoded<
      A,
      Operations["create_model_provider"]["responses"][201]["content"]["application/json"]
    >;
  };
};
type Resource50<A extends boolean = false> = {
  list: {
    (
      options?: Options295,
    ): Decoded<
      A,
      Operations["list_provider_types"]["responses"][200]["content"]["application/json"]
    >;
  };
};
type Resource49<A extends boolean = false> = {
  (
    id: Operations["list_provider_types"]["parameters"]["path"]["kind"],
  ): Resource50<A>;
};
type Resource52<A extends boolean = false> = {
  delete: { (options: Options436): Decoded<A, undefined> };
  get: {
    (
      options?: Options437,
    ): Decoded<
      A,
      Operations["get_web_provider"]["responses"][200]["content"]["application/json"]
    >;
  };
  update: {
    (
      body: NonNullable<
        Operations["update_web_provider"]["requestBody"]
      >["content"]["application/json"],
      options: Options438,
    ): Decoded<
      A,
      Operations["update_web_provider"]["responses"][200]["content"]["application/json"]
    >;
  };
  test: {
    (
      options?: Options439,
    ): Decoded<
      A,
      Operations["test_web_provider"]["responses"][200]["content"]["application/json"]
    >;
  };
};
type Resource51<A extends boolean = false> = {
  (
    id: Operations["delete_web_provider"]["parameters"]["path"]["provider_id"],
  ): Resource52<A>;
  list: {
    (
      options?: Options434,
    ): A extends true
      ? Promise<
          RawResponse<
            Operations["list_web_providers"]["responses"][200]["content"]["application/json"]
          >
        >
      : PagePromise<
          Operations["list_web_providers"]["responses"][200]["content"]["application/json"]
        >;
  };
  create: {
    (
      body: NonNullable<
        Operations["create_web_provider"]["requestBody"]
      >["content"]["application/json"],
      options?: Options435,
    ): Decoded<
      A,
      Operations["create_web_provider"]["responses"][201]["content"]["application/json"]
    >;
  };
};
type Resource24<A extends boolean = false> = {
  readonly browsers: Resource25<A>;
  readonly cloudflareDeployments: Resource27<A>;
  readonly connectors: Resource29<A>;
  readonly environments: Resource39<A>;
  readonly memories: Resource42<A>;
  readonly models: Resource44<A>;
  readonly types: Resource49<A>;
  readonly web: Resource51<A>;
};
type Resource54<A extends boolean = false> = {
  get: {
    (
      options?: Options39,
    ): Decoded<
      A,
      Operations["get_browser"]["responses"][200]["content"]["application/json"]
    >;
  };
  changeGeometry: {
    (
      body: NonNullable<
        Operations["change_browser_geometry"]["requestBody"]
      >["content"]["application/json"],
      options?: Options40,
    ): Decoded<
      A,
      Operations["change_browser_geometry"]["responses"][200]["content"]["application/json"]
    >;
  };
  handback: {
    (
      options: Options41,
    ): Decoded<
      A,
      Operations["handback_browser"]["responses"][200]["content"]["application/json"]
    >;
  };
  prepare: {
    (
      options?: Options42,
    ): Decoded<
      A,
      Operations["prepare_browser"]["responses"][200]["content"]["application/json"]
    >;
  };
  release: {
    (
      options: Options43,
    ): Decoded<
      A,
      Operations["release_browser"]["responses"][200]["content"]["application/json"]
    >;
  };
  renew: {
    (
      body: NonNullable<
        Operations["renew_browser_control"]["requestBody"]
      >["content"]["application/json"],
      options?: Options44,
    ): Decoded<
      A,
      Operations["renew_browser_control"]["responses"][200]["content"]["application/json"]
    >;
  };
  stop: {
    (
      options: Options45,
    ): Decoded<
      A,
      Operations["stop_browser"]["responses"][200]["content"]["application/json"]
    >;
  };
  takeover: {
    (
      body:
        | NonNullable<
            Operations["takeover_browser"]["requestBody"]
          >["content"]["application/json"]
        | undefined,
      options: Options46,
    ): Decoded<
      A,
      Operations["takeover_browser"]["responses"][200]["content"]["application/json"]
    >;
  };
  viewer: {
    (
      options?: Options47,
    ): Decoded<
      A,
      Operations["browser_viewer"]["responses"][200]["content"]["application/json"]
    >;
  };
};
type Resource53<A extends boolean = false> = {
  (
    id: Operations["get_browser"]["parameters"]["path"]["browser_id"],
  ): Resource54<A>;
  list: {
    (
      options?: Options36,
    ): A extends true
      ? Promise<
          RawResponse<
            Operations["list_browsers"]["responses"][200]["content"]["application/json"]
          >
        >
      : PagePromise<
          Operations["list_browsers"]["responses"][200]["content"]["application/json"]
        >;
  };
  create: {
    (
      body: NonNullable<
        Operations["create_browser"]["requestBody"]
      >["content"]["application/json"],
      options?: Options37,
    ): Decoded<
      A,
      Operations["create_browser"]["responses"][201]["content"]["application/json"]
    >;
  };
  attach: {
    (
      body: NonNullable<
        Operations["attach_browser"]["requestBody"]
      >["content"]["application/json"],
      options?: Options38,
    ): Decoded<
      A,
      Operations["attach_browser"]["responses"][201]["content"]["application/json"]
    >;
  };
};
type Resource56<A extends boolean = false> = {
  delete: { (options: Options50): Decoded<A, undefined> };
  get: {
    (
      options?: Options51,
    ): Decoded<
      A,
      Operations["get_budget"]["responses"][200]["content"]["application/json"]
    >;
  };
  update: {
    (
      body: NonNullable<
        Operations["update_budget"]["requestBody"]
      >["content"]["application/json"],
      options: Options52,
    ): Decoded<
      A,
      Operations["update_budget"]["responses"][200]["content"]["application/json"]
    >;
  };
  reset: {
    (
      options: Options53,
    ): Decoded<
      A,
      Operations["reset_budget"]["responses"][200]["content"]["application/json"]
    >;
  };
};
type Resource55<A extends boolean = false> = {
  (
    id: Operations["delete_budget"]["parameters"]["path"]["budget_id"],
  ): Resource56<A>;
  list: {
    (
      options?: Options48,
    ): A extends true
      ? Promise<
          RawResponse<
            Operations["list_budgets"]["responses"][200]["content"]["application/json"]
          >
        >
      : PagePromise<
          Operations["list_budgets"]["responses"][200]["content"]["application/json"]
        >;
  };
  create: {
    (
      body: NonNullable<
        Operations["create_budget"]["requestBody"]
      >["content"]["application/json"],
      options?: Options49,
    ): Decoded<
      A,
      Operations["create_budget"]["responses"][201]["content"]["application/json"]
    >;
  };
};
type Resource61<A extends boolean = false> = {
  get: { (options?: Options356): Decoded<A, BinaryBody> };
};
type Resource63<A extends boolean = false> = {
  get: { (options?: Options357): Decoded<A, BinaryBody> };
};
type Resource62<A extends boolean = false> = {
  (
    id: Operations["read_skill_file"]["parameters"]["path"]["path"],
  ): Resource63<A>;
};
type Resource60<A extends boolean = false> = {
  get: {
    (
      options?: Options355,
    ): Decoded<
      A,
      Operations["get_skill_revision"]["responses"][200]["content"]["application/json"]
    >;
  };
  setDefault: {
    (
      options: Options358,
    ): Decoded<
      A,
      Operations["set_default_skill_revision"]["responses"][200]["content"]["application/json"]
    >;
  };
  readonly content: Resource61<A>;
  readonly files: Resource62<A>;
};
type Resource59<A extends boolean = false> = {
  (
    id: Operations["get_skill_revision"]["parameters"]["path"]["revision_id"],
  ): Resource60<A>;
  list: {
    (
      options?: Options353,
    ): A extends true
      ? Promise<
          RawResponse<
            Operations["list_skill_revisions"]["responses"][200]["content"]["application/json"]
          >
        >
      : PagePromise<
          Operations["list_skill_revisions"]["responses"][200]["content"]["application/json"]
        >;
  };
  create: {
    (
      body: NonNullable<
        Operations["create_skill_revision"]["requestBody"]
      >["content"]["application/json"],
      options: Options354,
    ): Decoded<
      A,
      | Operations["create_skill_revision"]["responses"][200]["content"]["application/json"]
      | Operations["create_skill_revision"]["responses"][201]["content"]["application/json"]
    >;
  };
};
type Resource58<A extends boolean = false> = {
  get: {
    (
      options?: Options349,
    ): Decoded<
      A,
      Operations["get_skill"]["responses"][200]["content"]["application/json"]
    >;
  };
  update: {
    (
      body: NonNullable<
        Operations["update_skill"]["requestBody"]
      >["content"]["application/json"],
      options: Options350,
    ): Decoded<
      A,
      Operations["update_skill"]["responses"][200]["content"]["application/json"]
    >;
  };
  archive: {
    (
      options: Options351,
    ): Decoded<
      A,
      Operations["archive_skill"]["responses"][200]["content"]["application/json"]
    >;
  };
  duplicate: {
    (
      body: NonNullable<
        Operations["duplicate_skill"]["requestBody"]
      >["content"]["application/json"],
      options?: Options352,
    ): Decoded<
      A,
      Operations["duplicate_skill"]["responses"][201]["content"]["application/json"]
    >;
  };
  unarchive: {
    (
      options: Options359,
    ): Decoded<
      A,
      Operations["unarchive_skill"]["responses"][200]["content"]["application/json"]
    >;
  };
  readonly revisions: Resource59<A>;
};
type Resource66<A extends boolean = false> = {
  get: { (options?: Options56): Decoded<A, BinaryBody> };
};
type Resource65<A extends boolean = false> = {
  get: {
    (
      options?: Options55,
    ): Decoded<
      A,
      Operations["get_builtin_skill"]["responses"][200]["content"]["application/json"]
    >;
  };
  readonly content: Resource66<A>;
};
type Resource64<A extends boolean = false> = {
  (
    id: Operations["get_builtin_skill"]["parameters"]["path"]["name"],
  ): Resource65<A>;
  list: {
    (
      options?: Options54,
    ): Decoded<
      A,
      Operations["list_builtin_skills"]["responses"][200]["content"]["application/json"]
    >;
  };
};
type Resource57<A extends boolean = false> = {
  (
    id: Operations["get_skill"]["parameters"]["path"]["skill_id"],
  ): Resource58<A>;
  list: {
    (
      options?: Options346,
    ): A extends true
      ? Promise<
          RawResponse<
            Operations["list_skills"]["responses"][200]["content"]["application/json"]
          >
        >
      : PagePromise<
          Operations["list_skills"]["responses"][200]["content"]["application/json"]
        >;
  };
  create: {
    (
      body: NonNullable<
        Operations["create_skill"]["requestBody"]
      >["content"]["application/json"],
      options?: Options347,
    ): Decoded<
      A,
      Operations["create_skill"]["responses"][201]["content"]["application/json"]
    >;
  };
  validate: {
    (
      body: NonNullable<
        Operations["validate_skill"]["requestBody"]
      >["content"]["application/json"],
      options?: Options348,
    ): Decoded<
      A,
      Operations["validate_skill"]["responses"][200]["content"]["application/json"]
    >;
  };
  readonly builtin: Resource64<A>;
};
type Resource69<A extends boolean = false> = {
  check: {
    (
      options?: Options150,
    ): Decoded<
      A,
      Operations["check_computer"]["responses"][200]["content"]["application/json"]
    >;
  };
};
type Resource70<A extends boolean = false> = {
  get: {
    (
      options?: Options151,
    ): Decoded<
      A,
      Operations["get_environment_creation"]["responses"][200]["content"]["application/json"]
    >;
  };
};
type Resource71<A extends boolean = false> = {
  list: {
    (
      options?: Options152,
    ): A extends true
      ? Promise<
          RawResponse<
            Operations["list_environment_credential_sessions"]["responses"][200]["content"]["application/json"]
          >
        >
      : PagePromise<
          Operations["list_environment_credential_sessions"]["responses"][200]["content"]["application/json"]
        >;
  };
};
type Resource72<A extends boolean = false> = {
  replace: {
    (
      body: NonNullable<
        Operations["set_environment_debug_hold"]["requestBody"]
      >["content"]["application/json"],
      options: Options153,
    ): Decoded<
      A,
      Operations["set_environment_debug_hold"]["responses"][200]["content"]["application/json"]
    >;
  };
};
type Resource73<A extends boolean = false> = {
  get: {
    (
      options?: Options154,
    ): Decoded<
      A,
      Operations["get_desktop_control"]["responses"][200]["content"]["application/json"]
    >;
  };
  handback: {
    (
      options: Options155,
    ): Decoded<
      A,
      Operations["return_desktop_control"]["responses"][200]["content"]["application/json"]
    >;
  };
  renew: {
    (
      body: NonNullable<
        Operations["renew_desktop_control"]["requestBody"]
      >["content"]["application/json"],
      options?: Options156,
    ): Decoded<
      A,
      Operations["renew_desktop_control"]["responses"][200]["content"]["application/json"]
    >;
  };
  takeover: {
    (
      body: NonNullable<
        Operations["take_over_desktop"]["requestBody"]
      >["content"]["application/json"],
      options: Options157,
    ): Decoded<
      A,
      Operations["take_over_desktop"]["responses"][200]["content"]["application/json"]
    >;
  };
};
type Resource74<A extends boolean = false> = {
  get: { (options?: Options158): Decoded<A, BinaryBody> };
};
type Resource75<A extends boolean = false> = {
  access: {
    (
      body: NonNullable<
        Operations["access_instance_files"]["requestBody"]
      >["content"]["application/json"],
      options?: Options160,
    ): Decoded<
      A,
      Operations["access_instance_files"]["responses"][200]["content"]["application/json"]
    >;
  };
};
type Resource77<A extends boolean = false> = {
  get: {
    (
      options?: Options161,
    ): Decoded<
      A,
      Operations["get_kubernetes_environment_diagnostics"]["responses"][200]["content"]["application/json"]
    >;
  };
};
type Resource78<A extends boolean = false> = {
  get: {
    (
      options?: Options162,
    ): Decoded<
      A,
      Operations["get_kubernetes_environment_logs"]["responses"][200]["content"]["application/json"]
    >;
  };
};
type Resource76<A extends boolean = false> = {
  readonly diagnostics: Resource77<A>;
  readonly logs: Resource78<A>;
};
type Resource79<A extends boolean = false> = {
  replace: {
    (
      body: NonNullable<
        Operations["select_metrics_source"]["requestBody"]
      >["content"]["application/json"],
      options: Options163,
    ): Decoded<
      A,
      Operations["select_metrics_source"]["responses"][200]["content"]["application/json"]
    >;
  };
};
type Resource81<A extends boolean = false> = {
  get: {
    (
      options?: Options164,
    ): Decoded<
      A,
      Operations["get_collector_status"]["responses"][200]["content"]["application/json"]
    >;
  };
};
type Resource80<A extends boolean = false> = {
  query: {
    (
      body: NonNullable<
        Operations["query_environment_metrics"]["requestBody"]
      >["content"]["application/json"],
      options?: Options165,
    ): Decoded<
      A,
      Operations["query_environment_metrics"]["responses"][200]["content"]["application/json"]
    >;
  };
  readonly collector: Resource81<A>;
};
type Resource68<A extends boolean = false> = {
  delete: {
    (
      options: Options147,
    ): Decoded<
      A,
      Operations["delete_environment"]["responses"][202]["content"]["application/json"]
    >;
  };
  get: {
    (
      options?: Options148,
    ): Decoded<
      A,
      Operations["get_environment"]["responses"][200]["content"]["application/json"]
    >;
  };
  update: {
    (
      body: NonNullable<
        Operations["update_environment"]["requestBody"]
      >["content"]["application/json"],
      options: Options149,
    ): Decoded<
      A,
      Operations["update_environment"]["responses"][200]["content"]["application/json"]
    >;
  };
  desktopViewer: {
    (
      body: NonNullable<
        Operations["open_desktop_viewer"]["requestBody"]
      >["content"]["application/json"],
      options?: Options159,
    ): Decoded<
      A,
      Operations["open_desktop_viewer"]["responses"][200]["content"]["application/json"]
    >;
  };
  retryCreation: {
    (
      options: Options166,
    ): Decoded<
      A,
      Operations["retry_environment_creation"]["responses"][202]["content"]["application/json"]
    >;
  };
  start: {
    (
      options: Options167,
    ): Decoded<
      A,
      Operations["start_environment"]["responses"][202]["content"]["application/json"]
    >;
  };
  stop: {
    (
      options: Options168,
    ): Decoded<
      A,
      Operations["stop_environment"]["responses"][202]["content"]["application/json"]
    >;
  };
  readonly computer: Resource69<A>;
  readonly creation: Resource70<A>;
  readonly credentialSessions: Resource71<A>;
  readonly debugHold: Resource72<A>;
  readonly desktopControl: Resource73<A>;
  readonly desktopPreview: Resource74<A>;
  readonly files: Resource75<A>;
  readonly kubernetes: Resource76<A>;
  readonly metricsBinding: Resource79<A>;
  readonly metrics: Resource80<A>;
};
type Resource84<A extends boolean = false> = {
  update: {
    (
      body: NonNullable<
        Operations["change_client_environment_status"]["requestBody"]
      >["content"]["application/json"],
      options: Options68,
    ): Decoded<
      A,
      Operations["change_client_environment_status"]["responses"][200]["content"]["application/json"]
    >;
  };
};
type Resource83<A extends boolean = false> = {
  get: {
    (
      options?: Options65,
    ): Decoded<
      A,
      Operations["get_client_environment"]["responses"][200]["content"]["application/json"]
    >;
  };
  revokeCredential: {
    (
      options: Options66,
    ): Decoded<
      A,
      Operations["revoke_client_environment_credential"]["responses"][200]["content"]["application/json"]
    >;
  };
  rotateCredential: {
    (
      options: Options67,
    ): Decoded<
      A,
      Operations["rotate_client_environment_credential"]["responses"][200]["content"]["application/json"]
    >;
  };
  readonly status: Resource84<A>;
};
type Resource86<A extends boolean = false> = {
  get: {
    (
      options?: Options60,
    ): Decoded<
      A,
      Operations["get_client_pairing"]["responses"][200]["content"]["application/json"]
    >;
  };
  approve: {
    (
      body: NonNullable<
        Operations["approve_client_pairing"]["requestBody"]
      >["content"]["application/json"],
      options?: Options61,
    ): Decoded<
      A,
      Operations["approve_client_pairing"]["responses"][200]["content"]["application/json"]
    >;
  };
  cancel: {
    (
      options?: Options62,
    ): Decoded<
      A,
      Operations["cancel_client_pairing"]["responses"][200]["content"]["application/json"]
    >;
  };
  claim: {
    (
      body: NonNullable<
        Operations["claim_client_pairing"]["requestBody"]
      >["content"]["application/json"],
      options: Options63,
    ): Decoded<
      A,
      Operations["claim_client_pairing"]["responses"][200]["content"]["application/json"]
    >;
  };
  recognize: {
    (
      body: NonNullable<
        Operations["recognize_client_pairing"]["requestBody"]
      >["content"]["application/json"],
      options: Options64,
    ): Decoded<
      A,
      Operations["recognize_client_pairing"]["responses"][200]["content"]["application/json"]
    >;
  };
};
type Resource85<A extends boolean = false> = {
  (
    id: Operations["get_client_pairing"]["parameters"]["path"]["pairing_id"],
  ): Resource86<A>;
  create: {
    (
      options?: Options59,
    ): Decoded<
      A,
      Operations["create_client_pairing"]["responses"][201]["content"]["application/json"]
    >;
  };
};
type Resource82<A extends boolean = false> = {
  (
    id: Operations["get_client_environment"]["parameters"]["path"]["environment_id"],
  ): Resource83<A>;
  create: {
    (
      body: NonNullable<
        Operations["register_client_environment"]["requestBody"]
      >["content"]["application/json"],
      options?: Options57,
    ): Decoded<
      A,
      | Operations["register_client_environment"]["responses"][200]["content"]["application/json"]
      | Operations["register_client_environment"]["responses"][201]["content"]["application/json"]
    >;
  };
  connect: {
    (
      body: NonNullable<
        Operations["connect_client_environment"]["requestBody"]
      >["content"]["application/json"],
      options?: Options58,
    ): Decoded<
      A,
      | Operations["connect_client_environment"]["responses"][200]["content"]["application/json"]
      | Operations["connect_client_environment"]["responses"][201]["content"]["application/json"]
    >;
  };
  readonly pairings: Resource85<A>;
};
type Resource89<A extends boolean = false> = {
  list: {
    (
      options?: Options129,
    ): A extends true
      ? Promise<
          RawResponse<
            Operations["list_credential_sessions"]["responses"][200]["content"]["application/json"]
          >
        >
      : PagePromise<
          Operations["list_credential_sessions"]["responses"][200]["content"]["application/json"]
        >;
  };
};
type Resource90<A extends boolean = false> = {
  replace: {
    (
      body: NonNullable<
        Operations["rotate_egress_credential"]["requestBody"]
      >["content"]["application/json"],
      options: Options131,
    ): Decoded<
      A,
      Operations["rotate_egress_credential"]["responses"][202]["content"]["application/json"]
    >;
  };
};
type Resource88<A extends boolean = false> = {
  get: {
    (
      options?: Options125,
    ): Decoded<
      A,
      Operations["get_egress_credential"]["responses"][200]["content"]["application/json"]
    >;
  };
  update: {
    (
      body: NonNullable<
        Operations["update_egress_credential"]["requestBody"]
      >["content"]["application/json"],
      options: Options126,
    ): Decoded<
      A,
      Operations["update_egress_credential"]["responses"][200]["content"]["application/json"]
    >;
  };
  refresh: {
    (
      options?: Options127,
    ): Decoded<
      A,
      Operations["refresh_egress_credential"]["responses"][202]["content"]["application/json"]
    >;
  };
  revoke: {
    (
      options: Options128,
    ): Decoded<
      A,
      Operations["revoke_egress_credential"]["responses"][202]["content"]["application/json"]
    >;
  };
  sync: {
    (
      options?: Options130,
    ): Decoded<
      A,
      Operations["sync_egress_credential"]["responses"][200]["content"]["application/json"]
    >;
  };
  readonly sessions: Resource89<A>;
  readonly value: Resource90<A>;
};
type Resource87<A extends boolean = false> = {
  (
    id: Operations["get_egress_credential"]["parameters"]["path"]["credential_id"],
  ): Resource88<A>;
  list: {
    (
      options?: Options123,
    ): A extends true
      ? Promise<
          RawResponse<
            Operations["list_egress_credentials"]["responses"][200]["content"]["application/json"]
          >
        >
      : PagePromise<
          Operations["list_egress_credentials"]["responses"][200]["content"]["application/json"]
        >;
  };
  create: {
    (
      body: NonNullable<
        Operations["create_egress_credential"]["requestBody"]
      >["content"]["application/json"],
      options?: Options124,
    ): Decoded<
      A,
      Operations["create_egress_credential"]["responses"][201]["content"]["application/json"]
    >;
  };
};
type Resource92<A extends boolean = false> = {
  get: {
    (
      options?: Options142,
    ): Decoded<
      A,
      Operations["get_environment_template"]["responses"][200]["content"]["application/json"]
    >;
  };
  update: {
    (
      body: NonNullable<
        Operations["update_environment_template"]["requestBody"]
      >["content"]["application/json"],
      options: Options143,
    ): Decoded<
      A,
      Operations["update_environment_template"]["responses"][200]["content"]["application/json"]
    >;
  };
  duplicate: {
    (
      body: NonNullable<
        Operations["duplicate_environment_template"]["requestBody"]
      >["content"]["application/json"],
      options?: Options144,
    ): Decoded<
      A,
      Operations["duplicate_environment_template"]["responses"][201]["content"]["application/json"]
    >;
  };
};
type Resource91<A extends boolean = false> = {
  (
    id: Operations["get_environment_template"]["parameters"]["path"]["template_id"],
  ): Resource92<A>;
  list: {
    (
      options?: Options140,
    ): A extends true
      ? Promise<
          RawResponse<
            Operations["list_environment_templates"]["responses"][200]["content"]["application/json"]
          >
        >
      : PagePromise<
          Operations["list_environment_templates"]["responses"][200]["content"]["application/json"]
        >;
  };
  create: {
    (
      body: NonNullable<
        Operations["create_environment_template"]["requestBody"]
      >["content"]["application/json"],
      options?: Options141,
    ): Decoded<
      A,
      Operations["create_environment_template"]["responses"][201]["content"]["application/json"]
    >;
  };
};
type Resource67<A extends boolean = false> = {
  (
    id: Operations["delete_environment"]["parameters"]["path"]["environment_id"],
  ): Resource68<A>;
  list: {
    (
      options?: Options145,
    ): A extends true
      ? Promise<
          RawResponse<
            Operations["list_environments"]["responses"][200]["content"]["application/json"]
          >
        >
      : PagePromise<
          Operations["list_environments"]["responses"][200]["content"]["application/json"]
        >;
  };
  create: {
    (
      body: NonNullable<
        Operations["create_environment"]["requestBody"]
      >["content"]["application/json"],
      options?: Options146,
    ): Decoded<
      A,
      Operations["create_environment"]["responses"][201]["content"]["application/json"]
    >;
  };
  readonly clients: Resource82<A>;
  readonly egressCredentials: Resource87<A>;
  readonly templates: Resource91<A>;
};
type Resource96<A extends boolean = false> = {
  execute: {
    (
      body: NonNullable<
        Operations["execute_connection_tool"]["requestBody"]
      >["content"]["application/json"],
      options?: Options88,
    ): Decoded<
      A,
      Operations["execute_connection_tool"]["responses"][200]["content"]["application/json"]
    >;
  };
};
type Resource97<A extends boolean = false> = {
  get: {
    (
      options: Options86,
    ): Decoded<
      A,
      Operations["define_connection_tools"]["responses"][200]["content"]["application/json"]
    >;
  };
};
type Resource98<A extends boolean = false> = {
  list: {
    (
      options?: Options87,
    ): A extends true
      ? Promise<
          RawResponse<
            Operations["index_connection_tools"]["responses"][200]["content"]["application/json"]
          >
        >
      : PagePromise<
          Operations["index_connection_tools"]["responses"][200]["content"]["application/json"]
        >;
  };
};
type Resource95<A extends boolean = false> = {
  (
    id: Operations["execute_connection_tool"]["parameters"]["path"]["tool_name"],
  ): Resource96<A>;
  list: {
    (
      options?: Options85,
    ): Decoded<
      A,
      Operations["list_connection_tools"]["responses"][200]["content"]["application/json"]
    >;
  };
  readonly definitions: Resource97<A>;
  readonly index: Resource98<A>;
};
type Resource94<A extends boolean = false> = {
  get: {
    (
      options?: Options80,
    ): Decoded<
      A,
      Operations["get_connection"]["responses"][200]["content"]["application/json"]
    >;
  };
  update: {
    (
      body: NonNullable<
        Operations["update_connection"]["requestBody"]
      >["content"]["application/json"],
      options: Options81,
    ): Decoded<
      A,
      Operations["update_connection"]["responses"][200]["content"]["application/json"]
    >;
  };
  authorize: {
    (
      body: NonNullable<
        Operations["authorize_connection"]["requestBody"]
      >["content"]["application/json"],
      options: Options82,
    ): Decoded<
      A,
      Operations["authorize_connection"]["responses"][200]["content"]["application/json"]
    >;
  };
  revoke: {
    (
      options: Options83,
    ): Decoded<
      A,
      Operations["revoke_connection"]["responses"][200]["content"]["application/json"]
    >;
  };
  test: {
    (
      options?: Options84,
    ): Decoded<
      A,
      Operations["test_connection"]["responses"][200]["content"]["application/json"]
    >;
  };
  readonly tools: Resource95<A>;
};
type Resource99<A extends boolean = false> = {
  get: {
    (
      options: Options78,
    ): Decoded<
      A,
      Operations["complete_authorization"]["responses"][200]["content"]["application/json"]
    >;
  };
};
type Resource100<A extends boolean = false> = {
  get: {
    (
      options?: Options79,
    ): Decoded<
      A,
      Operations["get_redirect_uri"]["responses"][200]["content"]["application/json"]
    >;
  };
};
type Resource101<A extends boolean = false> = {
  list: {
    (
      options?: Options185,
    ): A extends true
      ? Promise<
          RawResponse<
            Operations["list_mcp_servers"]["responses"][200]["content"]["application/json"]
          >
        >
      : PagePromise<
          Operations["list_mcp_servers"]["responses"][200]["content"]["application/json"]
        >;
  };
};
type Resource93<A extends boolean = false> = {
  (
    id: Operations["get_connection"]["parameters"]["path"]["connection_id"],
  ): Resource94<A>;
  list: {
    (
      options?: Options76,
    ): A extends true
      ? Promise<
          RawResponse<
            Operations["list_connections"]["responses"][200]["content"]["application/json"]
          >
        >
      : PagePromise<
          Operations["list_connections"]["responses"][200]["content"]["application/json"]
        >;
  };
  create: {
    (
      body: NonNullable<
        Operations["create_connection"]["requestBody"]
      >["content"]["application/json"],
      options?: Options77,
    ): Decoded<
      A,
      Operations["create_connection"]["responses"][201]["content"]["application/json"]
    >;
  };
  readonly callback: Resource99<A>;
  readonly redirectUri: Resource100<A>;
  readonly mcpServers: Resource101<A>;
};
type Resource104<A extends boolean = false> = {
  get: {
    (
      options?: Options90,
    ): Decoded<
      A,
      Operations["get_connector_event"]["responses"][200]["content"]["application/json"]
    >;
  };
  retry: {
    (
      options: Options91,
    ): Decoded<
      A,
      Operations["retry_connector_event"]["responses"][200]["content"]["application/json"]
    >;
  };
};
type Resource103<A extends boolean = false> = {
  (
    id: Operations["get_connector_event"]["parameters"]["path"]["event_id"],
  ): Resource104<A>;
  list: {
    (
      options?: Options89,
    ): A extends true
      ? Promise<
          RawResponse<
            Operations["list_connector_events"]["responses"][200]["content"]["application/json"]
          >
        >
      : PagePromise<
          Operations["list_connector_events"]["responses"][200]["content"]["application/json"]
        >;
  };
};
type Resource106<A extends boolean = false> = {
  get: {
    (
      options?: Options110,
    ): Decoded<
      A,
      Operations["get_connector_trigger"]["responses"][200]["content"]["application/json"]
    >;
  };
  update: {
    (
      body: NonNullable<
        Operations["update_connector_trigger"]["requestBody"]
      >["content"]["application/json"],
      options: Options111,
    ): Decoded<
      A,
      Operations["update_connector_trigger"]["responses"][200]["content"]["application/json"]
    >;
  };
  enable: {
    (
      options: Options112,
    ): Decoded<
      A,
      Operations["enable_connector_trigger"]["responses"][200]["content"]["application/json"]
    >;
  };
  pause: {
    (
      options: Options113,
    ): Decoded<
      A,
      Operations["pause_connector_trigger"]["responses"][200]["content"]["application/json"]
    >;
  };
  reconcile: {
    (
      options: Options114,
    ): Decoded<
      A,
      Operations["reconcile_connector_trigger"]["responses"][200]["content"]["application/json"]
    >;
  };
  retire: {
    (
      options: Options115,
    ): Decoded<
      A,
      Operations["retire_connector_trigger"]["responses"][200]["content"]["application/json"]
    >;
  };
};
type Resource105<A extends boolean = false> = {
  (
    id: Operations["get_connector_trigger"]["parameters"]["path"]["trigger_id"],
  ): Resource106<A>;
  list: {
    (
      options?: Options108,
    ): A extends true
      ? Promise<
          RawResponse<
            Operations["list_connector_triggers"]["responses"][200]["content"]["application/json"]
          >
        >
      : PagePromise<
          Operations["list_connector_triggers"]["responses"][200]["content"]["application/json"]
        >;
  };
  create: {
    (
      body: NonNullable<
        Operations["create_connector_trigger"]["requestBody"]
      >["content"]["application/json"],
      options: Options109,
    ): Decoded<
      A,
      | Operations["create_connector_trigger"]["responses"][200]["content"]["application/json"]
      | Operations["create_connector_trigger"]["responses"][201]["content"]["application/json"]
    >;
  };
};
type Resource102<A extends boolean = false> = {
  readonly events: Resource103<A>;
  readonly triggers: Resource105<A>;
};
type Resource110<A extends boolean = false> = {
  query: {
    (
      body: NonNullable<
        Operations["query_device_metrics"]["requestBody"]
      >["content"]["application/json"],
      options?: Options121,
    ): Decoded<
      A,
      Operations["query_device_metrics"]["responses"][200]["content"]["application/json"]
    >;
  };
};
type Resource109<A extends boolean = false> = {
  delete: { (options: Options118): Decoded<A, undefined> };
  get: {
    (
      options?: Options119,
    ): Decoded<
      A,
      Operations["get_device"]["responses"][200]["content"]["application/json"]
    >;
  };
  update: {
    (
      body: NonNullable<
        Operations["update_device"]["requestBody"]
      >["content"]["application/json"],
      options: Options120,
    ): Decoded<
      A,
      Operations["update_device"]["responses"][200]["content"]["application/json"]
    >;
  };
  rotateCredential: {
    (
      options: Options122,
    ): Decoded<
      A,
      Operations["rotate_device_credential"]["responses"][200]["content"]["application/json"]
    >;
  };
  readonly metrics: Resource110<A>;
};
type Resource108<A extends boolean = false> = {
  (
    id: Operations["delete_device"]["parameters"]["path"]["device_id"],
  ): Resource109<A>;
  list: {
    (
      options?: Options116,
    ): A extends true
      ? Promise<
          RawResponse<
            Operations["list_devices"]["responses"][200]["content"]["application/json"]
          >
        >
      : PagePromise<
          Operations["list_devices"]["responses"][200]["content"]["application/json"]
        >;
  };
  create: {
    (
      body: NonNullable<
        Operations["create_device"]["requestBody"]
      >["content"]["application/json"],
      options?: Options117,
    ): Decoded<
      A,
      Operations["create_device"]["responses"][201]["content"]["application/json"]
    >;
  };
};
type Resource112<A extends boolean = false> = {
  delete: { (options: Options238): Decoded<A, undefined> };
  get: {
    (
      options?: Options239,
    ): Decoded<
      A,
      Operations["get_dashboard"]["responses"][200]["content"]["application/json"]
    >;
  };
  update: {
    (
      body: NonNullable<
        Operations["update_dashboard"]["requestBody"]
      >["content"]["application/json"],
      options: Options240,
    ): Decoded<
      A,
      Operations["update_dashboard"]["responses"][200]["content"]["application/json"]
    >;
  };
};
type Resource113<A extends boolean = false> = {
  get: {
    (
      options?: Options237,
    ): Decoded<
      A,
      Operations["get_dashboard_preset"]["responses"][200]["content"]["application/json"]
    >;
  };
};
type Resource111<A extends boolean = false> = {
  (
    id: Operations["delete_dashboard"]["parameters"]["path"]["dashboard_id"],
  ): Resource112<A>;
  list: {
    (
      options?: Options235,
    ): A extends true
      ? Promise<
          RawResponse<
            Operations["list_dashboards"]["responses"][200]["content"]["application/json"]
          >
        >
      : PagePromise<
          Operations["list_dashboards"]["responses"][200]["content"]["application/json"]
        >;
  };
  create: {
    (
      body: NonNullable<
        Operations["create_dashboard"]["requestBody"]
      >["content"]["application/json"],
      options?: Options236,
    ): Decoded<
      A,
      Operations["create_dashboard"]["responses"][201]["content"]["application/json"]
    >;
  };
  readonly preset: Resource113<A>;
};
type Resource115<A extends boolean = false> = {
  delete: { (options: Options245): Decoded<A, undefined> };
  get: {
    (
      options?: Options246,
    ): Decoded<
      A,
      Operations["get_metrics_data_source"]["responses"][200]["content"]["application/json"]
    >;
  };
  update: {
    (
      body: NonNullable<
        Operations["update_metrics_data_source"]["requestBody"]
      >["content"]["application/json"],
      options: Options247,
    ): Decoded<
      A,
      Operations["update_metrics_data_source"]["responses"][200]["content"]["application/json"]
    >;
  };
  query: {
    (
      body: NonNullable<
        Operations["query_metrics_data_source"]["requestBody"]
      >["content"]["application/json"],
      options?: Options248,
    ): Decoded<
      A,
      Operations["query_metrics_data_source"]["responses"][200]["content"]["application/json"]
    >;
  };
};
type Resource116<A extends boolean = false> = {
  get: {
    (
      options?: Options243,
    ): Decoded<
      A,
      Operations["get_metrics_capabilities"]["responses"][200]["content"]["application/json"]
    >;
  };
};
type Resource117<A extends boolean = false> = {
  get: {
    (
      options?: Options244,
    ): Decoded<
      A,
      Operations["get_metrics_deployment_preset"]["responses"][200]["content"]["application/json"]
    >;
  };
};
type Resource114<A extends boolean = false> = {
  (
    id: Operations["delete_metrics_data_source"]["parameters"]["path"]["source_id"],
  ): Resource115<A>;
  list: {
    (
      options?: Options241,
    ): A extends true
      ? Promise<
          RawResponse<
            Operations["list_metrics_data_sources"]["responses"][200]["content"]["application/json"]
          >
        >
      : PagePromise<
          Operations["list_metrics_data_sources"]["responses"][200]["content"]["application/json"]
        >;
  };
  create: {
    (
      body: NonNullable<
        Operations["create_metrics_data_source"]["requestBody"]
      >["content"]["application/json"],
      options?: Options242,
    ): Decoded<
      A,
      Operations["create_metrics_data_source"]["responses"][201]["content"]["application/json"]
    >;
  };
  readonly capabilities: Resource116<A>;
  readonly deploymentPreset: Resource117<A>;
};
type Resource107<A extends boolean = false> = {
  readonly devices: Resource108<A>;
  readonly dashboards: Resource111<A>;
  readonly dataSources: Resource114<A>;
};
type Resource120<A extends boolean = false> = {
  list: {
    (
      options?: Options181,
    ): A extends true
      ? Promise<
          RawResponse<
            Operations["list_finding_recurrences"]["responses"][200]["content"]["application/json"]
          >
        >
      : PagePromise<
          Operations["list_finding_recurrences"]["responses"][200]["content"]["application/json"]
        >;
  };
};
type Resource119<A extends boolean = false> = {
  get: {
    (
      options?: Options179,
    ): Decoded<
      A,
      Operations["get_finding"]["responses"][200]["content"]["application/json"]
    >;
  };
  update: {
    (
      body: NonNullable<
        Operations["update_finding"]["requestBody"]
      >["content"]["application/json"],
      options: Options180,
    ): Decoded<
      A,
      Operations["update_finding"]["responses"][200]["content"]["application/json"]
    >;
  };
  readonly recurrences: Resource120<A>;
};
type Resource122<A extends boolean = false> = {
  get: {
    (
      options?: Options172,
    ): Decoded<
      A,
      Operations["get_finding_analysis"]["responses"][200]["content"]["application/json"]
    >;
  };
};
type Resource121<A extends boolean = false> = {
  (
    id: Operations["get_finding_analysis"]["parameters"]["path"]["analysis_id"],
  ): Resource122<A>;
  list: {
    (
      options?: Options170,
    ): A extends true
      ? Promise<
          RawResponse<
            Operations["list_finding_analyses"]["responses"][200]["content"]["application/json"]
          >
        >
      : PagePromise<
          Operations["list_finding_analyses"]["responses"][200]["content"]["application/json"]
        >;
  };
  create: {
    (
      body: NonNullable<
        Operations["start_analysis"]["requestBody"]
      >["content"]["application/json"],
      options: Options171,
    ): Decoded<
      A,
      | Operations["start_analysis"]["responses"][200]["content"]["application/json"]
      | Operations["start_analysis"]["responses"][201]["content"]["application/json"]
    >;
  };
};
type Resource124<A extends boolean = false> = {
  get: {
    (
      options?: Options176,
    ): Decoded<
      A,
      Operations["get_finding_automation_status"]["responses"][200]["content"]["application/json"]
    >;
  };
};
type Resource123<A extends boolean = false> = {
  get: {
    (
      options?: Options173,
    ): Decoded<
      A,
      Operations["get_finding_automation"]["responses"][200]["content"]["application/json"]
    >;
  };
  update: {
    (
      body: NonNullable<
        Operations["configure_finding_automation"]["requestBody"]
      >["content"]["application/json"],
      options: Options174,
    ): Decoded<
      A,
      Operations["configure_finding_automation"]["responses"][200]["content"]["application/json"]
    >;
  };
  runNow: {
    (
      options: Options175,
    ): Decoded<
      A,
      Operations["run_finding_automation"]["responses"][200]["content"]["application/json"]
    >;
  };
  readonly status: Resource124<A>;
};
type Resource118<A extends boolean = false> = {
  (
    id: Operations["get_finding"]["parameters"]["path"]["finding_id"],
  ): Resource119<A>;
  prepareAgent: {
    (
      options?: Options169,
    ): Decoded<
      A,
      Operations["prepare_finding_agent"]["responses"][200]["content"]["application/json"]
    >;
  };
  list: {
    (
      options?: Options177,
    ): A extends true
      ? Promise<
          RawResponse<
            Operations["list_findings"]["responses"][200]["content"]["application/json"]
          >
        >
      : PagePromise<
          Operations["list_findings"]["responses"][200]["content"]["application/json"]
        >;
  };
  create: {
    (
      body: NonNullable<
        Operations["create_finding"]["requestBody"]
      >["content"]["application/json"],
      options?: Options178,
    ): Decoded<
      A,
      Operations["create_finding"]["responses"][201]["content"]["application/json"]
    >;
  };
  readonly analyses: Resource121<A>;
  readonly automation: Resource123<A>;
};
type Resource126<A extends boolean = false> = {
  get: {
    (
      options?: Options264,
    ): Decoded<
      A,
      Operations["get_model"]["responses"][200]["content"]["application/json"]
    >;
  };
  update: {
    (
      body: NonNullable<
        Operations["update_model"]["requestBody"]
      >["content"]["application/json"],
      options: Options265,
    ): Decoded<
      A,
      Operations["update_model"]["responses"][200]["content"]["application/json"]
    >;
  };
  duplicate: {
    (
      body: NonNullable<
        Operations["duplicate_model"]["requestBody"]
      >["content"]["application/json"],
      options?: Options266,
    ): Decoded<
      A,
      Operations["duplicate_model"]["responses"][201]["content"]["application/json"]
    >;
  };
  pricing: {
    (
      options?: Options267,
    ): Decoded<
      A,
      Operations["get_model_pricing"]["responses"][200]["content"]["application/json"]
    >;
  };
};
type Resource127<A extends boolean = false> = {
  get: {
    (
      options?: Options186,
    ): Decoded<
      A,
      Operations["get_media_defaults"]["responses"][200]["content"]["application/json"]
    >;
  };
  replace: {
    (
      body: NonNullable<
        Operations["replace_media_defaults"]["requestBody"]
      >["content"]["application/json"],
      options: Options187,
    ): Decoded<
      A,
      Operations["replace_media_defaults"]["responses"][200]["content"]["application/json"]
    >;
  };
};
type Resource128<A extends boolean = false> = {
  list: {
    (
      options?: Options249 & {
        view?: "detailed";
        query?: null | undefined;
        capability?: null | undefined;
        limit?: null | undefined;
        cursor?: null | undefined;
        section?: null | undefined;
      },
    ): Decoded<A, Schemas["ModelCatalog"]>;
    (
      options: Options249 &
        (
          | { limit: number }
          | { cursor: string }
          | { view: "compact" }
          | { query: string }
          | { capability: string }
        ) & { section?: null | undefined },
    ): A extends true
      ? Promise<RawResponse<Schemas["ModelCatalogPage"]>>
      : PagePromise<Schemas["ModelCatalogPage"]>;
    (
      options?: Options249,
    ): Decoded<
      A,
      Operations["get_model_catalog"]["responses"][200]["content"]["application/json"]
    >;
  };
};
type Resource125<A extends boolean = false> = {
  (id: Operations["get_model"]["parameters"]["path"]["key"]): Resource126<A>;
  list: {
    (
      options?: Options262,
    ): A extends true
      ? Promise<
          RawResponse<
            Operations["list_models"]["responses"][200]["content"]["application/json"]
          >
        >
      : PagePromise<
          Operations["list_models"]["responses"][200]["content"]["application/json"]
        >;
  };
  create: {
    (
      body: NonNullable<
        Operations["create_model"]["requestBody"]
      >["content"]["application/json"],
      options?: Options263,
    ): Decoded<
      A,
      Operations["create_model"]["responses"][201]["content"]["application/json"]
    >;
  };
  readonly mediaDefaults: Resource127<A>;
  readonly catalog: Resource128<A>;
};
type Resource132<A extends boolean = false> = {
  delete: { (options: Options197): Decoded<A, undefined> };
  read: {
    (
      options?: Options198,
    ): Decoded<
      A,
      Operations["read_file"]["responses"][200]["content"]["application/json"]
    >;
  };
  replace: {
    (
      body: NonNullable<
        Operations["replace_file"]["requestBody"]
      >["content"]["application/json"],
      options: Options199,
    ): Decoded<
      A,
      Operations["replace_file"]["responses"][200]["content"]["application/json"]
    >;
  };
};
type Resource131<A extends boolean = false> = {
  (id: Operations["delete_file"]["parameters"]["path"]["path"]): Resource132<A>;
  list: {
    (
      options?: Options194,
    ): A extends true
      ? Promise<
          RawResponse<
            Operations["list_files"]["responses"][200]["content"]["application/json"]
          >
        >
      : PagePromise<
          Operations["list_files"]["responses"][200]["content"]["application/json"]
        >;
  };
  create: {
    (
      body: NonNullable<
        Operations["create_file"]["requestBody"]
      >["content"]["application/json"],
      options?: Options195,
    ): Decoded<
      A,
      Operations["create_file"]["responses"][201]["content"]["application/json"]
    >;
  };
  move: {
    (
      body: NonNullable<
        Operations["move_file"]["requestBody"]
      >["content"]["application/json"],
      options: Options196,
    ): Decoded<
      A,
      Operations["move_file"]["responses"][200]["content"]["application/json"]
    >;
  };
};
type Resource133<A extends boolean = false> = {
  get: {
    (
      options?: Options200,
    ): Decoded<
      A,
      Operations["get_memory_automation"]["responses"][200]["content"]["application/json"]
    >;
  };
  replace: {
    (
      body: NonNullable<
        Operations["update_memory_automation"]["requestBody"]
      >["content"]["application/json"],
      options: Options201,
    ): Decoded<
      A,
      Operations["update_memory_automation"]["responses"][200]["content"]["application/json"]
    >;
  };
};
type Resource135<A extends boolean = false> = {
  delete: { (options?: Options205): Decoded<A, undefined> };
  replace: {
    (
      body: NonNullable<
        Operations["update_record"]["requestBody"]
      >["content"]["application/json"],
      options?: Options206,
    ): Decoded<
      A,
      Operations["update_record"]["responses"][200]["content"]["application/json"]
    >;
  };
};
type Resource134<A extends boolean = false> = {
  (
    id: Operations["delete_record"]["parameters"]["path"]["record_id"],
  ): Resource135<A>;
  list: {
    (
      options?: Options202,
    ): A extends true
      ? Promise<
          RawResponse<
            Operations["list_records"]["responses"][200]["content"]["application/json"]
          >
        >
      : PagePromise<
          Operations["list_records"]["responses"][200]["content"]["application/json"]
        >;
  };
  create: {
    (
      body: NonNullable<
        Operations["add_record"]["requestBody"]
      >["content"]["application/json"],
      options?: Options203,
    ): Decoded<
      A,
      Operations["add_record"]["responses"][201]["content"]["application/json"]
    >;
  };
  search: {
    (
      body: NonNullable<
        Operations["search_records"]["requestBody"]
      >["content"]["application/json"],
      options?: Options204,
    ): Decoded<
      A,
      Operations["search_records"]["responses"][200]["content"]["application/json"]
    >;
  };
};
type Resource137<A extends boolean = false> = {
  get: {
    (
      options?: Options209,
    ): Decoded<
      A,
      Operations["get_memory_revision"]["responses"][200]["content"]["application/json"]
    >;
  };
  restore: {
    (
      options?: Options210,
    ): Decoded<
      A,
      Operations["restore_memory_revision"]["responses"][200]["content"]["application/json"]
    >;
  };
};
type Resource136<A extends boolean = false> = {
  (
    id: Operations["get_memory_revision"]["parameters"]["path"]["seq"],
  ): Resource137<A>;
  delete: {
    (
      options: Options207,
    ): Decoded<
      A,
      Operations["purge_history"]["responses"][200]["content"]["application/json"]
    >;
  };
  list: {
    (
      options?: Options208,
    ): A extends true
      ? Promise<
          RawResponse<
            Operations["list_memory_revisions"]["responses"][200]["content"]["application/json"]
          >
        >
      : PagePromise<
          Operations["list_memory_revisions"]["responses"][200]["content"]["application/json"]
        >;
  };
};
type Resource130<A extends boolean = false> = {
  delete: { (options: Options191): Decoded<A, undefined> };
  get: {
    (
      options?: Options192,
    ): Decoded<
      A,
      Operations["get_memory"]["responses"][200]["content"]["application/json"]
    >;
  };
  update: {
    (
      body: NonNullable<
        Operations["update_memory"]["requestBody"]
      >["content"]["application/json"],
      options: Options193,
    ): Decoded<
      A,
      Operations["update_memory"]["responses"][200]["content"]["application/json"]
    >;
  };
  readonly files: Resource131<A>;
  readonly organization: Resource133<A>;
  readonly records: Resource134<A>;
  readonly revisions: Resource136<A>;
};
type Resource138<A extends boolean = false> = {
  list: {
    (
      options?: Options190,
    ): Decoded<
      A,
      Operations["list_memory_guidance_presets"]["responses"][200]["content"]["application/json"]
    >;
  };
};
type Resource142<A extends boolean = false> = {
  get: {
    (
      options: Options216,
    ): Decoded<
      A,
      Operations["get_organization_candidate_diff"]["responses"][200]["content"]["application/json"]
    >;
  };
};
type Resource143<A extends boolean = false> = {
  get: {
    (
      options: Options218,
    ): Decoded<
      A,
      Operations["get_organization_candidate_file"]["responses"][200]["content"]["application/json"]
    >;
  };
};
type Resource144<A extends boolean = false> = {
  get: {
    (
      options: Options219,
    ): Decoded<
      A,
      Operations["get_organization_candidate_replacement"]["responses"][200]["content"]["application/json"]
    >;
  };
};
type Resource141<A extends boolean = false> = {
  get: {
    (
      options?: Options214,
    ): Decoded<
      A,
      Operations["get_organization_candidate"]["responses"][200]["content"]["application/json"]
    >;
  };
  apply: {
    (
      body: NonNullable<
        Operations["apply_organization_candidate"]["requestBody"]
      >["content"]["application/json"],
      options?: Options215,
    ): Decoded<
      A,
      Operations["apply_organization_candidate"]["responses"][200]["content"]["application/json"]
    >;
  };
  discard: {
    (
      options?: Options217,
    ): Decoded<
      A,
      Operations["discard_organization_candidate"]["responses"][200]["content"]["application/json"]
    >;
  };
  readonly diff: Resource142<A>;
  readonly file: Resource143<A>;
  readonly replacement: Resource144<A>;
};
type Resource140<A extends boolean = false> = {
  get: {
    (
      options?: Options213,
    ): Decoded<
      A,
      Operations["get_memory_organization"]["responses"][200]["content"]["application/json"]
    >;
  };
  readonly candidate: Resource141<A>;
};
type Resource139<A extends boolean = false> = {
  (
    id: Operations["get_memory_organization"]["parameters"]["path"]["organization_id"],
  ): Resource140<A>;
  list: {
    (
      options?: Options211,
    ): A extends true
      ? Promise<
          RawResponse<
            Operations["list_memory_organizations"]["responses"][200]["content"]["application/json"]
          >
        >
      : PagePromise<
          Operations["list_memory_organizations"]["responses"][200]["content"]["application/json"]
        >;
  };
  create: {
    (
      body: NonNullable<
        Operations["create_memory_organization"]["requestBody"]
      >["content"]["application/json"],
      options?: Options212,
    ): Decoded<
      A,
      Operations["create_memory_organization"]["responses"][202]["content"]["application/json"]
    >;
  };
};
type Resource147<A extends boolean = false> = {
  get: {
    (
      options?: Options231,
    ): Decoded<
      A,
      Operations["get_space_organization"]["responses"][200]["content"]["application/json"]
    >;
  };
};
type Resource148<A extends boolean = false> = {
  list: {
    (
      options?: Options232,
    ): A extends true
      ? Promise<
          RawResponse<
            Operations["list_space_organizations"]["responses"][200]["content"]["application/json"]
          >
        >
      : PagePromise<
          Operations["list_space_organizations"]["responses"][200]["content"]["application/json"]
        >;
  };
  create: {
    (
      options?: Options233,
    ): Decoded<
      A,
      Operations["organize_space"]["responses"][202]["content"]["application/json"]
    >;
  };
};
type Resource149<A extends boolean = false> = {
  list: {
    (
      options?: Options234,
    ): A extends true
      ? Promise<
          RawResponse<
            Operations["list_space_sessions"]["responses"][200]["content"]["application/json"]
          >
        >
      : PagePromise<
          Operations["list_space_sessions"]["responses"][200]["content"]["application/json"]
        >;
  };
};
type Resource146<A extends boolean = false> = {
  delete: { (options: Options228): Decoded<A, undefined> };
  get: {
    (
      options?: Options229,
    ): Decoded<
      A,
      Operations["get_space"]["responses"][200]["content"]["application/json"]
    >;
  };
  update: {
    (
      body: NonNullable<
        Operations["update_space"]["requestBody"]
      >["content"]["application/json"],
      options: Options230,
    ): Decoded<
      A,
      Operations["update_space"]["responses"][200]["content"]["application/json"]
    >;
  };
  readonly organization: Resource147<A>;
  readonly organizations: Resource148<A>;
  readonly sessions: Resource149<A>;
};
type Resource145<A extends boolean = false> = {
  (
    id: Operations["delete_space"]["parameters"]["path"]["space_id"],
  ): Resource146<A>;
  list: {
    (
      options?: Options226,
    ): A extends true
      ? Promise<
          RawResponse<
            Operations["list_spaces"]["responses"][200]["content"]["application/json"]
          >
        >
      : PagePromise<
          Operations["list_spaces"]["responses"][200]["content"]["application/json"]
        >;
  };
  create: {
    (
      body: NonNullable<
        Operations["create_space"]["requestBody"]
      >["content"]["application/json"],
      options?: Options227,
    ): Decoded<
      A,
      Operations["create_space"]["responses"][201]["content"]["application/json"]
    >;
  };
};
type Resource129<A extends boolean = false> = {
  (
    id: Operations["delete_memory"]["parameters"]["path"]["memory_id"],
  ): Resource130<A>;
  list: {
    (
      options?: Options188,
    ): A extends true
      ? Promise<
          RawResponse<
            Operations["list_memories"]["responses"][200]["content"]["application/json"]
          >
        >
      : PagePromise<
          Operations["list_memories"]["responses"][200]["content"]["application/json"]
        >;
  };
  create: {
    (
      body: NonNullable<
        Operations["create_memory"]["requestBody"]
      >["content"]["application/json"],
      options?: Options189,
    ): Decoded<
      A,
      Operations["create_memory"]["responses"][201]["content"]["application/json"]
    >;
  };
  readonly guidancePresets: Resource138<A>;
  readonly organizations: Resource139<A>;
  readonly spaces: Resource145<A>;
};
type Resource153<A extends boolean = false> = {
  replace: {
    (
      body: NonNullable<
        Operations["update_app_plugin"]["requestBody"]
      >["content"]["application/json"],
      options: Options273,
    ): Decoded<
      A,
      Operations["update_app_plugin"]["responses"][200]["content"]["application/json"]
    >;
  };
};
type Resource152<A extends boolean = false> = {
  (
    id: Operations["update_app_plugin"]["parameters"]["path"]["app_id"],
  ): Resource153<A>;
  list: {
    (
      options?: Options271,
    ): Decoded<
      A,
      Operations["list_app_plugins"]["responses"][200]["content"]["application/json"]
    >;
  };
  update: {
    (
      body: NonNullable<
        Operations["update_app_plugin_defaults"]["requestBody"]
      >["content"]["application/json"],
      options: Options272,
    ): Decoded<
      A,
      Operations["update_app_plugin_defaults"]["responses"][200]["content"]["application/json"]
    >;
  };
};
type Resource154<A extends boolean = false> = {
  list: {
    (
      options?: Options274,
    ): A extends true
      ? Promise<
          RawResponse<
            Operations["list_organization_audit_events"]["responses"][200]["content"]["application/json"]
          >
        >
      : PagePromise<
          Operations["list_organization_audit_events"]["responses"][200]["content"]["application/json"]
        >;
  };
};
type Resource156<A extends boolean = false> = {
  delete: { (options?: Options277): Decoded<A, undefined> };
  update: {
    (
      body: NonNullable<
        Operations["change_organization_grant"]["requestBody"]
      >["content"]["application/json"],
      options?: Options278,
    ): Decoded<
      A,
      Operations["change_organization_grant"]["responses"][200]["content"]["application/json"]
    >;
  };
};
type Resource155<A extends boolean = false> = {
  (
    id: Operations["delete_organization_grant"]["parameters"]["path"]["grant_id"],
  ): Resource156<A>;
  list: {
    (
      options?: Options275,
    ): A extends true
      ? Promise<
          RawResponse<
            Operations["list_organization_grants"]["responses"][200]["content"]["application/json"]
          >
        >
      : PagePromise<
          Operations["list_organization_grants"]["responses"][200]["content"]["application/json"]
        >;
  };
  create: {
    (
      body: NonNullable<
        Operations["create_organization_grant"]["requestBody"]
      >["content"]["application/json"],
      options?: Options276,
    ): Decoded<
      A,
      Operations["create_organization_grant"]["responses"][201]["content"]["application/json"]
    >;
  };
};
type Resource157<A extends boolean = false> = {
  delete: {
    (
      options: Options279,
    ): Decoded<
      A,
      Operations["delete_organization_icon"]["responses"][200]["content"]["application/json"]
    >;
  };
  get: { (options?: Options280): Decoded<A, BinaryBody> };
  replace: {
    (
      body: Binary,
      options: Options281,
    ): Decoded<
      A,
      Operations["put_organization_icon"]["responses"][200]["content"]["application/json"]
    >;
  };
};
type Resource159<A extends boolean = false> = {
  resend: {
    (
      options: Options284,
    ): Decoded<
      A,
      Operations["resend_organization_invitation"]["responses"][200]["content"]["application/json"]
    >;
  };
  revoke: {
    (
      options: Options285,
    ): Decoded<
      A,
      Operations["revoke_organization_invitation"]["responses"][200]["content"]["application/json"]
    >;
  };
};
type Resource158<A extends boolean = false> = {
  (
    id: Operations["resend_organization_invitation"]["parameters"]["path"]["invitation_id"],
  ): Resource159<A>;
  list: {
    (
      options?: Options282,
    ): A extends true
      ? Promise<
          RawResponse<
            Operations["list_organization_invitations"]["responses"][200]["content"]["application/json"]
          >
        >
      : PagePromise<
          Operations["list_organization_invitations"]["responses"][200]["content"]["application/json"]
        >;
  };
  create: {
    (
      body: NonNullable<
        Operations["create_organization_invitation"]["requestBody"]
      >["content"]["application/json"],
      options?: Options283,
    ): Decoded<
      A,
      Operations["create_organization_invitation"]["responses"][201]["content"]["application/json"]
    >;
  };
};
type Resource161<A extends boolean = false> = {
  revoke: {
    (
      options: Options288,
    ): Decoded<
      A,
      Operations["revoke_organization_invite_link"]["responses"][200]["content"]["application/json"]
    >;
  };
};
type Resource160<A extends boolean = false> = {
  (
    id: Operations["revoke_organization_invite_link"]["parameters"]["path"]["link_id"],
  ): Resource161<A>;
  list: {
    (
      options?: Options286,
    ): A extends true
      ? Promise<
          RawResponse<
            Operations["list_organization_invite_links"]["responses"][200]["content"]["application/json"]
          >
        >
      : PagePromise<
          Operations["list_organization_invite_links"]["responses"][200]["content"]["application/json"]
        >;
  };
  create: {
    (
      body: NonNullable<
        Operations["create_organization_invite_link"]["requestBody"]
      >["content"]["application/json"],
      options?: Options287,
    ): Decoded<
      A,
      Operations["create_organization_invite_link"]["responses"][201]["content"]["application/json"]
    >;
  };
};
type Resource164<A extends boolean = false> = {
  create: {
    (
      options?: Options290,
    ): Decoded<
      A,
      Operations["reset_member_password"]["responses"][200]["content"]["application/json"]
    >;
  };
};
type Resource163<A extends boolean = false> = {
  readonly passwordReset: Resource164<A>;
};
type Resource162<A extends boolean = false> = {
  (
    id: Operations["reset_member_password"]["parameters"]["path"]["user_id"],
  ): Resource163<A>;
  list: {
    (
      options?: Options289,
    ): A extends true
      ? Promise<
          RawResponse<
            Operations["list_members"]["responses"][200]["content"]["application/json"]
          >
        >
      : PagePromise<
          Operations["list_members"]["responses"][200]["content"]["application/json"]
        >;
  };
};
type Resource165<A extends boolean = false> = {
  get: {
    (
      options?: Options291,
    ): Decoded<
      A,
      Operations["get_update_notices"]["responses"][200]["content"]["application/json"]
    >;
  };
};
type Resource166<A extends boolean = false> = {
  list: {
    (
      options?: Options292,
    ): A extends true
      ? Promise<
          RawResponse<
            Operations["list_organization_workspaces"]["responses"][200]["content"]["application/json"]
          >
        >
      : PagePromise<
          Operations["list_organization_workspaces"]["responses"][200]["content"]["application/json"]
        >;
  };
  create: {
    (
      body: NonNullable<
        Operations["create_workspace"]["requestBody"]
      >["content"]["application/json"],
      options?: Options293,
    ): Decoded<
      A,
      Operations["create_workspace"]["responses"][201]["content"]["application/json"]
    >;
  };
};
type Resource151<A extends boolean = false> = {
  get: {
    (
      options?: Options269,
    ): Decoded<
      A,
      Operations["get_organization"]["responses"][200]["content"]["application/json"]
    >;
  };
  update: {
    (
      body: NonNullable<
        Operations["update_organization"]["requestBody"]
      >["content"]["application/json"],
      options: Options270,
    ): Decoded<
      A,
      Operations["update_organization"]["responses"][200]["content"]["application/json"]
    >;
  };
  readonly appPlugins: Resource152<A>;
  readonly auditEvents: Resource154<A>;
  readonly grants: Resource155<A>;
  readonly icon: Resource157<A>;
  readonly invitations: Resource158<A>;
  readonly inviteLinks: Resource160<A>;
  readonly members: Resource162<A>;
  readonly updateNotices: Resource165<A>;
  readonly workspaces: Resource166<A>;
};
type Resource150<A extends boolean = false> = {
  (
    id: Operations["get_organization"]["parameters"]["path"]["organization_id"],
  ): Resource151<A>;
  list: {
    (
      options?: Options268,
    ): A extends true
      ? Promise<
          RawResponse<
            Operations["list_organizations"]["responses"][200]["content"]["application/json"]
          >
        >
      : PagePromise<
          Operations["list_organizations"]["responses"][200]["content"]["application/json"]
        >;
  };
};
type Resource167<A extends boolean = false> = {
  availability: {
    (
      options: Options296,
    ): Decoded<
      A,
      Operations["realtime_availability"]["responses"][200]["content"]["application/json"]
    >;
  };
  createSession: {
    (
      body: NonNullable<
        Operations["create_realtime_session"]["requestBody"]
      >["content"]["application/json"],
      options?: Options297,
    ): Decoded<
      A,
      Operations["create_realtime_session"]["responses"][201]["content"]["application/json"]
    >;
  };
} & (A extends true ? unknown : RealtimeMethods);
type Resource170<A extends boolean = false> = {
  get: {
    (
      options?: Omit<Options302, "view" | "section"> & {
        view?: "detailed";
        section?: null;
      },
    ): Decoded<A, Schemas["RunAgent"]>;
    (
      options?: Options302,
    ): Decoded<
      A,
      Operations["get_run_agent"]["responses"][200]["content"]["application/json"]
    >;
  };
};
type Resource173<A extends boolean = false> = {
  create: {
    (
      options?: Options303,
    ): Decoded<
      A,
      Operations["open_run_app"]["responses"][200]["content"]["application/json"]
    >;
  };
};
type Resource175<A extends boolean = false> = {
  create: {
    (
      body: NonNullable<
        Operations["read_run_app_resource"]["requestBody"]
      >["content"]["application/json"],
      options?: Options304,
    ): Decoded<
      A,
      Operations["read_run_app_resource"]["responses"][200]["content"]["application/json"]
    >;
  };
};
type Resource174<A extends boolean = false> = { readonly read: Resource175<A> };
type Resource176<A extends boolean = false> = {
  call: {
    (
      body: NonNullable<
        Operations["call_run_app_tool"]["requestBody"]
      >["content"]["application/json"],
      options?: Options305,
    ): Decoded<
      A,
      Operations["call_run_app_tool"]["responses"][200]["content"]["application/json"]
    >;
  };
};
type Resource172<A extends boolean = false> = {
  readonly open: Resource173<A>;
  readonly resources: Resource174<A>;
  readonly tools: Resource176<A>;
};
type Resource171<A extends boolean = false> = {
  (
    id: Operations["open_run_app"]["parameters"]["path"]["app_id"],
  ): Resource172<A>;
};
type Resource179<A extends boolean = false> = {
  list: {
    (
      options?: Options308,
    ): A extends true
      ? Promise<
          RawResponse<
            Operations["list_attempt_spans"]["responses"][200]["content"]["application/json"]
          >
        >
      : PagePromise<
          Operations["list_attempt_spans"]["responses"][200]["content"]["application/json"]
        >;
  };
};
type Resource178<A extends boolean = false> = {
  get: {
    (
      options?: Options307,
    ): Decoded<
      A,
      Operations["get_run_attempt"]["responses"][200]["content"]["application/json"]
    >;
  };
  readonly trace: Resource179<A>;
};
type Resource177<A extends boolean = false> = {
  (
    id: Operations["get_run_attempt"]["parameters"]["path"]["attempt_id"],
  ): Resource178<A>;
  list: {
    (
      options?: Options306,
    ): Decoded<
      A,
      Operations["list_run_attempts"]["responses"][200]["content"]["application/json"]
    >;
  };
};
type Resource181<A extends boolean = false> = {
  get: {
    (
      options?: Omit<Options310, "view"> & { view?: "detailed" },
    ): Decoded<A, Schemas["RunContent"]>;
    (
      options?: Options310,
    ): Decoded<
      A,
      Operations["get_run_content"]["responses"][200]["content"]["application/json"]
    >;
  };
};
type Resource180<A extends boolean = false> = {
  (
    id: Operations["get_run_content"]["parameters"]["path"]["content_id"],
  ): Resource181<A>;
};
type Resource183<A extends boolean = false> = {
  get: { (options?: Options312): Decoded<A, BinaryBody> };
};
type Resource182<A extends boolean = false> = {
  (
    id: Operations["run_image"]["parameters"]["path"]["image_id"],
  ): Resource183<A>;
};
type Resource186<A extends boolean = false> = {
  get: {
    (
      options: Options314,
    ): Decoded<
      A,
      Operations["read_run_item_content"]["responses"][200]["content"]["application/json"]
    >;
  };
};
type Resource185<A extends boolean = false> = {
  readonly content: Resource186<A>;
};
type Resource184<A extends boolean = false> = {
  (
    id: Operations["read_run_item_content"]["parameters"]["path"]["item_id"],
  ): Resource185<A>;
  get: {
    (
      options?: Options313,
    ): Decoded<
      A,
      Operations["list_run_items"]["responses"][200]["content"]["application/json"]
    >;
  };
};
type Resource187<A extends boolean = false> = {
  list: {
    (
      options?: Options315,
    ): A extends true
      ? Promise<
          RawResponse<
            Operations["get_run_lineage"]["responses"][200]["content"]["application/json"]
          >
        >
      : PagePromise<
          Operations["get_run_lineage"]["responses"][200]["content"]["application/json"]
        >;
  };
};
type Resource189<A extends boolean = false> = {
  respond: {
    (
      body: NonNullable<
        Operations["respond_to_mcp_input"]["requestBody"]
      >["content"]["application/json"],
      options?: Options317,
    ): Decoded<A, undefined>;
  };
} & (A extends true ? unknown : McpInputMethods);
type Resource188<A extends boolean = false> = {
  (
    id: Operations["respond_to_mcp_input"]["parameters"]["path"]["request_id"],
  ): Resource189<A>;
  list: {
    (
      options?: Options316,
    ): Decoded<
      A,
      Operations["list_mcp_inputs"]["responses"][200]["content"]["application/json"]
    >;
  };
};
type Resource169<A extends boolean = false> = {
  get: {
    (
      options?: Omit<Options300, "view" | "section"> & {
        view?: "detailed";
        section?: null;
      },
    ): Decoded<A, Schemas["RunView"]>;
    (
      options?: Options300,
    ): Decoded<
      A,
      Operations["get_run"]["responses"][200]["content"]["application/json"]
    >;
  };
  update: {
    (
      body: NonNullable<
        Operations["update_run"]["requestBody"]
      >["content"]["application/json"],
      options: Options301,
    ): Decoded<
      A,
      Operations["update_run"]["responses"][200]["content"]["application/json"]
    >;
  };
  cancel: {
    (
      options?: Options309,
    ): Decoded<
      A,
      Operations["cancel_run"]["responses"][200]["content"]["application/json"]
    >;
  };
  fork: {
    (
      body: NonNullable<
        Operations["fork_run"]["requestBody"]
      >["content"]["application/json"],
      options: Options311,
    ): A extends true
      ? Promise<
          RawResponse<
            | Operations["fork_run"]["responses"][200]["content"]["application/json"]
            | Operations["fork_run"]["responses"][201]["content"]["application/json"]
          >
        >
      : Promise<InboxEntryHandle>;
  };
  resume: A extends true
    ? {
        (
          body: NonNullable<
            Operations["resume_run"]["requestBody"]
          >["content"]["application/json"],
          options: Options318,
        ): Decoded<
          A,
          | Operations["resume_run"]["responses"][200]["content"]["application/json"]
          | Operations["resume_run"]["responses"][201]["content"]["application/json"]
        >;
      }
    : RunMethods["resume"];
  readonly agent: Resource170<A>;
  readonly apps: Resource171<A>;
  readonly attempts: Resource177<A>;
  readonly contents: Resource180<A>;
  readonly images: Resource182<A>;
  readonly items: Resource184<A>;
  readonly lineage: Resource187<A>;
  readonly mcpInputs: Resource188<A>;
} & (A extends true ? unknown : Omit<RunMethods, "resume">);
type Resource168<A extends boolean = false> = {
  (id: Operations["get_run"]["parameters"]["path"]["run_id"]): Resource169<A>;
  list: {
    (
      options?: Options298,
    ): A extends true
      ? Promise<
          RawResponse<
            Operations["list_runs"]["responses"][200]["content"]["application/json"]
          >
        >
      : PagePromise<
          Operations["list_runs"]["responses"][200]["content"]["application/json"]
        >;
  };
  summarize: {
    (
      options: Options299,
    ): Decoded<
      A,
      Operations["summarize_runs"]["responses"][200]["content"]["application/json"]
    >;
  };
};
type Resource193<A extends boolean = false> = {
  get: {
    (
      options?: Options329,
    ): Decoded<
      A,
      Operations["get_schedule_occurrence"]["responses"][200]["content"]["application/json"]
    >;
  };
};
type Resource192<A extends boolean = false> = {
  (
    id: Operations["get_schedule_occurrence"]["parameters"]["path"]["occurrence_id"],
  ): Resource193<A>;
  list: {
    (
      options?: Options328,
    ): A extends true
      ? Promise<
          RawResponse<
            Operations["list_schedule_occurrences"]["responses"][200]["content"]["application/json"]
          >
        >
      : PagePromise<
          Operations["list_schedule_occurrences"]["responses"][200]["content"]["application/json"]
        >;
  };
};
type Resource194<A extends boolean = false> = {
  get: {
    (
      options?: Options331,
    ): Decoded<
      A,
      Operations["get_schedule_status"]["responses"][200]["content"]["application/json"]
    >;
  };
};
type Resource191<A extends boolean = false> = {
  get: {
    (
      options?: Options322,
    ): Decoded<
      A,
      Operations["get_schedule"]["responses"][200]["content"]["application/json"]
    >;
  };
  update: {
    (
      body: NonNullable<
        Operations["update_schedule"]["requestBody"]
      >["content"]["application/json"],
      options: Options323,
    ): Decoded<
      A,
      Operations["update_schedule"]["responses"][200]["content"]["application/json"]
    >;
  };
  archive: {
    (
      options: Options324,
    ): Decoded<
      A,
      Operations["archive_schedule"]["responses"][200]["content"]["application/json"]
    >;
  };
  dispatch: {
    (
      body: NonNullable<
        Operations["dispatch_schedule"]["requestBody"]
      >["content"]["application/json"],
      options: Options325,
    ): Decoded<
      A,
      | Operations["dispatch_schedule"]["responses"][200]["content"]["application/json"]
      | Operations["dispatch_schedule"]["responses"][202]["content"]["application/json"]
    >;
  };
  duplicate: {
    (
      body: NonNullable<
        Operations["duplicate_schedule"]["requestBody"]
      >["content"]["application/json"],
      options?: Options326,
    ): Decoded<
      A,
      Operations["duplicate_schedule"]["responses"][201]["content"]["application/json"]
    >;
  };
  enable: {
    (
      body: NonNullable<
        Operations["enable_schedule"]["requestBody"]
      >["content"]["application/json"],
      options: Options327,
    ): Decoded<
      A,
      Operations["enable_schedule"]["responses"][200]["content"]["application/json"]
    >;
  };
  pause: {
    (
      body: NonNullable<
        Operations["pause_schedule"]["requestBody"]
      >["content"]["application/json"],
      options: Options330,
    ): Decoded<
      A,
      Operations["pause_schedule"]["responses"][200]["content"]["application/json"]
    >;
  };
  readonly occurrences: Resource192<A>;
  readonly status: Resource194<A>;
};
type Resource195<A extends boolean = false> = {
  create: {
    (
      body: NonNullable<
        Operations["preview_schedule"]["requestBody"]
      >["content"]["application/json"],
      options?: Options321,
    ): Decoded<
      A,
      Operations["preview_schedule"]["responses"][200]["content"]["application/json"]
    >;
  };
};
type Resource190<A extends boolean = false> = {
  (
    id: Operations["get_schedule"]["parameters"]["path"]["schedule_id"],
  ): Resource191<A>;
  list: {
    (
      options?: Options319,
    ): A extends true
      ? Promise<
          RawResponse<
            Operations["list_schedules"]["responses"][200]["content"]["application/json"]
          >
        >
      : PagePromise<
          Operations["list_schedules"]["responses"][200]["content"]["application/json"]
        >;
  };
  create: {
    (
      body: NonNullable<
        Operations["create_schedule"]["requestBody"]
      >["content"]["application/json"],
      options: Options320,
    ): Decoded<
      A,
      | Operations["create_schedule"]["responses"][200]["content"]["application/json"]
      | Operations["create_schedule"]["responses"][201]["content"]["application/json"]
    >;
  };
  readonly preview: Resource195<A>;
};
type Resource197<A extends boolean = false> = {
  delete: { (options: Options335): Decoded<A, undefined> };
  get: {
    (
      options?: Options336,
    ): Decoded<
      A,
      Operations["get_secret_store"]["responses"][200]["content"]["application/json"]
    >;
  };
  update: {
    (
      body: NonNullable<
        Operations["update_secret_store"]["requestBody"]
      >["content"]["application/json"],
      options: Options337,
    ): Decoded<
      A,
      Operations["update_secret_store"]["responses"][200]["content"]["application/json"]
    >;
  };
  test: { (options?: Options338): Decoded<A, undefined> };
};
type Resource196<A extends boolean = false> = {
  (
    id: Operations["delete_secret_store"]["parameters"]["path"]["store_id"],
  ): Resource197<A>;
  listTypes: {
    (
      options?: Options332,
    ): Decoded<
      A,
      Operations["list_secret_store_types"]["responses"][200]["content"]["application/json"]
    >;
  };
  list: {
    (
      options?: Options333,
    ): A extends true
      ? Promise<
          RawResponse<
            Operations["list_secret_stores"]["responses"][200]["content"]["application/json"]
          >
        >
      : PagePromise<
          Operations["list_secret_stores"]["responses"][200]["content"]["application/json"]
        >;
  };
  create: {
    (
      body: NonNullable<
        Operations["create_secret_store"]["requestBody"]
      >["content"]["application/json"],
      options?: Options334,
    ): Decoded<
      A,
      Operations["create_secret_store"]["responses"][201]["content"]["application/json"]
    >;
  };
};
type Resource200<A extends boolean = false> = {
  get: {
    (
      options: Options343,
    ): Decoded<
      A,
      Operations["get_message_authors"]["responses"][200]["content"]["application/json"]
    >;
  };
};
type Resource201<A extends boolean = false> = {
  list: {
    (
      options?: Options345,
    ): A extends true
      ? Promise<
          RawResponse<
            Operations["list_session_threads"]["responses"][200]["content"]["application/json"]
          >
        >
      : PagePromise<
          Operations["list_session_threads"]["responses"][200]["content"]["application/json"]
        >;
  };
};
type Resource199<A extends boolean = false> = {
  get: {
    (
      options?: Options341,
    ): Decoded<
      A,
      Operations["get_session"]["responses"][200]["content"]["application/json"]
    >;
  };
  update: {
    (
      body: NonNullable<
        Operations["update_session"]["requestBody"]
      >["content"]["application/json"],
      options: Options342,
    ): Decoded<
      A,
      Operations["update_session"]["responses"][200]["content"]["application/json"]
    >;
  };
  stream: A extends true
    ? { (options?: Options344): Decoded<A, BinaryBody> }
    : SessionMethods["stream"];
  readonly messageAuthors: Resource200<A>;
  readonly threads: Resource201<A>;
};
type Resource198<A extends boolean = false> = {
  (
    id: Operations["get_session"]["parameters"]["path"]["session_id"],
  ): Resource199<A>;
  list: {
    (
      options?: Options339,
    ): A extends true
      ? Promise<
          RawResponse<
            Operations["list_sessions"]["responses"][200]["content"]["application/json"]
          >
        >
      : PagePromise<
          Operations["list_sessions"]["responses"][200]["content"]["application/json"]
        >;
  };
  create: {
    (
      body: NonNullable<
        Operations["create_session"]["requestBody"]
      >["content"]["application/json"],
      options?: Options340,
    ): Decoded<
      A,
      Operations["create_session"]["responses"][201]["content"]["application/json"]
    >;
  };
};
type Resource205<A extends boolean = false> = {
  get: {
    (
      options?: Options367,
    ): Decoded<
      A,
      Operations["get_delivery"]["responses"][200]["content"]["application/json"]
    >;
  };
  redeliver: {
    (
      options?: Options368,
    ): Decoded<
      A,
      Operations["redeliver"]["responses"][202]["content"]["application/json"]
    >;
  };
};
type Resource204<A extends boolean = false> = {
  (
    id: Operations["get_delivery"]["parameters"]["path"]["delivery_id"],
  ): Resource205<A>;
  list: {
    (
      options?: Options366,
    ): A extends true
      ? Promise<
          RawResponse<
            Operations["list_deliveries"]["responses"][200]["content"]["application/json"]
          >
        >
      : PagePromise<
          Operations["list_deliveries"]["responses"][200]["content"]["application/json"]
        >;
  };
};
type Resource203<A extends boolean = false> = {
  delete: { (options: Options363): Decoded<A, undefined> };
  get: {
    (
      options?: Options364,
    ): Decoded<
      A,
      Operations["get_subscription"]["responses"][200]["content"]["application/json"]
    >;
  };
  update: {
    (
      body: NonNullable<
        Operations["update_subscription"]["requestBody"]
      >["content"]["application/json"],
      options: Options365,
    ): Decoded<
      A,
      Operations["update_subscription"]["responses"][200]["content"]["application/json"]
    >;
  };
  readonly deliveries: Resource204<A>;
};
type Resource202<A extends boolean = false> = {
  (
    id: Operations["delete_subscription"]["parameters"]["path"]["subscription_id"],
  ): Resource203<A>;
  list: {
    (
      options?: Options361,
    ): A extends true
      ? Promise<
          RawResponse<
            Operations["list_subscriptions"]["responses"][200]["content"]["application/json"]
          >
        >
      : PagePromise<
          Operations["list_subscriptions"]["responses"][200]["content"]["application/json"]
        >;
  };
  create: {
    (
      body: NonNullable<
        Operations["create_subscription"]["requestBody"]
      >["content"]["application/json"],
      options?: Options362,
    ): Decoded<
      A,
      Operations["create_subscription"]["responses"][201]["content"]["application/json"]
    >;
  };
};
type Resource208<A extends boolean = false> = {
  get: {
    (
      options?: Options374,
    ): Decoded<
      A,
      Operations["get_browser_bindings"]["responses"][200]["content"]["application/json"]
    >;
  };
  replace: {
    (
      body: NonNullable<
        Operations["replace_browser_bindings"]["requestBody"]
      >["content"]["application/json"],
      options: Options375,
    ): Decoded<
      A,
      Operations["replace_browser_bindings"]["responses"][200]["content"]["application/json"]
    >;
  };
};
type Resource211<A extends boolean = false> = {
  access: {
    (
      body: NonNullable<
        Operations["access_mounted_files"]["requestBody"]
      >["content"]["application/json"],
      options?: Options380,
    ): Decoded<
      A,
      Operations["access_mounted_files"]["responses"][200]["content"]["application/json"]
    >;
  };
};
type Resource210<A extends boolean = false> = {
  delete: { (options: Options378): Decoded<A, undefined> };
  update: {
    (
      body: NonNullable<
        Operations["update_environment_mount"]["requestBody"]
      >["content"]["application/json"],
      options: Options379,
    ): Decoded<
      A,
      Operations["update_environment_mount"]["responses"][200]["content"]["application/json"]
    >;
  };
  readonly files: Resource211<A>;
};
type Resource209<A extends boolean = false> = {
  (
    id: Operations["remove_environment_mount"]["parameters"]["path"]["mount_name"],
  ): Resource210<A>;
  list: {
    (
      options?: Options376,
    ): Decoded<
      A,
      Operations["list_environment_mounts"]["responses"][200]["content"]["application/json"]
    >;
  };
  create: {
    (
      body: NonNullable<
        Operations["add_environment_mount"]["requestBody"]
      >["content"]["application/json"],
      options: Options377,
    ): Decoded<
      A,
      Operations["add_environment_mount"]["responses"][201]["content"]["application/json"]
    >;
  };
};
type Resource213<A extends boolean = false> = {
  withdraw: {
    (
      options: Options384,
    ): A extends true
      ? Promise<
          RawResponse<
            Operations["withdraw_entry"]["responses"][200]["content"]["application/json"]
          >
        >
      : Promise<InboxEntryHandle>;
  };
  get: {
    (
      options?: Omit<Options385, "view" | "section"> & {
        view?: "detailed";
        section?: null;
      },
    ): Decoded<A, Schemas["EntryView"]>;
    (
      options?: Options385,
    ): Decoded<
      A,
      Operations["get_inbox_entry"]["responses"][200]["content"]["application/json"]
    >;
  };
  edit: {
    (
      body: NonNullable<
        Operations["edit_entry"]["requestBody"]
      >["content"]["application/json"],
      options: Options386,
    ): A extends true
      ? Promise<
          RawResponse<
            Operations["edit_entry"]["responses"][200]["content"]["application/json"]
          >
        >
      : Promise<InboxEntryHandle>;
  };
} & (A extends true ? unknown : InboxEntryHandle);
type Resource212<A extends boolean = false> = {
  (
    id: Operations["withdraw_entry"]["parameters"]["path"]["entry_id"],
  ): Resource213<A>;
  list: {
    (
      options?: Options381,
    ): A extends true
      ? Promise<
          RawResponse<
            Operations["list_inbox"]["responses"][200]["content"]["application/json"]
          >
        >
      : PagePromise<
          Operations["list_inbox"]["responses"][200]["content"]["application/json"]
        >;
  };
  create: {
    (
      body: NonNullable<
        Operations["submit_message"]["requestBody"]
      >["content"]["application/json"],
      options: Options382,
    ): A extends true
      ? Promise<
          RawResponse<
            | Operations["submit_message"]["responses"][200]["content"]["application/json"]
            | Operations["submit_message"]["responses"][201]["content"]["application/json"]
          >
        >
      : Promise<InboxEntryHandle>;
  };
  reorder: {
    (
      body: NonNullable<
        Operations["reorder_inbox"]["requestBody"]
      >["content"]["application/json"],
      options: Options383,
    ): Decoded<
      A,
      Operations["reorder_inbox"]["responses"][200]["content"]["application/json"]
    >;
  };
};
type Resource215<A extends boolean = false> = {
  delete: { (options: Options389): Decoded<A, undefined> };
  update: {
    (
      body: NonNullable<
        Operations["update_memory_mount"]["requestBody"]
      >["content"]["application/json"],
      options: Options390,
    ): Decoded<
      A,
      Operations["update_memory_mount"]["responses"][200]["content"]["application/json"]
    >;
  };
};
type Resource214<A extends boolean = false> = {
  (
    id: Operations["remove_memory_mount"]["parameters"]["path"]["name"],
  ): Resource215<A>;
  list: {
    (
      options?: Options387,
    ): Decoded<
      A,
      Operations["list_memory_mounts"]["responses"][200]["content"]["application/json"]
    >;
  };
  create: {
    (
      body: NonNullable<
        Operations["add_memory_mount"]["requestBody"]
      >["content"]["application/json"],
      options: Options388,
    ): Decoded<
      A,
      Operations["add_memory_mount"]["responses"][201]["content"]["application/json"]
    >;
  };
};
type Resource216<A extends boolean = false> = {
  list: {
    (
      options?: Options391,
    ): A extends true
      ? Promise<
          RawResponse<
            Operations["list_thread_runs"]["responses"][200]["content"]["application/json"]
          >
        >
      : PagePromise<
          Operations["list_thread_runs"]["responses"][200]["content"]["application/json"]
        >;
  };
};
type Resource219<A extends boolean = false> = {
  get: {
    (
      options?: Options392,
    ): Decoded<
      A,
      Operations["get_session_binding"]["responses"][200]["content"]["application/json"]
    >;
  };
  replace: {
    (
      body: NonNullable<
        Operations["update_session_binding"]["requestBody"]
      >["content"]["application/json"],
      options: Options393,
    ): Decoded<
      A,
      Operations["update_session_binding"]["responses"][200]["content"]["application/json"]
    >;
  };
};
type Resource218<A extends boolean = false> = {
  (
    id: Operations["get_session_binding"]["parameters"]["path"]["name"],
  ): Resource219<A>;
};
type Resource217<A extends boolean = false> = {
  (
    id: Operations["get_session_binding"]["parameters"]["path"]["environment_id"],
  ): Resource218<A>;
};
type Resource221<A extends boolean = false> = {
  get: {
    (
      options?: Options396,
    ): Decoded<
      A,
      Operations["get_tool_execution"]["responses"][200]["content"]["application/json"]
    >;
  };
  cancel: {
    (
      options?: Options397,
    ): Decoded<
      A,
      Operations["cancel_tool_execution"]["responses"][202]["content"]["application/json"]
    >;
  };
  observation: {
    (
      options?: Options398,
    ): Decoded<
      A,
      Operations["observe_tool_execution"]["responses"][200]["content"]["application/json"]
    >;
  };
  respond: {
    (
      body: NonNullable<
        Operations["respond_to_tool_execution"]["requestBody"]
      >["content"]["application/json"],
      options?: Options399,
    ): Decoded<
      A,
      Operations["respond_to_tool_execution"]["responses"][200]["content"]["application/json"]
    >;
  };
  result: {
    (
      options?: Options400,
    ): Decoded<
      A,
      Operations["get_tool_execution_result"]["responses"][200]["content"]["application/json"]
    >;
  };
} & (A extends true ? unknown : ToolExecutionMethods);
type Resource220<A extends boolean = false> = {
  (
    id: Operations["get_tool_execution"]["parameters"]["path"]["execution_id"],
  ): Resource221<A>;
  list: {
    (
      options?: Options395,
    ): A extends true
      ? Promise<
          RawResponse<
            Operations["list_tool_executions"]["responses"][200]["content"]["application/json"]
          >
        >
      : PagePromise<
          Operations["list_tool_executions"]["responses"][200]["content"]["application/json"]
        >;
  };
};
type Resource207<A extends boolean = false> = {
  get: {
    (
      options?: Options371,
    ): Decoded<
      A,
      Operations["get_thread"]["responses"][200]["content"]["application/json"]
    >;
  };
  update: {
    (
      body: NonNullable<
        Operations["update_thread"]["requestBody"]
      >["content"]["application/json"],
      options: Options372,
    ): Decoded<
      A,
      Operations["update_thread"]["responses"][200]["content"]["application/json"]
    >;
  };
  archive: {
    (
      options: Options373,
    ): Decoded<
      A,
      Operations["archive_thread"]["responses"][200]["content"]["application/json"]
    >;
  };
  stream: A extends true
    ? { (options?: Options394): Decoded<A, BinaryBody> }
    : ThreadMethods["stream"];
  readonly browsers: Resource208<A>;
  readonly environments: Resource209<A>;
  readonly inbox: Resource212<A>;
  readonly memories: Resource214<A>;
  readonly runs: Resource216<A>;
  readonly sessionBindings: Resource217<A>;
  readonly toolExecutions: Resource220<A>;
};
type Resource206<A extends boolean = false> = {
  (
    id: Operations["get_thread"]["parameters"]["path"]["thread_id"],
  ): Resource207<A>;
  list: {
    (
      options?: Options369,
    ): A extends true
      ? Promise<
          RawResponse<
            Operations["list_threads"]["responses"][200]["content"]["application/json"]
          >
        >
      : PagePromise<
          Operations["list_threads"]["responses"][200]["content"]["application/json"]
        >;
  };
  create: {
    (
      body: NonNullable<
        Operations["create_thread"]["requestBody"]
      >["content"]["application/json"],
      options: Options370,
    ): A extends true
      ? Promise<
          RawResponse<
            | Operations["create_thread"]["responses"][200]["content"]["application/json"]
            | Operations["create_thread"]["responses"][201]["content"]["application/json"]
          >
        >
      : Promise<InboxEntryHandle>;
  };
};
type Resource226<A extends boolean = false> = {
  get: {
    (
      options?: Options410,
    ): Decoded<
      A,
      Operations["read_span_content"]["responses"][200]["content"]["application/json"]
    >;
  };
};
type Resource225<A extends boolean = false> = {
  get: {
    (
      options?: Options409,
    ): Decoded<
      A,
      Operations["get_trace_span"]["responses"][200]["content"]["application/json"]
    >;
  };
  readonly content: Resource226<A>;
};
type Resource224<A extends boolean = false> = {
  (
    id: Operations["get_trace_span"]["parameters"]["path"]["span_id"],
  ): Resource225<A>;
  list: {
    (
      options?: Options408,
    ): A extends true
      ? Promise<
          RawResponse<
            Operations["list_trace_spans"]["responses"][200]["content"]["application/json"]
          >
        >
      : PagePromise<
          Operations["list_trace_spans"]["responses"][200]["content"]["application/json"]
        >;
  };
};
type Resource223<A extends boolean = false> = {
  get: {
    (
      options?: Omit<Options407, "view" | "section"> & {
        view?: "detailed";
        section?: null;
      },
    ): Decoded<A, Schemas["Span"]>;
    (
      options?: Options407,
    ): Decoded<
      A,
      Operations["get_trace"]["responses"][200]["content"]["application/json"]
    >;
  };
  readonly spans: Resource224<A>;
};
type Resource227<A extends boolean = false> = {
  get: {
    (
      options?: Options404,
    ): Decoded<
      A,
      Operations["get_trace_backend"]["responses"][200]["content"]["application/json"]
    >;
  };
};
type Resource228<A extends boolean = false> = {
  list: {
    (
      options: Options406,
    ): A extends true
      ? Promise<
          RawResponse<
            Operations["search_traces"]["responses"][200]["content"]["application/json"]
          >
        >
      : PagePromise<
          Operations["search_traces"]["responses"][200]["content"]["application/json"]
        >;
  };
};
type Resource222<A extends boolean = false> = {
  (
    id: Operations["get_trace"]["parameters"]["path"]["trace_id"],
  ): Resource223<A>;
  list: {
    (
      options?: Options405,
    ): A extends true
      ? Promise<
          RawResponse<
            Operations["list_traces"]["responses"][200]["content"]["application/json"]
          >
        >
      : PagePromise<
          Operations["list_traces"]["responses"][200]["content"]["application/json"]
        >;
  };
  readonly backend: Resource227<A>;
  readonly search: Resource228<A>;
};
type Resource230<A extends boolean = false> = {
  list: {
    (
      options: Options413,
    ): A extends true
      ? Promise<
          RawResponse<
            Operations["usage_agents"]["responses"][200]["content"]["application/json"]
          >
        >
      : PagePromise<
          Operations["usage_agents"]["responses"][200]["content"]["application/json"]
        >;
  };
};
type Resource231<A extends boolean = false> = {
  get: {
    (
      options?: Options414,
    ): Decoded<
      A,
      Operations["context_usage"]["responses"][200]["content"]["application/json"]
    >;
  };
};
type Resource232<A extends boolean = false> = {
  list: {
    (
      options: Options415,
    ): A extends true
      ? Promise<
          RawResponse<
            Operations["list_usage_members"]["responses"][200]["content"]["application/json"]
          >
        >
      : PagePromise<
          Operations["list_usage_members"]["responses"][200]["content"]["application/json"]
        >;
  };
};
type Resource233<A extends boolean = false> = {
  list: {
    (
      options: Options416,
    ): A extends true
      ? Promise<
          RawResponse<
            Operations["usage_models"]["responses"][200]["content"]["application/json"]
          >
        >
      : PagePromise<
          Operations["usage_models"]["responses"][200]["content"]["application/json"]
        >;
  };
};
type Resource234<A extends boolean = false> = {
  get: {
    (
      options: Options417,
    ): Decoded<
      A,
      Operations["usage_overview"]["responses"][200]["content"]["application/json"]
    >;
  };
};
type Resource237<A extends boolean = false> = {
  get: {
    (
      options?: Options418,
    ): Decoded<
      A,
      Operations["model_request_metrics"]["responses"][200]["content"]["application/json"]
    >;
  };
};
type Resource236<A extends boolean = false> = {
  readonly metrics: Resource237<A>;
};
type Resource235<A extends boolean = false> = {
  (
    id: Operations["model_request_metrics"]["parameters"]["path"]["record_id"],
  ): Resource236<A>;
};
type Resource238<A extends boolean = false> = {
  list: {
    (
      options?: Options419,
    ): A extends true
      ? Promise<
          RawResponse<
            Operations["list_run_usage"]["responses"][200]["content"]["application/json"]
          >
        >
      : PagePromise<
          Operations["list_run_usage"]["responses"][200]["content"]["application/json"]
        >;
  };
};
type Resource239<A extends boolean = false> = {
  list: {
    (
      options: Options420,
    ): A extends true
      ? Promise<
          RawResponse<
            Operations["list_session_usage"]["responses"][200]["content"]["application/json"]
          >
        >
      : PagePromise<
          Operations["list_session_usage"]["responses"][200]["content"]["application/json"]
        >;
  };
};
type Resource229<A extends boolean = false> = {
  get: {
    (
      options?: Options412,
    ): Decoded<
      A,
      Operations["summarize_usage"]["responses"][200]["content"]["application/json"]
    >;
  };
  readonly agents: Resource230<A>;
  readonly context: Resource231<A>;
  readonly members: Resource232<A>;
  readonly models: Resource233<A>;
  readonly overview: Resource234<A>;
  readonly records: Resource235<A>;
  readonly runs: Resource238<A>;
  readonly sessions: Resource239<A>;
};
type Resource242<A extends boolean = false> = {
  get: { (options?: Options433): Decoded<A, BinaryBody> };
};
type Resource241<A extends boolean = false> = {
  readonly avatar: Resource242<A>;
};
type Resource244<A extends boolean = false> = {
  list: {
    (
      options?: Options423,
    ): A extends true
      ? Promise<
          RawResponse<
            Operations["list_account_audit_events"]["responses"][200]["content"]["application/json"]
          >
        >
      : PagePromise<
          Operations["list_account_audit_events"]["responses"][200]["content"]["application/json"]
        >;
  };
};
type Resource245<A extends boolean = false> = {
  delete: {
    (
      options: Options424,
    ): Decoded<
      A,
      Operations["delete_user_avatar"]["responses"][200]["content"]["application/json"]
    >;
  };
  replace: {
    (
      body: Binary,
      options: Options425,
    ): Decoded<
      A,
      Operations["put_user_avatar"]["responses"][200]["content"]["application/json"]
    >;
  };
};
type Resource247<A extends boolean = false> = {
  delete: {
    (
      options: Options429,
    ): Decoded<
      A,
      Operations["revoke_user_key"]["responses"][200]["content"]["application/json"]
    >;
  };
};
type Resource246<A extends boolean = false> = {
  (
    id: Operations["revoke_user_key"]["parameters"]["path"]["key_id"],
  ): Resource247<A>;
  list: {
    (
      options?: Options427,
    ): A extends true
      ? Promise<
          RawResponse<
            Operations["list_user_keys"]["responses"][200]["content"]["application/json"]
          >
        >
      : PagePromise<
          Operations["list_user_keys"]["responses"][200]["content"]["application/json"]
        >;
  };
  create: {
    (
      body: NonNullable<
        Operations["create_user_key"]["requestBody"]
      >["content"]["application/json"],
      options?: Options428,
    ): Decoded<
      A,
      Operations["create_user_key"]["responses"][201]["content"]["application/json"]
    >;
  };
};
type Resource249<A extends boolean = false> = {
  delete: { (options?: Options431): Decoded<A, undefined> };
};
type Resource248<A extends boolean = false> = {
  (
    id: Operations["revoke_login_session"]["parameters"]["path"]["session_id"],
  ): Resource249<A>;
  list: {
    (
      options?: Options430,
    ): A extends true
      ? Promise<
          RawResponse<
            Operations["list_login_sessions"]["responses"][200]["content"]["application/json"]
          >
        >
      : PagePromise<
          Operations["list_login_sessions"]["responses"][200]["content"]["application/json"]
        >;
  };
};
type Resource243<A extends boolean = false> = {
  get: {
    (
      options?: Options421,
    ): Decoded<
      A,
      Operations["get_profile"]["responses"][200]["content"]["application/json"]
    >;
  };
  update: {
    (
      body: NonNullable<
        Operations["update_profile"]["requestBody"]
      >["content"]["application/json"],
      options: Options422,
    ): Decoded<
      A,
      Operations["update_profile"]["responses"][200]["content"]["application/json"]
    >;
  };
  disable: {
    (
      body: NonNullable<
        Operations["disable_account"]["requestBody"]
      >["content"]["application/json"],
      options?: Options426,
    ): Decoded<A, undefined>;
  };
  password: {
    (
      body: NonNullable<
        Operations["change_password"]["requestBody"]
      >["content"]["application/json"],
      options?: Options432,
    ): Decoded<A, undefined>;
  };
  readonly auditEvents: Resource244<A>;
  readonly avatar: Resource245<A>;
  readonly keys: Resource246<A>;
  readonly loginSessions: Resource248<A>;
};
type Resource240<A extends boolean = false> = {
  (
    id: Operations["get_user_avatar"]["parameters"]["path"]["user_id"],
  ): Resource241<A>;
  readonly me: Resource243<A>;
};
type Resource252<A extends boolean = false> = {
  list: {
    (
      options?: Options444,
    ): A extends true
      ? Promise<
          RawResponse<
            Operations["list_workspace_audit_events"]["responses"][200]["content"]["application/json"]
          >
        >
      : PagePromise<
          Operations["list_workspace_audit_events"]["responses"][200]["content"]["application/json"]
        >;
  };
};
type Resource254<A extends boolean = false> = {
  delete: { (options?: Options447): Decoded<A, undefined> };
  update: {
    (
      body: NonNullable<
        Operations["change_workspace_grant"]["requestBody"]
      >["content"]["application/json"],
      options?: Options448,
    ): Decoded<
      A,
      Operations["change_workspace_grant"]["responses"][200]["content"]["application/json"]
    >;
  };
};
type Resource253<A extends boolean = false> = {
  (
    id: Operations["delete_workspace_grant"]["parameters"]["path"]["grant_id"],
  ): Resource254<A>;
  list: {
    (
      options?: Options445,
    ): A extends true
      ? Promise<
          RawResponse<
            Operations["list_workspace_grants"]["responses"][200]["content"]["application/json"]
          >
        >
      : PagePromise<
          Operations["list_workspace_grants"]["responses"][200]["content"]["application/json"]
        >;
  };
  create: {
    (
      body: NonNullable<
        Operations["create_workspace_grant"]["requestBody"]
      >["content"]["application/json"],
      options?: Options446,
    ): Decoded<
      A,
      Operations["create_workspace_grant"]["responses"][201]["content"]["application/json"]
    >;
  };
};
type Resource255<A extends boolean = false> = {
  delete: {
    (
      options: Options449,
    ): Decoded<
      A,
      Operations["delete_workspace_icon"]["responses"][200]["content"]["application/json"]
    >;
  };
  get: { (options?: Options450): Decoded<A, BinaryBody> };
  replace: {
    (
      body: Binary,
      options: Options451,
    ): Decoded<
      A,
      Operations["put_workspace_icon"]["responses"][200]["content"]["application/json"]
    >;
  };
};
type Resource257<A extends boolean = false> = {
  resend: {
    (
      options: Options454,
    ): Decoded<
      A,
      Operations["resend_workspace_invitation"]["responses"][200]["content"]["application/json"]
    >;
  };
  revoke: {
    (
      options: Options455,
    ): Decoded<
      A,
      Operations["revoke_workspace_invitation"]["responses"][200]["content"]["application/json"]
    >;
  };
};
type Resource256<A extends boolean = false> = {
  (
    id: Operations["resend_workspace_invitation"]["parameters"]["path"]["invitation_id"],
  ): Resource257<A>;
  list: {
    (
      options?: Options452,
    ): A extends true
      ? Promise<
          RawResponse<
            Operations["list_workspace_invitations"]["responses"][200]["content"]["application/json"]
          >
        >
      : PagePromise<
          Operations["list_workspace_invitations"]["responses"][200]["content"]["application/json"]
        >;
  };
  create: {
    (
      body: NonNullable<
        Operations["create_workspace_invitation"]["requestBody"]
      >["content"]["application/json"],
      options?: Options453,
    ): Decoded<
      A,
      Operations["create_workspace_invitation"]["responses"][201]["content"]["application/json"]
    >;
  };
};
type Resource259<A extends boolean = false> = {
  revoke: {
    (
      options: Options458,
    ): Decoded<
      A,
      Operations["revoke_workspace_invite_link"]["responses"][200]["content"]["application/json"]
    >;
  };
};
type Resource258<A extends boolean = false> = {
  (
    id: Operations["revoke_workspace_invite_link"]["parameters"]["path"]["link_id"],
  ): Resource259<A>;
  list: {
    (
      options?: Options456,
    ): A extends true
      ? Promise<
          RawResponse<
            Operations["list_workspace_invite_links"]["responses"][200]["content"]["application/json"]
          >
        >
      : PagePromise<
          Operations["list_workspace_invite_links"]["responses"][200]["content"]["application/json"]
        >;
  };
  create: {
    (
      body: NonNullable<
        Operations["create_workspace_invite_link"]["requestBody"]
      >["content"]["application/json"],
      options?: Options457,
    ): Decoded<
      A,
      Operations["create_workspace_invite_link"]["responses"][201]["content"]["application/json"]
    >;
  };
};
type Resource261<A extends boolean = false> = {
  delete: {
    (
      options: Options460,
    ): Decoded<
      A,
      Operations["revoke_workspace_key"]["responses"][200]["content"]["application/json"]
    >;
  };
};
type Resource260<A extends boolean = false> = {
  (
    id: Operations["revoke_workspace_key"]["parameters"]["path"]["key_id"],
  ): Resource261<A>;
  list: {
    (
      options?: Options459,
    ): A extends true
      ? Promise<
          RawResponse<
            Operations["list_workspace_keys"]["responses"][200]["content"]["application/json"]
          >
        >
      : PagePromise<
          Operations["list_workspace_keys"]["responses"][200]["content"]["application/json"]
        >;
  };
};
type Resource265<A extends boolean = false> = {
  setAccess: {
    (
      body: NonNullable<
        Operations["set_service_account_connection_access"]["requestBody"]
      >["content"]["application/json"],
      options?: Options467,
    ): Decoded<
      A,
      Operations["set_service_account_connection_access"]["responses"][200]["content"]["application/json"]
    >;
  };
};
type Resource264<A extends boolean = false> = {
  (
    id: Operations["set_service_account_connection_access"]["parameters"]["path"]["connection_id"],
  ): Resource265<A>;
  list: {
    (
      options?: Options466,
    ): A extends true
      ? Promise<
          RawResponse<
            Operations["list_service_account_connections"]["responses"][200]["content"]["application/json"]
          >
        >
      : PagePromise<
          Operations["list_service_account_connections"]["responses"][200]["content"]["application/json"]
        >;
  };
};
type Resource266<A extends boolean = false> = {
  list: {
    (
      options?: Options468,
    ): A extends true
      ? Promise<
          RawResponse<
            Operations["list_service_account_keys"]["responses"][200]["content"]["application/json"]
          >
        >
      : PagePromise<
          Operations["list_service_account_keys"]["responses"][200]["content"]["application/json"]
        >;
  };
  create: {
    (
      body: NonNullable<
        Operations["create_service_account_key"]["requestBody"]
      >["content"]["application/json"],
      options?: Options469,
    ): Decoded<
      A,
      Operations["create_service_account_key"]["responses"][201]["content"]["application/json"]
    >;
  };
};
type Resource263<A extends boolean = false> = {
  delete: {
    (
      options: Options463,
    ): Decoded<
      A,
      Operations["delete_service_account"]["responses"][200]["content"]["application/json"]
    >;
  };
  get: {
    (
      options?: Options464,
    ): Decoded<
      A,
      Operations["get_service_account"]["responses"][200]["content"]["application/json"]
    >;
  };
  update: {
    (
      body: NonNullable<
        Operations["update_service_account"]["requestBody"]
      >["content"]["application/json"],
      options: Options465,
    ): Decoded<
      A,
      Operations["update_service_account"]["responses"][200]["content"]["application/json"]
    >;
  };
  readonly connections: Resource264<A>;
  readonly keys: Resource266<A>;
};
type Resource262<A extends boolean = false> = {
  (
    id: Operations["delete_service_account"]["parameters"]["path"]["account_id"],
  ): Resource263<A>;
  list: {
    (
      options?: Options461,
    ): A extends true
      ? Promise<
          RawResponse<
            Operations["list_service_accounts"]["responses"][200]["content"]["application/json"]
          >
        >
      : PagePromise<
          Operations["list_service_accounts"]["responses"][200]["content"]["application/json"]
        >;
  };
  create: {
    (
      body: NonNullable<
        Operations["create_service_account"]["requestBody"]
      >["content"]["application/json"],
      options?: Options462,
    ): Decoded<
      A,
      Operations["create_service_account"]["responses"][201]["content"]["application/json"]
    >;
  };
};
type Resource251<A extends boolean = false> = {
  get: {
    (
      options?: Options441,
    ): Decoded<
      A,
      Operations["get_workspace"]["responses"][200]["content"]["application/json"]
    >;
  };
  update: {
    (
      body: NonNullable<
        Operations["update_workspace"]["requestBody"]
      >["content"]["application/json"],
      options: Options442,
    ): Decoded<
      A,
      Operations["update_workspace"]["responses"][200]["content"]["application/json"]
    >;
  };
  archive: {
    (
      options: Options443,
    ): Decoded<
      A,
      Operations["archive_workspace"]["responses"][200]["content"]["application/json"]
    >;
  };
  readonly auditEvents: Resource252<A>;
  readonly grants: Resource253<A>;
  readonly icon: Resource255<A>;
  readonly invitations: Resource256<A>;
  readonly inviteLinks: Resource258<A>;
  readonly keys: Resource260<A>;
  readonly serviceAccounts: Resource262<A>;
};
type Resource250<A extends boolean = false> = {
  (
    id: Operations["get_workspace"]["parameters"]["path"]["workspace_id"],
  ): Resource251<A>;
  list: {
    (
      options?: Options440,
    ): A extends true
      ? Promise<
          RawResponse<
            Operations["list_workspaces"]["responses"][200]["content"]["application/json"]
          >
        >
      : PagePromise<
          Operations["list_workspaces"]["responses"][200]["content"]["application/json"]
        >;
  };
};
export type ServiceResources<A extends boolean = false> = {
  health: {
    (
      options?: Options470,
    ): Decoded<
      A,
      Operations["health"]["responses"][200]["content"]["application/json"]
    >;
  };
  ready: {
    (
      options?: Options471,
    ): Decoded<
      A,
      Operations["ready"]["responses"][200]["content"]["application/json"]
    >;
  };
  readonly agents: Resource0<A>;
  readonly assets: Resource10<A>;
  readonly auth: Resource15<A>;
  readonly providers: Resource24<A>;
  readonly browsers: Resource53<A>;
  readonly budgets: Resource55<A>;
  readonly skills: Resource57<A>;
  readonly environments: Resource67<A>;
  readonly connections: Resource93<A>;
  readonly connectors: Resource102<A>;
  readonly metrics: Resource107<A>;
  readonly findings: Resource118<A>;
  readonly models: Resource125<A>;
  readonly memories: Resource129<A>;
  readonly organizations: Resource150<A>;
  readonly realtime: Resource167<A>;
  readonly runs: Resource168<A>;
  readonly schedules: Resource190<A>;
  readonly secretStores: Resource196<A>;
  readonly sessions: Resource198<A>;
  readonly subscriptions: Resource202<A>;
  readonly threads: Resource206<A>;
  readonly traces: Resource222<A>;
  readonly usage: Resource229<A>;
  readonly users: Resource240<A>;
  readonly workspaces: Resource250<A>;
};
export const operations: readonly (readonly [
  readonly string[],
  string,
  OperationSpec,
])[] = [
  [
    ["agents"],
    "prepareComposer",
    {
      id: "prepare_composer",
      path: "/api/v1/agent-composer",
      method: "POST",
      statuses: [200],
      workspace: true,
      retry: "none",
      accept: "application/json",
      model: "Agent",
    },
  ],
  [
    ["agents"],
    "list",
    {
      id: "list_agents",
      path: "/api/v1/agents",
      method: "GET",
      statuses: [200],
      workspace: true,
      retry: "safe_read",
      query: [
        "label",
        "q",
        "archived",
        "source",
        "preset_kind",
        "skill_id",
        "skill_revision_id",
        "limit",
        "cursor",
      ],
      accept: "application/json",
      model: "AgentPage",
      page: "cursor",
    },
  ],
  [
    ["agents"],
    "create",
    {
      id: "create_agent",
      path: "/api/v1/agents",
      method: "POST",
      statuses: [201],
      workspace: true,
      retry: "none",
      media: "application/json",
      accept: "application/json",
      model: "Agent",
    },
  ],
  [
    ["agents"],
    "validate",
    {
      id: "validate_agent",
      path: "/api/v1/agents/validate",
      method: "POST",
      statuses: [204],
      workspace: true,
      retry: "safe_repeat_post",
      media: "application/json",
    },
  ],
  [
    ["agents", "{agent_id}"],
    "get",
    {
      id: "get_agent",
      path: "/api/v1/agents/{agent_id}",
      method: "GET",
      statuses: [200],
      workspace: true,
      retry: "safe_read",
      accept: "application/json",
      model: "Agent",
    },
  ],
  [
    ["agents", "{agent_id}"],
    "update",
    {
      id: "update_agent",
      path: "/api/v1/agents/{agent_id}",
      method: "PATCH",
      statuses: [200],
      workspace: true,
      retry: "none",
      headers: ["If-Match"],
      media: "application/json",
      accept: "application/json",
      model: "Agent",
    },
  ],
  [
    ["agents", "{agent_id}"],
    "archive",
    {
      id: "archive_agent",
      path: "/api/v1/agents/{agent_id}/archive",
      method: "POST",
      statuses: [200],
      workspace: true,
      retry: "none",
      headers: ["If-Match"],
      accept: "application/json",
      model: "Agent",
    },
  ],
  [
    ["agents", "{agent_id}", "avatar"],
    "delete",
    {
      id: "delete_agent_avatar",
      path: "/api/v1/agents/{agent_id}/avatar",
      method: "DELETE",
      statuses: [200],
      workspace: true,
      retry: "none",
      headers: ["If-Match"],
      accept: "application/json",
      model: "Agent",
    },
  ],
  [
    ["agents", "{agent_id}", "avatar"],
    "get",
    {
      id: "get_agent_avatar",
      path: "/api/v1/agents/{agent_id}/avatar",
      method: "GET",
      statuses: [200],
      workspace: true,
      retry: "safe_read",
      binary: true,
      accept: "image/jpeg, image/png, image/webp",
    },
  ],
  [
    ["agents", "{agent_id}", "avatar"],
    "replace",
    {
      id: "put_agent_avatar",
      path: "/api/v1/agents/{agent_id}/avatar",
      method: "PUT",
      statuses: [200],
      workspace: true,
      retry: "none",
      headers: ["If-Match"],
      media: "binary",
      accept: "application/json",
      model: "Agent",
    },
  ],
  [
    ["agents", "{agent_id}"],
    "duplicate",
    {
      id: "duplicate_agent",
      path: "/api/v1/agents/{agent_id}/duplicate",
      method: "POST",
      statuses: [201],
      workspace: true,
      retry: "none",
      media: "application/json",
      accept: "application/json",
      model: "Agent",
    },
  ],
  [
    ["agents", "{agent_id}", "revisions"],
    "list",
    {
      id: "list_agent_revisions",
      path: "/api/v1/agents/{agent_id}/revisions",
      method: "GET",
      statuses: [200],
      workspace: true,
      retry: "safe_read",
      query: ["view", "limit", "cursor"],
      accept: "application/json",
      page: "cursor",
    },
  ],
  [
    ["agents", "{agent_id}", "revisions"],
    "create",
    {
      id: "create_agent_revision",
      path: "/api/v1/agents/{agent_id}/revisions",
      method: "POST",
      statuses: [200, 201],
      workspace: true,
      retry: "none",
      headers: ["If-Match"],
      media: "application/json",
      accept: "application/json",
    },
  ],
  [
    ["agents", "{agent_id}", "revisions", "{revision_id}"],
    "get",
    {
      id: "get_agent_revision",
      path: "/api/v1/agents/{agent_id}/revisions/{revision_id}",
      method: "GET",
      statuses: [200],
      workspace: true,
      retry: "safe_read",
      query: ["view", "section", "offset", "limit", "version", "query"],
      accept: "application/json",
    },
  ],
  [
    ["agents", "{agent_id}", "revisions", "{revision_id}", "compare"],
    "get",
    {
      id: "compare_agent_revisions",
      path: "/api/v1/agents/{agent_id}/revisions/{revision_id}/compare",
      method: "GET",
      statuses: [200],
      workspace: true,
      retry: "safe_read",
      query: [
        "base_revision_id",
        "section",
        "offset",
        "limit",
        "version",
        "query",
      ],
      accept: "application/json",
    },
  ],
  [
    ["agents", "{agent_id}", "revisions", "{revision_id}"],
    "setDefault",
    {
      id: "set_default_agent_revision",
      path: "/api/v1/agents/{agent_id}/revisions/{revision_id}/set-default",
      method: "POST",
      statuses: [200],
      workspace: true,
      retry: "none",
      headers: ["If-Match"],
      accept: "application/json",
      model: "Agent",
    },
  ],
  [
    ["agents", "{agent_id}"],
    "unarchive",
    {
      id: "unarchive_agent",
      path: "/api/v1/agents/{agent_id}/unarchive",
      method: "POST",
      statuses: [200],
      workspace: true,
      retry: "none",
      headers: ["If-Match"],
      accept: "application/json",
      model: "Agent",
    },
  ],
  [
    ["assets"],
    "list",
    {
      id: "list_assets",
      path: "/api/v1/assets",
      method: "GET",
      statuses: [200],
      workspace: true,
      retry: "safe_read",
      query: [
        "limit",
        "cursor",
        "query",
        "created_by_id",
        "source_kind",
        "status",
        "order",
      ],
      accept: "application/json",
      model: "AssetPage",
      page: "cursor",
    },
  ],
  [
    ["assets"],
    "create",
    {
      id: "create_asset",
      path: "/api/v1/assets",
      method: "POST",
      statuses: [200, 201],
      workspace: true,
      retry: "safe_repeat_post",
      media: "application/json",
      accept: "application/json",
      model: "Asset",
    },
  ],
  [
    ["assets", "{asset_id}"],
    "get",
    {
      id: "get_asset",
      path: "/api/v1/assets/{asset_id}",
      method: "GET",
      statuses: [200],
      workspace: true,
      retry: "safe_read",
      accept: "application/json",
      model: "Asset",
    },
  ],
  [
    ["assets", "{asset_id}", "content"],
    "get",
    {
      id: "read_asset_content",
      path: "/api/v1/assets/{asset_id}/content",
      method: "GET",
      statuses: [200],
      workspace: true,
      retry: "safe_read",
      binary: true,
      accept: "*/*",
    },
  ],
  [
    ["assets", "{asset_id}"],
    "retire",
    {
      id: "retire_asset",
      path: "/api/v1/assets/{asset_id}/retire",
      method: "POST",
      statuses: [200],
      workspace: true,
      retry: "none",
      headers: ["If-Match"],
      accept: "application/json",
      model: "Asset",
    },
  ],
  [
    ["auth"],
    "bootstrap",
    {
      id: "bootstrap_administrator",
      path: "/api/v1/auth/bootstrap",
      method: "POST",
      statuses: [200],
      workspace: false,
      retry: "none",
      media: "application/json",
      accept: "application/json",
    },
  ],
  [
    ["auth", "configuration"],
    "get",
    {
      id: "auth_configuration",
      path: "/api/v1/auth/configuration",
      method: "GET",
      statuses: [200],
      workspace: false,
      retry: "safe_read",
      accept: "application/json",
    },
  ],
  [
    ["auth", "emailChange"],
    "confirm",
    {
      id: "confirm_email_change",
      path: "/api/v1/auth/email-change/confirm",
      method: "POST",
      statuses: [204],
      workspace: false,
      retry: "none",
      media: "application/json",
    },
  ],
  [
    ["auth"],
    "login",
    {
      id: "password_login",
      path: "/api/v1/auth/login",
      method: "POST",
      statuses: [200],
      workspace: false,
      retry: "none",
      media: "application/json",
      accept: "application/json",
    },
  ],
  [
    ["auth"],
    "logout",
    {
      id: "logout",
      path: "/api/v1/auth/logout",
      method: "POST",
      statuses: [200, 204],
      workspace: false,
      retry: "none",
      accept: "application/json",
    },
  ],
  [
    ["auth", "passwordReset"],
    "request",
    {
      id: "request_password_reset",
      path: "/api/v1/auth/password-reset",
      method: "POST",
      statuses: [204],
      workspace: false,
      retry: "none",
      media: "application/json",
    },
  ],
  [
    ["auth", "passwordReset"],
    "confirm",
    {
      id: "confirm_password_reset",
      path: "/api/v1/auth/password-reset/confirm",
      method: "POST",
      statuses: [204],
      workspace: false,
      retry: "none",
      media: "application/json",
    },
  ],
  [
    ["auth", "session"],
    "get",
    {
      id: "session_profile",
      path: "/api/v1/auth/session",
      method: "GET",
      statuses: [200],
      workspace: false,
      retry: "safe_read",
      accept: "application/json",
      model: "SessionProfile",
    },
  ],
  [
    ["providers", "browsers"],
    "list",
    {
      id: "list_browser_providers",
      path: "/api/v1/browser-providers",
      method: "GET",
      statuses: [200],
      workspace: true,
      retry: "safe_read",
      query: ["limit", "cursor"],
      accept: "application/json",
      model: "ProviderPage",
      page: "cursor",
    },
  ],
  [
    ["providers", "browsers"],
    "create",
    {
      id: "create_browser_provider",
      path: "/api/v1/browser-providers",
      method: "POST",
      statuses: [201],
      workspace: true,
      retry: "none",
      media: "application/json",
      accept: "application/json",
      model: "Provider",
    },
  ],
  [
    ["providers", "browsers", "{provider_id}"],
    "delete",
    {
      id: "delete_browser_provider",
      path: "/api/v1/browser-providers/{provider_id}",
      method: "DELETE",
      statuses: [204],
      workspace: true,
      retry: "none",
      headers: ["If-Match"],
    },
  ],
  [
    ["providers", "browsers", "{provider_id}"],
    "get",
    {
      id: "get_browser_provider",
      path: "/api/v1/browser-providers/{provider_id}",
      method: "GET",
      statuses: [200],
      workspace: true,
      retry: "safe_read",
      accept: "application/json",
      model: "Provider",
    },
  ],
  [
    ["providers", "browsers", "{provider_id}"],
    "update",
    {
      id: "update_browser_provider",
      path: "/api/v1/browser-providers/{provider_id}",
      method: "PATCH",
      statuses: [200],
      workspace: true,
      retry: "none",
      headers: ["If-Match"],
      media: "application/json",
      accept: "application/json",
      model: "Provider",
    },
  ],
  [
    ["providers", "browsers", "{provider_id}"],
    "test",
    {
      id: "test_browser_provider",
      path: "/api/v1/browser-providers/{provider_id}/test",
      method: "POST",
      statuses: [200],
      workspace: true,
      retry: "none",
      accept: "application/json",
    },
  ],
  [
    ["browsers"],
    "list",
    {
      id: "list_browsers",
      path: "/api/v1/browsers",
      method: "GET",
      statuses: [200],
      workspace: true,
      retry: "safe_read",
      query: ["limit", "cursor", "app_id"],
      accept: "application/json",
      model: "BrowserPage",
      page: "cursor",
    },
  ],
  [
    ["browsers"],
    "create",
    {
      id: "create_browser",
      path: "/api/v1/browsers",
      method: "POST",
      statuses: [201],
      workspace: true,
      retry: "none",
      media: "application/json",
      accept: "application/json",
      model: "Browser",
    },
  ],
  [
    ["browsers"],
    "attach",
    {
      id: "attach_browser",
      path: "/api/v1/browsers/attach",
      method: "POST",
      statuses: [201],
      workspace: true,
      retry: "none",
      media: "application/json",
      accept: "application/json",
      model: "Browser",
    },
  ],
  [
    ["browsers", "{browser_id}"],
    "get",
    {
      id: "get_browser",
      path: "/api/v1/browsers/{browser_id}",
      method: "GET",
      statuses: [200],
      workspace: true,
      retry: "safe_read",
      accept: "application/json",
      model: "Browser",
    },
  ],
  [
    ["browsers", "{browser_id}"],
    "changeGeometry",
    {
      id: "change_browser_geometry",
      path: "/api/v1/browsers/{browser_id}/geometry",
      method: "POST",
      statuses: [200],
      workspace: true,
      retry: "none",
      media: "application/json",
      accept: "application/json",
      model: "GeometryResult",
    },
  ],
  [
    ["browsers", "{browser_id}"],
    "handback",
    {
      id: "handback_browser",
      path: "/api/v1/browsers/{browser_id}/handback",
      method: "POST",
      statuses: [200],
      workspace: true,
      retry: "none",
      headers: ["If-Match"],
      accept: "application/json",
      model: "Browser",
    },
  ],
  [
    ["browsers", "{browser_id}"],
    "prepare",
    {
      id: "prepare_browser",
      path: "/api/v1/browsers/{browser_id}/prepare",
      method: "POST",
      statuses: [200],
      workspace: true,
      retry: "none",
      accept: "application/json",
      model: "Browser",
    },
  ],
  [
    ["browsers", "{browser_id}"],
    "release",
    {
      id: "release_browser",
      path: "/api/v1/browsers/{browser_id}/release",
      method: "POST",
      statuses: [200],
      workspace: true,
      retry: "none",
      headers: ["If-Match"],
      accept: "application/json",
      model: "Browser",
    },
  ],
  [
    ["browsers", "{browser_id}"],
    "renew",
    {
      id: "renew_browser_control",
      path: "/api/v1/browsers/{browser_id}/renew",
      method: "POST",
      statuses: [200],
      workspace: true,
      retry: "none",
      media: "application/json",
      accept: "application/json",
      model: "Browser",
    },
  ],
  [
    ["browsers", "{browser_id}"],
    "stop",
    {
      id: "stop_browser",
      path: "/api/v1/browsers/{browser_id}/stop",
      method: "POST",
      statuses: [200],
      workspace: true,
      retry: "none",
      headers: ["If-Match"],
      accept: "application/json",
      model: "Browser",
    },
  ],
  [
    ["browsers", "{browser_id}"],
    "takeover",
    {
      id: "takeover_browser",
      path: "/api/v1/browsers/{browser_id}/takeover",
      method: "POST",
      statuses: [200],
      workspace: true,
      retry: "none",
      headers: ["If-Match"],
      media: "application/json",
      accept: "application/json",
      model: "Browser",
    },
  ],
  [
    ["browsers", "{browser_id}"],
    "viewer",
    {
      id: "browser_viewer",
      path: "/api/v1/browsers/{browser_id}/viewer",
      method: "POST",
      statuses: [200],
      workspace: true,
      retry: "none",
      accept: "application/json",
    },
  ],
  [
    ["budgets"],
    "list",
    {
      id: "list_budgets",
      path: "/api/v1/budgets",
      method: "GET",
      statuses: [200],
      workspace: true,
      retry: "safe_read",
      query: ["scope", "agent_id", "principal_id", "limit", "cursor"],
      accept: "application/json",
      model: "BudgetPage",
      page: "cursor",
    },
  ],
  [
    ["budgets"],
    "create",
    {
      id: "create_budget",
      path: "/api/v1/budgets",
      method: "POST",
      statuses: [201],
      workspace: true,
      retry: "none",
      media: "application/json",
      accept: "application/json",
      model: "Budget",
    },
  ],
  [
    ["budgets", "{budget_id}"],
    "delete",
    {
      id: "delete_budget",
      path: "/api/v1/budgets/{budget_id}",
      method: "DELETE",
      statuses: [204],
      workspace: true,
      retry: "none",
      headers: ["If-Match"],
    },
  ],
  [
    ["budgets", "{budget_id}"],
    "get",
    {
      id: "get_budget",
      path: "/api/v1/budgets/{budget_id}",
      method: "GET",
      statuses: [200],
      workspace: true,
      retry: "safe_read",
      accept: "application/json",
      model: "Budget",
    },
  ],
  [
    ["budgets", "{budget_id}"],
    "update",
    {
      id: "update_budget",
      path: "/api/v1/budgets/{budget_id}",
      method: "PATCH",
      statuses: [200],
      workspace: true,
      retry: "none",
      headers: ["If-Match"],
      media: "application/json",
      accept: "application/json",
      model: "Budget",
    },
  ],
  [
    ["budgets", "{budget_id}"],
    "reset",
    {
      id: "reset_budget",
      path: "/api/v1/budgets/{budget_id}/reset",
      method: "POST",
      statuses: [200],
      workspace: true,
      retry: "none",
      headers: ["If-Match"],
      accept: "application/json",
      model: "Budget",
    },
  ],
  [
    ["skills", "builtin"],
    "list",
    {
      id: "list_builtin_skills",
      path: "/api/v1/builtin-skills",
      method: "GET",
      statuses: [200],
      workspace: true,
      retry: "safe_read",
      accept: "application/json",
    },
  ],
  [
    ["skills", "builtin", "{name}"],
    "get",
    {
      id: "get_builtin_skill",
      path: "/api/v1/builtin-skills/{name}",
      method: "GET",
      statuses: [200],
      workspace: true,
      retry: "safe_read",
      accept: "application/json",
    },
  ],
  [
    ["skills", "builtin", "{name}", "content"],
    "get",
    {
      id: "read_builtin_skill_archive",
      path: "/api/v1/builtin-skills/{name}/content",
      method: "GET",
      statuses: [200],
      workspace: true,
      retry: "safe_read",
      query: ["package_digest"],
      binary: true,
      accept: "application/zip",
    },
  ],
  [
    ["environments", "clients"],
    "create",
    {
      id: "register_client_environment",
      path: "/api/v1/client-environments",
      method: "POST",
      statuses: [200, 201],
      workspace: true,
      retry: "none",
      media: "application/json",
      accept: "application/json",
      model: "Registered",
    },
  ],
  [
    ["environments", "clients"],
    "connect",
    {
      id: "connect_client_environment",
      path: "/api/v1/client-environments/connect",
      method: "POST",
      statuses: [200, 201],
      workspace: true,
      retry: "none",
      media: "application/json",
      accept: "application/json",
      model: "Registered",
    },
  ],
  [
    ["environments", "clients", "pairings"],
    "create",
    {
      id: "create_client_pairing",
      path: "/api/v1/client-environments/pairings",
      method: "POST",
      statuses: [201],
      workspace: true,
      retry: "none",
      accept: "application/json",
    },
  ],
  [
    ["environments", "clients", "pairings", "{pairing_id}"],
    "get",
    {
      id: "get_client_pairing",
      path: "/api/v1/client-environments/pairings/{pairing_id}",
      method: "GET",
      statuses: [200],
      workspace: true,
      retry: "safe_read",
      accept: "application/json",
    },
  ],
  [
    ["environments", "clients", "pairings", "{pairing_id}"],
    "approve",
    {
      id: "approve_client_pairing",
      path: "/api/v1/client-environments/pairings/{pairing_id}/approve",
      method: "POST",
      statuses: [200],
      workspace: true,
      retry: "none",
      media: "application/json",
      accept: "application/json",
    },
  ],
  [
    ["environments", "clients", "pairings", "{pairing_id}"],
    "cancel",
    {
      id: "cancel_client_pairing",
      path: "/api/v1/client-environments/pairings/{pairing_id}/cancel",
      method: "POST",
      statuses: [200],
      workspace: true,
      retry: "none",
      accept: "application/json",
    },
  ],
  [
    ["environments", "clients", "pairings", "{pairing_id}"],
    "claim",
    {
      id: "claim_client_pairing",
      path: "/api/v1/client-environments/pairings/{pairing_id}/claim",
      method: "POST",
      statuses: [200],
      workspace: false,
      deviceCredentialHeader: "X-A13n-Device-Credential",
      retry: "none",
      media: "application/json",
      accept: "application/json",
    },
  ],
  [
    ["environments", "clients", "pairings", "{pairing_id}"],
    "recognize",
    {
      id: "recognize_client_pairing",
      path: "/api/v1/client-environments/pairings/{pairing_id}/recognize",
      method: "POST",
      statuses: [200],
      workspace: false,
      deviceCredentialHeader: "X-A13n-Device-Credential",
      retry: "none",
      media: "application/json",
      accept: "application/json",
    },
  ],
  [
    ["environments", "clients", "{environment_id}"],
    "get",
    {
      id: "get_client_environment",
      path: "/api/v1/client-environments/{environment_id}",
      method: "GET",
      statuses: [200],
      workspace: true,
      retry: "safe_read",
      accept: "application/json",
      model: "ClientEnvironment",
    },
  ],
  [
    ["environments", "clients", "{environment_id}"],
    "revokeCredential",
    {
      id: "revoke_client_environment_credential",
      path: "/api/v1/client-environments/{environment_id}/revoke-credential",
      method: "POST",
      statuses: [200],
      workspace: true,
      retry: "none",
      headers: ["If-Match"],
      accept: "application/json",
      model: "Registered",
    },
  ],
  [
    ["environments", "clients", "{environment_id}"],
    "rotateCredential",
    {
      id: "rotate_client_environment_credential",
      path: "/api/v1/client-environments/{environment_id}/rotate-credential",
      method: "POST",
      statuses: [200],
      workspace: true,
      retry: "none",
      headers: ["If-Match"],
      accept: "application/json",
      model: "Registered",
    },
  ],
  [
    ["environments", "clients", "{environment_id}", "status"],
    "update",
    {
      id: "change_client_environment_status",
      path: "/api/v1/client-environments/{environment_id}/status",
      method: "PATCH",
      statuses: [200],
      workspace: true,
      retry: "none",
      headers: ["If-Match"],
      media: "application/json",
      accept: "application/json",
      model: "ClientEnvironment",
    },
  ],
  [
    ["providers", "cloudflareDeployments"],
    "list",
    {
      id: "list_cloudflare_deployments",
      path: "/api/v1/cloudflare-deployments",
      method: "GET",
      statuses: [200],
      workspace: true,
      retry: "safe_read",
      query: ["limit", "cursor"],
      accept: "application/json",
      model: "DeploymentList",
      page: "cursor",
    },
  ],
  [
    ["providers", "cloudflareDeployments"],
    "create",
    {
      id: "create_cloudflare_deployment",
      path: "/api/v1/cloudflare-deployments",
      method: "POST",
      statuses: [202],
      workspace: true,
      retry: "none",
      media: "application/json",
      accept: "application/json",
      model: "Deployment",
    },
  ],
  [
    ["providers", "cloudflareDeployments", "{deployment_id}"],
    "get",
    {
      id: "get_cloudflare_deployment",
      path: "/api/v1/cloudflare-deployments/{deployment_id}",
      method: "GET",
      statuses: [200],
      workspace: true,
      retry: "safe_read",
      accept: "application/json",
      model: "Deployment",
    },
  ],
  [
    ["providers", "cloudflareDeployments", "{deployment_id}"],
    "cancelUpgrade",
    {
      id: "cancel_cloudflare_deployment_upgrade",
      path: "/api/v1/cloudflare-deployments/{deployment_id}/cancel-upgrade",
      method: "POST",
      statuses: [202],
      workspace: true,
      retry: "none",
      headers: ["If-Match"],
      accept: "application/json",
      model: "Deployment",
    },
  ],
  [
    ["providers", "cloudflareDeployments", "{deployment_id}"],
    "retire",
    {
      id: "retire_cloudflare_deployment",
      path: "/api/v1/cloudflare-deployments/{deployment_id}/retire",
      method: "POST",
      statuses: [202],
      workspace: true,
      retry: "none",
      headers: ["If-Match"],
      accept: "application/json",
      model: "Deployment",
    },
  ],
  [
    ["providers", "cloudflareDeployments", "{deployment_id}"],
    "retry",
    {
      id: "retry_cloudflare_deployment",
      path: "/api/v1/cloudflare-deployments/{deployment_id}/retry",
      method: "POST",
      statuses: [202],
      workspace: true,
      retry: "none",
      headers: ["If-Match"],
      media: "application/json",
      accept: "application/json",
      model: "Deployment",
    },
  ],
  [
    ["providers", "cloudflareDeployments", "{deployment_id}"],
    "upgrade",
    {
      id: "upgrade_cloudflare_deployment",
      path: "/api/v1/cloudflare-deployments/{deployment_id}/upgrade",
      method: "POST",
      statuses: [202],
      workspace: true,
      retry: "none",
      headers: ["If-Match"],
      media: "application/json",
      accept: "application/json",
      model: "Deployment",
    },
  ],
  [
    ["connections"],
    "list",
    {
      id: "list_connections",
      path: "/api/v1/connections",
      method: "GET",
      statuses: [200],
      workspace: true,
      retry: "safe_read",
      query: ["limit", "cursor", "archive_view"],
      accept: "application/json",
      model: "ConnectionPage",
      page: "cursor",
    },
  ],
  [
    ["connections"],
    "create",
    {
      id: "create_connection",
      path: "/api/v1/connections",
      method: "POST",
      statuses: [201],
      workspace: true,
      retry: "none",
      media: "application/json",
      accept: "application/json",
      model: "Connection",
    },
  ],
  [
    ["connections", "callback"],
    "get",
    {
      id: "complete_authorization",
      path: "/api/v1/connections/callback",
      method: "GET",
      statuses: [200],
      workspace: false,
      retry: "none",
      query: ["state", "code", "error", "iss", "session_uri"],
      accept: "application/json",
    },
  ],
  [
    ["connections", "redirectUri"],
    "get",
    {
      id: "get_redirect_uri",
      path: "/api/v1/connections/redirect-uri",
      method: "GET",
      statuses: [200],
      workspace: false,
      retry: "safe_read",
      accept: "application/json",
    },
  ],
  [
    ["connections", "{connection_id}"],
    "get",
    {
      id: "get_connection",
      path: "/api/v1/connections/{connection_id}",
      method: "GET",
      statuses: [200],
      workspace: true,
      retry: "safe_read",
      accept: "application/json",
      model: "Connection",
    },
  ],
  [
    ["connections", "{connection_id}"],
    "update",
    {
      id: "update_connection",
      path: "/api/v1/connections/{connection_id}",
      method: "PATCH",
      statuses: [200],
      workspace: true,
      retry: "none",
      headers: ["If-Match"],
      media: "application/json",
      accept: "application/json",
      model: "Connection",
    },
  ],
  [
    ["connections", "{connection_id}"],
    "authorize",
    {
      id: "authorize_connection",
      path: "/api/v1/connections/{connection_id}/authorize",
      method: "POST",
      statuses: [200],
      workspace: true,
      retry: "none",
      headers: ["If-Match"],
      media: "application/json",
      accept: "application/json",
    },
  ],
  [
    ["connections", "{connection_id}"],
    "revoke",
    {
      id: "revoke_connection",
      path: "/api/v1/connections/{connection_id}/revoke",
      method: "POST",
      statuses: [200],
      workspace: true,
      retry: "none",
      headers: ["If-Match"],
      accept: "application/json",
      model: "RevokedConnection",
    },
  ],
  [
    ["connections", "{connection_id}"],
    "test",
    {
      id: "test_connection",
      path: "/api/v1/connections/{connection_id}/test",
      method: "POST",
      statuses: [200],
      workspace: true,
      retry: "none",
      accept: "application/json",
    },
  ],
  [
    ["connections", "{connection_id}", "tools"],
    "list",
    {
      id: "list_connection_tools",
      path: "/api/v1/connections/{connection_id}/tools",
      method: "GET",
      statuses: [200],
      workspace: true,
      retry: "safe_read",
      accept: "application/json",
    },
  ],
  [
    ["connections", "{connection_id}", "tools", "definitions"],
    "get",
    {
      id: "define_connection_tools",
      path: "/api/v1/connections/{connection_id}/tools/definitions",
      method: "GET",
      statuses: [200],
      workspace: true,
      retry: "safe_read",
      query: ["name", "offset", "limit", "version", "query"],
      accept: "application/json",
    },
  ],
  [
    ["connections", "{connection_id}", "tools", "index"],
    "list",
    {
      id: "index_connection_tools",
      path: "/api/v1/connections/{connection_id}/tools/index",
      method: "GET",
      statuses: [200],
      workspace: true,
      retry: "safe_read",
      query: ["query", "limit", "cursor"],
      accept: "application/json",
      page: "cursor",
    },
  ],
  [
    ["connections", "{connection_id}", "tools", "{tool_name}"],
    "execute",
    {
      id: "execute_connection_tool",
      path: "/api/v1/connections/{connection_id}/tools/{tool_name}/execute",
      method: "POST",
      statuses: [200],
      workspace: true,
      retry: "none",
      media: "application/json",
      accept: "application/json",
    },
  ],
  [
    ["connectors", "events"],
    "list",
    {
      id: "list_connector_events",
      path: "/api/v1/connector-events",
      method: "GET",
      statuses: [200],
      workspace: true,
      retry: "safe_read",
      query: ["trigger_id", "limit", "cursor"],
      accept: "application/json",
      model: "EventPage",
      page: "cursor",
    },
  ],
  [
    ["connectors", "events", "{event_id}"],
    "get",
    {
      id: "get_connector_event",
      path: "/api/v1/connector-events/{event_id}",
      method: "GET",
      statuses: [200],
      workspace: true,
      retry: "safe_read",
      accept: "application/json",
      model: "ConnectorEvent",
    },
  ],
  [
    ["connectors", "events", "{event_id}"],
    "retry",
    {
      id: "retry_connector_event",
      path: "/api/v1/connector-events/{event_id}/retry",
      method: "POST",
      statuses: [200],
      workspace: true,
      retry: "none",
      headers: ["If-Match"],
      accept: "application/json",
      model: "ConnectorEvent",
    },
  ],
  [
    ["providers", "connectors"],
    "list",
    {
      id: "list_connector_providers",
      path: "/api/v1/connector-providers",
      method: "GET",
      statuses: [200],
      workspace: true,
      retry: "safe_read",
      query: ["limit", "cursor"],
      accept: "application/json",
      model: "ProviderPage",
      page: "cursor",
    },
  ],
  [
    ["providers", "connectors"],
    "create",
    {
      id: "create_connector_provider",
      path: "/api/v1/connector-providers",
      method: "POST",
      statuses: [201],
      workspace: true,
      retry: "none",
      media: "application/json",
      accept: "application/json",
      model: "Provider",
    },
  ],
  [
    ["providers", "connectors", "{provider_id}"],
    "delete",
    {
      id: "delete_connector_provider",
      path: "/api/v1/connector-providers/{provider_id}",
      method: "DELETE",
      statuses: [204],
      workspace: true,
      retry: "none",
      headers: ["If-Match"],
    },
  ],
  [
    ["providers", "connectors", "{provider_id}"],
    "get",
    {
      id: "get_connector_provider",
      path: "/api/v1/connector-providers/{provider_id}",
      method: "GET",
      statuses: [200],
      workspace: true,
      retry: "safe_read",
      accept: "application/json",
      model: "Provider",
    },
  ],
  [
    ["providers", "connectors", "{provider_id}"],
    "update",
    {
      id: "update_connector_provider",
      path: "/api/v1/connector-providers/{provider_id}",
      method: "PATCH",
      statuses: [200],
      workspace: true,
      retry: "none",
      headers: ["If-Match"],
      media: "application/json",
      accept: "application/json",
      model: "Provider",
    },
  ],
  [
    ["providers", "connectors", "{provider_id}", "apps"],
    "list",
    {
      id: "list_connector_apps",
      path: "/api/v1/connector-providers/{provider_id}/apps",
      method: "GET",
      statuses: [200],
      workspace: true,
      retry: "safe_read",
      query: ["query", "limit", "cursor", "refresh"],
      accept: "application/json",
      page: "cursor",
    },
  ],
  [
    ["providers", "connectors", "{provider_id}", "apps", "{app}"],
    "get",
    {
      id: "get_connector_app",
      path: "/api/v1/connector-providers/{provider_id}/apps/{app}",
      method: "GET",
      statuses: [200],
      workspace: true,
      retry: "safe_read",
      accept: "application/json",
    },
  ],
  [
    ["providers", "connectors", "{provider_id}", "apps", "{app}", "actions"],
    "list",
    {
      id: "list_connector_actions",
      path: "/api/v1/connector-providers/{provider_id}/apps/{app}/actions",
      method: "GET",
      statuses: [200],
      workspace: true,
      retry: "safe_read",
      accept: "application/json",
    },
  ],
  [
    [
      "providers",
      "connectors",
      "{provider_id}",
      "apps",
      "{app}",
      "actions",
      "definitions",
    ],
    "get",
    {
      id: "define_connector_actions",
      path: "/api/v1/connector-providers/{provider_id}/apps/{app}/actions/definitions",
      method: "GET",
      statuses: [200],
      workspace: true,
      retry: "safe_read",
      query: ["name", "offset", "limit", "version", "query"],
      accept: "application/json",
    },
  ],
  [
    [
      "providers",
      "connectors",
      "{provider_id}",
      "apps",
      "{app}",
      "actions",
      "index",
    ],
    "list",
    {
      id: "index_connector_actions",
      path: "/api/v1/connector-providers/{provider_id}/apps/{app}/actions/index",
      method: "GET",
      statuses: [200],
      workspace: true,
      retry: "safe_read",
      query: ["query", "limit", "cursor"],
      accept: "application/json",
      page: "cursor",
    },
  ],
  [
    ["providers", "connectors", "{provider_id}", "apps", "{app}", "eventTypes"],
    "list",
    {
      id: "list_connector_event_types",
      path: "/api/v1/connector-providers/{provider_id}/apps/{app}/event-types",
      method: "GET",
      statuses: [200],
      workspace: true,
      retry: "safe_read",
      query: ["refresh"],
      accept: "application/json",
    },
  ],
  [
    [
      "providers",
      "connectors",
      "{provider_id}",
      "apps",
      "{app}",
      "eventTypes",
      "{event_type}",
    ],
    "get",
    {
      id: "get_connector_event_type",
      path: "/api/v1/connector-providers/{provider_id}/apps/{app}/event-types/{event_type}",
      method: "GET",
      statuses: [200],
      workspace: true,
      retry: "safe_read",
      accept: "application/json",
    },
  ],
  [
    ["providers", "connectors", "{provider_id}", "eventWebhook"],
    "delete",
    {
      id: "delete_connector_event_webhook",
      path: "/api/v1/connector-providers/{provider_id}/event-webhook",
      method: "DELETE",
      statuses: [204],
      workspace: true,
      retry: "none",
      headers: ["If-Match"],
    },
  ],
  [
    ["providers", "connectors", "{provider_id}", "eventWebhook"],
    "get",
    {
      id: "get_connector_event_webhook",
      path: "/api/v1/connector-providers/{provider_id}/event-webhook",
      method: "GET",
      statuses: [200],
      workspace: true,
      retry: "safe_read",
      accept: "application/json",
    },
  ],
  [
    ["providers", "connectors", "{provider_id}", "eventWebhook"],
    "create",
    {
      id: "configure_connector_event_webhook",
      path: "/api/v1/connector-providers/{provider_id}/event-webhook",
      method: "POST",
      statuses: [200],
      workspace: true,
      retry: "none",
      query: ["rotate"],
      headers: ["If-Match"],
      accept: "application/json",
    },
  ],
  [
    ["providers", "connectors", "{provider_id}"],
    "test",
    {
      id: "test_connector_provider",
      path: "/api/v1/connector-providers/{provider_id}/test",
      method: "POST",
      statuses: [200],
      workspace: true,
      retry: "none",
      accept: "application/json",
    },
  ],
  [
    ["connectors", "triggers"],
    "list",
    {
      id: "list_connector_triggers",
      path: "/api/v1/connector-triggers",
      method: "GET",
      statuses: [200],
      workspace: true,
      retry: "safe_read",
      query: ["connection_id", "limit", "cursor"],
      accept: "application/json",
      model: "TriggerPage",
      page: "cursor",
    },
  ],
  [
    ["connectors", "triggers"],
    "create",
    {
      id: "create_connector_trigger",
      path: "/api/v1/connector-triggers",
      method: "POST",
      statuses: [200, 201],
      workspace: true,
      retry: "idempotent_keyed_post",
      headers: ["Idempotency-Key"],
      media: "application/json",
      accept: "application/json",
      model: "ConnectorTrigger",
    },
  ],
  [
    ["connectors", "triggers", "{trigger_id}"],
    "get",
    {
      id: "get_connector_trigger",
      path: "/api/v1/connector-triggers/{trigger_id}",
      method: "GET",
      statuses: [200],
      workspace: true,
      retry: "safe_read",
      accept: "application/json",
      model: "ConnectorTrigger",
    },
  ],
  [
    ["connectors", "triggers", "{trigger_id}"],
    "update",
    {
      id: "update_connector_trigger",
      path: "/api/v1/connector-triggers/{trigger_id}",
      method: "PATCH",
      statuses: [200],
      workspace: true,
      retry: "none",
      headers: ["If-Match"],
      media: "application/json",
      accept: "application/json",
      model: "ConnectorTrigger",
    },
  ],
  [
    ["connectors", "triggers", "{trigger_id}"],
    "enable",
    {
      id: "enable_connector_trigger",
      path: "/api/v1/connector-triggers/{trigger_id}/enable",
      method: "POST",
      statuses: [200],
      workspace: true,
      retry: "none",
      headers: ["If-Match"],
      accept: "application/json",
      model: "ConnectorTrigger",
    },
  ],
  [
    ["connectors", "triggers", "{trigger_id}"],
    "pause",
    {
      id: "pause_connector_trigger",
      path: "/api/v1/connector-triggers/{trigger_id}/pause",
      method: "POST",
      statuses: [200],
      workspace: true,
      retry: "none",
      headers: ["If-Match"],
      accept: "application/json",
      model: "ConnectorTrigger",
    },
  ],
  [
    ["connectors", "triggers", "{trigger_id}"],
    "reconcile",
    {
      id: "reconcile_connector_trigger",
      path: "/api/v1/connector-triggers/{trigger_id}/reconcile",
      method: "POST",
      statuses: [200],
      workspace: true,
      retry: "none",
      headers: ["If-Match"],
      accept: "application/json",
      model: "ConnectorTrigger",
    },
  ],
  [
    ["connectors", "triggers", "{trigger_id}"],
    "retire",
    {
      id: "retire_connector_trigger",
      path: "/api/v1/connector-triggers/{trigger_id}/retire",
      method: "POST",
      statuses: [200],
      workspace: true,
      retry: "none",
      headers: ["If-Match"],
      accept: "application/json",
      model: "ConnectorTrigger",
    },
  ],
  [
    ["metrics", "devices"],
    "list",
    {
      id: "list_devices",
      path: "/api/v1/devices",
      method: "GET",
      statuses: [200],
      workspace: true,
      retry: "safe_read",
      query: ["limit", "cursor"],
      accept: "application/json",
      model: "DevicePage",
      page: "cursor",
    },
  ],
  [
    ["metrics", "devices"],
    "create",
    {
      id: "create_device",
      path: "/api/v1/devices",
      method: "POST",
      statuses: [201],
      workspace: true,
      retry: "none",
      media: "application/json",
      accept: "application/json",
      model: "DeviceCredential",
    },
  ],
  [
    ["metrics", "devices", "{device_id}"],
    "delete",
    {
      id: "delete_device",
      path: "/api/v1/devices/{device_id}",
      method: "DELETE",
      statuses: [204],
      workspace: true,
      retry: "none",
      headers: ["If-Match"],
    },
  ],
  [
    ["metrics", "devices", "{device_id}"],
    "get",
    {
      id: "get_device",
      path: "/api/v1/devices/{device_id}",
      method: "GET",
      statuses: [200],
      workspace: true,
      retry: "safe_read",
      accept: "application/json",
      model: "Device",
    },
  ],
  [
    ["metrics", "devices", "{device_id}"],
    "update",
    {
      id: "update_device",
      path: "/api/v1/devices/{device_id}",
      method: "PATCH",
      statuses: [200],
      workspace: true,
      retry: "none",
      headers: ["If-Match"],
      media: "application/json",
      accept: "application/json",
      model: "Device",
    },
  ],
  [
    ["metrics", "devices", "{device_id}", "metrics"],
    "query",
    {
      id: "query_device_metrics",
      path: "/api/v1/devices/{device_id}/metrics/query",
      method: "POST",
      statuses: [200],
      workspace: true,
      retry: "safe_repeat_post",
      media: "application/json",
      accept: "application/json",
    },
  ],
  [
    ["metrics", "devices", "{device_id}"],
    "rotateCredential",
    {
      id: "rotate_device_credential",
      path: "/api/v1/devices/{device_id}/rotate-credential",
      method: "POST",
      statuses: [200],
      workspace: true,
      retry: "none",
      headers: ["If-Match"],
      accept: "application/json",
      model: "DeviceCredential",
    },
  ],
  [
    ["environments", "egressCredentials"],
    "list",
    {
      id: "list_egress_credentials",
      path: "/api/v1/egress-credentials",
      method: "GET",
      statuses: [200],
      workspace: true,
      retry: "safe_read",
      query: ["limit", "cursor", "app_id"],
      accept: "application/json",
      model: "CredentialPage",
      page: "cursor",
    },
  ],
  [
    ["environments", "egressCredentials"],
    "create",
    {
      id: "create_egress_credential",
      path: "/api/v1/egress-credentials",
      method: "POST",
      statuses: [201],
      workspace: true,
      retry: "none",
      media: "application/json",
      accept: "application/json",
      model: "Credential",
    },
  ],
  [
    ["environments", "egressCredentials", "{credential_id}"],
    "get",
    {
      id: "get_egress_credential",
      path: "/api/v1/egress-credentials/{credential_id}",
      method: "GET",
      statuses: [200],
      workspace: true,
      retry: "safe_read",
      accept: "application/json",
      model: "Credential",
    },
  ],
  [
    ["environments", "egressCredentials", "{credential_id}"],
    "update",
    {
      id: "update_egress_credential",
      path: "/api/v1/egress-credentials/{credential_id}",
      method: "PATCH",
      statuses: [200],
      workspace: true,
      retry: "none",
      headers: ["If-Match"],
      media: "application/json",
      accept: "application/json",
      model: "Credential",
    },
  ],
  [
    ["environments", "egressCredentials", "{credential_id}"],
    "refresh",
    {
      id: "refresh_egress_credential",
      path: "/api/v1/egress-credentials/{credential_id}/refresh",
      method: "POST",
      statuses: [202],
      workspace: true,
      retry: "none",
      accept: "application/json",
      model: "Credential",
    },
  ],
  [
    ["environments", "egressCredentials", "{credential_id}"],
    "revoke",
    {
      id: "revoke_egress_credential",
      path: "/api/v1/egress-credentials/{credential_id}/revoke",
      method: "POST",
      statuses: [202],
      workspace: true,
      retry: "none",
      headers: ["If-Match"],
      accept: "application/json",
      model: "Credential",
    },
  ],
  [
    ["environments", "egressCredentials", "{credential_id}", "sessions"],
    "list",
    {
      id: "list_credential_sessions",
      path: "/api/v1/egress-credentials/{credential_id}/sessions",
      method: "GET",
      statuses: [200],
      workspace: true,
      retry: "safe_read",
      query: ["limit", "cursor"],
      accept: "application/json",
      page: "cursor",
    },
  ],
  [
    ["environments", "egressCredentials", "{credential_id}"],
    "sync",
    {
      id: "sync_egress_credential",
      path: "/api/v1/egress-credentials/{credential_id}/sync",
      method: "POST",
      statuses: [200],
      workspace: true,
      retry: "none",
      accept: "application/json",
      model: "Credential",
    },
  ],
  [
    ["environments", "egressCredentials", "{credential_id}", "value"],
    "replace",
    {
      id: "rotate_egress_credential",
      path: "/api/v1/egress-credentials/{credential_id}/value",
      method: "PUT",
      statuses: [202],
      workspace: true,
      retry: "none",
      headers: ["If-Match"],
      media: "application/json",
      accept: "application/json",
      model: "Credential",
    },
  ],
  [
    ["providers", "environments"],
    "vercelOptions",
    {
      id: "vercel_provider_options",
      path: "/api/v1/environment-provider-options/vercel",
      method: "POST",
      statuses: [200],
      workspace: true,
      retry: "safe_repeat_post",
      media: "application/json",
      accept: "application/json",
    },
  ],
  [
    ["providers", "environments"],
    "list",
    {
      id: "list_environment_providers",
      path: "/api/v1/environment-providers",
      method: "GET",
      statuses: [200],
      workspace: true,
      retry: "safe_read",
      query: ["limit", "cursor"],
      accept: "application/json",
      model: "ProviderPage",
      page: "cursor",
    },
  ],
  [
    ["providers", "environments"],
    "create",
    {
      id: "create_environment_provider",
      path: "/api/v1/environment-providers",
      method: "POST",
      statuses: [201],
      workspace: true,
      retry: "none",
      media: "application/json",
      accept: "application/json",
      model: "Provider",
    },
  ],
  [
    ["providers", "environments", "{provider_id}"],
    "delete",
    {
      id: "delete_environment_provider",
      path: "/api/v1/environment-providers/{provider_id}",
      method: "DELETE",
      statuses: [204],
      workspace: true,
      retry: "none",
      headers: ["If-Match"],
    },
  ],
  [
    ["providers", "environments", "{provider_id}"],
    "get",
    {
      id: "get_environment_provider",
      path: "/api/v1/environment-providers/{provider_id}",
      method: "GET",
      statuses: [200],
      workspace: true,
      retry: "safe_read",
      accept: "application/json",
      model: "Provider",
    },
  ],
  [
    ["providers", "environments", "{provider_id}"],
    "update",
    {
      id: "update_environment_provider",
      path: "/api/v1/environment-providers/{provider_id}",
      method: "PATCH",
      statuses: [200],
      workspace: true,
      retry: "none",
      headers: ["If-Match"],
      media: "application/json",
      accept: "application/json",
      model: "Provider",
    },
  ],
  [
    ["providers", "environments", "{provider_id}", "references"],
    "get",
    {
      id: "environment_provider_references",
      path: "/api/v1/environment-providers/{provider_id}/references",
      method: "GET",
      statuses: [200],
      workspace: true,
      retry: "safe_read",
      accept: "application/json",
    },
  ],
  [
    ["providers", "environments", "{provider_id}"],
    "test",
    {
      id: "test_environment_provider",
      path: "/api/v1/environment-providers/{provider_id}/test",
      method: "POST",
      statuses: [200],
      workspace: true,
      retry: "none",
      accept: "application/json",
    },
  ],
  [
    ["environments", "templates"],
    "list",
    {
      id: "list_environment_templates",
      path: "/api/v1/environment-templates",
      method: "GET",
      statuses: [200],
      workspace: true,
      retry: "safe_read",
      query: ["label", "limit", "cursor"],
      accept: "application/json",
      model: "TemplatePage",
      page: "cursor",
    },
  ],
  [
    ["environments", "templates"],
    "create",
    {
      id: "create_environment_template",
      path: "/api/v1/environment-templates",
      method: "POST",
      statuses: [201],
      workspace: true,
      retry: "none",
      media: "application/json",
      accept: "application/json",
      model: "Template",
    },
  ],
  [
    ["environments", "templates", "{template_id}"],
    "get",
    {
      id: "get_environment_template",
      path: "/api/v1/environment-templates/{template_id}",
      method: "GET",
      statuses: [200],
      workspace: true,
      retry: "safe_read",
      accept: "application/json",
      model: "Template",
    },
  ],
  [
    ["environments", "templates", "{template_id}"],
    "update",
    {
      id: "update_environment_template",
      path: "/api/v1/environment-templates/{template_id}",
      method: "PATCH",
      statuses: [200],
      workspace: true,
      retry: "none",
      headers: ["If-Match"],
      media: "application/json",
      accept: "application/json",
      model: "Template",
    },
  ],
  [
    ["environments", "templates", "{template_id}"],
    "duplicate",
    {
      id: "duplicate_environment_template",
      path: "/api/v1/environment-templates/{template_id}/duplicate",
      method: "POST",
      statuses: [201],
      workspace: true,
      retry: "none",
      media: "application/json",
      accept: "application/json",
      model: "Template",
    },
  ],
  [
    ["environments"],
    "list",
    {
      id: "list_environments",
      path: "/api/v1/environments",
      method: "GET",
      statuses: [200],
      workspace: true,
      retry: "safe_read",
      query: ["status", "app_id", "limit", "cursor"],
      accept: "application/json",
      model: "EnvironmentPage",
      page: "cursor",
    },
  ],
  [
    ["environments"],
    "create",
    {
      id: "create_environment",
      path: "/api/v1/environments",
      method: "POST",
      statuses: [201],
      workspace: true,
      retry: "none",
      media: "application/json",
      accept: "application/json",
      model: "EnvironmentView",
    },
  ],
  [
    ["environments", "{environment_id}"],
    "delete",
    {
      id: "delete_environment",
      path: "/api/v1/environments/{environment_id}",
      method: "DELETE",
      statuses: [202],
      workspace: true,
      retry: "none",
      headers: ["If-Match"],
      accept: "application/json",
      model: "EnvironmentView",
    },
  ],
  [
    ["environments", "{environment_id}"],
    "get",
    {
      id: "get_environment",
      path: "/api/v1/environments/{environment_id}",
      method: "GET",
      statuses: [200],
      workspace: true,
      retry: "safe_read",
      accept: "application/json",
      model: "EnvironmentView",
    },
  ],
  [
    ["environments", "{environment_id}"],
    "update",
    {
      id: "update_environment",
      path: "/api/v1/environments/{environment_id}",
      method: "PATCH",
      statuses: [200],
      workspace: true,
      retry: "none",
      headers: ["If-Match"],
      media: "application/json",
      accept: "application/json",
      model: "EnvironmentView",
    },
  ],
  [
    ["environments", "{environment_id}", "computer"],
    "check",
    {
      id: "check_computer",
      path: "/api/v1/environments/{environment_id}/computer/check",
      method: "POST",
      statuses: [200],
      workspace: true,
      retry: "none",
      accept: "application/json",
    },
  ],
  [
    ["environments", "{environment_id}", "creation"],
    "get",
    {
      id: "get_environment_creation",
      path: "/api/v1/environments/{environment_id}/creation",
      method: "GET",
      statuses: [200],
      workspace: true,
      retry: "safe_read",
      accept: "application/json",
    },
  ],
  [
    ["environments", "{environment_id}", "credentialSessions"],
    "list",
    {
      id: "list_environment_credential_sessions",
      path: "/api/v1/environments/{environment_id}/credential-sessions",
      method: "GET",
      statuses: [200],
      workspace: true,
      retry: "safe_read",
      query: ["limit", "cursor"],
      accept: "application/json",
      page: "cursor",
    },
  ],
  [
    ["environments", "{environment_id}", "debugHold"],
    "replace",
    {
      id: "set_environment_debug_hold",
      path: "/api/v1/environments/{environment_id}/debug-hold",
      method: "PUT",
      statuses: [200],
      workspace: true,
      retry: "none",
      headers: ["If-Match"],
      media: "application/json",
      accept: "application/json",
      model: "EnvironmentView",
    },
  ],
  [
    ["environments", "{environment_id}", "desktopControl"],
    "get",
    {
      id: "get_desktop_control",
      path: "/api/v1/environments/{environment_id}/desktop-control",
      method: "GET",
      statuses: [200],
      workspace: true,
      retry: "safe_read",
      accept: "application/json",
      model: "Control",
    },
  ],
  [
    ["environments", "{environment_id}", "desktopControl"],
    "handback",
    {
      id: "return_desktop_control",
      path: "/api/v1/environments/{environment_id}/desktop-control/handback",
      method: "POST",
      statuses: [200],
      workspace: true,
      retry: "none",
      headers: ["If-Match"],
      accept: "application/json",
      model: "Control",
    },
  ],
  [
    ["environments", "{environment_id}", "desktopControl"],
    "renew",
    {
      id: "renew_desktop_control",
      path: "/api/v1/environments/{environment_id}/desktop-control/renew",
      method: "POST",
      statuses: [200],
      workspace: true,
      retry: "none",
      media: "application/json",
      accept: "application/json",
      model: "Control",
    },
  ],
  [
    ["environments", "{environment_id}", "desktopControl"],
    "takeover",
    {
      id: "take_over_desktop",
      path: "/api/v1/environments/{environment_id}/desktop-control/takeover",
      method: "POST",
      statuses: [200],
      workspace: true,
      retry: "none",
      headers: ["If-Match"],
      media: "application/json",
      accept: "application/json",
      model: "Control",
    },
  ],
  [
    ["environments", "{environment_id}", "desktopPreview"],
    "get",
    {
      id: "get_environment_desktop_preview",
      path: "/api/v1/environments/{environment_id}/desktop-preview",
      method: "GET",
      statuses: [200],
      workspace: true,
      retry: "safe_read",
      binary: true,
      accept: "image/jpeg, image/png",
    },
  ],
  [
    ["environments", "{environment_id}"],
    "desktopViewer",
    {
      id: "open_desktop_viewer",
      path: "/api/v1/environments/{environment_id}/desktop-viewer",
      method: "POST",
      statuses: [200],
      workspace: true,
      retry: "none",
      media: "application/json",
      accept: "application/json",
    },
  ],
  [
    ["environments", "{environment_id}", "files"],
    "access",
    {
      id: "access_instance_files",
      path: "/api/v1/environments/{environment_id}/files",
      method: "POST",
      statuses: [200],
      workspace: true,
      retry: "none",
      media: "application/json",
      accept: "application/json",
    },
  ],
  [
    ["environments", "{environment_id}", "kubernetes", "diagnostics"],
    "get",
    {
      id: "get_kubernetes_environment_diagnostics",
      path: "/api/v1/environments/{environment_id}/kubernetes/diagnostics",
      method: "GET",
      statuses: [200],
      workspace: true,
      retry: "safe_read",
      accept: "application/json",
      model: "InstanceDiagnostics",
    },
  ],
  [
    ["environments", "{environment_id}", "kubernetes", "logs"],
    "get",
    {
      id: "get_kubernetes_environment_logs",
      path: "/api/v1/environments/{environment_id}/kubernetes/logs",
      method: "GET",
      statuses: [200],
      workspace: true,
      retry: "safe_read",
      query: ["container", "previous", "tail_lines"],
      accept: "application/json",
    },
  ],
  [
    ["environments", "{environment_id}", "metricsBinding"],
    "replace",
    {
      id: "select_metrics_source",
      path: "/api/v1/environments/{environment_id}/metrics-binding",
      method: "PUT",
      statuses: [200],
      workspace: true,
      retry: "none",
      headers: ["If-Match"],
      media: "application/json",
      accept: "application/json",
      model: "EnvironmentView",
    },
  ],
  [
    ["environments", "{environment_id}", "metrics", "collector"],
    "get",
    {
      id: "get_collector_status",
      path: "/api/v1/environments/{environment_id}/metrics/collector",
      method: "GET",
      statuses: [200],
      workspace: true,
      retry: "safe_read",
      accept: "application/json",
    },
  ],
  [
    ["environments", "{environment_id}", "metrics"],
    "query",
    {
      id: "query_environment_metrics",
      path: "/api/v1/environments/{environment_id}/metrics/query",
      method: "POST",
      statuses: [200],
      workspace: true,
      retry: "safe_repeat_post",
      media: "application/json",
      accept: "application/json",
    },
  ],
  [
    ["environments", "{environment_id}"],
    "retryCreation",
    {
      id: "retry_environment_creation",
      path: "/api/v1/environments/{environment_id}/retry-creation",
      method: "POST",
      statuses: [202],
      workspace: true,
      retry: "none",
      headers: ["If-Match"],
      accept: "application/json",
      model: "EnvironmentView",
    },
  ],
  [
    ["environments", "{environment_id}"],
    "start",
    {
      id: "start_environment",
      path: "/api/v1/environments/{environment_id}/start",
      method: "POST",
      statuses: [202],
      workspace: true,
      retry: "none",
      headers: ["If-Match"],
      accept: "application/json",
      model: "EnvironmentView",
    },
  ],
  [
    ["environments", "{environment_id}"],
    "stop",
    {
      id: "stop_environment",
      path: "/api/v1/environments/{environment_id}/stop",
      method: "POST",
      statuses: [202],
      workspace: true,
      retry: "none",
      headers: ["If-Match"],
      accept: "application/json",
      model: "EnvironmentView",
    },
  ],
  [
    ["findings"],
    "prepareAgent",
    {
      id: "prepare_finding_agent",
      path: "/api/v1/finding-agent",
      method: "POST",
      statuses: [200],
      workspace: true,
      retry: "none",
      accept: "application/json",
      model: "Agent",
    },
  ],
  [
    ["findings", "analyses"],
    "list",
    {
      id: "list_finding_analyses",
      path: "/api/v1/finding-analyses",
      method: "GET",
      statuses: [200],
      workspace: true,
      retry: "safe_read",
      query: ["limit", "cursor"],
      accept: "application/json",
      page: "cursor",
    },
  ],
  [
    ["findings", "analyses"],
    "create",
    {
      id: "start_analysis",
      path: "/api/v1/finding-analyses",
      method: "POST",
      statuses: [200, 201],
      workspace: true,
      retry: "idempotent_keyed_post",
      headers: ["Idempotency-Key"],
      media: "application/json",
      accept: "application/json",
    },
  ],
  [
    ["findings", "analyses", "{analysis_id}"],
    "get",
    {
      id: "get_finding_analysis",
      path: "/api/v1/finding-analyses/{analysis_id}",
      method: "GET",
      statuses: [200],
      workspace: true,
      retry: "safe_read",
      accept: "application/json",
    },
  ],
  [
    ["findings", "automation"],
    "get",
    {
      id: "get_finding_automation",
      path: "/api/v1/finding-automation",
      method: "GET",
      statuses: [200],
      workspace: true,
      retry: "safe_read",
      accept: "application/json",
      model: "AutomationConfig",
    },
  ],
  [
    ["findings", "automation"],
    "update",
    {
      id: "configure_finding_automation",
      path: "/api/v1/finding-automation",
      method: "PUT",
      statuses: [200],
      workspace: true,
      retry: "none",
      headers: ["If-Match"],
      media: "application/json",
      accept: "application/json",
      model: "AutomationConfig",
    },
  ],
  [
    ["findings", "automation"],
    "runNow",
    {
      id: "run_finding_automation",
      path: "/api/v1/finding-automation/run",
      method: "POST",
      statuses: [200],
      workspace: true,
      retry: "idempotent_keyed_post",
      headers: ["Idempotency-Key"],
      accept: "application/json",
    },
  ],
  [
    ["findings", "automation", "status"],
    "get",
    {
      id: "get_finding_automation_status",
      path: "/api/v1/finding-automation/status",
      method: "GET",
      statuses: [200],
      workspace: true,
      retry: "safe_read",
      accept: "application/json",
    },
  ],
  [
    ["findings"],
    "list",
    {
      id: "list_findings",
      path: "/api/v1/findings",
      method: "GET",
      statuses: [200],
      workspace: true,
      retry: "safe_read",
      query: [
        "agent_id",
        "category",
        "severity",
        "assessment",
        "closed",
        "limit",
        "cursor",
      ],
      accept: "application/json",
      model: "FindingPage",
      page: "cursor",
    },
  ],
  [
    ["findings"],
    "create",
    {
      id: "create_finding",
      path: "/api/v1/findings",
      method: "POST",
      statuses: [201],
      workspace: true,
      retry: "safe_repeat_post",
      media: "application/json",
      accept: "application/json",
      model: "Finding",
    },
  ],
  [
    ["findings", "{finding_id}"],
    "get",
    {
      id: "get_finding",
      path: "/api/v1/findings/{finding_id}",
      method: "GET",
      statuses: [200],
      workspace: true,
      retry: "safe_read",
      accept: "application/json",
      model: "Finding",
    },
  ],
  [
    ["findings", "{finding_id}"],
    "update",
    {
      id: "update_finding",
      path: "/api/v1/findings/{finding_id}",
      method: "PATCH",
      statuses: [200],
      workspace: true,
      retry: "none",
      headers: ["If-Match"],
      media: "application/json",
      accept: "application/json",
      model: "Finding",
    },
  ],
  [
    ["findings", "{finding_id}", "recurrences"],
    "list",
    {
      id: "list_finding_recurrences",
      path: "/api/v1/findings/{finding_id}/recurrences",
      method: "GET",
      statuses: [200],
      workspace: true,
      retry: "safe_read",
      query: ["limit", "cursor"],
      accept: "application/json",
      page: "cursor",
    },
  ],
  [
    ["auth", "invitations", "{invitation_id}"],
    "accept",
    {
      id: "accept",
      path: "/api/v1/invitations/{invitation_id}/accept",
      method: "POST",
      statuses: [200],
      workspace: false,
      retry: "none",
      media: "application/json",
      accept: "application/json",
    },
  ],
  [
    ["auth", "inviteLinks", "{link_id}"],
    "redeem",
    {
      id: "redeem_invite_link",
      path: "/api/v1/invite-links/{link_id}/redeem",
      method: "POST",
      statuses: [200],
      workspace: false,
      retry: "none",
      media: "application/json",
      accept: "application/json",
    },
  ],
  [
    ["auth", "inviteLinks", "{link_id}"],
    "register",
    {
      id: "register_with_invite_link",
      path: "/api/v1/invite-links/{link_id}/register",
      method: "POST",
      statuses: [200],
      workspace: false,
      retry: "none",
      media: "application/json",
      accept: "application/json",
    },
  ],
  [
    ["connections", "mcpServers"],
    "list",
    {
      id: "list_mcp_servers",
      path: "/api/v1/mcp-servers",
      method: "GET",
      statuses: [200],
      workspace: false,
      retry: "safe_read",
      query: ["query", "limit", "cursor"],
      accept: "application/json",
      page: "cursor",
    },
  ],
  [
    ["models", "mediaDefaults"],
    "get",
    {
      id: "get_media_defaults",
      path: "/api/v1/media-understanding-defaults",
      method: "GET",
      statuses: [200],
      workspace: true,
      retry: "safe_read",
      accept: "application/json",
      model: "MediaDefaults",
    },
  ],
  [
    ["models", "mediaDefaults"],
    "replace",
    {
      id: "replace_media_defaults",
      path: "/api/v1/media-understanding-defaults",
      method: "PUT",
      statuses: [200],
      workspace: true,
      retry: "none",
      headers: ["If-Match"],
      media: "application/json",
      accept: "application/json",
      model: "MediaDefaults",
    },
  ],
  [
    ["memories"],
    "list",
    {
      id: "list_memories",
      path: "/api/v1/memories",
      method: "GET",
      statuses: [200],
      workspace: true,
      retry: "safe_read",
      query: ["label", "kind", "type", "limit", "cursor"],
      accept: "application/json",
      model: "MemoryPage",
      page: "cursor",
    },
  ],
  [
    ["memories"],
    "create",
    {
      id: "create_memory",
      path: "/api/v1/memories",
      method: "POST",
      statuses: [201],
      workspace: true,
      retry: "none",
      media: "application/json",
      accept: "application/json",
      model: "Memory",
    },
  ],
  [
    ["memories", "guidancePresets"],
    "list",
    {
      id: "list_memory_guidance_presets",
      path: "/api/v1/memories/guidance-presets",
      method: "GET",
      statuses: [200],
      workspace: true,
      retry: "safe_read",
      accept: "application/json",
    },
  ],
  [
    ["memories", "{memory_id}"],
    "delete",
    {
      id: "delete_memory",
      path: "/api/v1/memories/{memory_id}",
      method: "DELETE",
      statuses: [204],
      workspace: true,
      retry: "none",
      headers: ["If-Match"],
    },
  ],
  [
    ["memories", "{memory_id}"],
    "get",
    {
      id: "get_memory",
      path: "/api/v1/memories/{memory_id}",
      method: "GET",
      statuses: [200],
      workspace: true,
      retry: "safe_read",
      accept: "application/json",
      model: "Memory",
    },
  ],
  [
    ["memories", "{memory_id}"],
    "update",
    {
      id: "update_memory",
      path: "/api/v1/memories/{memory_id}",
      method: "PATCH",
      statuses: [200],
      workspace: true,
      retry: "none",
      headers: ["If-Match"],
      media: "application/json",
      accept: "application/json",
      model: "Memory",
    },
  ],
  [
    ["memories", "{memory_id}", "files"],
    "list",
    {
      id: "list_files",
      path: "/api/v1/memories/{memory_id}/files",
      method: "GET",
      statuses: [200],
      workspace: true,
      retry: "safe_read",
      query: ["prefix", "limit", "cursor"],
      accept: "application/json",
      model: "MemoryFilePage",
      page: "cursor",
    },
  ],
  [
    ["memories", "{memory_id}", "files"],
    "create",
    {
      id: "create_file",
      path: "/api/v1/memories/{memory_id}/files",
      method: "POST",
      statuses: [201],
      workspace: true,
      retry: "none",
      media: "application/json",
      accept: "application/json",
      model: "MemoryFile",
    },
  ],
  [
    ["memories", "{memory_id}", "files"],
    "move",
    {
      id: "move_file",
      path: "/api/v1/memories/{memory_id}/files/move",
      method: "POST",
      statuses: [200],
      workspace: true,
      retry: "none",
      headers: ["If-Match"],
      media: "application/json",
      accept: "application/json",
      model: "MemoryFile",
    },
  ],
  [
    ["memories", "{memory_id}", "files", "{path}"],
    "delete",
    {
      id: "delete_file",
      path: "/api/v1/memories/{memory_id}/files/{path}",
      method: "DELETE",
      statuses: [204],
      workspace: true,
      retry: "none",
      headers: ["If-Match"],
    },
  ],
  [
    ["memories", "{memory_id}", "files", "{path}"],
    "read",
    {
      id: "read_file",
      path: "/api/v1/memories/{memory_id}/files/{path}",
      method: "GET",
      statuses: [200],
      workspace: true,
      retry: "safe_read",
      accept: "application/json",
      model: "MemoryFile",
    },
  ],
  [
    ["memories", "{memory_id}", "files", "{path}"],
    "replace",
    {
      id: "replace_file",
      path: "/api/v1/memories/{memory_id}/files/{path}",
      method: "PUT",
      statuses: [200],
      workspace: true,
      retry: "none",
      headers: ["If-Match"],
      media: "application/json",
      accept: "application/json",
      model: "MemoryFile",
    },
  ],
  [
    ["memories", "{memory_id}", "organization"],
    "get",
    {
      id: "get_memory_automation",
      path: "/api/v1/memories/{memory_id}/organization",
      method: "GET",
      statuses: [200],
      workspace: true,
      retry: "safe_read",
      accept: "application/json",
      model: "MemoryAutomation",
    },
  ],
  [
    ["memories", "{memory_id}", "organization"],
    "replace",
    {
      id: "update_memory_automation",
      path: "/api/v1/memories/{memory_id}/organization",
      method: "PUT",
      statuses: [200],
      workspace: true,
      retry: "none",
      headers: ["If-Match"],
      media: "application/json",
      accept: "application/json",
      model: "MemoryAutomation",
    },
  ],
  [
    ["memories", "{memory_id}", "records"],
    "list",
    {
      id: "list_records",
      path: "/api/v1/memories/{memory_id}/records",
      method: "GET",
      statuses: [200],
      workspace: true,
      retry: "safe_read",
      query: ["limit", "cursor"],
      accept: "application/json",
      page: "cursor",
    },
  ],
  [
    ["memories", "{memory_id}", "records"],
    "create",
    {
      id: "add_record",
      path: "/api/v1/memories/{memory_id}/records",
      method: "POST",
      statuses: [201],
      workspace: true,
      retry: "none",
      media: "application/json",
      accept: "application/json",
    },
  ],
  [
    ["memories", "{memory_id}", "records"],
    "search",
    {
      id: "search_records",
      path: "/api/v1/memories/{memory_id}/records/search",
      method: "POST",
      statuses: [200],
      workspace: true,
      retry: "safe_repeat_post",
      media: "application/json",
      accept: "application/json",
    },
  ],
  [
    ["memories", "{memory_id}", "records", "{record_id}"],
    "delete",
    {
      id: "delete_record",
      path: "/api/v1/memories/{memory_id}/records/{record_id}",
      method: "DELETE",
      statuses: [204],
      workspace: true,
      retry: "none",
    },
  ],
  [
    ["memories", "{memory_id}", "records", "{record_id}"],
    "replace",
    {
      id: "update_record",
      path: "/api/v1/memories/{memory_id}/records/{record_id}",
      method: "PUT",
      statuses: [200],
      workspace: true,
      retry: "none",
      media: "application/json",
      accept: "application/json",
    },
  ],
  [
    ["memories", "{memory_id}", "revisions"],
    "delete",
    {
      id: "purge_history",
      path: "/api/v1/memories/{memory_id}/revisions",
      method: "DELETE",
      statuses: [200],
      workspace: true,
      retry: "none",
      query: ["path"],
      accept: "application/json",
    },
  ],
  [
    ["memories", "{memory_id}", "revisions"],
    "list",
    {
      id: "list_memory_revisions",
      path: "/api/v1/memories/{memory_id}/revisions",
      method: "GET",
      statuses: [200],
      workspace: true,
      retry: "safe_read",
      query: ["path", "run_id", "limit", "cursor"],
      accept: "application/json",
      page: "cursor",
    },
  ],
  [
    ["memories", "{memory_id}", "revisions", "{seq}"],
    "get",
    {
      id: "get_memory_revision",
      path: "/api/v1/memories/{memory_id}/revisions/{seq}",
      method: "GET",
      statuses: [200],
      workspace: true,
      retry: "safe_read",
      accept: "application/json",
    },
  ],
  [
    ["memories", "{memory_id}", "revisions", "{seq}"],
    "restore",
    {
      id: "restore_memory_revision",
      path: "/api/v1/memories/{memory_id}/revisions/{seq}/restore",
      method: "POST",
      statuses: [200],
      workspace: true,
      retry: "none",
      headers: ["If-Match"],
      accept: "application/json",
      model: "MemoryFileState",
    },
  ],
  [
    ["memories", "organizations"],
    "list",
    {
      id: "list_memory_organizations",
      path: "/api/v1/memory-organizations",
      method: "GET",
      statuses: [200],
      workspace: true,
      retry: "safe_read",
      query: ["limit", "cursor"],
      accept: "application/json",
      page: "cursor",
    },
  ],
  [
    ["memories", "organizations"],
    "create",
    {
      id: "create_memory_organization",
      path: "/api/v1/memory-organizations",
      method: "POST",
      statuses: [202],
      workspace: true,
      retry: "none",
      media: "application/json",
      accept: "application/json",
    },
  ],
  [
    ["memories", "organizations", "{organization_id}"],
    "get",
    {
      id: "get_memory_organization",
      path: "/api/v1/memory-organizations/{organization_id}",
      method: "GET",
      statuses: [200],
      workspace: true,
      retry: "safe_read",
      accept: "application/json",
    },
  ],
  [
    ["memories", "organizations", "{organization_id}", "candidate"],
    "get",
    {
      id: "get_organization_candidate",
      path: "/api/v1/memory-organizations/{organization_id}/candidate",
      method: "GET",
      statuses: [200],
      workspace: true,
      retry: "safe_read",
      accept: "application/json",
    },
  ],
  [
    ["memories", "organizations", "{organization_id}", "candidate"],
    "apply",
    {
      id: "apply_organization_candidate",
      path: "/api/v1/memory-organizations/{organization_id}/candidate/apply",
      method: "POST",
      statuses: [200],
      workspace: true,
      retry: "none",
      media: "application/json",
      accept: "application/json",
    },
  ],
  [
    ["memories", "organizations", "{organization_id}", "candidate", "diff"],
    "get",
    {
      id: "get_organization_candidate_diff",
      path: "/api/v1/memory-organizations/{organization_id}/candidate/diff",
      method: "GET",
      statuses: [200],
      workspace: true,
      retry: "safe_read",
      query: ["path"],
      accept: "application/json",
    },
  ],
  [
    ["memories", "organizations", "{organization_id}", "candidate"],
    "discard",
    {
      id: "discard_organization_candidate",
      path: "/api/v1/memory-organizations/{organization_id}/candidate/discard",
      method: "POST",
      statuses: [200],
      workspace: true,
      retry: "none",
      accept: "application/json",
    },
  ],
  [
    ["memories", "organizations", "{organization_id}", "candidate", "file"],
    "get",
    {
      id: "get_organization_candidate_file",
      path: "/api/v1/memory-organizations/{organization_id}/candidate/file",
      method: "GET",
      statuses: [200],
      workspace: true,
      retry: "safe_read",
      query: ["path", "candidate_seq"],
      accept: "application/json",
    },
  ],
  [
    [
      "memories",
      "organizations",
      "{organization_id}",
      "candidate",
      "replacement",
    ],
    "get",
    {
      id: "get_organization_candidate_replacement",
      path: "/api/v1/memory-organizations/{organization_id}/candidate/replacement",
      method: "GET",
      statuses: [200],
      workspace: true,
      retry: "safe_read",
      query: ["candidate_seq", "target_seq"],
      accept: "application/json",
    },
  ],
  [
    ["providers", "memories"],
    "list",
    {
      id: "list_memory_providers",
      path: "/api/v1/memory-providers",
      method: "GET",
      statuses: [200],
      workspace: true,
      retry: "safe_read",
      query: ["limit", "cursor"],
      accept: "application/json",
      model: "ProviderPage",
      page: "cursor",
    },
  ],
  [
    ["providers", "memories"],
    "create",
    {
      id: "create_memory_provider",
      path: "/api/v1/memory-providers",
      method: "POST",
      statuses: [201],
      workspace: true,
      retry: "none",
      media: "application/json",
      accept: "application/json",
      model: "Provider",
    },
  ],
  [
    ["providers", "memories", "{provider_id}"],
    "delete",
    {
      id: "delete_memory_provider",
      path: "/api/v1/memory-providers/{provider_id}",
      method: "DELETE",
      statuses: [204],
      workspace: true,
      retry: "none",
      headers: ["If-Match"],
    },
  ],
  [
    ["providers", "memories", "{provider_id}"],
    "get",
    {
      id: "get_memory_provider",
      path: "/api/v1/memory-providers/{provider_id}",
      method: "GET",
      statuses: [200],
      workspace: true,
      retry: "safe_read",
      accept: "application/json",
      model: "Provider",
    },
  ],
  [
    ["providers", "memories", "{provider_id}"],
    "update",
    {
      id: "update_memory_provider",
      path: "/api/v1/memory-providers/{provider_id}",
      method: "PATCH",
      statuses: [200],
      workspace: true,
      retry: "none",
      headers: ["If-Match"],
      media: "application/json",
      accept: "application/json",
      model: "Provider",
    },
  ],
  [
    ["providers", "memories", "{provider_id}"],
    "test",
    {
      id: "test_memory_provider",
      path: "/api/v1/memory-providers/{provider_id}/test",
      method: "POST",
      statuses: [200],
      workspace: true,
      retry: "none",
      accept: "application/json",
    },
  ],
  [
    ["memories", "spaces"],
    "list",
    {
      id: "list_spaces",
      path: "/api/v1/memory-spaces",
      method: "GET",
      statuses: [200],
      workspace: true,
      retry: "safe_read",
      query: ["label", "enabled", "app_id", "limit", "cursor"],
      accept: "application/json",
      model: "MemorySpacePage",
      page: "cursor",
    },
  ],
  [
    ["memories", "spaces"],
    "create",
    {
      id: "create_space",
      path: "/api/v1/memory-spaces",
      method: "POST",
      statuses: [201],
      workspace: true,
      retry: "none",
      media: "application/json",
      accept: "application/json",
      model: "MemorySpace",
    },
  ],
  [
    ["memories", "spaces", "{space_id}"],
    "delete",
    {
      id: "delete_space",
      path: "/api/v1/memory-spaces/{space_id}",
      method: "DELETE",
      statuses: [204],
      workspace: true,
      retry: "none",
      headers: ["If-Match"],
    },
  ],
  [
    ["memories", "spaces", "{space_id}"],
    "get",
    {
      id: "get_space",
      path: "/api/v1/memory-spaces/{space_id}",
      method: "GET",
      statuses: [200],
      workspace: true,
      retry: "safe_read",
      accept: "application/json",
      model: "MemorySpace",
    },
  ],
  [
    ["memories", "spaces", "{space_id}"],
    "update",
    {
      id: "update_space",
      path: "/api/v1/memory-spaces/{space_id}",
      method: "PATCH",
      statuses: [200],
      workspace: true,
      retry: "none",
      headers: ["If-Match"],
      media: "application/json",
      accept: "application/json",
      model: "MemorySpace",
    },
  ],
  [
    ["memories", "spaces", "{space_id}", "organization"],
    "get",
    {
      id: "get_space_organization",
      path: "/api/v1/memory-spaces/{space_id}/organization",
      method: "GET",
      statuses: [200],
      workspace: true,
      retry: "safe_read",
      accept: "application/json",
    },
  ],
  [
    ["memories", "spaces", "{space_id}", "organizations"],
    "list",
    {
      id: "list_space_organizations",
      path: "/api/v1/memory-spaces/{space_id}/organizations",
      method: "GET",
      statuses: [200],
      workspace: true,
      retry: "safe_read",
      query: ["limit", "cursor"],
      accept: "application/json",
      model: "RunPage",
      page: "cursor",
    },
  ],
  [
    ["memories", "spaces", "{space_id}", "organizations"],
    "create",
    {
      id: "organize_space",
      path: "/api/v1/memory-spaces/{space_id}/organizations",
      method: "POST",
      statuses: [202],
      workspace: true,
      retry: "none",
      accept: "application/json",
    },
  ],
  [
    ["memories", "spaces", "{space_id}", "sessions"],
    "list",
    {
      id: "list_space_sessions",
      path: "/api/v1/memory-spaces/{space_id}/sessions",
      method: "GET",
      statuses: [200],
      workspace: true,
      retry: "safe_read",
      query: ["limit", "cursor"],
      accept: "application/json",
      model: "SessionPage",
      page: "cursor",
    },
  ],
  [
    ["metrics", "dashboards"],
    "list",
    {
      id: "list_dashboards",
      path: "/api/v1/metrics-dashboards",
      method: "GET",
      statuses: [200],
      workspace: true,
      retry: "safe_read",
      query: ["limit", "cursor"],
      accept: "application/json",
      model: "DashboardPage",
      page: "cursor",
    },
  ],
  [
    ["metrics", "dashboards"],
    "create",
    {
      id: "create_dashboard",
      path: "/api/v1/metrics-dashboards",
      method: "POST",
      statuses: [201],
      workspace: true,
      retry: "none",
      media: "application/json",
      accept: "application/json",
      model: "Dashboard",
    },
  ],
  [
    ["metrics", "dashboards", "preset"],
    "get",
    {
      id: "get_dashboard_preset",
      path: "/api/v1/metrics-dashboards/preset",
      method: "GET",
      statuses: [200],
      workspace: true,
      retry: "safe_read",
      accept: "application/json",
    },
  ],
  [
    ["metrics", "dashboards", "{dashboard_id}"],
    "delete",
    {
      id: "delete_dashboard",
      path: "/api/v1/metrics-dashboards/{dashboard_id}",
      method: "DELETE",
      statuses: [204],
      workspace: true,
      retry: "none",
      headers: ["If-Match"],
    },
  ],
  [
    ["metrics", "dashboards", "{dashboard_id}"],
    "get",
    {
      id: "get_dashboard",
      path: "/api/v1/metrics-dashboards/{dashboard_id}",
      method: "GET",
      statuses: [200],
      workspace: true,
      retry: "safe_read",
      accept: "application/json",
      model: "Dashboard",
    },
  ],
  [
    ["metrics", "dashboards", "{dashboard_id}"],
    "update",
    {
      id: "update_dashboard",
      path: "/api/v1/metrics-dashboards/{dashboard_id}",
      method: "PATCH",
      statuses: [200],
      workspace: true,
      retry: "none",
      headers: ["If-Match"],
      media: "application/json",
      accept: "application/json",
      model: "Dashboard",
    },
  ],
  [
    ["metrics", "dataSources"],
    "list",
    {
      id: "list_metrics_data_sources",
      path: "/api/v1/metrics-data-sources",
      method: "GET",
      statuses: [200],
      workspace: true,
      retry: "safe_read",
      query: ["limit", "cursor"],
      accept: "application/json",
      model: "DataSourcePage",
      page: "cursor",
    },
  ],
  [
    ["metrics", "dataSources"],
    "create",
    {
      id: "create_metrics_data_source",
      path: "/api/v1/metrics-data-sources",
      method: "POST",
      statuses: [201],
      workspace: true,
      retry: "none",
      media: "application/json",
      accept: "application/json",
      model: "DataSource",
    },
  ],
  [
    ["metrics", "dataSources", "capabilities"],
    "get",
    {
      id: "get_metrics_capabilities",
      path: "/api/v1/metrics-data-sources/capabilities",
      method: "GET",
      statuses: [200],
      workspace: true,
      retry: "safe_read",
      accept: "application/json",
    },
  ],
  [
    ["metrics", "dataSources", "deploymentPreset"],
    "get",
    {
      id: "get_metrics_deployment_preset",
      path: "/api/v1/metrics-data-sources/deployment-preset",
      method: "GET",
      statuses: [200],
      workspace: true,
      retry: "safe_read",
      accept: "application/json",
    },
  ],
  [
    ["metrics", "dataSources", "{source_id}"],
    "delete",
    {
      id: "delete_metrics_data_source",
      path: "/api/v1/metrics-data-sources/{source_id}",
      method: "DELETE",
      statuses: [204],
      workspace: true,
      retry: "none",
      headers: ["If-Match"],
    },
  ],
  [
    ["metrics", "dataSources", "{source_id}"],
    "get",
    {
      id: "get_metrics_data_source",
      path: "/api/v1/metrics-data-sources/{source_id}",
      method: "GET",
      statuses: [200],
      workspace: true,
      retry: "safe_read",
      accept: "application/json",
      model: "DataSource",
    },
  ],
  [
    ["metrics", "dataSources", "{source_id}"],
    "update",
    {
      id: "update_metrics_data_source",
      path: "/api/v1/metrics-data-sources/{source_id}",
      method: "PATCH",
      statuses: [200],
      workspace: true,
      retry: "none",
      headers: ["If-Match"],
      media: "application/json",
      accept: "application/json",
      model: "DataSource",
    },
  ],
  [
    ["metrics", "dataSources", "{source_id}"],
    "query",
    {
      id: "query_metrics_data_source",
      path: "/api/v1/metrics-data-sources/{source_id}/query",
      method: "POST",
      statuses: [200],
      workspace: true,
      retry: "safe_repeat_post",
      media: "application/json",
      accept: "application/json",
    },
  ],
  [
    ["models", "catalog"],
    "list",
    {
      id: "get_model_catalog",
      path: "/api/v1/model-catalog",
      method: "GET",
      statuses: [200],
      workspace: true,
      retry: "safe_read",
      query: [
        "provider",
        "model",
        "view",
        "query",
        "capability",
        "limit",
        "cursor",
        "section",
        "offset",
        "text_limit",
        "version",
      ],
      accept: "application/json",
      page: "hybrid",
    },
  ],
  [
    ["providers", "models"],
    "list",
    {
      id: "list_model_providers",
      path: "/api/v1/model-providers",
      method: "GET",
      statuses: [200],
      workspace: true,
      retry: "safe_read",
      query: ["limit", "cursor"],
      accept: "application/json",
      model: "ProviderPage",
      page: "cursor",
    },
  ],
  [
    ["providers", "models"],
    "create",
    {
      id: "create_model_provider",
      path: "/api/v1/model-providers",
      method: "POST",
      statuses: [201],
      workspace: true,
      retry: "none",
      media: "application/json",
      accept: "application/json",
      model: "Provider",
    },
  ],
  [
    ["providers", "models", "{provider_id}"],
    "delete",
    {
      id: "delete_model_provider",
      path: "/api/v1/model-providers/{provider_id}",
      method: "DELETE",
      statuses: [204],
      workspace: true,
      retry: "none",
      headers: ["If-Match"],
    },
  ],
  [
    ["providers", "models", "{provider_id}"],
    "get",
    {
      id: "get_model_provider",
      path: "/api/v1/model-providers/{provider_id}",
      method: "GET",
      statuses: [200],
      workspace: true,
      retry: "safe_read",
      accept: "application/json",
      model: "Provider",
    },
  ],
  [
    ["providers", "models", "{provider_id}"],
    "update",
    {
      id: "update_model_provider",
      path: "/api/v1/model-providers/{provider_id}",
      method: "PATCH",
      statuses: [200],
      workspace: true,
      retry: "none",
      headers: ["If-Match"],
      media: "application/json",
      accept: "application/json",
      model: "Provider",
    },
  ],
  [
    ["providers", "models", "{provider_id}", "authorization"],
    "delete",
    {
      id: "disconnect_model_authorization",
      path: "/api/v1/model-providers/{provider_id}/authorization",
      method: "DELETE",
      statuses: [200],
      workspace: true,
      retry: "none",
      accept: "application/json",
    },
  ],
  [
    ["providers", "models", "{provider_id}", "authorization"],
    "get",
    {
      id: "model_authorization",
      path: "/api/v1/model-providers/{provider_id}/authorization",
      method: "GET",
      statuses: [200],
      workspace: true,
      retry: "safe_read",
      accept: "application/json",
    },
  ],
  [
    ["providers", "models", "{provider_id}", "authorization", "callback"],
    "create",
    {
      id: "complete_model_authorization",
      path: "/api/v1/model-providers/{provider_id}/authorization/callback",
      method: "POST",
      statuses: [200],
      workspace: true,
      retry: "none",
      media: "application/json",
      accept: "application/json",
    },
  ],
  [
    ["providers", "models", "{provider_id}"],
    "authorize",
    {
      id: "authorize_model",
      path: "/api/v1/model-providers/{provider_id}/authorize",
      method: "POST",
      statuses: [200],
      workspace: true,
      retry: "none",
      media: "application/json",
      accept: "application/json",
    },
  ],
  [
    ["providers", "models", "{provider_id}"],
    "catalogPricing",
    {
      id: "preview_model_catalog_pricing",
      path: "/api/v1/model-providers/{provider_id}/catalog-pricing",
      method: "GET",
      statuses: [200],
      workspace: true,
      retry: "safe_read",
      query: ["model_name", "model_api"],
      accept: "application/json",
    },
  ],
  [
    ["providers", "models", "{provider_id}", "models"],
    "get",
    {
      id: "discover_model_provider_models",
      path: "/api/v1/model-providers/{provider_id}/models",
      method: "GET",
      statuses: [200],
      workspace: true,
      retry: "safe_read",
      accept: "application/json",
    },
  ],
  [
    ["providers", "models", "{provider_id}"],
    "test",
    {
      id: "test_model_provider",
      path: "/api/v1/model-providers/{provider_id}/test",
      method: "POST",
      statuses: [200],
      workspace: true,
      retry: "none",
      accept: "application/json",
    },
  ],
  [
    ["models"],
    "list",
    {
      id: "list_models",
      path: "/api/v1/models",
      method: "GET",
      statuses: [200],
      workspace: true,
      retry: "safe_read",
      query: ["limit", "cursor", "include_pricing_status"],
      accept: "application/json",
      model: "ModelPage",
      page: "cursor",
    },
  ],
  [
    ["models"],
    "create",
    {
      id: "create_model",
      path: "/api/v1/models",
      method: "POST",
      statuses: [201],
      workspace: true,
      retry: "none",
      media: "application/json",
      accept: "application/json",
      model: "Model",
    },
  ],
  [
    ["models", "{key}"],
    "get",
    {
      id: "get_model",
      path: "/api/v1/models/{key}",
      method: "GET",
      statuses: [200],
      workspace: true,
      retry: "safe_read",
      accept: "application/json",
      model: "Model",
    },
  ],
  [
    ["models", "{key}"],
    "update",
    {
      id: "update_model",
      path: "/api/v1/models/{key}",
      method: "PATCH",
      statuses: [200],
      workspace: true,
      retry: "none",
      headers: ["If-Match"],
      media: "application/json",
      accept: "application/json",
      model: "Model",
    },
  ],
  [
    ["models", "{key}"],
    "duplicate",
    {
      id: "duplicate_model",
      path: "/api/v1/models/{key}/duplicate",
      method: "POST",
      statuses: [201],
      workspace: true,
      retry: "none",
      media: "application/json",
      accept: "application/json",
      model: "Model",
    },
  ],
  [
    ["models", "{key}"],
    "pricing",
    {
      id: "get_model_pricing",
      path: "/api/v1/models/{key}/pricing",
      method: "GET",
      statuses: [200],
      workspace: true,
      retry: "safe_read",
      accept: "application/json",
    },
  ],
  [
    ["organizations"],
    "list",
    {
      id: "list_organizations",
      path: "/api/v1/organizations",
      method: "GET",
      statuses: [200],
      workspace: false,
      retry: "safe_read",
      query: ["limit", "cursor"],
      accept: "application/json",
      model: "OrganizationPage",
      page: "cursor",
    },
  ],
  [
    ["organizations", "{organization_id}"],
    "get",
    {
      id: "get_organization",
      path: "/api/v1/organizations/{organization_id}",
      method: "GET",
      statuses: [200],
      workspace: false,
      retry: "safe_read",
      accept: "application/json",
      model: "Organization",
    },
  ],
  [
    ["organizations", "{organization_id}"],
    "update",
    {
      id: "update_organization",
      path: "/api/v1/organizations/{organization_id}",
      method: "PATCH",
      statuses: [200],
      workspace: false,
      retry: "none",
      headers: ["If-Match"],
      media: "application/json",
      accept: "application/json",
      model: "Organization",
    },
  ],
  [
    ["organizations", "{organization_id}", "appPlugins"],
    "list",
    {
      id: "list_app_plugins",
      path: "/api/v1/organizations/{organization_id}/app-plugins",
      method: "GET",
      statuses: [200],
      workspace: false,
      retry: "safe_read",
      accept: "application/json",
      model: "AppPlugins",
    },
  ],
  [
    ["organizations", "{organization_id}", "appPlugins"],
    "update",
    {
      id: "update_app_plugin_defaults",
      path: "/api/v1/organizations/{organization_id}/app-plugins",
      method: "PATCH",
      statuses: [200],
      workspace: false,
      retry: "none",
      headers: ["If-Match"],
      media: "application/json",
      accept: "application/json",
      model: "AppPlugins",
    },
  ],
  [
    ["organizations", "{organization_id}", "appPlugins", "{app_id}"],
    "replace",
    {
      id: "update_app_plugin",
      path: "/api/v1/organizations/{organization_id}/app-plugins/{app_id}",
      method: "PUT",
      statuses: [200],
      workspace: false,
      retry: "none",
      headers: ["If-Match"],
      media: "application/json",
      accept: "application/json",
      model: "AppPlugins",
    },
  ],
  [
    ["organizations", "{organization_id}", "auditEvents"],
    "list",
    {
      id: "list_organization_audit_events",
      path: "/api/v1/organizations/{organization_id}/audit-events",
      method: "GET",
      statuses: [200],
      workspace: false,
      retry: "safe_read",
      query: ["limit", "cursor"],
      accept: "application/json",
      page: "cursor",
    },
  ],
  [
    ["organizations", "{organization_id}", "grants"],
    "list",
    {
      id: "list_organization_grants",
      path: "/api/v1/organizations/{organization_id}/grants",
      method: "GET",
      statuses: [200],
      workspace: false,
      retry: "safe_read",
      query: ["limit", "cursor"],
      accept: "application/json",
      page: "cursor",
    },
  ],
  [
    ["organizations", "{organization_id}", "grants"],
    "create",
    {
      id: "create_organization_grant",
      path: "/api/v1/organizations/{organization_id}/grants",
      method: "POST",
      statuses: [201],
      workspace: false,
      retry: "none",
      media: "application/json",
      accept: "application/json",
    },
  ],
  [
    ["organizations", "{organization_id}", "grants", "{grant_id}"],
    "delete",
    {
      id: "delete_organization_grant",
      path: "/api/v1/organizations/{organization_id}/grants/{grant_id}",
      method: "DELETE",
      statuses: [204],
      workspace: false,
      retry: "none",
    },
  ],
  [
    ["organizations", "{organization_id}", "grants", "{grant_id}"],
    "update",
    {
      id: "change_organization_grant",
      path: "/api/v1/organizations/{organization_id}/grants/{grant_id}",
      method: "PATCH",
      statuses: [200],
      workspace: false,
      retry: "none",
      media: "application/json",
      accept: "application/json",
    },
  ],
  [
    ["organizations", "{organization_id}", "icon"],
    "delete",
    {
      id: "delete_organization_icon",
      path: "/api/v1/organizations/{organization_id}/icon",
      method: "DELETE",
      statuses: [200],
      workspace: false,
      retry: "none",
      headers: ["If-Match"],
      accept: "application/json",
      model: "Organization",
    },
  ],
  [
    ["organizations", "{organization_id}", "icon"],
    "get",
    {
      id: "get_organization_icon",
      path: "/api/v1/organizations/{organization_id}/icon",
      method: "GET",
      statuses: [200],
      workspace: false,
      retry: "safe_read",
      binary: true,
      accept: "image/jpeg, image/png, image/webp",
    },
  ],
  [
    ["organizations", "{organization_id}", "icon"],
    "replace",
    {
      id: "put_organization_icon",
      path: "/api/v1/organizations/{organization_id}/icon",
      method: "PUT",
      statuses: [200],
      workspace: false,
      retry: "none",
      headers: ["If-Match"],
      media: "binary",
      accept: "application/json",
      model: "Organization",
    },
  ],
  [
    ["organizations", "{organization_id}", "invitations"],
    "list",
    {
      id: "list_organization_invitations",
      path: "/api/v1/organizations/{organization_id}/invitations",
      method: "GET",
      statuses: [200],
      workspace: false,
      retry: "safe_read",
      query: ["limit", "cursor"],
      accept: "application/json",
      model: "InvitationPage",
      page: "cursor",
    },
  ],
  [
    ["organizations", "{organization_id}", "invitations"],
    "create",
    {
      id: "create_organization_invitation",
      path: "/api/v1/organizations/{organization_id}/invitations",
      method: "POST",
      statuses: [201],
      workspace: false,
      retry: "none",
      media: "application/json",
      accept: "application/json",
      model: "InvitationReceipt",
    },
  ],
  [
    ["organizations", "{organization_id}", "invitations", "{invitation_id}"],
    "resend",
    {
      id: "resend_organization_invitation",
      path: "/api/v1/organizations/{organization_id}/invitations/{invitation_id}/resend",
      method: "POST",
      statuses: [200],
      workspace: false,
      retry: "none",
      headers: ["If-Match"],
      accept: "application/json",
      model: "InvitationReceipt",
    },
  ],
  [
    ["organizations", "{organization_id}", "invitations", "{invitation_id}"],
    "revoke",
    {
      id: "revoke_organization_invitation",
      path: "/api/v1/organizations/{organization_id}/invitations/{invitation_id}/revoke",
      method: "POST",
      statuses: [200],
      workspace: false,
      retry: "none",
      headers: ["If-Match"],
      accept: "application/json",
      model: "Invitation",
    },
  ],
  [
    ["organizations", "{organization_id}", "inviteLinks"],
    "list",
    {
      id: "list_organization_invite_links",
      path: "/api/v1/organizations/{organization_id}/invite-links",
      method: "GET",
      statuses: [200],
      workspace: false,
      retry: "safe_read",
      query: ["limit", "cursor"],
      accept: "application/json",
      model: "InviteLinkPage",
      page: "cursor",
    },
  ],
  [
    ["organizations", "{organization_id}", "inviteLinks"],
    "create",
    {
      id: "create_organization_invite_link",
      path: "/api/v1/organizations/{organization_id}/invite-links",
      method: "POST",
      statuses: [201],
      workspace: false,
      retry: "none",
      media: "application/json",
      accept: "application/json",
      model: "InviteLinkReceipt",
    },
  ],
  [
    ["organizations", "{organization_id}", "inviteLinks", "{link_id}"],
    "revoke",
    {
      id: "revoke_organization_invite_link",
      path: "/api/v1/organizations/{organization_id}/invite-links/{link_id}/revoke",
      method: "POST",
      statuses: [200],
      workspace: false,
      retry: "none",
      headers: ["If-Match"],
      accept: "application/json",
      model: "InviteLink",
    },
  ],
  [
    ["organizations", "{organization_id}", "members"],
    "list",
    {
      id: "list_members",
      path: "/api/v1/organizations/{organization_id}/members",
      method: "GET",
      statuses: [200],
      workspace: false,
      retry: "safe_read",
      query: ["kind", "limit", "cursor"],
      accept: "application/json",
      page: "cursor",
    },
  ],
  [
    [
      "organizations",
      "{organization_id}",
      "members",
      "{user_id}",
      "passwordReset",
    ],
    "create",
    {
      id: "reset_member_password",
      path: "/api/v1/organizations/{organization_id}/members/{user_id}/password-reset",
      method: "POST",
      statuses: [200],
      workspace: false,
      retry: "none",
      accept: "application/json",
    },
  ],
  [
    ["organizations", "{organization_id}", "updateNotices"],
    "get",
    {
      id: "get_update_notices",
      path: "/api/v1/organizations/{organization_id}/update-notices",
      method: "GET",
      statuses: [200],
      workspace: false,
      retry: "safe_read",
      accept: "application/json",
    },
  ],
  [
    ["organizations", "{organization_id}", "workspaces"],
    "list",
    {
      id: "list_organization_workspaces",
      path: "/api/v1/organizations/{organization_id}/workspaces",
      method: "GET",
      statuses: [200],
      workspace: false,
      retry: "safe_read",
      query: ["limit", "cursor"],
      accept: "application/json",
      model: "WorkspacePage",
      page: "cursor",
    },
  ],
  [
    ["organizations", "{organization_id}", "workspaces"],
    "create",
    {
      id: "create_workspace",
      path: "/api/v1/organizations/{organization_id}/workspaces",
      method: "POST",
      statuses: [201],
      workspace: false,
      retry: "none",
      media: "application/json",
      accept: "application/json",
      model: "Workspace",
    },
  ],
  [
    ["agents", "plugins"],
    "list",
    {
      id: "list_plugins",
      path: "/api/v1/plugins",
      method: "GET",
      statuses: [200],
      workspace: true,
      retry: "safe_read",
      accept: "application/json",
    },
  ],
  [
    ["providers", "types", "{kind}"],
    "list",
    {
      id: "list_provider_types",
      path: "/api/v1/provider-types/{kind}",
      method: "GET",
      statuses: [200],
      workspace: true,
      retry: "safe_read",
      accept: "application/json",
    },
  ],
  [
    ["realtime"],
    "availability",
    {
      id: "realtime_availability",
      path: "/api/v1/realtime",
      method: "GET",
      statuses: [200],
      workspace: true,
      retry: "safe_read",
      query: [
        "agent_id",
        "agent_revision_id",
        "thread_id",
        "fork_run_id",
        "model",
      ],
      accept: "application/json",
    },
  ],
  [
    ["realtime"],
    "createSession",
    {
      id: "create_realtime_session",
      path: "/api/v1/realtime/sessions",
      method: "POST",
      statuses: [201],
      workspace: true,
      retry: "none",
      media: "application/json",
      accept: "application/json",
    },
  ],
  [
    ["runs"],
    "list",
    {
      id: "list_runs",
      path: "/api/v1/runs",
      method: "GET",
      statuses: [200],
      workspace: true,
      retry: "safe_read",
      query: [
        "text_query",
        "agent_id",
        "session_id",
        "thread_id",
        "principal_id",
        "status",
        "created_after",
        "created_before",
        "sealed_after",
        "sealed_before",
        "agent_revision_id",
        "limit",
        "cursor",
      ],
      accept: "application/json",
      model: "RunPage",
      page: "cursor",
    },
  ],
  [
    ["runs"],
    "summarize",
    {
      id: "summarize_runs",
      path: "/api/v1/runs/summary",
      method: "GET",
      statuses: [200],
      workspace: true,
      retry: "safe_read",
      query: [
        "sealed_after",
        "sealed_before",
        "agent_id",
        "agent_revision_id",
        "session_ids",
      ],
      accept: "application/json",
    },
  ],
  [
    ["runs", "{run_id}"],
    "get",
    {
      id: "get_run",
      path: "/api/v1/runs/{run_id}",
      method: "GET",
      statuses: [200],
      workspace: true,
      retry: "safe_read",
      query: ["view", "section", "offset", "limit", "version", "query"],
      accept: "application/json",
      model: { alternatives: ["RunView", "RunCompact"] },
    },
  ],
  [
    ["runs", "{run_id}"],
    "update",
    {
      id: "update_run",
      path: "/api/v1/runs/{run_id}",
      method: "PATCH",
      statuses: [200],
      workspace: true,
      retry: "none",
      headers: ["If-Match"],
      media: "application/json",
      accept: "application/json",
      model: "RunView",
    },
  ],
  [
    ["runs", "{run_id}", "agent"],
    "get",
    {
      id: "get_run_agent",
      path: "/api/v1/runs/{run_id}/agent",
      method: "GET",
      statuses: [200],
      workspace: true,
      retry: "safe_read",
      query: ["view", "section", "part", "offset", "limit", "version", "query"],
      accept: "application/json",
    },
  ],
  [
    ["runs", "{run_id}", "apps", "{app_id}", "open"],
    "create",
    {
      id: "open_run_app",
      path: "/api/v1/runs/{run_id}/apps/{app_id}/open",
      method: "POST",
      statuses: [200],
      workspace: true,
      retry: "none",
      accept: "application/json",
    },
  ],
  [
    ["runs", "{run_id}", "apps", "{app_id}", "resources", "read"],
    "create",
    {
      id: "read_run_app_resource",
      path: "/api/v1/runs/{run_id}/apps/{app_id}/resources/read",
      method: "POST",
      statuses: [200],
      workspace: true,
      retry: "none",
      media: "application/json",
      accept: "application/json",
    },
  ],
  [
    ["runs", "{run_id}", "apps", "{app_id}", "tools"],
    "call",
    {
      id: "call_run_app_tool",
      path: "/api/v1/runs/{run_id}/apps/{app_id}/tools/call",
      method: "POST",
      statuses: [200],
      workspace: true,
      retry: "none",
      media: "application/json",
      accept: "application/json",
    },
  ],
  [
    ["runs", "{run_id}", "attempts"],
    "list",
    {
      id: "list_run_attempts",
      path: "/api/v1/runs/{run_id}/attempts",
      method: "GET",
      statuses: [200],
      workspace: true,
      retry: "safe_read",
      accept: "application/json",
    },
  ],
  [
    ["runs", "{run_id}", "attempts", "{attempt_id}"],
    "get",
    {
      id: "get_run_attempt",
      path: "/api/v1/runs/{run_id}/attempts/{attempt_id}",
      method: "GET",
      statuses: [200],
      workspace: true,
      retry: "safe_read",
      accept: "application/json",
    },
  ],
  [
    ["runs", "{run_id}", "attempts", "{attempt_id}", "trace"],
    "list",
    {
      id: "list_attempt_spans",
      path: "/api/v1/runs/{run_id}/attempts/{attempt_id}/trace",
      method: "GET",
      statuses: [200],
      workspace: true,
      retry: "safe_read",
      query: ["view", "status", "kind", "tool_name", "limit", "cursor"],
      accept: "application/json",
      page: "cursor",
    },
  ],
  [
    ["runs", "{run_id}"],
    "cancel",
    {
      id: "cancel_run",
      path: "/api/v1/runs/{run_id}/cancel",
      method: "POST",
      statuses: [200],
      workspace: true,
      retry: "safe_repeat_post",
      accept: "application/json",
      model: "RunView",
    },
  ],
  [
    ["runs", "{run_id}", "contents", "{content_id}"],
    "get",
    {
      id: "get_run_content",
      path: "/api/v1/runs/{run_id}/contents/{content_id}",
      method: "GET",
      statuses: [200],
      workspace: true,
      retry: "safe_read",
      query: ["view", "offset", "limit", "version", "query"],
      accept: "application/json",
    },
  ],
  [
    ["runs", "{run_id}"],
    "fork",
    {
      id: "fork_run",
      path: "/api/v1/runs/{run_id}/fork",
      method: "POST",
      statuses: [200, 201],
      workspace: true,
      retry: "idempotent_keyed_post",
      headers: ["Idempotency-Key"],
      media: "application/json",
      accept: "application/json",
      model: "Submitted",
      submitted: true,
    },
  ],
  [
    ["runs", "{run_id}", "images", "{image_id}"],
    "get",
    {
      id: "run_image",
      path: "/api/v1/runs/{run_id}/images/{image_id}",
      method: "GET",
      statuses: [200],
      workspace: true,
      retry: "safe_read",
      binary: true,
      accept: "image/jpeg, image/png",
    },
  ],
  [
    ["runs", "{run_id}", "items"],
    "get",
    {
      id: "list_run_items",
      path: "/api/v1/runs/{run_id}/items",
      method: "GET",
      statuses: [200],
      workspace: true,
      retry: "safe_read",
      query: ["before", "after", "limit", "view", "kind", "state", "tool_name"],
      accept: "application/json",
      model: { alternatives: ["RunItems", "ItemPage"] },
    },
  ],
  [
    ["runs", "{run_id}", "items", "{item_id}", "content"],
    "get",
    {
      id: "read_run_item_content",
      path: "/api/v1/runs/{run_id}/items/{item_id}/content",
      method: "GET",
      statuses: [200],
      workspace: true,
      retry: "safe_read",
      query: ["ordinal", "field", "offset", "limit", "version", "query"],
      accept: "application/json",
    },
  ],
  [
    ["runs", "{run_id}", "lineage"],
    "list",
    {
      id: "get_run_lineage",
      path: "/api/v1/runs/{run_id}/lineage",
      method: "GET",
      statuses: [200],
      workspace: true,
      retry: "safe_read",
      query: ["cursor", "limit"],
      accept: "application/json",
      model: "RunPage",
      page: "cursor",
    },
  ],
  [
    ["runs", "{run_id}", "mcpInputs"],
    "list",
    {
      id: "list_mcp_inputs",
      path: "/api/v1/runs/{run_id}/mcp-inputs",
      method: "GET",
      statuses: [200],
      workspace: true,
      retry: "safe_read",
      accept: "application/json",
    },
  ],
  [
    ["runs", "{run_id}", "mcpInputs", "{request_id}"],
    "respond",
    {
      id: "respond_to_mcp_input",
      path: "/api/v1/runs/{run_id}/mcp-inputs/{request_id}/response",
      method: "POST",
      statuses: [204],
      workspace: true,
      retry: "none",
      media: "application/json",
    },
  ],
  [
    ["runs", "{run_id}"],
    "resume",
    {
      id: "resume_run",
      path: "/api/v1/runs/{run_id}/resume",
      method: "POST",
      statuses: [200, 201],
      workspace: true,
      retry: "idempotent_keyed_post",
      headers: ["Idempotency-Key"],
      media: "application/json",
      accept: "application/json",
      model: "RunView",
    },
  ],
  [
    ["schedules"],
    "list",
    {
      id: "list_schedules",
      path: "/api/v1/schedules",
      method: "GET",
      statuses: [200],
      workspace: true,
      retry: "safe_read",
      query: [
        "limit",
        "app_id",
        "cursor",
        "state",
        "agent_id",
        "principal_id",
        "label",
        "q",
      ],
      accept: "application/json",
      model: "SchedulePage",
      page: "cursor",
    },
  ],
  [
    ["schedules"],
    "create",
    {
      id: "create_schedule",
      path: "/api/v1/schedules",
      method: "POST",
      statuses: [200, 201],
      workspace: true,
      retry: "idempotent_keyed_post",
      headers: ["Idempotency-Key"],
      media: "application/json",
      accept: "application/json",
      model: "Schedule",
    },
  ],
  [
    ["schedules", "preview"],
    "create",
    {
      id: "preview_schedule",
      path: "/api/v1/schedules/preview",
      method: "POST",
      statuses: [200],
      workspace: true,
      retry: "safe_repeat_post",
      media: "application/json",
      accept: "application/json",
    },
  ],
  [
    ["schedules", "{schedule_id}"],
    "get",
    {
      id: "get_schedule",
      path: "/api/v1/schedules/{schedule_id}",
      method: "GET",
      statuses: [200],
      workspace: true,
      retry: "safe_read",
      accept: "application/json",
      model: "Schedule",
    },
  ],
  [
    ["schedules", "{schedule_id}"],
    "update",
    {
      id: "update_schedule",
      path: "/api/v1/schedules/{schedule_id}",
      method: "PATCH",
      statuses: [200],
      workspace: true,
      retry: "none",
      headers: ["If-Match"],
      media: "application/json",
      accept: "application/json",
      model: "Schedule",
    },
  ],
  [
    ["schedules", "{schedule_id}"],
    "archive",
    {
      id: "archive_schedule",
      path: "/api/v1/schedules/{schedule_id}/archive",
      method: "POST",
      statuses: [200],
      workspace: true,
      retry: "none",
      headers: ["If-Match"],
      accept: "application/json",
      model: "Schedule",
    },
  ],
  [
    ["schedules", "{schedule_id}"],
    "dispatch",
    {
      id: "dispatch_schedule",
      path: "/api/v1/schedules/{schedule_id}/dispatch",
      method: "POST",
      statuses: [200, 202],
      workspace: true,
      retry: "idempotent_keyed_post",
      headers: ["Idempotency-Key", "If-Match"],
      media: "application/json",
      accept: "application/json",
      model: "Occurrence",
    },
  ],
  [
    ["schedules", "{schedule_id}"],
    "duplicate",
    {
      id: "duplicate_schedule",
      path: "/api/v1/schedules/{schedule_id}/duplicate",
      method: "POST",
      statuses: [201],
      workspace: true,
      retry: "none",
      media: "application/json",
      accept: "application/json",
      model: "Schedule",
    },
  ],
  [
    ["schedules", "{schedule_id}"],
    "enable",
    {
      id: "enable_schedule",
      path: "/api/v1/schedules/{schedule_id}/enable",
      method: "POST",
      statuses: [200],
      workspace: true,
      retry: "none",
      headers: ["If-Match"],
      media: "application/json",
      accept: "application/json",
      model: "Schedule",
    },
  ],
  [
    ["schedules", "{schedule_id}", "occurrences"],
    "list",
    {
      id: "list_schedule_occurrences",
      path: "/api/v1/schedules/{schedule_id}/occurrences",
      method: "GET",
      statuses: [200],
      workspace: true,
      retry: "safe_read",
      query: [
        "limit",
        "cursor",
        "status",
        "trigger",
        "created_after",
        "created_before",
        "unfinished",
        "include",
      ],
      accept: "application/json",
      model: "OccurrencePage",
      page: "cursor",
    },
  ],
  [
    ["schedules", "{schedule_id}", "occurrences", "{occurrence_id}"],
    "get",
    {
      id: "get_schedule_occurrence",
      path: "/api/v1/schedules/{schedule_id}/occurrences/{occurrence_id}",
      method: "GET",
      statuses: [200],
      workspace: true,
      retry: "safe_read",
      query: ["include"],
      accept: "application/json",
      model: "Occurrence",
    },
  ],
  [
    ["schedules", "{schedule_id}"],
    "pause",
    {
      id: "pause_schedule",
      path: "/api/v1/schedules/{schedule_id}/pause",
      method: "POST",
      statuses: [200],
      workspace: true,
      retry: "none",
      headers: ["If-Match"],
      media: "application/json",
      accept: "application/json",
      model: "Schedule",
    },
  ],
  [
    ["schedules", "{schedule_id}", "status"],
    "get",
    {
      id: "get_schedule_status",
      path: "/api/v1/schedules/{schedule_id}/status",
      method: "GET",
      statuses: [200],
      workspace: true,
      retry: "safe_read",
      accept: "application/json",
    },
  ],
  [
    ["secretStores"],
    "listTypes",
    {
      id: "list_secret_store_types",
      path: "/api/v1/secret-store-types",
      method: "GET",
      statuses: [200],
      workspace: true,
      retry: "safe_read",
      accept: "application/json",
    },
  ],
  [
    ["secretStores"],
    "list",
    {
      id: "list_secret_stores",
      path: "/api/v1/secret-stores",
      method: "GET",
      statuses: [200],
      workspace: true,
      retry: "safe_read",
      query: ["limit", "cursor"],
      accept: "application/json",
      model: "SecretStorePage",
      page: "cursor",
    },
  ],
  [
    ["secretStores"],
    "create",
    {
      id: "create_secret_store",
      path: "/api/v1/secret-stores",
      method: "POST",
      statuses: [201],
      workspace: true,
      retry: "none",
      media: "application/json",
      accept: "application/json",
      model: "SecretStore",
    },
  ],
  [
    ["secretStores", "{store_id}"],
    "delete",
    {
      id: "delete_secret_store",
      path: "/api/v1/secret-stores/{store_id}",
      method: "DELETE",
      statuses: [204],
      workspace: true,
      retry: "none",
      headers: ["If-Match"],
    },
  ],
  [
    ["secretStores", "{store_id}"],
    "get",
    {
      id: "get_secret_store",
      path: "/api/v1/secret-stores/{store_id}",
      method: "GET",
      statuses: [200],
      workspace: true,
      retry: "safe_read",
      accept: "application/json",
      model: "SecretStore",
    },
  ],
  [
    ["secretStores", "{store_id}"],
    "update",
    {
      id: "update_secret_store",
      path: "/api/v1/secret-stores/{store_id}",
      method: "PATCH",
      statuses: [200],
      workspace: true,
      retry: "none",
      headers: ["If-Match"],
      media: "application/json",
      accept: "application/json",
      model: "SecretStore",
    },
  ],
  [
    ["secretStores", "{store_id}"],
    "test",
    {
      id: "test_secret_store",
      path: "/api/v1/secret-stores/{store_id}/test",
      method: "POST",
      statuses: [204],
      workspace: true,
      retry: "none",
    },
  ],
  [
    ["sessions"],
    "list",
    {
      id: "list_sessions",
      path: "/api/v1/sessions",
      method: "GET",
      statuses: [200],
      workspace: true,
      retry: "safe_read",
      query: [
        "view",
        "title",
        "event_target",
        "text_query",
        "q",
        "application",
        "app_id",
        "agent_id",
        "status",
        "trigger",
        "updated_after",
        "updated_before",
        "label",
        "sort",
        "direction",
        "limit",
        "cursor",
      ],
      accept: "application/json",
      model: { alternatives: ["SessionPage"] },
      page: "cursor",
    },
  ],
  [
    ["sessions"],
    "create",
    {
      id: "create_session",
      path: "/api/v1/sessions",
      method: "POST",
      statuses: [201],
      workspace: true,
      retry: "none",
      media: "application/json",
      accept: "application/json",
      model: "SessionView",
    },
  ],
  [
    ["sessions", "{session_id}"],
    "get",
    {
      id: "get_session",
      path: "/api/v1/sessions/{session_id}",
      method: "GET",
      statuses: [200],
      workspace: true,
      retry: "safe_read",
      accept: "application/json",
      model: "SessionView",
    },
  ],
  [
    ["sessions", "{session_id}"],
    "update",
    {
      id: "update_session",
      path: "/api/v1/sessions/{session_id}",
      method: "PATCH",
      statuses: [200],
      workspace: true,
      retry: "none",
      headers: ["If-Match"],
      media: "application/json",
      accept: "application/json",
      model: "SessionView",
    },
  ],
  [
    ["sessions", "{session_id}", "messageAuthors"],
    "get",
    {
      id: "get_message_authors",
      path: "/api/v1/sessions/{session_id}/message-authors",
      method: "GET",
      statuses: [200],
      workspace: true,
      retry: "safe_read",
      query: ["entry_id"],
      accept: "application/json",
    },
  ],
  [
    ["sessions", "{session_id}"],
    "stream",
    {
      id: "session_stream",
      path: "/api/v1/sessions/{session_id}/stream",
      method: "GET",
      statuses: [200],
      workspace: true,
      retry: "none",
      binary: true,
      accept: "text/event-stream",
    },
  ],
  [
    ["sessions", "{session_id}", "threads"],
    "list",
    {
      id: "list_session_threads",
      path: "/api/v1/sessions/{session_id}/threads",
      method: "GET",
      statuses: [200],
      workspace: true,
      retry: "safe_read",
      query: ["origin", "thread_id", "limit", "cursor"],
      accept: "application/json",
      page: "cursor",
    },
  ],
  [
    ["skills"],
    "list",
    {
      id: "list_skills",
      path: "/api/v1/skills",
      method: "GET",
      statuses: [200],
      workspace: true,
      retry: "safe_read",
      query: ["label", "q", "source", "archived", "limit", "cursor"],
      accept: "application/json",
      model: "SkillPage",
      page: "cursor",
    },
  ],
  [
    ["skills"],
    "create",
    {
      id: "create_skill",
      path: "/api/v1/skills",
      method: "POST",
      statuses: [201],
      workspace: true,
      retry: "none",
      media: "application/json",
      accept: "application/json",
      model: "Skill",
    },
  ],
  [
    ["skills"],
    "validate",
    {
      id: "validate_skill",
      path: "/api/v1/skills/validate",
      method: "POST",
      statuses: [200],
      workspace: true,
      retry: "safe_repeat_post",
      media: "application/json",
      accept: "application/json",
    },
  ],
  [
    ["skills", "{skill_id}"],
    "get",
    {
      id: "get_skill",
      path: "/api/v1/skills/{skill_id}",
      method: "GET",
      statuses: [200],
      workspace: true,
      retry: "safe_read",
      accept: "application/json",
      model: "Skill",
    },
  ],
  [
    ["skills", "{skill_id}"],
    "update",
    {
      id: "update_skill",
      path: "/api/v1/skills/{skill_id}",
      method: "PATCH",
      statuses: [200],
      workspace: true,
      retry: "none",
      headers: ["If-Match"],
      media: "application/json",
      accept: "application/json",
      model: "Skill",
    },
  ],
  [
    ["skills", "{skill_id}"],
    "archive",
    {
      id: "archive_skill",
      path: "/api/v1/skills/{skill_id}/archive",
      method: "POST",
      statuses: [200],
      workspace: true,
      retry: "none",
      headers: ["If-Match"],
      accept: "application/json",
      model: "Skill",
    },
  ],
  [
    ["skills", "{skill_id}"],
    "duplicate",
    {
      id: "duplicate_skill",
      path: "/api/v1/skills/{skill_id}/duplicate",
      method: "POST",
      statuses: [201],
      workspace: true,
      retry: "none",
      media: "application/json",
      accept: "application/json",
      model: "Skill",
    },
  ],
  [
    ["skills", "{skill_id}", "revisions"],
    "list",
    {
      id: "list_skill_revisions",
      path: "/api/v1/skills/{skill_id}/revisions",
      method: "GET",
      statuses: [200],
      workspace: true,
      retry: "safe_read",
      query: ["limit", "cursor"],
      accept: "application/json",
      page: "cursor",
    },
  ],
  [
    ["skills", "{skill_id}", "revisions"],
    "create",
    {
      id: "create_skill_revision",
      path: "/api/v1/skills/{skill_id}/revisions",
      method: "POST",
      statuses: [200, 201],
      workspace: true,
      retry: "none",
      headers: ["If-Match"],
      media: "application/json",
      accept: "application/json",
    },
  ],
  [
    ["skills", "{skill_id}", "revisions", "{revision_id}"],
    "get",
    {
      id: "get_skill_revision",
      path: "/api/v1/skills/{skill_id}/revisions/{revision_id}",
      method: "GET",
      statuses: [200],
      workspace: true,
      retry: "safe_read",
      accept: "application/json",
    },
  ],
  [
    ["skills", "{skill_id}", "revisions", "{revision_id}", "content"],
    "get",
    {
      id: "read_skill_archive",
      path: "/api/v1/skills/{skill_id}/revisions/{revision_id}/content",
      method: "GET",
      statuses: [200],
      workspace: true,
      retry: "safe_read",
      binary: true,
      accept: "application/zip",
    },
  ],
  [
    ["skills", "{skill_id}", "revisions", "{revision_id}", "files", "{path}"],
    "get",
    {
      id: "read_skill_file",
      path: "/api/v1/skills/{skill_id}/revisions/{revision_id}/files/{path}",
      method: "GET",
      statuses: [200],
      workspace: true,
      retry: "safe_read",
      binary: true,
      accept: "application/octet-stream",
    },
  ],
  [
    ["skills", "{skill_id}", "revisions", "{revision_id}"],
    "setDefault",
    {
      id: "set_default_skill_revision",
      path: "/api/v1/skills/{skill_id}/revisions/{revision_id}/set-default",
      method: "POST",
      statuses: [200],
      workspace: true,
      retry: "none",
      headers: ["If-Match"],
      accept: "application/json",
      model: "Skill",
    },
  ],
  [
    ["skills", "{skill_id}"],
    "unarchive",
    {
      id: "unarchive_skill",
      path: "/api/v1/skills/{skill_id}/unarchive",
      method: "POST",
      statuses: [200],
      workspace: true,
      retry: "none",
      headers: ["If-Match"],
      accept: "application/json",
      model: "Skill",
    },
  ],
  [
    ["assets", "storage"],
    "get",
    {
      id: "get_workspace_storage",
      path: "/api/v1/storage",
      method: "GET",
      statuses: [200],
      workspace: true,
      retry: "safe_read",
      accept: "application/json",
    },
  ],
  [
    ["subscriptions"],
    "list",
    {
      id: "list_subscriptions",
      path: "/api/v1/subscriptions",
      method: "GET",
      statuses: [200],
      workspace: true,
      retry: "safe_read",
      query: ["limit", "cursor"],
      accept: "application/json",
      model: "SubscriptionPage",
      page: "cursor",
    },
  ],
  [
    ["subscriptions"],
    "create",
    {
      id: "create_subscription",
      path: "/api/v1/subscriptions",
      method: "POST",
      statuses: [201],
      workspace: true,
      retry: "none",
      media: "application/json",
      accept: "application/json",
      model: "CreatedSubscription",
    },
  ],
  [
    ["subscriptions", "{subscription_id}"],
    "delete",
    {
      id: "delete_subscription",
      path: "/api/v1/subscriptions/{subscription_id}",
      method: "DELETE",
      statuses: [204],
      workspace: true,
      retry: "none",
      headers: ["If-Match"],
    },
  ],
  [
    ["subscriptions", "{subscription_id}"],
    "get",
    {
      id: "get_subscription",
      path: "/api/v1/subscriptions/{subscription_id}",
      method: "GET",
      statuses: [200],
      workspace: true,
      retry: "safe_read",
      accept: "application/json",
      model: "Subscription",
    },
  ],
  [
    ["subscriptions", "{subscription_id}"],
    "update",
    {
      id: "update_subscription",
      path: "/api/v1/subscriptions/{subscription_id}",
      method: "PATCH",
      statuses: [200],
      workspace: true,
      retry: "none",
      headers: ["If-Match"],
      media: "application/json",
      accept: "application/json",
      model: "Subscription",
    },
  ],
  [
    ["subscriptions", "{subscription_id}", "deliveries"],
    "list",
    {
      id: "list_deliveries",
      path: "/api/v1/subscriptions/{subscription_id}/deliveries",
      method: "GET",
      statuses: [200],
      workspace: true,
      retry: "safe_read",
      query: ["limit", "cursor"],
      accept: "application/json",
      page: "cursor",
    },
  ],
  [
    ["subscriptions", "{subscription_id}", "deliveries", "{delivery_id}"],
    "get",
    {
      id: "get_delivery",
      path: "/api/v1/subscriptions/{subscription_id}/deliveries/{delivery_id}",
      method: "GET",
      statuses: [200],
      workspace: true,
      retry: "safe_read",
      accept: "application/json",
    },
  ],
  [
    ["subscriptions", "{subscription_id}", "deliveries", "{delivery_id}"],
    "redeliver",
    {
      id: "redeliver",
      path: "/api/v1/subscriptions/{subscription_id}/deliveries/{delivery_id}/redeliver",
      method: "POST",
      statuses: [202],
      workspace: true,
      retry: "none",
      accept: "application/json",
    },
  ],
  [
    ["threads"],
    "list",
    {
      id: "list_threads",
      path: "/api/v1/threads",
      method: "GET",
      statuses: [200],
      workspace: true,
      retry: "safe_read",
      query: [
        "view",
        "q",
        "event_target",
        "session_id",
        "occurrence_id",
        "origin",
        "origin_run_id",
        "text_query",
        "label",
        "limit",
        "cursor",
      ],
      accept: "application/json",
      model: { alternatives: ["ThreadPage"] },
      page: "cursor",
    },
  ],
  [
    ["threads"],
    "create",
    {
      id: "create_thread",
      path: "/api/v1/threads",
      method: "POST",
      statuses: [200, 201],
      workspace: true,
      retry: "idempotent_keyed_post",
      headers: ["Idempotency-Key"],
      media: "application/json",
      accept: "application/json",
      model: "Submitted",
      submitted: true,
    },
  ],
  [
    ["threads", "{thread_id}"],
    "get",
    {
      id: "get_thread",
      path: "/api/v1/threads/{thread_id}",
      method: "GET",
      statuses: [200],
      workspace: true,
      retry: "safe_read",
      accept: "application/json",
      model: "ThreadDetail",
    },
  ],
  [
    ["threads", "{thread_id}"],
    "update",
    {
      id: "update_thread",
      path: "/api/v1/threads/{thread_id}",
      method: "PATCH",
      statuses: [200],
      workspace: true,
      retry: "none",
      headers: ["If-Match"],
      media: "application/json",
      accept: "application/json",
      model: "ThreadView",
    },
  ],
  [
    ["threads", "{thread_id}"],
    "archive",
    {
      id: "archive_thread",
      path: "/api/v1/threads/{thread_id}/archive",
      method: "POST",
      statuses: [200],
      workspace: true,
      retry: "none",
      headers: ["If-Match"],
      accept: "application/json",
      model: "ThreadView",
    },
  ],
  [
    ["threads", "{thread_id}", "browsers"],
    "get",
    {
      id: "get_browser_bindings",
      path: "/api/v1/threads/{thread_id}/browsers",
      method: "GET",
      statuses: [200],
      workspace: true,
      retry: "safe_read",
      accept: "application/json",
    },
  ],
  [
    ["threads", "{thread_id}", "browsers"],
    "replace",
    {
      id: "replace_browser_bindings",
      path: "/api/v1/threads/{thread_id}/browsers",
      method: "PUT",
      statuses: [200],
      workspace: true,
      retry: "none",
      headers: ["If-Match"],
      media: "application/json",
      accept: "application/json",
    },
  ],
  [
    ["threads", "{thread_id}", "environments"],
    "list",
    {
      id: "list_environment_mounts",
      path: "/api/v1/threads/{thread_id}/environments",
      method: "GET",
      statuses: [200],
      workspace: true,
      retry: "safe_read",
      accept: "application/json",
    },
  ],
  [
    ["threads", "{thread_id}", "environments"],
    "create",
    {
      id: "add_environment_mount",
      path: "/api/v1/threads/{thread_id}/environments",
      method: "POST",
      statuses: [201],
      workspace: true,
      retry: "none",
      headers: ["If-Match"],
      media: "application/json",
      accept: "application/json",
    },
  ],
  [
    ["threads", "{thread_id}", "environments", "{mount_name}"],
    "delete",
    {
      id: "remove_environment_mount",
      path: "/api/v1/threads/{thread_id}/environments/{mount_name}",
      method: "DELETE",
      statuses: [204],
      workspace: true,
      retry: "none",
      headers: ["If-Match"],
    },
  ],
  [
    ["threads", "{thread_id}", "environments", "{mount_name}"],
    "update",
    {
      id: "update_environment_mount",
      path: "/api/v1/threads/{thread_id}/environments/{mount_name}",
      method: "PATCH",
      statuses: [200],
      workspace: true,
      retry: "none",
      headers: ["If-Match"],
      media: "application/json",
      accept: "application/json",
    },
  ],
  [
    ["threads", "{thread_id}", "environments", "{mount_name}", "files"],
    "access",
    {
      id: "access_mounted_files",
      path: "/api/v1/threads/{thread_id}/environments/{mount_name}/files",
      method: "POST",
      statuses: [200],
      workspace: true,
      retry: "none",
      media: "application/json",
      accept: "application/json",
    },
  ],
  [
    ["threads", "{thread_id}", "inbox"],
    "list",
    {
      id: "list_inbox",
      path: "/api/v1/threads/{thread_id}/inbox",
      method: "GET",
      statuses: [200],
      workspace: true,
      retry: "safe_read",
      query: ["status", "view", "kind", "limit", "cursor"],
      accept: "application/json",
      page: "cursor",
    },
  ],
  [
    ["threads", "{thread_id}", "inbox"],
    "create",
    {
      id: "submit_message",
      path: "/api/v1/threads/{thread_id}/inbox",
      method: "POST",
      statuses: [200, 201],
      workspace: true,
      retry: "idempotent_keyed_post",
      headers: ["Idempotency-Key"],
      media: "application/json",
      accept: "application/json",
      model: "Submitted",
      submitted: true,
    },
  ],
  [
    ["threads", "{thread_id}", "inbox"],
    "reorder",
    {
      id: "reorder_inbox",
      path: "/api/v1/threads/{thread_id}/inbox/order",
      method: "PUT",
      statuses: [200],
      workspace: true,
      retry: "none",
      headers: ["If-Match"],
      media: "application/json",
      accept: "application/json",
      model: "ThreadView",
    },
  ],
  [
    ["threads", "{thread_id}", "inbox", "{entry_id}"],
    "withdraw",
    {
      id: "withdraw_entry",
      path: "/api/v1/threads/{thread_id}/inbox/{entry_id}",
      method: "DELETE",
      statuses: [200],
      workspace: true,
      retry: "none",
      headers: ["If-Match"],
      accept: "application/json",
      model: "Submitted",
      submitted: true,
    },
  ],
  [
    ["threads", "{thread_id}", "inbox", "{entry_id}"],
    "get",
    {
      id: "get_inbox_entry",
      path: "/api/v1/threads/{thread_id}/inbox/{entry_id}",
      method: "GET",
      statuses: [200],
      workspace: true,
      retry: "safe_read",
      query: ["view", "section", "offset", "limit", "version", "query"],
      accept: "application/json",
    },
  ],
  [
    ["threads", "{thread_id}", "inbox", "{entry_id}"],
    "edit",
    {
      id: "edit_entry",
      path: "/api/v1/threads/{thread_id}/inbox/{entry_id}",
      method: "PATCH",
      statuses: [200],
      workspace: true,
      retry: "none",
      headers: ["If-Match"],
      media: "application/json",
      accept: "application/json",
      model: "Submitted",
      submitted: true,
    },
  ],
  [
    ["threads", "{thread_id}", "memories"],
    "list",
    {
      id: "list_memory_mounts",
      path: "/api/v1/threads/{thread_id}/memories",
      method: "GET",
      statuses: [200],
      workspace: true,
      retry: "safe_read",
      accept: "application/json",
    },
  ],
  [
    ["threads", "{thread_id}", "memories"],
    "create",
    {
      id: "add_memory_mount",
      path: "/api/v1/threads/{thread_id}/memories",
      method: "POST",
      statuses: [201],
      workspace: true,
      retry: "none",
      headers: ["If-Match"],
      media: "application/json",
      accept: "application/json",
    },
  ],
  [
    ["threads", "{thread_id}", "memories", "{name}"],
    "delete",
    {
      id: "remove_memory_mount",
      path: "/api/v1/threads/{thread_id}/memories/{name}",
      method: "DELETE",
      statuses: [204],
      workspace: true,
      retry: "none",
      headers: ["If-Match"],
    },
  ],
  [
    ["threads", "{thread_id}", "memories", "{name}"],
    "update",
    {
      id: "update_memory_mount",
      path: "/api/v1/threads/{thread_id}/memories/{name}",
      method: "PATCH",
      statuses: [200],
      workspace: true,
      retry: "none",
      headers: ["If-Match"],
      media: "application/json",
      accept: "application/json",
    },
  ],
  [
    ["threads", "{thread_id}", "runs"],
    "list",
    {
      id: "list_thread_runs",
      path: "/api/v1/threads/{thread_id}/runs",
      method: "GET",
      statuses: [200],
      workspace: true,
      retry: "safe_read",
      query: ["limit", "cursor", "anchor", "sort", "direction"],
      accept: "application/json",
      model: "ThreadRunPage",
      page: "cursor",
    },
  ],
  [
    ["threads", "{thread_id}", "sessionBindings", "{environment_id}", "{name}"],
    "get",
    {
      id: "get_session_binding",
      path: "/api/v1/threads/{thread_id}/session-bindings/{environment_id}/{name}",
      method: "GET",
      statuses: [200],
      workspace: true,
      retry: "safe_read",
      accept: "application/json",
    },
  ],
  [
    ["threads", "{thread_id}", "sessionBindings", "{environment_id}", "{name}"],
    "replace",
    {
      id: "update_session_binding",
      path: "/api/v1/threads/{thread_id}/session-bindings/{environment_id}/{name}",
      method: "PUT",
      statuses: [200],
      workspace: true,
      retry: "none",
      headers: ["If-Match"],
      media: "application/json",
      accept: "application/json",
    },
  ],
  [
    ["threads", "{thread_id}"],
    "stream",
    {
      id: "thread_stream",
      path: "/api/v1/threads/{thread_id}/stream",
      method: "GET",
      statuses: [200],
      workspace: true,
      retry: "none",
      query: ["run", "position"],
      headers: ["Last-Event-ID"],
      binary: true,
      accept: "text/event-stream",
    },
  ],
  [
    ["threads", "{thread_id}", "toolExecutions"],
    "list",
    {
      id: "list_tool_executions",
      path: "/api/v1/threads/{thread_id}/tool-executions",
      method: "GET",
      statuses: [200],
      workspace: true,
      retry: "safe_read",
      query: ["run_id", "active", "limit", "cursor", "kind"],
      accept: "application/json",
      page: "cursor",
    },
  ],
  [
    ["threads", "{thread_id}", "toolExecutions", "{execution_id}"],
    "get",
    {
      id: "get_tool_execution",
      path: "/api/v1/threads/{thread_id}/tool-executions/{execution_id}",
      method: "GET",
      statuses: [200],
      workspace: true,
      retry: "safe_read",
      accept: "application/json",
    },
  ],
  [
    ["threads", "{thread_id}", "toolExecutions", "{execution_id}"],
    "cancel",
    {
      id: "cancel_tool_execution",
      path: "/api/v1/threads/{thread_id}/tool-executions/{execution_id}/cancel",
      method: "POST",
      statuses: [202],
      workspace: true,
      retry: "safe_repeat_post",
      accept: "application/json",
    },
  ],
  [
    ["threads", "{thread_id}", "toolExecutions", "{execution_id}"],
    "observation",
    {
      id: "observe_tool_execution",
      path: "/api/v1/threads/{thread_id}/tool-executions/{execution_id}/observation",
      method: "GET",
      statuses: [200],
      workspace: true,
      retry: "safe_read",
      accept: "application/json",
    },
  ],
  [
    ["threads", "{thread_id}", "toolExecutions", "{execution_id}"],
    "respond",
    {
      id: "respond_to_tool_execution",
      path: "/api/v1/threads/{thread_id}/tool-executions/{execution_id}/respond",
      method: "POST",
      statuses: [200],
      workspace: true,
      retry: "safe_repeat_post",
      media: "application/json",
      accept: "application/json",
    },
  ],
  [
    ["threads", "{thread_id}", "toolExecutions", "{execution_id}"],
    "result",
    {
      id: "get_tool_execution_result",
      path: "/api/v1/threads/{thread_id}/tool-executions/{execution_id}/result",
      method: "GET",
      statuses: [200],
      workspace: true,
      retry: "safe_read",
      query: ["offset", "limit", "version"],
      accept: "application/json",
    },
  ],
  [
    ["agents", "toolsets"],
    "list",
    {
      id: "list_toolsets",
      path: "/api/v1/toolsets",
      method: "GET",
      statuses: [200],
      workspace: true,
      retry: "safe_read",
      query: ["connection_ids"],
      accept: "application/json",
    },
  ],
  [
    ["agents", "toolsets", "definitions"],
    "get",
    {
      id: "define_toolsets",
      path: "/api/v1/toolsets/definitions",
      method: "GET",
      statuses: [200],
      workspace: true,
      retry: "safe_read",
      query: ["name", "offset", "limit", "version", "query"],
      accept: "application/json",
    },
  ],
  [
    ["agents", "toolsets", "index"],
    "list",
    {
      id: "index_toolsets",
      path: "/api/v1/toolsets/index",
      method: "GET",
      statuses: [200],
      workspace: true,
      retry: "safe_read",
      query: ["query", "limit", "cursor"],
      accept: "application/json",
      page: "cursor",
    },
  ],
  [
    ["traces", "backend"],
    "get",
    {
      id: "get_trace_backend",
      path: "/api/v1/trace-backend",
      method: "GET",
      statuses: [200],
      workspace: true,
      retry: "safe_read",
      accept: "application/json",
    },
  ],
  [
    ["traces"],
    "list",
    {
      id: "list_traces",
      path: "/api/v1/traces",
      method: "GET",
      statuses: [200],
      workspace: true,
      retry: "safe_read",
      query: [
        "session_id",
        "thread_id",
        "run_id",
        "agent_id",
        "skill_available",
        "skill_accessed",
        "attribute",
        "started_after",
        "started_before",
        "view",
        "status",
        "kind",
        "tool_name",
        "limit",
        "cursor",
      ],
      accept: "application/json",
      page: "cursor",
    },
  ],
  [
    ["traces", "search"],
    "list",
    {
      id: "search_traces",
      path: "/api/v1/traces/search",
      method: "GET",
      statuses: [200],
      workspace: true,
      retry: "safe_read",
      query: [
        "session_id",
        "thread_id",
        "run_id",
        "agent_id",
        "skill_available",
        "skill_accessed",
        "attribute",
        "started_after",
        "started_before",
        "order_by",
        "direction",
        "min_duration_seconds",
        "max_duration_seconds",
        "min_cost_usd",
        "max_cost_usd",
        "limit",
        "cursor",
      ],
      accept: "application/json",
      page: "cursor",
    },
  ],
  [
    ["traces", "{trace_id}"],
    "get",
    {
      id: "get_trace",
      path: "/api/v1/traces/{trace_id}",
      method: "GET",
      statuses: [200],
      workspace: true,
      retry: "safe_read",
      query: ["view", "section", "offset", "limit", "version", "query"],
      accept: "application/json",
    },
  ],
  [
    ["traces", "{trace_id}", "spans"],
    "list",
    {
      id: "list_trace_spans",
      path: "/api/v1/traces/{trace_id}/spans",
      method: "GET",
      statuses: [200],
      workspace: true,
      retry: "safe_read",
      query: ["view", "status", "kind", "tool_name", "limit", "cursor"],
      accept: "application/json",
      page: "cursor",
    },
  ],
  [
    ["traces", "{trace_id}", "spans", "{span_id}"],
    "get",
    {
      id: "get_trace_span",
      path: "/api/v1/traces/{trace_id}/spans/{span_id}",
      method: "GET",
      statuses: [200],
      workspace: true,
      retry: "safe_read",
      accept: "application/json",
    },
  ],
  [
    ["traces", "{trace_id}", "spans", "{span_id}", "content"],
    "get",
    {
      id: "read_span_content",
      path: "/api/v1/traces/{trace_id}/spans/{span_id}/content",
      method: "GET",
      statuses: [200],
      workspace: true,
      retry: "safe_read",
      query: ["section", "offset", "limit", "version", "query"],
      accept: "application/json",
    },
  ],
  [
    ["assets", "uploads"],
    "create",
    {
      id: "create_upload",
      path: "/api/v1/uploads",
      method: "POST",
      statuses: [200, 201],
      workspace: true,
      retry: "idempotent_keyed_post",
      headers: ["Idempotency-Key"],
      media: "multipart/form-data",
      accept: "application/json",
    },
  ],
  [
    ["usage"],
    "get",
    {
      id: "summarize_usage",
      path: "/api/v1/usage",
      method: "GET",
      statuses: [200],
      workspace: true,
      retry: "safe_read",
      query: [
        "run_id",
        "thread_id",
        "session_id",
        "ingested_after",
        "ingested_before",
      ],
      accept: "application/json",
    },
  ],
  [
    ["usage", "agents"],
    "list",
    {
      id: "usage_agents",
      path: "/api/v1/usage/agents",
      method: "GET",
      statuses: [200],
      workspace: true,
      retry: "safe_read",
      query: ["start", "end", "principal_id", "limit", "cursor"],
      accept: "application/json",
      page: "cursor",
    },
  ],
  [
    ["usage", "context"],
    "get",
    {
      id: "context_usage",
      path: "/api/v1/usage/context",
      method: "GET",
      statuses: [200],
      workspace: true,
      retry: "safe_read",
      query: ["thread_id", "run_id", "record_id"],
      accept: "application/json",
    },
  ],
  [
    ["usage", "members"],
    "list",
    {
      id: "list_usage_members",
      path: "/api/v1/usage/members",
      method: "GET",
      statuses: [200],
      workspace: true,
      retry: "safe_read",
      query: ["start", "end", "principal_id", "limit", "cursor"],
      accept: "application/json",
      page: "cursor",
    },
  ],
  [
    ["usage", "models"],
    "list",
    {
      id: "usage_models",
      path: "/api/v1/usage/models",
      method: "GET",
      statuses: [200],
      workspace: true,
      retry: "safe_read",
      query: ["start", "end", "principal_id", "limit", "cursor"],
      accept: "application/json",
      page: "cursor",
    },
  ],
  [
    ["usage", "overview"],
    "get",
    {
      id: "usage_overview",
      path: "/api/v1/usage/overview",
      method: "GET",
      statuses: [200],
      workspace: true,
      retry: "safe_read",
      query: ["start", "end", "principal_id", "group_by", "metric", "timezone"],
      accept: "application/json",
    },
  ],
  [
    ["usage", "records", "{record_id}", "metrics"],
    "get",
    {
      id: "model_request_metrics",
      path: "/api/v1/usage/records/{record_id}/metrics",
      method: "GET",
      statuses: [200],
      workspace: true,
      retry: "safe_read",
      accept: "application/json",
    },
  ],
  [
    ["usage", "runs"],
    "list",
    {
      id: "list_run_usage",
      path: "/api/v1/usage/runs",
      method: "GET",
      statuses: [200],
      workspace: true,
      retry: "safe_read",
      query: [
        "run_id",
        "thread_id",
        "session_id",
        "ingested_after",
        "ingested_before",
        "limit",
        "cursor",
      ],
      accept: "application/json",
      page: "cursor",
    },
  ],
  [
    ["usage", "sessions"],
    "list",
    {
      id: "list_session_usage",
      path: "/api/v1/usage/sessions",
      method: "GET",
      statuses: [200],
      workspace: true,
      retry: "safe_read",
      query: ["start", "end", "principal_id", "limit", "cursor", "agent_id"],
      accept: "application/json",
      page: "cursor",
    },
  ],
  [
    ["users", "me"],
    "get",
    {
      id: "get_profile",
      path: "/api/v1/users/me",
      method: "GET",
      statuses: [200],
      workspace: false,
      retry: "safe_read",
      accept: "application/json",
      model: "Profile",
    },
  ],
  [
    ["users", "me"],
    "update",
    {
      id: "update_profile",
      path: "/api/v1/users/me",
      method: "PATCH",
      statuses: [200],
      workspace: false,
      retry: "none",
      headers: ["If-Match"],
      media: "application/json",
      accept: "application/json",
      model: "Profile",
    },
  ],
  [
    ["users", "me", "auditEvents"],
    "list",
    {
      id: "list_account_audit_events",
      path: "/api/v1/users/me/audit-events",
      method: "GET",
      statuses: [200],
      workspace: false,
      retry: "safe_read",
      query: ["limit", "cursor"],
      accept: "application/json",
      page: "cursor",
    },
  ],
  [
    ["users", "me", "avatar"],
    "delete",
    {
      id: "delete_user_avatar",
      path: "/api/v1/users/me/avatar",
      method: "DELETE",
      statuses: [200],
      workspace: false,
      retry: "none",
      headers: ["If-Match"],
      accept: "application/json",
      model: "Profile",
    },
  ],
  [
    ["users", "me", "avatar"],
    "replace",
    {
      id: "put_user_avatar",
      path: "/api/v1/users/me/avatar",
      method: "PUT",
      statuses: [200],
      workspace: false,
      retry: "none",
      headers: ["If-Match"],
      media: "binary",
      accept: "application/json",
      model: "Profile",
    },
  ],
  [
    ["users", "me"],
    "disable",
    {
      id: "disable_account",
      path: "/api/v1/users/me/disable",
      method: "POST",
      statuses: [204],
      workspace: false,
      retry: "none",
      media: "application/json",
    },
  ],
  [
    ["users", "me", "keys"],
    "list",
    {
      id: "list_user_keys",
      path: "/api/v1/users/me/keys",
      method: "GET",
      statuses: [200],
      workspace: false,
      retry: "safe_read",
      query: ["workspace_id", "limit", "cursor"],
      accept: "application/json",
      model: "ApiKeyPage",
      page: "cursor",
    },
  ],
  [
    ["users", "me", "keys"],
    "create",
    {
      id: "create_user_key",
      path: "/api/v1/users/me/keys",
      method: "POST",
      statuses: [201],
      workspace: false,
      retry: "none",
      media: "application/json",
      accept: "application/json",
      model: "IssuedKey",
    },
  ],
  [
    ["users", "me", "keys", "{key_id}"],
    "delete",
    {
      id: "revoke_user_key",
      path: "/api/v1/users/me/keys/{key_id}",
      method: "DELETE",
      statuses: [200],
      workspace: false,
      retry: "none",
      headers: ["If-Match"],
      accept: "application/json",
      model: "ApiKey",
    },
  ],
  [
    ["users", "me", "loginSessions"],
    "list",
    {
      id: "list_login_sessions",
      path: "/api/v1/users/me/login-sessions",
      method: "GET",
      statuses: [200],
      workspace: false,
      retry: "safe_read",
      query: ["limit", "cursor"],
      accept: "application/json",
      page: "cursor",
    },
  ],
  [
    ["users", "me", "loginSessions", "{session_id}"],
    "delete",
    {
      id: "revoke_login_session",
      path: "/api/v1/users/me/login-sessions/{session_id}",
      method: "DELETE",
      statuses: [204],
      workspace: false,
      retry: "none",
    },
  ],
  [
    ["users", "me"],
    "password",
    {
      id: "change_password",
      path: "/api/v1/users/me/password",
      method: "POST",
      statuses: [204],
      workspace: false,
      retry: "none",
      media: "application/json",
    },
  ],
  [
    ["users", "{user_id}", "avatar"],
    "get",
    {
      id: "get_user_avatar",
      path: "/api/v1/users/{user_id}/avatar",
      method: "GET",
      statuses: [200],
      workspace: false,
      retry: "safe_read",
      binary: true,
      accept: "image/jpeg, image/png, image/webp",
    },
  ],
  [
    ["providers", "web"],
    "list",
    {
      id: "list_web_providers",
      path: "/api/v1/web-providers",
      method: "GET",
      statuses: [200],
      workspace: true,
      retry: "safe_read",
      query: ["limit", "cursor"],
      accept: "application/json",
      model: "ProviderPage",
      page: "cursor",
    },
  ],
  [
    ["providers", "web"],
    "create",
    {
      id: "create_web_provider",
      path: "/api/v1/web-providers",
      method: "POST",
      statuses: [201],
      workspace: true,
      retry: "none",
      media: "application/json",
      accept: "application/json",
      model: "Provider",
    },
  ],
  [
    ["providers", "web", "{provider_id}"],
    "delete",
    {
      id: "delete_web_provider",
      path: "/api/v1/web-providers/{provider_id}",
      method: "DELETE",
      statuses: [204],
      workspace: true,
      retry: "none",
      headers: ["If-Match"],
    },
  ],
  [
    ["providers", "web", "{provider_id}"],
    "get",
    {
      id: "get_web_provider",
      path: "/api/v1/web-providers/{provider_id}",
      method: "GET",
      statuses: [200],
      workspace: true,
      retry: "safe_read",
      accept: "application/json",
      model: "Provider",
    },
  ],
  [
    ["providers", "web", "{provider_id}"],
    "update",
    {
      id: "update_web_provider",
      path: "/api/v1/web-providers/{provider_id}",
      method: "PATCH",
      statuses: [200],
      workspace: true,
      retry: "none",
      headers: ["If-Match"],
      media: "application/json",
      accept: "application/json",
      model: "Provider",
    },
  ],
  [
    ["providers", "web", "{provider_id}"],
    "test",
    {
      id: "test_web_provider",
      path: "/api/v1/web-providers/{provider_id}/test",
      method: "POST",
      statuses: [200],
      workspace: true,
      retry: "none",
      accept: "application/json",
    },
  ],
  [
    ["workspaces"],
    "list",
    {
      id: "list_workspaces",
      path: "/api/v1/workspaces",
      method: "GET",
      statuses: [200],
      workspace: false,
      retry: "safe_read",
      query: ["limit", "cursor"],
      accept: "application/json",
      model: "WorkspacePage",
      page: "cursor",
    },
  ],
  [
    ["workspaces", "{workspace_id}"],
    "get",
    {
      id: "get_workspace",
      path: "/api/v1/workspaces/{workspace_id}",
      method: "GET",
      statuses: [200],
      workspace: false,
      retry: "safe_read",
      accept: "application/json",
      model: "Workspace",
    },
  ],
  [
    ["workspaces", "{workspace_id}"],
    "update",
    {
      id: "update_workspace",
      path: "/api/v1/workspaces/{workspace_id}",
      method: "PATCH",
      statuses: [200],
      workspace: false,
      retry: "none",
      headers: ["If-Match"],
      media: "application/json",
      accept: "application/json",
      model: "Workspace",
    },
  ],
  [
    ["workspaces", "{workspace_id}"],
    "archive",
    {
      id: "archive_workspace",
      path: "/api/v1/workspaces/{workspace_id}/archive",
      method: "POST",
      statuses: [200],
      workspace: false,
      retry: "none",
      headers: ["If-Match"],
      accept: "application/json",
      model: "Workspace",
    },
  ],
  [
    ["workspaces", "{workspace_id}", "auditEvents"],
    "list",
    {
      id: "list_workspace_audit_events",
      path: "/api/v1/workspaces/{workspace_id}/audit-events",
      method: "GET",
      statuses: [200],
      workspace: false,
      retry: "safe_read",
      query: ["limit", "cursor"],
      accept: "application/json",
      page: "cursor",
    },
  ],
  [
    ["workspaces", "{workspace_id}", "grants"],
    "list",
    {
      id: "list_workspace_grants",
      path: "/api/v1/workspaces/{workspace_id}/grants",
      method: "GET",
      statuses: [200],
      workspace: false,
      retry: "safe_read",
      query: ["limit", "cursor"],
      accept: "application/json",
      page: "cursor",
    },
  ],
  [
    ["workspaces", "{workspace_id}", "grants"],
    "create",
    {
      id: "create_workspace_grant",
      path: "/api/v1/workspaces/{workspace_id}/grants",
      method: "POST",
      statuses: [201],
      workspace: false,
      retry: "none",
      media: "application/json",
      accept: "application/json",
    },
  ],
  [
    ["workspaces", "{workspace_id}", "grants", "{grant_id}"],
    "delete",
    {
      id: "delete_workspace_grant",
      path: "/api/v1/workspaces/{workspace_id}/grants/{grant_id}",
      method: "DELETE",
      statuses: [204],
      workspace: false,
      retry: "none",
    },
  ],
  [
    ["workspaces", "{workspace_id}", "grants", "{grant_id}"],
    "update",
    {
      id: "change_workspace_grant",
      path: "/api/v1/workspaces/{workspace_id}/grants/{grant_id}",
      method: "PATCH",
      statuses: [200],
      workspace: false,
      retry: "none",
      media: "application/json",
      accept: "application/json",
    },
  ],
  [
    ["workspaces", "{workspace_id}", "icon"],
    "delete",
    {
      id: "delete_workspace_icon",
      path: "/api/v1/workspaces/{workspace_id}/icon",
      method: "DELETE",
      statuses: [200],
      workspace: false,
      retry: "none",
      headers: ["If-Match"],
      accept: "application/json",
      model: "Workspace",
    },
  ],
  [
    ["workspaces", "{workspace_id}", "icon"],
    "get",
    {
      id: "get_workspace_icon",
      path: "/api/v1/workspaces/{workspace_id}/icon",
      method: "GET",
      statuses: [200],
      workspace: false,
      retry: "safe_read",
      binary: true,
      accept: "image/jpeg, image/png, image/webp",
    },
  ],
  [
    ["workspaces", "{workspace_id}", "icon"],
    "replace",
    {
      id: "put_workspace_icon",
      path: "/api/v1/workspaces/{workspace_id}/icon",
      method: "PUT",
      statuses: [200],
      workspace: false,
      retry: "none",
      headers: ["If-Match"],
      media: "binary",
      accept: "application/json",
      model: "Workspace",
    },
  ],
  [
    ["workspaces", "{workspace_id}", "invitations"],
    "list",
    {
      id: "list_workspace_invitations",
      path: "/api/v1/workspaces/{workspace_id}/invitations",
      method: "GET",
      statuses: [200],
      workspace: false,
      retry: "safe_read",
      query: ["limit", "cursor"],
      accept: "application/json",
      model: "InvitationPage",
      page: "cursor",
    },
  ],
  [
    ["workspaces", "{workspace_id}", "invitations"],
    "create",
    {
      id: "create_workspace_invitation",
      path: "/api/v1/workspaces/{workspace_id}/invitations",
      method: "POST",
      statuses: [201],
      workspace: false,
      retry: "none",
      media: "application/json",
      accept: "application/json",
      model: "InvitationReceipt",
    },
  ],
  [
    ["workspaces", "{workspace_id}", "invitations", "{invitation_id}"],
    "resend",
    {
      id: "resend_workspace_invitation",
      path: "/api/v1/workspaces/{workspace_id}/invitations/{invitation_id}/resend",
      method: "POST",
      statuses: [200],
      workspace: false,
      retry: "none",
      headers: ["If-Match"],
      accept: "application/json",
      model: "InvitationReceipt",
    },
  ],
  [
    ["workspaces", "{workspace_id}", "invitations", "{invitation_id}"],
    "revoke",
    {
      id: "revoke_workspace_invitation",
      path: "/api/v1/workspaces/{workspace_id}/invitations/{invitation_id}/revoke",
      method: "POST",
      statuses: [200],
      workspace: false,
      retry: "none",
      headers: ["If-Match"],
      accept: "application/json",
      model: "Invitation",
    },
  ],
  [
    ["workspaces", "{workspace_id}", "inviteLinks"],
    "list",
    {
      id: "list_workspace_invite_links",
      path: "/api/v1/workspaces/{workspace_id}/invite-links",
      method: "GET",
      statuses: [200],
      workspace: false,
      retry: "safe_read",
      query: ["limit", "cursor"],
      accept: "application/json",
      model: "InviteLinkPage",
      page: "cursor",
    },
  ],
  [
    ["workspaces", "{workspace_id}", "inviteLinks"],
    "create",
    {
      id: "create_workspace_invite_link",
      path: "/api/v1/workspaces/{workspace_id}/invite-links",
      method: "POST",
      statuses: [201],
      workspace: false,
      retry: "none",
      media: "application/json",
      accept: "application/json",
      model: "InviteLinkReceipt",
    },
  ],
  [
    ["workspaces", "{workspace_id}", "inviteLinks", "{link_id}"],
    "revoke",
    {
      id: "revoke_workspace_invite_link",
      path: "/api/v1/workspaces/{workspace_id}/invite-links/{link_id}/revoke",
      method: "POST",
      statuses: [200],
      workspace: false,
      retry: "none",
      headers: ["If-Match"],
      accept: "application/json",
      model: "InviteLink",
    },
  ],
  [
    ["workspaces", "{workspace_id}", "keys"],
    "list",
    {
      id: "list_workspace_keys",
      path: "/api/v1/workspaces/{workspace_id}/keys",
      method: "GET",
      statuses: [200],
      workspace: false,
      retry: "safe_read",
      query: ["principal_id", "limit", "cursor"],
      accept: "application/json",
      model: "ApiKeyPage",
      page: "cursor",
    },
  ],
  [
    ["workspaces", "{workspace_id}", "keys", "{key_id}"],
    "delete",
    {
      id: "revoke_workspace_key",
      path: "/api/v1/workspaces/{workspace_id}/keys/{key_id}",
      method: "DELETE",
      statuses: [200],
      workspace: false,
      retry: "none",
      headers: ["If-Match"],
      accept: "application/json",
      model: "ApiKey",
    },
  ],
  [
    ["workspaces", "{workspace_id}", "serviceAccounts"],
    "list",
    {
      id: "list_service_accounts",
      path: "/api/v1/workspaces/{workspace_id}/service-accounts",
      method: "GET",
      statuses: [200],
      workspace: false,
      retry: "safe_read",
      query: ["limit", "cursor"],
      accept: "application/json",
      model: "ServiceAccountPage",
      page: "cursor",
    },
  ],
  [
    ["workspaces", "{workspace_id}", "serviceAccounts"],
    "create",
    {
      id: "create_service_account",
      path: "/api/v1/workspaces/{workspace_id}/service-accounts",
      method: "POST",
      statuses: [201],
      workspace: false,
      retry: "none",
      media: "application/json",
      accept: "application/json",
      model: "ServiceAccount",
    },
  ],
  [
    ["workspaces", "{workspace_id}", "serviceAccounts", "{account_id}"],
    "delete",
    {
      id: "delete_service_account",
      path: "/api/v1/workspaces/{workspace_id}/service-accounts/{account_id}",
      method: "DELETE",
      statuses: [200],
      workspace: false,
      retry: "none",
      headers: ["If-Match"],
      accept: "application/json",
      model: "ServiceAccount",
    },
  ],
  [
    ["workspaces", "{workspace_id}", "serviceAccounts", "{account_id}"],
    "get",
    {
      id: "get_service_account",
      path: "/api/v1/workspaces/{workspace_id}/service-accounts/{account_id}",
      method: "GET",
      statuses: [200],
      workspace: false,
      retry: "safe_read",
      accept: "application/json",
      model: "ServiceAccount",
    },
  ],
  [
    ["workspaces", "{workspace_id}", "serviceAccounts", "{account_id}"],
    "update",
    {
      id: "update_service_account",
      path: "/api/v1/workspaces/{workspace_id}/service-accounts/{account_id}",
      method: "PATCH",
      statuses: [200],
      workspace: false,
      retry: "none",
      headers: ["If-Match"],
      media: "application/json",
      accept: "application/json",
      model: "ServiceAccount",
    },
  ],
  [
    [
      "workspaces",
      "{workspace_id}",
      "serviceAccounts",
      "{account_id}",
      "connections",
    ],
    "list",
    {
      id: "list_service_account_connections",
      path: "/api/v1/workspaces/{workspace_id}/service-accounts/{account_id}/connections",
      method: "GET",
      statuses: [200],
      workspace: false,
      retry: "safe_read",
      query: ["limit", "cursor", "ready_only"],
      accept: "application/json",
      page: "cursor",
    },
  ],
  [
    [
      "workspaces",
      "{workspace_id}",
      "serviceAccounts",
      "{account_id}",
      "connections",
      "{connection_id}",
    ],
    "setAccess",
    {
      id: "set_service_account_connection_access",
      path: "/api/v1/workspaces/{workspace_id}/service-accounts/{account_id}/connections/{connection_id}",
      method: "PUT",
      statuses: [200],
      workspace: false,
      retry: "none",
      media: "application/json",
      accept: "application/json",
    },
  ],
  [
    ["workspaces", "{workspace_id}", "serviceAccounts", "{account_id}", "keys"],
    "list",
    {
      id: "list_service_account_keys",
      path: "/api/v1/workspaces/{workspace_id}/service-accounts/{account_id}/keys",
      method: "GET",
      statuses: [200],
      workspace: false,
      retry: "safe_read",
      query: ["limit", "cursor"],
      accept: "application/json",
      model: "ApiKeyPage",
      page: "cursor",
    },
  ],
  [
    ["workspaces", "{workspace_id}", "serviceAccounts", "{account_id}", "keys"],
    "create",
    {
      id: "create_service_account_key",
      path: "/api/v1/workspaces/{workspace_id}/service-accounts/{account_id}/keys",
      method: "POST",
      statuses: [201],
      workspace: false,
      retry: "none",
      media: "application/json",
      accept: "application/json",
      model: "IssuedKey",
    },
  ],
  [
    [],
    "health",
    {
      id: "health",
      path: "/healthz",
      method: "GET",
      statuses: [200],
      workspace: false,
      retry: "safe_read",
      accept: "application/json",
    },
  ],
  [
    [],
    "ready",
    {
      id: "ready",
      path: "/readyz",
      method: "GET",
      statuses: [200],
      workspace: false,
      retry: "safe_read",
      accept: "application/json",
    },
  ],
];
export const projections: Readonly<Record<string, ModelProjection>> = {
  Agent: { etag: "id" },
  ApiKey: { etag: "id" },
  AppPlugins: { etag: "id" },
  Asset: { etag: "id" },
  AutomationConfig: { etag: "id" },
  Browser: { etag: "id" },
  Budget: { etag: "id" },
  Connection: { etag: "id" },
  ConnectorEvent: { etag: "id" },
  ConnectorTrigger: { etag: "id" },
  Control: { etag: "id" },
  CreatedSubscription: { etag: "id" },
  Credential: { etag: "id" },
  Dashboard: { etag: "id" },
  DataSource: { etag: "id" },
  Deployment: { etag: "id" },
  Device: { etag: "id" },
  EnvironmentView: { etag: "id" },
  Finding: { etag: "id" },
  Invitation: { etag: "id" },
  InviteLink: { etag: "id" },
  ListedAsset: { etag: "id" },
  MediaDefaults: { etag: "id" },
  Memory: { etag: "id" },
  MemoryAutomation: { etag: "id" },
  MemoryFile: { etag: "id" },
  MemoryFileEntry: { etag: "id" },
  MemorySpace: { etag: "id" },
  Model: { etag: "key" },
  Occurrence: { etag: "id" },
  OccurrenceSummary: { etag: "id" },
  Organization: { etag: "id" },
  Profile: { etag: "id" },
  Provider: { etag: "id" },
  RevokedConnection: { etag: "id" },
  RunCompact: { etag: "id" },
  RunListItem: { etag: "id" },
  RunView: { etag: "id", run: true },
  Schedule: { etag: "id" },
  SecretStore: { etag: "id" },
  ServiceAccount: { etag: "id" },
  SessionView: { etag: "id" },
  Skill: { etag: "id" },
  Subscription: { etag: "id" },
  Template: { etag: "id" },
  ThreadDetail: { etag: "id" },
  ThreadRunItem: { etag: "id" },
  ThreadView: { etag: "id" },
  Workspace: { etag: "id" },
  AgentPage: { plan: { fields: { items: { each: "Agent" } } } },
  AssetPage: { plan: { fields: { items: { each: "ListedAsset" } } } },
  SessionProfile: { plan: { fields: { user: "Profile" } } },
  ProviderPage: { plan: { fields: { items: { each: "Provider" } } } },
  BrowserPage: { plan: { fields: { items: { each: "Browser" } } } },
  GeometryResult: { plan: { fields: { browser: "Browser" } } },
  BudgetPage: { plan: { fields: { items: { each: "Budget" } } } },
  ClientEnvironment: { plan: { fields: { environment: "EnvironmentView" } } },
  Registered: { plan: { fields: { client: "ClientEnvironment" } } },
  DeploymentList: { plan: { fields: { items: { each: "Deployment" } } } },
  ConnectionPage: { plan: { fields: { items: { each: "Connection" } } } },
  EventPage: { plan: { fields: { items: { each: "ConnectorEvent" } } } },
  TriggerPage: { plan: { fields: { items: { each: "ConnectorTrigger" } } } },
  DevicePage: { plan: { fields: { items: { each: "Device" } } } },
  DeviceCredential: { plan: { fields: { device: "Device" } } },
  CredentialPage: { plan: { fields: { items: { each: "Credential" } } } },
  TemplatePage: { plan: { fields: { items: { each: "Template" } } } },
  EnvironmentPage: { plan: { fields: { items: { each: "EnvironmentView" } } } },
  InstanceDiagnostics: { plan: { fields: { environment: "EnvironmentView" } } },
  FindingPage: { plan: { fields: { items: { each: "Finding" } } } },
  MemoryPage: { plan: { fields: { items: { each: "Memory" } } } },
  MemoryFilePage: { plan: { fields: { items: { each: "MemoryFileEntry" } } } },
  MemoryFileState: {
    plan: { fields: { file: { alternatives: ["MemoryFile"] } } },
  },
  MemorySpacePage: { plan: { fields: { items: { each: "MemorySpace" } } } },
  RunPage: { plan: { fields: { items: { each: "RunListItem" } } } },
  SessionPage: { plan: { fields: { items: { each: "SessionView" } } } },
  DashboardPage: { plan: { fields: { items: { each: "Dashboard" } } } },
  DataSourcePage: { plan: { fields: { items: { each: "DataSource" } } } },
  ModelPage: { plan: { fields: { items: { each: "Model" } } } },
  OrganizationPage: { plan: { fields: { items: { each: "Organization" } } } },
  InvitationPage: { plan: { fields: { items: { each: "Invitation" } } } },
  InvitationReceipt: { plan: { fields: { invitation: "Invitation" } } },
  InviteLinkPage: { plan: { fields: { items: { each: "InviteLink" } } } },
  InviteLinkReceipt: { plan: { fields: { invite_link: "InviteLink" } } },
  WorkspacePage: { plan: { fields: { items: { each: "Workspace" } } } },
  Submitted: {
    plan: {
      fields: { run: { alternatives: ["RunView"] }, thread: "ThreadView" },
    },
  },
  RunItems: { plan: { fields: { run: "RunView" } } },
  ItemPage: { plan: { fields: { run: "RunCompact" } } },
  SchedulePage: { plan: { fields: { items: { each: "Schedule" } } } },
  OccurrencePage: {
    plan: { fields: { items: { each: "OccurrenceSummary" } } },
  },
  SecretStorePage: { plan: { fields: { items: { each: "SecretStore" } } } },
  SkillPage: { plan: { fields: { items: { each: "Skill" } } } },
  SubscriptionPage: { plan: { fields: { items: { each: "Subscription" } } } },
  ThreadPage: { plan: { fields: { items: { each: "ThreadView" } } } },
  ThreadRunPage: { plan: { fields: { items: { each: "ThreadRunItem" } } } },
  ApiKeyPage: { plan: { fields: { items: { each: "ApiKey" } } } },
  IssuedKey: { plan: { fields: { key: "ApiKey" } } },
  ServiceAccountPage: {
    plan: { fields: { items: { each: "ServiceAccount" } } },
  },
};
