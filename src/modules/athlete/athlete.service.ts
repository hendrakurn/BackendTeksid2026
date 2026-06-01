import { prisma } from "@/config/database";
import { NotFoundError } from "@/common/errors";
import { parsePagination, buildMeta } from "@/common/pagination";
import { PaginationParams } from "@/types";

export const athleteService = {
  async getAll(params?: PaginationParams) {
    const { skip, pageSize, page } = parsePagination(params);

    const [athletes, total] = await Promise.all([
      prisma.athlete.findMany({
        skip,
        take: pageSize,
        orderBy: { createdAt: "desc" },
      }),
      prisma.athlete.count(),
    ]);

    return {
      athletes,
      meta: buildMeta(total, page, pageSize),
    };
  },

  async getById(id: string) {
    const athlete = await prisma.athlete.findUnique({ where: { id } });

    if (!athlete) {
      throw new NotFoundError("Athlete not found");
    }

    return athlete;
  },

  async create(data: {
    name: string;
    number: number;
    branchId: string;
  }) {
    return prisma.athlete.create({ data });
  },

  async update(
    id: string,
    data: Partial<{
      name: string;
      number: number;
      branchId: string;
    }>
  ) {
    const athlete = await this.getById(id);
    return prisma.athlete.update({ where: { id }, data });
  },

  async delete(id: string) {
    await this.getById(id);
    return prisma.athlete.delete({ where: { id } });
  },
};
