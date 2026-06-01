import { prisma } from "@/config/database";
import { NotFoundError } from "@/common/errors";
import { parsePagination, buildMeta } from "@/common/pagination";
import { PaginationParams, BranchType } from "@/types";

export const branchService = {
  async getAll(params?: PaginationParams) {
    const { skip, pageSize, page } = parsePagination(params);

    const [branches, total] = await Promise.all([
      prisma.branch.findMany({
        skip,
        take: pageSize,
        orderBy: { createdAt: "desc" },
      }),
      prisma.branch.count(),
    ]);

    return {
      branches,
      meta: buildMeta(total, page, pageSize),
    };
  },

  async getById(id: string) {
    const branch = await prisma.branch.findUnique({ where: { id } });

    if (!branch) {
      throw new NotFoundError("Branch not found");
    }

    return branch;
  },

  async create(data: {
    name: string;
    type: BranchType;
    description?: string;
  }) {
    return prisma.branch.create({ data });
  },

  async update(
    id: string,
    data: Partial<{
      name: string;
      type: BranchType;
      description: string;
    }>
  ) {
    await this.getById(id);
    return prisma.branch.update({ where: { id }, data });
  },

  async delete(id: string) {
    await this.getById(id);
    return prisma.branch.delete({ where: { id } });
  },
};
