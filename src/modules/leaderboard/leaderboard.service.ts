import redis from "@/config/redis";
import { prisma } from "@/config/database";

export const leaderboardService = {
  async getByBranch(branchId: string, limit: number = 50) {
    const cacheKey = `leaderboard:${branchId}`;
    const cached = await redis.zrevrange(cacheKey, 0, limit - 1, "WITHSCORES");

    const entries = [];
    for (let i = 0; i < cached.length; i += 2) {
      entries.push({
        rank: (i / 2) + 1,
        athleteId: cached[i],
        score: parseFloat(cached[i + 1]),
      });
    }

    return {
      branchId,
      entries,
      updatedAt: new Date().toISOString(),
    };
  },

  async getOverall(limit: number = 50) {
    const scores = await prisma.score.groupBy({
      by: ["athleteId"],
      _sum: { score: true },
      orderBy: {
        _sum: {
          score: "desc",
        },
      },
      take: limit,
    });

    const entries = scores.map((item, index) => ({
      rank: index + 1,
      athleteId: item.athleteId,
      score: item._sum.score || 0,
    }));

    return {
      branchId: "overall",
      entries,
      updatedAt: new Date().toISOString(),
    };
  },
};
