import { RequirementDTO } from './requirement-dto';
import { maxLength, notEmpty, prop, propArray, required } from '@rxweb/reactive-form-validators';
import { FORM_MESSAGES } from '../utils/formMessages';

export class ChoiceDTO {
  @prop()
  @required({message: FORM_MESSAGES.destinationTitle.required})
  @notEmpty({message: FORM_MESSAGES.destinationTitle.notEmpty})
  @maxLength({ value: 40, message: FORM_MESSAGES.destinationTitle.maxLength })
  destinationTitle: string;

  @prop()
  @required({message: FORM_MESSAGES.destinationDescription.required})
  @notEmpty({message: FORM_MESSAGES.destinationDescription.notEmpty})
  @maxLength({ value: 80, message: FORM_MESSAGES.destinationDescription.maxLength })
  description: string;

  @propArray(RequirementDTO, { createBlank: true, allowMaxIndex: 1 })
  requirements: RequirementDTO[] = [];
}
