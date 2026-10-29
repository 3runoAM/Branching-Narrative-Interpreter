import { Type } from '../enum/type';
import { OperationChoiceRequirement } from '../enum/operation-choice-requirement';
import { RequirementType } from '../enum/requirement-type';

export interface EnumOption<T> {
    label: string;
    value: T;
}

export const PARAGRAPH_TYPES: EnumOption<Type>[] = [
    { label: 'STORY', value: Type.STORY },
    { label: 'BATTLE', value: Type.BATTLE },
    { label: 'TEST', value: Type.TEST },
    { label: 'NO RETURN', value: Type.NO_RETURN },
];

export const PARAGRAPH_TYPE_VALUES = Object.values(Type);

export const OPERATION_CHOICE_REQUIREMENT: EnumOption<OperationChoiceRequirement>[] = [
    { label: 'EQUAL', value: OperationChoiceRequirement.EQUAL },
    { label: 'GREATER THAN', value: OperationChoiceRequirement.GREATER_THAN },
    { label: 'LESS THAN', value: OperationChoiceRequirement.LESS_THAN },
];

export const OPERATION_REQUIREMENT = Object.values(OperationChoiceRequirement);

export const REQUIREMENT_TYPES: EnumOption<RequirementType>[] = [
    { label: 'HAS ITEM', value: RequirementType.HAS_ITEM },
    { label: 'HAS ATTRIBUTE', value: RequirementType.HAS_ATTRIBUTE },
];

export const REQUIREMENT_TYPE_VALUES = Object.values(RequirementType);
