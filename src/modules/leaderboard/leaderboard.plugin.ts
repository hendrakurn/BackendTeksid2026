import Elysia, { t } from "elysia";
import { leaderboardController } from "./leaderboard.controller";
import { authMiddleware } from "@/middlewares/auth.middleware";

export const leaderboardPlugin = new Elysia({ prefix: "/api/leaderboard" })
  .use(authMiddleware)
  .get("/:branchId", ({ params, query }) =>
    leaderboardController.getByBranch(params.branchId, query.limit), {
    params: t.Object({ branchId: t.String() }),
    query: t.Partial(
      t.Object({
        limit: t.Coerce(t.Number()),
      })
    ),
  })
  .get("/overall", ({ query }) =>
    leaderboardController.getOverall(query.limit), {
    query: t.Partial(
      t.Object({
        limit: t.Coerce(t.Number()),
      })
    ),
  });
