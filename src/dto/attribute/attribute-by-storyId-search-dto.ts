export class AttributeByStoryIdSearchDTO {
    storyId: string;
    searchTerm: string;
    pageNumber: number;
    limit: number;

    constructor(storyId: string, searchTerm: string = '', pageNumber: number = 1, limit: number = 10) {
        this.storyId = storyId;
        this.searchTerm = searchTerm;
        this.pageNumber = pageNumber;
        this.limit = limit;
    }
}
