import { maxLength, notEmpty, prop, propArray, required } from '@rxweb/reactive-form-validators';
import { FORM_MESSAGES } from '../utils/formMessages';
import { FullRequirementDTO } from './full-requirement-dto';

export class FullChoiceDTO {
  @prop()
  @required({message: FORM_MESSAGES.destinationNumber.required})
  @notEmpty({message: FORM_MESSAGES.destinationNumber.notEmpty})
  destinationNumber: number;

  @prop()
  @required({message: FORM_MESSAGES.destinationDescription.required})
  @notEmpty({message: FORM_MESSAGES.destinationDescription.notEmpty})
  @maxLength({ value: 80, message: FORM_MESSAGES.destinationDescription.maxLength })
  description: string;

  @propArray(FullRequirementDTO, { createBlank: true, allowMaxIndex: 1 })
  requirements: FullRequirementDTO[] = [];
}
