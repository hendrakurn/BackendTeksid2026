import { t } from "elysia";

export const LeaderboardEntrySchema = t.Object({
  rank: t.Number(),
  athleteId: t.String(),
  score: t.Number(),
});

export const LeaderboardResponseSchema = t.Object({
  branchId: t.String(),
  entries: t.Array(LeaderboardEntrySchema),
  updatedAt: t.String({ format: "date-time" }),
});
