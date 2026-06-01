import { t } from "elysia";

export const LoginSchema = t.Object({
  email: t.String({ format: "email" }),
  password: t.String({ minLength: 6 }),
});

export const RefreshTokenSchema = t.Object({
  refreshToken: t.String(),
});

export const AuthResponseSchema = t.Object({
  accessToken: t.String(),
  refreshToken: t.String(),
  user: t.Object({
    id: t.String(),
    email: t.String(),
    role: t.Union([t.Literal("ADMIN"), t.Literal("JUDGE"), t.Literal("VIEWER")]),
  }),
});
