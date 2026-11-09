import { numeric, NumericValueType, prop, required } from '@rxweb/reactive-form-validators';
import { FORM_MESSAGES } from '../../utils/formMessages';

export class AttributeDTO {
    @prop()
    attributeId: string;
    @prop()
    @required({ message: FORM_MESSAGES.name.required })
    name: string;
    @prop()
    description: string;
    @prop()
    @numeric({
        acceptValue: NumericValueType.PositiveNumber,
        allowDecimal: false,
        message: FORM_MESSAGES.maxValue.numeric,
    })
    maxValue: number;
    @prop()
    prefix: string;
    @prop()
    @required({ message: FORM_MESSAGES.storyId.required })
    storyId: string;
}
