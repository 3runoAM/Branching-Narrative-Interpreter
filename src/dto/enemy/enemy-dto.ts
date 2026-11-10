import { AttributeDTO } from '../attribute/attribute-dto';
import { prop, propArray, required } from '@rxweb/reactive-form-validators';

export class EnemyDTO {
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
    @propArray(AttributeDTO)
    attributes: AttributeDTO[];
}
