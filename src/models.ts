import { A13nError, isRecord } from "./errors.js";

export interface StandardSchema<T> {
  readonly "~standard": {
    readonly validate: (
      value: unknown,
    ) => StandardResult<T> | Promise<StandardResult<T>>;
  };
}
type StandardResult<T> =
  | { readonly value: T; readonly issues?: undefined }
  | { readonly issues: readonly { readonly message: string }[] };
export type OutputSchema<T> =
  StandardSchema<T> | { parse(value: unknown): T | Promise<T> };

export class OutputValidationError extends A13nError {
  constructor(readonly issues: readonly { readonly message: string }[]) {
    super(
      "Run output did not match the supplied schema: " +
        issues.map((issue) => issue.message).join("; "),
      "output_validation",
    );
  }
}
export async function outputAs<T>(
  output: unknown,
  schema: OutputSchema<T>,
): Promise<T> {
  if ("~standard" in schema) {
    const result = await schema["~standard"].validate(output);
    if (result.issues) throw new OutputValidationError(result.issues);
    return result.value;
  }
  return schema.parse(output);
}

export type Projection =
  | string
  | { each: Projection }
  | { alternatives: Projection[] }
  | { fields: Record<string, Projection> };
export interface ModelProjection {
  plan?: Projection;
  etag?: string;
  run?: boolean;
}

/** Decorate represented resources without changing their JSON shape or inspecting user payloads. */
export function projectModels(
  value: unknown,
  plan: Projection,
  models: Readonly<Record<string, ModelProjection>>,
) {
  if (value === null || typeof value !== "object") return;
  if (typeof plan === "string") {
    if (!isRecord(value)) return;
    const model = models[plan];
    if (!model) return;
    if (model.plan) projectModels(value, model.plan, models);
    if (
      model.etag &&
      typeof value[model.etag] === "string" &&
      typeof value.version === "number" &&
      !Object.hasOwn(value, "etag")
    ) {
      const id = model.etag;
      Object.defineProperty(value, "etag", {
        get: () => `"${value[id]}:${value.version}"`,
      });
    }
    if (
      model.run &&
      "output" in value &&
      "pending" in value &&
      !Object.hasOwn(value, "outputAs")
    ) {
      const pending = (field: string) =>
        isRecord(value.pending) ? (value.pending[field] ?? []) : [];
      Object.defineProperties(value, {
        text: {
          get: () => (typeof value.output === "string" ? value.output : null),
        },
        outputAs: {
          value: <T>(schema: OutputSchema<T>) => outputAs(value.output, schema),
        },
        pendingApprovals: { get: () => pending("approvals") },
        pendingCalls: { get: () => pending("calls") },
      });
    }
  } else if ("alternatives" in plan) {
    for (const alternative of plan.alternatives)
      projectModels(value, alternative, models);
  } else if ("each" in plan) {
    if (Array.isArray(value))
      for (const item of value) projectModels(item, plan.each, models);
  } else if (isRecord(value)) {
    for (const [field, child] of Object.entries(plan.fields))
      if (Object.hasOwn(value, field))
        projectModels(value[field], child, models);
  }
}
