import { Context } from "elysia";
import { Role } from "@/types";
import { ForbiddenError } from "@/common/errors";

export const roleMiddleware = (allowedRoles: Role[]) => {
  return (ctx: Context) => {
    const user = (ctx as any).user;

    if (!user) {
      throw new ForbiddenError("User not authenticated");
    }

    if (!allowedRoles.includes(user.role)) {
      throw new ForbiddenError(
        `Only ${allowedRoles.join(", ")} can access this resource`
      );
    }
  };
};
