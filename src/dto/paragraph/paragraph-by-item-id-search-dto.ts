export class ParagraphByItemIdSearchDTO {
    itemId: string;
    searchTerm: string;
    pageNumber: number;
    limit: number;

    constructor(
        itemId: string,
        searchTerm: string = '',
        pageNumber: number = 1,
        limit: number = 10,
    ) {
        this.itemId = itemId;
        this.searchTerm = searchTerm;
        this.pageNumber = pageNumber;
        this.limit = limit;
    }
}
