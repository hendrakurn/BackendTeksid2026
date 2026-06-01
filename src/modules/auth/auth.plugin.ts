import Elysia from "elysia";
import { authController } from "./auth.controller";
import { LoginSchema, RefreshTokenSchema, AuthResponseSchema } from "./auth.schema";
import { error } from "@/common/response";

export const authPlugin = new Elysia({ prefix: "/api/auth" })
  .post(
    "/login",
    ({ body }) => authController.login(body),
    {
      body: LoginSchema,
      response: {
        200: AuthResponseSchema,
      },
    }
  )
  .post(
    "/refresh",
    ({ body }) => authController.refresh(body),
    {
      body: RefreshTokenSchema,
      response: {
        200: AuthResponseSchema,
      },
    }
  );
