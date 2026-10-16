import { OperationChoiceRequirement } from "../enum/operation-choice-requirement"
import { prop } from '@rxweb/reactive-form-validators';
import { ItemDTO } from './item-dto';

export class FullRequirementDTO {
    @prop()
    operationChoiceRequirement: OperationChoiceRequirement = OperationChoiceRequirement.EQUAL;

    @prop()
    item: ItemDTO;

    @prop()
    quantityNeeded: number;
}
