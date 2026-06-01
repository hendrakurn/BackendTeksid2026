import { branchService } from "./branch.service";
import { success, paginated } from "@/common/response";
import { PaginationParams, BranchType } from "@/types";

export const branchController = {
  async getAll(query?: PaginationParams) {
    const { branches, meta } = await branchService.getAll(query);
    return paginated("Branches retrieved", branches, meta);
  },

  async getById(id: string) {
    const branch = await branchService.getById(id);
    return success("Branch retrieved", branch);
  },

  async create(body: {
    name: string;
    type: BranchType;
    description?: string;
  }) {
    const branch = await branchService.create(body);
    return success("Branch created", branch);
  },

  async update(
    id: string,
    body: Partial<{
      name: string;
      type: BranchType;
      description: string;
    }>
  ) {
    const branch = await branchService.update(id, body);
    return success("Branch updated", branch);
  },

  async delete(id: string) {
    await branchService.delete(id);
    return success("Branch deleted");
  },
};
