import { RequirementType } from "../enum/requirement-type"
import { notEmpty, oneOf, prop, required, unique } from '@rxweb/reactive-form-validators';
import { FORM_MESSAGES } from '../utils/formMessages';

export class RequirementDTO {

  @prop()
  @required({message: FORM_MESSAGES.requirementType.required})
  @oneOf({ matchValues: Object.values(RequirementType), message: FORM_MESSAGES.requirementType.oneOf })
  type: RequirementType = RequirementType.HAS_ITEM;

  @prop()
  @notEmpty({message: FORM_MESSAGES.requirementRef.notEmpty})
  @required({message: FORM_MESSAGES.requirementRef.required})
  requirementRef: string;
}
