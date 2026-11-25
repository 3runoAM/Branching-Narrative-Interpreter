export class ParagraphByAttributeIdSearchDTO {
    attributeId: string;
    searchTerm: string;
    pageNumber: number;
    limit: number;

    constructor(
        attributeId: string,
        searchTerm: string = '',
        pageNumber: number = 1,
        limit: number = 10,
    ) {
        this.attributeId = attributeId;
        this.searchTerm = searchTerm;
        this.pageNumber = pageNumber;
        this.limit = limit;
    }
}
