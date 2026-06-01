import { t } from "elysia";

export const CreateScoreSchema = t.Object({
  athleteId: t.String(),
  eventId: t.String(),
  branchId: t.String(),
  score: t.Number(),
  notes: t.Optional(t.String()),
});

export const UpdateScoreSchema = t.Partial(CreateScoreSchema);

export const ScoreResponseSchema = t.Object({
  id: t.String(),
  athleteId: t.String(),
  eventId: t.String(),
  branchId: t.String(),
  score: t.Number(),
  notes: t.Nullable(t.String()),
  judgeId: t.String(),
  createdAt: t.String({ format: "date-time" }),
  updatedAt: t.String({ format: "date-time" }),
});
