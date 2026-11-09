import { maxLength, notEmpty, prop, propArray, required } from '@rxweb/reactive-form-validators';
import { FORM_MESSAGES } from '../../utils/formMessages';
import { FullRequirementDTO } from '../attribute/full-requirement-dto';
import { FullItemChoiceDTO } from '../item-choice/full-item-choice-dto';

export class FullChoiceDTO {
    @prop()
    destinationNumber: number;

    @prop()
    description: string;

    @propArray(FullRequirementDTO, { createBlank: true, allowMaxIndex: 1 })
    requirements: FullRequirementDTO[] = [];

    @propArray(FullItemChoiceDTO, { createBlank: true, allowMaxIndex: 1 })
    itemChoices: FullItemChoiceDTO[] = [];
}
