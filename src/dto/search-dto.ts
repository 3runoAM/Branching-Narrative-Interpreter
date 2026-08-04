export class SearchDTO {
    searchTerm: string;
    pageNumber: number;
    limit: number;

    constructor(searchTerm: string = '', pageNumber: number = 1, limit: number = 10) {
        this.searchTerm = searchTerm;
        this.pageNumber = pageNumber;
        this.limit = limit;
    }
}
