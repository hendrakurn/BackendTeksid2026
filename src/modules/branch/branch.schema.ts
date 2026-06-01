import { t } from "elysia";

export const CreateBranchSchema = t.Object({
  name: t.String({ minLength: 1 }),
  type: t.Union([t.Literal("OLAHRAGA"), t.Literal("SENI")]),
  description: t.Optional(t.String()),
});

export const UpdateBranchSchema = t.Partial(CreateBranchSchema);

export const BranchResponseSchema = t.Object({
  id: t.String(),
  name: t.String(),
  type: t.Union([t.Literal("OLAHRAGA"), t.Literal("SENI")]),
  description: t.Nullable(t.String()),
  createdAt: t.String({ format: "date-time" }),
});
