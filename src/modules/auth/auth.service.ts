import * as jose from "jose";
import { env } from "@/config/env";
import { prisma } from "@/config/database";
import { JwtPayload } from "@/types";
import { UnauthorizedError, NotFoundError } from "@/common/errors";

const secret = new TextEncoder().encode(env.JWT_SECRET);

export const authService = {
  async login(email: string, password: string) {
    const user = await prisma.user.findUnique({ where: { email } });

    if (!user) {
      throw new NotFoundError("User not found");
    }

    // Simple password check (in production, use bcrypt)
    if (user.password !== password) {
      throw new UnauthorizedError("Invalid credentials");
    }

    const tokens = generateTokens(user);
    return {
      ...tokens,
      user: {
        id: user.id,
        email: user.email,
        role: user.role,
      },
    };
  },

  async refresh(refreshToken: string) {
    try {
      const verified = await jose.jwtVerify(refreshToken, secret);
      const payload = verified.payload as JwtPayload;

      const user = await prisma.user.findUnique({ where: { id: payload.id } });

      if (!user) {
        throw new NotFoundError("User not found");
      }

      const tokens = generateTokens(user);
      return {
        ...tokens,
        user: {
          id: user.id,
          email: user.email,
          role: user.role,
        },
      };
    } catch (err) {
      throw new UnauthorizedError("Invalid refresh token");
    }
  },
};

function generateTokens(user: any) {
  const payload: JwtPayload = {
    id: user.id,
    email: user.email,
    role: user.role,
  };

  const accessToken = jose.SignJWT(payload)
    .setProtectedHeader({ alg: "HS256" })
    .setExpirationTime("1h")
    .sign(secret);

  const refreshToken = jose.SignJWT(payload)
    .setProtectedHeader({ alg: "HS256" })
    .setExpirationTime("7d")
    .sign(secret);

  return {
    accessToken: Promise.resolve(accessToken),
    refreshToken: Promise.resolve(refreshToken),
  };
}
