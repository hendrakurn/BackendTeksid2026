import { leaderboardService } from "./leaderboard.service";
import { success } from "@/common/response";

export const leaderboardController = {
  async getByBranch(branchId: string, limit?: number) {
    const data = await leaderboardService.getByBranch(
      branchId,
      limit || 50
    );
    return success("Leaderboard retrieved", data);
  },

  async getOverall(limit?: number) {
    const data = await leaderboardService.getOverall(limit || 50);
    return success("Overall leaderboard retrieved", data);
  },
};
