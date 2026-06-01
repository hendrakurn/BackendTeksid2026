import Elysia, { t } from "elysia";
import { scoreController } from "./score.controller";
import {
  CreateScoreSchema,
  UpdateScoreSchema,
  ScoreResponseSchema,
} from "./score.schema";
import { authMiddleware, verifyToken } from "@/middlewares/auth.middleware";

export const scorePlugin = new Elysia({ prefix: "/api/scores" })
  .use(authMiddleware)
  .post("/", async ({ body, request }) => {
    const token = request.headers.get("authorization")?.replace("Bearer ", "");
    const user = await verifyToken(token!);
    return scoreController.create(body, user);
  }, {
    body: CreateScoreSchema,
  })
  .put("/:id", async ({ params, body, request }) => {
    const token = request.headers.get("authorization")?.replace("Bearer ", "");
    const user = await verifyToken(token!);
    return scoreController.update(params.id, body, user);
  }, {
    params: t.Object({ id: t.String() }),
    body: UpdateScoreSchema,
  })
  .get("/branch/:branchId", ({ params }) =>
    scoreController.getByBranch(params.branchId), {
    params: t.Object({ branchId: t.String() }),
  });
