export class PageableResultDTO<T> {
    data: T[] = [];

    elementCount: number = 0;

    pageCount: number = 0;

    currentPage: number = 1;

    pageSize: number = 10;
}
