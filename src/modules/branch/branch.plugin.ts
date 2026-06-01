import Elysia, { t } from "elysia";
import { branchController } from "./branch.controller";
import {
  CreateBranchSchema,
  UpdateBranchSchema,
  BranchResponseSchema,
} from "./branch.schema";
import { authMiddleware } from "@/middlewares/auth.middleware";

export const branchPlugin = new Elysia({ prefix: "/api/branches" })
  .use(authMiddleware)
  .get("/", ({ query }) => branchController.getAll(query), {
    query: t.Partial(
      t.Object({
        page: t.Coerce(t.Number()),
        pageSize: t.Coerce(t.Number()),
      })
    ),
  })
  .get("/:id", ({ params }) => branchController.getById(params.id), {
    params: t.Object({ id: t.String() }),
  })
  .post("/", ({ body }) => branchController.create(body), {
    body: CreateBranchSchema,
  })
  .put("/:id", ({ params, body }) => branchController.update(params.id, body), {
    params: t.Object({ id: t.String() }),
    body: UpdateBranchSchema,
  })
  .delete("/:id", ({ params }) => branchController.delete(params.id), {
    params: t.Object({ id: t.String() }),
  });
