export class ParagraphByEnemyIdSearchDTO {
    enemyId: string;
    searchTerm: string;
    pageNumber: number;
    limit: number;

    constructor(
        enemyId: string,
        searchTerm: string = '',
        pageNumber: number = 1,
        limit: number = 10,
    ) {
        this.enemyId = enemyId;
        this.searchTerm = searchTerm;
        this.pageNumber = pageNumber;
        this.limit = limit;
    }
}
