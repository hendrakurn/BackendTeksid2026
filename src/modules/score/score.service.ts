import { prisma } from "@/config/database";
import redis from "@/config/redis";
import { NotFoundError } from "@/common/errors";
import { JwtPayload } from "@/types";

export const scoreService = {
  async createScore(
    data: {
      athleteId: string;
      eventId: string;
      branchId: string;
      score: number;
      notes?: string;
    },
    judge: JwtPayload
  ) {
    const score = await prisma.score.create({
      data: {
        ...data,
        judgeId: judge.id,
      },
    });

    await this.updateLeaderboardCache(data.branchId);
    await this.broadcastScoreUpdate(data.branchId, score);

    return score;
  },

  async updateScore(
    id: string,
    data: Partial<{
      score: number;
      notes: string;
    }>,
    judge: JwtPayload
  ) {
    const score = await prisma.score.findUnique({ where: { id } });

    if (!score) {
      throw new NotFoundError("Score not found");
    }

    const updated = await prisma.score.update({ where: { id }, data });

    await this.updateLeaderboardCache(score.branchId);
    await this.broadcastScoreUpdate(score.branchId, updated);

    return updated;
  },

  async getScoresByBranch(branchId: string) {
    return prisma.score.findMany({
      where: { branchId },
      orderBy: { createdAt: "desc" },
    });
  },

  private async updateLeaderboardCache(branchId: string) {
    const scores = await prisma.score.findMany({ where: { branchId } });

    const leaderboard = scores.reduce(
      (acc, score) => {
        const key = score.athleteId;
        if (!acc[key]) {
          acc[key] = 0;
        }
        acc[key] += score.score;
        return acc;
      },
      {} as Record<string, number>
    );

    const cacheKey = `leaderboard:${branchId}`;
    await redis.del(cacheKey);

    for (const [athleteId, totalScore] of Object.entries(leaderboard)) {
      await redis.zadd(cacheKey, totalScore, athleteId);
    }
  },

  private async broadcastScoreUpdate(branchId: string, score: any) {
    const channel = `score:${branchId}`;
    await redis.publish(
      channel,
      JSON.stringify({
        type: "score_updated",
        data: score,
        timestamp: new Date().toISOString(),
      })
    );
  },
};
