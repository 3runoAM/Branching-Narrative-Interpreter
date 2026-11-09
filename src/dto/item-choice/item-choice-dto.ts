import {
    notEmpty,
    numeric,
    NumericValueType,
    prop,
    required,
} from '@rxweb/reactive-form-validators';
import { FORM_MESSAGES } from '../../utils/formMessages';

export class ItemChoiceDTO {
    @prop()
    @notEmpty({message: FORM_MESSAGES.itemChoices.notEmpty})
    @required({message: FORM_MESSAGES.itemChoices.required})
    itemId: string;

    @prop()
    @required({message: FORM_MESSAGES.quantityGiven.required})
    @notEmpty({message: FORM_MESSAGES.quantityGiven.notEmpty})
    @numeric({ acceptValue: NumericValueType.PositiveNumber, allowDecimal: false, message: FORM_MESSAGES.quantityGiven.numeric })
    quantityGiven: number = 1;
}
