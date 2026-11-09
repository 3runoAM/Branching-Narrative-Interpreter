import { UUID } from 'node:crypto';

export class UpdateStoryDTO {
    id: string;
    title: string;
    plot: string;
}
