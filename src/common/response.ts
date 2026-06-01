import { PaginationMeta } from "@/types";

export interface ApiResponse<T = any> {
  success: boolean;
  message: string;
  data: T | null;
  meta?: PaginationMeta;
}

export const success = <T = any>(
  message: string = "Success",
  data: T | null = null,
  meta?: PaginationMeta
): ApiResponse<T> => ({
  success: true,
  message,
  data,
  meta,
});

export const error = (
  message: string = "Error",
  data: any = null,
  meta?: PaginationMeta
): ApiResponse => ({
  success: false,
  message,
  data,
  meta,
});

export const paginated = <T = any>(
  message: string = "Success",
  data: T[],
  meta: PaginationMeta
): ApiResponse<T[]> => ({
  success: true,
  message,
  data,
  meta,
});
