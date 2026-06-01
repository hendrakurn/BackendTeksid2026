import Elysia, { t } from "elysia";
import cors from "@elysiajs/cors";
import swagger from "@elysiajs/swagger";

import { authPlugin } from "@/modules/auth/auth.plugin";
import { athletePlugin } from "@/modules/athlete/athlete.plugin";
import { branchPlugin } from "@/modules/branch/branch.plugin";
import { scorePlugin } from "@/modules/score/score.plugin";
import { leaderboardPlugin } from "@/modules/leaderboard/leaderboard.plugin";
import { wsPlugin } from "@/websocket/ws.plugin";

import { AppError } from "@/common/errors";
import { error } from "@/common/response";

const app = new Elysia()
  .use(cors())
  .use(swagger())
  .use(authPlugin)
  .use(athletePlugin)
  .use(branchPlugin)
  .use(scorePlugin)
  .use(leaderboardPlugin)
  .use(wsPlugin)
  .get("/health", () => ({ status: "ok" }))
  .error({ AppError }, ({ error: err }) => {
    if (err instanceof AppError) {
      return new Response(
        JSON.stringify(
          error(err.message, null)
        ),
        {
          status: err.statusCode,
          headers: { "Content-Type": "application/json" },
        }
      );
    }
  })
  .onError(({ code, error: err }) => {
    if (code === "VALIDATION") {
      return new Response(
        JSON.stringify(error("Validation error", null)),
        {
          status: 400,
          headers: { "Content-Type": "application/json" },
        }
      );
    }

    console.error("Error:", err);
    return new Response(
      JSON.stringify(error("Internal server error", null)),
      {
        status: 500,
        headers: { "Content-Type": "application/json" },
      }
    );
  });

export default app;
