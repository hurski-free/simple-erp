import { IsOptional, IsInt, Min, Max, IsString } from 'class-validator';

export class PaginationQuery {
  @IsOptional()
  @IsInt()
  @Min(1)
  @Max(100)
  limit: number;

  @IsOptional()
  @IsInt()
  @Min(0)
  page: number;

  @IsOptional()
  @IsString()
  search?: string;

  @IsOptional()
  @IsString()
  sort?: string;

  @IsOptional()
  @IsString()
  sortOrder?: 'asc' | 'desc';
}
