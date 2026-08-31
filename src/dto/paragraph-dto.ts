import { Type } from '../enum/type';
import { ChoiceDTO } from './choice-dto';
import {
    maxLength,
    notEmpty,
    oneOf,
    prop,
    propArray,
    required,
} from '@rxweb/reactive-form-validators';
import { PARAGRAPH_TYPE_VALUES, PARAGRAPH_TYPES } from '../utils/enumUtils';
import { FORM_MESSAGES } from '../utils/formMessages';

export class ParagraphDTO {
    @prop()
    @required({ message: FORM_MESSAGES.storyId.required })
    storyId: string;

    @prop()
    @required({ message: FORM_MESSAGES.paragraphNumber.required })
    @notEmpty({ message: FORM_MESSAGES.paragraphNumber.notEmpty })
    paragraphNumber: number;

    @prop()
    @required({ message: FORM_MESSAGES.description.required })
    @notEmpty({ message: FORM_MESSAGES.description.notEmpty })
    @maxLength({ value: 2000, message: FORM_MESSAGES.description.maxLength })
    description: string;

    @prop()
    @required({ message: FORM_MESSAGES.paragraphType.required })
    @oneOf({ matchValues: PARAGRAPH_TYPE_VALUES, message: FORM_MESSAGES.paragraphType.oneOf })
    type: Type = Type.STORY;

    @propArray(ChoiceDTO, { createBlank: true, allowMaxIndex: 3 })
    choices: ChoiceDTO[];
}
