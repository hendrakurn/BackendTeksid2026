export type Role = "ADMIN" | "JUDGE" | "VIEWER";

export interface JwtPayload {
  id: string;
  email: string;
  role: Role;
}

export interface PaginationMeta {
  total: number;
  page: number;
  pageSize: number;
  totalPages: number;
}

export interface PaginationParams {
  page?: number;
  pageSize?: number;
}

export type BranchType = "OLAHRAGA" | "SENI";
