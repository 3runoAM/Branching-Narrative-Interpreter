export class OrphanChoicesByStorySearchDTO {
    storyId: string;
    searchNumber: number;
    pageNumber: number;
    limit: number;

    constructor(storyId: string, pageNumber: number = 1, limit: number = 10, searchNumber: number = 0) {
        this.storyId = storyId;
        this.pageNumber = pageNumber;
        this.limit = limit;
        this.searchNumber = searchNumber;
    }
}
