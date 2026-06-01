import { athleteService } from "./athlete.service";
import { success, paginated } from "@/common/response";
import { PaginationParams } from "@/types";

export const athleteController = {
  async getAll(query?: PaginationParams) {
    const { athletes, meta } = await athleteService.getAll(query);
    return paginated("Athletes retrieved", athletes, meta);
  },

  async getById(id: string) {
    const athlete = await athleteService.getById(id);
    return success("Athlete retrieved", athlete);
  },

  async create(body: { name: string; number: number; branchId: string }) {
    const athlete = await athleteService.create(body);
    return success("Athlete created", athlete);
  },

  async update(
    id: string,
    body: Partial<{ name: string; number: number; branchId: string }>
  ) {
    const athlete = await athleteService.update(id, body);
    return success("Athlete updated", athlete);
  },

  async delete(id: string) {
    await athleteService.delete(id);
    return success("Athlete deleted");
  },
};
