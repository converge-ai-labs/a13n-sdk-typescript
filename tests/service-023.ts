import type {
  AudioInputPolicy,
  Budget,
  BudgetCreate,
  BudgetUpdate,
  Client,
  ConnectionSelection,
  ConnectorConfig,
  DesktopOverlayFrame,
  DiscoverySource,
  HarnessModelCharacteristicsInput,
  HarnessModelCharacteristicsOutput,
  LifecycleKind,
  McpConfig,
  OverlayArrow,
  OverlayLabel,
  OverlayPoint,
  OverlayShape,
  PlatformGroup,
  RealtimeEvent,
  SessionStreamSchemas,
  ToolSearchGroup,
  WebhookEvent,
} from "../src/index.js";

type Equal<A, B> = [A] extends [B] ? ([B] extends [A] ? true : false) : false;
type Expect<T extends true> = T;
type BudgetAlert = "budget.warning" | "budget.exceeded";
type BudgetWarning = Extract<WebhookEvent, { type: "budget.warning" }>;
type BudgetExceeded = Extract<WebhookEvent, { type: "budget.exceeded" }>;
type ScopeSelectors =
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
type NonNullablePatch = Pick<
  BudgetUpdate,
  "enabled" | "limit_amount" | "mode" | "period" | "reset_hour" | "timezone"
>;

export type Service023Types = [
  Expect<Equal<BudgetCreate["limit_amount"], number | string>>,
  Expect<Equal<BudgetUpdate["limit_amount"], number | string | undefined>>,
  Expect<Equal<BudgetUpdate["reset_day"], number | null | undefined>>,
  Expect<Equal<BudgetUpdate["warning_percent"], number | null | undefined>>,
  Expect<Equal<Extract<NonNullablePatch[keyof NonNullablePatch], null>, never>>,
  Expect<Equal<Extract<LifecycleKind, BudgetAlert>, BudgetAlert>>,
  Expect<Equal<BudgetWarning["type"], "budget.warning">>,
  Expect<Equal<BudgetWarning["alert"]["kind"], "warning">>,
  Expect<Equal<BudgetExceeded["type"], "budget.exceeded">>,
  Expect<Equal<BudgetExceeded["alert"]["kind"], "exceeded">>,
  Expect<
    Equal<BudgetCreate["scope"], "workspace" | "agent" | "service_account">
  >,
  Expect<Equal<BudgetCreate["metric"], "usd" | "tokens">>,
  Expect<Equal<BudgetCreate["mode"], "notify" | "block">>,
  Expect<Equal<BudgetCreate["period"], "day" | "month">>,
  Expect<Equal<BudgetUpdate["mode"], "notify" | "block" | undefined>>,
  Expect<Equal<BudgetUpdate["period"], "day" | "month" | undefined>>,
  Expect<"future-scope" extends Budget["scope"] ? true : false>,
  Expect<"future-metric" extends Budget["metric"] ? true : false>,
  Expect<"future-mode" extends Budget["mode"] ? true : false>,
  Expect<"future-period" extends Budget["period"] ? true : false>,
  Expect<Equal<McpConfig["tool_prefix"], string | boolean | undefined>>,
  Expect<Equal<ConnectorConfig["tool_prefix"], string | boolean | undefined>>,
  Expect<
    Equal<
      ConnectionSelection["tool_prefix"],
      string | boolean | null | undefined
    >
  >,
  Expect<
    Equal<
      ConnectionSelection["tool_prefix_explicit"],
      boolean | null | undefined
    >
  >,
  Expect<
    Equal<
      SessionStreamSchemas["ConnectionSelection"]["tool_prefix"],
      string | boolean | null | undefined
    >
  >,
  Expect<
    Equal<
      SessionStreamSchemas["ConnectionSelection"]["tool_prefix_explicit"],
      boolean | null | undefined
    >
  >,
  Expect<
    Equal<
      DiscoverySource["default_tool_prefix"],
      string | false | null | undefined
    >
  >,
  Expect<
    Equal<DiscoverySource["fallback_group_name"], string | null | undefined>
  >,
  Expect<Equal<PlatformGroup, ScopeSelectors>>,
  Expect<
    Equal<ToolSearchGroup["platform_groups"], ScopeSelectors[] | undefined>
  >,
  Expect<
    Equal<
      SessionStreamSchemas["ToolSearchGroup"]["platform_groups"],
      ScopeSelectors[] | undefined
    >
  >,
  Expect<
    Equal<
      HarnessModelCharacteristicsInput["audio_input"],
      AudioInputPolicy | undefined
    >
  >,
  Expect<
    Equal<
      HarnessModelCharacteristicsOutput["audio_input"],
      AudioInputPolicy | undefined
    >
  >,
  Expect<Equal<AudioInputPolicy["max_audio_bytes"], number | undefined>>,
  Expect<
    Equal<
      Extract<RealtimeEvent, { type: "desktop_overlay" }>,
      DesktopOverlayFrame
    >
  >,
];

export async function manageBudget(client: Client) {
  const view = await client.budgets.create({
    scope: "workspace",
    metric: "usd",
    limit_amount: "25.50",
    period: "day",
    mode: "block",
  });
  const budget = client.budgets(view.id);
  const updated = await budget.update(
    { limit_amount: 50, warning_percent: null, enabled: false, reset_hour: 0 },
    { ifMatch: view.etag },
  );
  await budget.reset({ ifMatch: updated.etag });
  await client.budgets.create({
    // @ts-expect-error BudgetCreate rejects unknown scopes.
    scope: "workspaceXX",
    metric: "usd",
    limit_amount: 50,
    period: "day",
    mode: "block",
  });
  // @ts-expect-error BudgetUpdate rejects unknown schedule periods.
  await budget.update({ period: "year" }, { ifMatch: updated.etag });
  // @ts-expect-error PATCH requires an explicit current ETag.
  await budget.update({ reset_day: 1 });
  // @ts-expect-error Reset requires an explicit current ETag.
  await budget.reset();
  // @ts-expect-error Delete requires an explicit current ETag.
  await budget.delete();
}

export function narrowOverlays(event: RealtimeEvent) {
  if (event.type !== "desktop_overlay") return;
  const overlay: DesktopOverlayFrame = event;
  for (const item of overlay.snapshot.items) {
    switch (item.kind) {
      case "point": {
        const point: OverlayPoint = item;
        return point.x;
      }
      case "label": {
        const label: OverlayLabel = item;
        return label.text;
      }
      case "box":
      case "ellipse": {
        const shape: OverlayShape = item;
        return shape.width;
      }
      case "arrow": {
        const arrow: OverlayArrow = item;
        return arrow.x1;
      }
      default: {
        const exhaustive: never = item;
        return exhaustive;
      }
    }
  }
}

export function narrowBudgetAlert(event: WebhookEvent) {
  if (event.type === "budget.warning") {
    const kind: "warning" = event.alert.kind;
    return kind;
  }
  if (event.type === "budget.exceeded") {
    const kind: "exceeded" = event.alert.kind;
    return kind;
  }
}
