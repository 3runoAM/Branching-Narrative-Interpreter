import { OperationChoiceRequirement } from "../enum/operation-choice-requirement"
import { notEmpty, oneOf, prop, required, unique } from '@rxweb/reactive-form-validators';
import { FORM_MESSAGES } from '../utils/formMessages';
import { REQUIREMENT_TYPE_VALUES } from '../utils/enumUtils';
import { ItemDTO } from './item-dto';

export class FullRequirementDTO {
    @prop()
    @required({ message: FORM_MESSAGES.requirementType.required })
    @oneOf({ matchValues: REQUIREMENT_TYPE_VALUES, message: FORM_MESSAGES.requirementType.oneOf })
    operationChoiceRequirement: OperationChoiceRequirement = OperationChoiceRequirement.EQUAL;

    @prop()
    @notEmpty({ message: FORM_MESSAGES.requirementRef.notEmpty })
    @required({ message: FORM_MESSAGES.requirementRef.required })
    item: ItemDTO;

    @prop()
    @required({ message: FORM_MESSAGES.quantityNeeded.required })
    quantityNeeded: number = 0;
}
