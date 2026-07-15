import { Type } from './Type';
import { RequirementType } from './requirement-type';

//TYPE-ENUM-------------------------------------------------------------------------------------------------------------
export const TYPE_LABELS: Record<Type, string> = {
  [Type.STORY]: "STORY",
  [Type.BATTLE]: "BATTLE",
  [Type.TEST]: "TEST",
  [Type.NO_RETURN]: "NO_RETURN",
}

export const PARAGRAPH_TYPES = Object.values(Type)
  .filter((type): type is Type => typeof type === 'number')
  .map((type) => TYPE_LABELS[type]);

//REQUIREMENT-ENUM------------------------------------------------------------------------------------------------------

export const REQUIREMENTS_LABELS: Record<RequirementType, string> = {
  [RequirementType.HAS_ITEM]: 'HAS_ITEM',
}

export const REQUIREMENT_TYPES = Object.values(RequirementType)
  .filter((requirementType): requirementType is RequirementType => typeof requirementType === 'number')
  .map((type) => REQUIREMENTS_LABELS[type]);
