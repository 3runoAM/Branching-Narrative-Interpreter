import { Type } from '../../enum/type';
import {
    prop,
    propArray,
} from '@rxweb/reactive-form-validators';
import { FullChoiceDTO } from '../choice/full-choice-dto';
import { EnemyDTO } from '../enemy/enemy-dto';

export class FullParagraphDTO {
    @prop()
    storyId: string;

    @prop()
    paragraphNumber: number;

    @prop()
    description: string;

    @prop()
    type: Type = Type.STORY;

    @propArray(FullChoiceDTO, { createBlank: true, allowMaxIndex: 3 })
    choices: FullChoiceDTO[];

    @propArray(EnemyDTO, { createBlank: true, allowMaxIndex: 1 })
    enemiesIds: EnemyDTO[];
}
