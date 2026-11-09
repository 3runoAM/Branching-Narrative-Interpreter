import { OperationChoiceRequirement } from "../../enum/operation-choice-requirement"
import { prop } from '@rxweb/reactive-form-validators';
import { ItemDTO } from '../item/item-dto';
import { AttributeDTO } from './attribute-dto';
import { RequirementType } from '../../enum/requirement-type';

export class FullRequirementDTO {
    @prop()
    item: ItemDTO;

    @prop()
    attribute: AttributeDTO;

    @prop()
    requirementType: RequirementType;

    @prop()
    operationChoiceRequirement: OperationChoiceRequirement;

    @prop()
    quantityNeeded: number;
}
