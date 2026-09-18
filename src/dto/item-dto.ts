import { UUID } from 'node:crypto';

export class ItemDTO {
    storyId: UUID;
    name: string;
    description: string;
    prefix: string;
    decimalPlaces: number;
    tagGroup: string;
}
