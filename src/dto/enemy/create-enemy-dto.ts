import { prop, required } from '@rxweb/reactive-form-validators';

export class CreateEnemyDTO {
    @prop()
    id: string;
    @prop()
    @required()
    name: string;
    @prop()
    description: string;
    @prop()
    tagGroup: string;
    @prop()
    @required()
    storyId: string;
    @prop()
    attributes: string[];
}
