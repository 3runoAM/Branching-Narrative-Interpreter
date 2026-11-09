import { OperationChoiceRequirement } from "../../enum/operation-choice-requirement"
import {
    notEmpty,
    numeric,
    NumericValueType,
    oneOf,
    prop,
    required,
} from '@rxweb/reactive-form-validators';
import { FORM_MESSAGES } from '../../utils/formMessages';
import { OPERATION_REQUIREMENT } from '../../utils/enumUtils';
import { RequirementType } from '../../enum/requirement-type';

export class RequirementDTO {
    @prop()
    itemId: string;

    @prop()
    attributeId: string;

    @prop()
    @required({ message: FORM_MESSAGES.requirementType.required })
    @prop()
    requirementType: RequirementType = RequirementType.HAS_ITEM;

    @required({ message: FORM_MESSAGES.operationChoiceRequirement.required })
    @oneOf({
        matchValues: OPERATION_REQUIREMENT,
        message: FORM_MESSAGES.operationChoiceRequirement.oneOf,
    })
    operationChoiceRequirement: OperationChoiceRequirement = OperationChoiceRequirement.EQUAL;

    @prop()
    @required({ message: FORM_MESSAGES.quantityNeeded.required })
    @numeric({ acceptValue: NumericValueType.PositiveNumber, allowDecimal: false })
    quantityNeeded: number = 1;
}
