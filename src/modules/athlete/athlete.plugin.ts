import Elysia, { t } from "elysia";
import { athleteController } from "./athlete.controller";
import {
  CreateAthleteSchema,
  UpdateAthleteSchema,
  AthleteResponseSchema,
} from "./athlete.schema";
import { authMiddleware } from "@/middlewares/auth.middleware";

export const athletePlugin = new Elysia({ prefix: "/api/athletes" })
  .use(authMiddleware)
  .get("/", ({ query }) => athleteController.getAll(query), {
    query: t.Partial(
      t.Object({
        page: t.Coerce(t.Number()),
        pageSize: t.Coerce(t.Number()),
      })
    ),
  })
  .get("/:id", ({ params }) => athleteController.getById(params.id), {
    params: t.Object({ id: t.String() }),
  })
  .post("/", ({ body }) => athleteController.create(body), {
    body: CreateAthleteSchema,
  })
  .put("/:id", ({ params, body }) => athleteController.update(params.id, body), {
    params: t.Object({ id: t.String() }),
    body: UpdateAthleteSchema,
  })
  .delete("/:id", ({ params }) => athleteController.delete(params.id), {
    params: t.Object({ id: t.String() }),
  });
