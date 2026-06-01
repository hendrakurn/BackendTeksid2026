import { authService } from "./auth.service";
import { success } from "@/common/response";

export const authController = {
  async login(body: { email: string; password: string }) {
    const result = await authService.login(body.email, body.password);
    return success("Login successful", result);
  },

  async refresh(body: { refreshToken: string }) {
    const result = await authService.refresh(body.refreshToken);
    return success("Token refreshed", result);
  },
};
