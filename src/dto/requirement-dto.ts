import { RequirementType } from "../enum/requirement-type"
import { notEmpty, oneOf, prop, required, unique } from '@rxweb/reactive-form-validators';
import { FORM_MESSAGES } from '../utils/formMessages';
import { PARAGRAPH_TYPE_VALUES, REQUIREMENT_TYPE_VALUES } from '../utils/enumUtils';

export class RequirementDTO {
    @prop()
    @required({ message: FORM_MESSAGES.requirementType.required })
    @oneOf({ matchValues: REQUIREMENT_TYPE_VALUES, message: FORM_MESSAGES.requirementType.oneOf })
    type: RequirementType = RequirementType.HAS_ITEM;

    @prop()
    @notEmpty({ message: FORM_MESSAGES.requirementRef.notEmpty })
    @required({ message: FORM_MESSAGES.requirementRef.required })
    requirementRef: string;
}
