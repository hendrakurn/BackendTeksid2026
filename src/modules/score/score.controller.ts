import { scoreService } from "./score.service";
import { success, paginated } from "@/common/response";
import { JwtPayload } from "@/types";

export const scoreController = {
  async create(
    body: {
      athleteId: string;
      eventId: string;
      branchId: string;
      score: number;
      notes?: string;
    },
    judge: JwtPayload
  ) {
    const score = await scoreService.createScore(body, judge);
    return success("Score created", score);
  },

  async update(
    id: string,
    body: Partial<{
      score: number;
      notes: string;
    }>,
    judge: JwtPayload
  ) {
    const score = await scoreService.updateScore(id, body, judge);
    return success("Score updated", score);
  },

  async getByBranch(branchId: string) {
    const scores = await scoreService.getScoresByBranch(branchId);
    return success("Scores retrieved", scores);
  },
};
