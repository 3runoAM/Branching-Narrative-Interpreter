import { Type } from '../enum/type';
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

export const REQUIREMENT_TYPES: EnumOption<RequirementType>[] = [
    { label: 'HAS ITEM', value: RequirementType.HAS_ITEM },
];

export const REQUIREMENT_TYPE_VALUES = Object.values(RequirementType);
