import { OperationChoiceRequirement } from "../enum/operation-choice-requirement"
import {
    notEmpty,
    numeric,
    NumericValueType,
    oneOf,
    prop,
    required,
} from '@rxweb/reactive-form-validators';
import { FORM_MESSAGES } from '../utils/formMessages';
import { REQUIREMENT_TYPE_VALUES } from '../utils/enumUtils';

export class RequirementDTO {
    @prop()
    @required({ message: FORM_MESSAGES.requirementType.required })
    @oneOf({ matchValues: REQUIREMENT_TYPE_VALUES, message: FORM_MESSAGES.requirementType.oneOf })
    operationChoiceRequirement: OperationChoiceRequirement = OperationChoiceRequirement.EQUAL;

    @prop()
    @notEmpty({ message: FORM_MESSAGES.requirementRef.notEmpty })
    @required({ message: FORM_MESSAGES.requirementRef.required })
    itemId: string;

    @prop()
    @required({ message: FORM_MESSAGES.quantityNeeded.required })
    @numeric({ acceptValue: NumericValueType.PositiveNumber, allowDecimal: false })
    quantityNeeded: number = 1;
}
