import { Context } from "elysia";
import * as jose from "jose";
import { env } from "@/config/env";
import { JwtPayload } from "@/types";
import { UnauthorizedError } from "@/common/errors";

const secret = new TextEncoder().encode(env.JWT_SECRET);

export const verifyToken = async (token: string): Promise<JwtPayload> => {
  try {
    const verified = await jose.jwtVerify(token, secret);
    return verified.payload as JwtPayload;
  } catch (err) {
    throw new UnauthorizedError("Invalid token");
  }
};

export const authMiddleware = async (ctx: Context) => {
  const authorization = ctx.request.headers.get("authorization");

  if (!authorization) {
    throw new UnauthorizedError("Missing authorization header");
  }

  const token = authorization.replace("Bearer ", "");

  if (!token) {
    throw new UnauthorizedError("Invalid authorization header format");
  }

  const payload = await verifyToken(token);
  (ctx as any).user = payload;
};
