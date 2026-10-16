import { prop, required, maxLength, numeric, NumericValueType } from '@rxweb/reactive-form-validators';
import { UUID } from 'node:crypto';
import { FORM_MESSAGES } from '../utils/formMessages';

export class ItemDTO {
    @prop()
    storyId: UUID;
    @prop()
    itemId: UUID;
    @prop()
    @required({ message: FORM_MESSAGES.name.required })
    @maxLength({ value: 80, message: FORM_MESSAGES.name.maxLength })
    name: string;
    @prop()
    @maxLength({ value: 200, message: FORM_MESSAGES.item.description.maxLength })
    description: string;
    @prop()
    @maxLength({ value: 10, message: FORM_MESSAGES.prefix.maxLength })
    prefix: string;
    @prop()
    @required({ message: FORM_MESSAGES.decimalPlaces.required })
    @numeric({
        acceptValue: NumericValueType.PositiveNumber,
        allowDecimal: false,
        message: FORM_MESSAGES.quantityGiven.numeric,
    })
    decimalPlaces: number;
    @prop()
    @maxLength({ value: 10, message: FORM_MESSAGES.tagGroup.maxLength })
    tagGroup: string;
}
