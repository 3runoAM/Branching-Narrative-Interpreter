export class OrphanChoicesByStorySearchDTO {
    storyId: string;
    pageNumber: number;
    limit: number;

    constructor(storyId: string, pageNumber: number = 1, limit: number = 10) {
        this.storyId = storyId;
        this.pageNumber = pageNumber;
        this.limit = limit;
    }
}
