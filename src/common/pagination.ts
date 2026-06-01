import { PaginationParams, PaginationMeta } from "@/types";

const DEFAULT_PAGE = 1;
const DEFAULT_PAGE_SIZE = 10;
const MAX_PAGE_SIZE = 100;

export const parsePagination = (params?: PaginationParams) => {
  const page = Math.max(1, params?.page || DEFAULT_PAGE);
  let pageSize = params?.pageSize || DEFAULT_PAGE_SIZE;

  if (pageSize > MAX_PAGE_SIZE) {
    pageSize = MAX_PAGE_SIZE;
  }
  if (pageSize < 1) {
    pageSize = DEFAULT_PAGE_SIZE;
  }

  return {
    page,
    pageSize,
    skip: (page - 1) * pageSize,
  };
};

export const buildMeta = (
  total: number,
  page: number,
  pageSize: number
): PaginationMeta => {
  const totalPages = Math.ceil(total / pageSize);
  return {
    total,
    page,
    pageSize,
    totalPages,
  };
};
