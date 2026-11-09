import { UUID } from 'node:crypto';

export class StoryDashboardDTO {
    id: UUID;
    title: string;
    plot: string;
    paragraphCount: number;
    orphanChoicesCount: number;
    itemCount: number;
    attributeCount: number;
    enemyCount: number;
}
