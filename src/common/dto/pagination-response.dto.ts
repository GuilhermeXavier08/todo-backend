
// Caminho do Arquivo: src/common/dto/pagination-response.dto.
export class PaginationResponseDto<T> {
  data: T[];

 
  total: number;

  page: number;

  
  limit: number;

  totalPages: number;
}