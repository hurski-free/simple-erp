export interface IPaginationQuery {
  page: number;
  rowsPerPage: number;
  search?: string;
  orderBy?: string;
  descending?: boolean;
}

export interface IPaginatedResponse<T> {
  rows: T[];
  total: number;
}