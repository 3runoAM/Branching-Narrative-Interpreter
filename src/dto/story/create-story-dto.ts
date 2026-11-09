import { maxLength, notEmpty, prop, required } from '@rxweb/reactive-form-validators';
import { FORM_MESSAGES } from '../../utils/formMessages';

export class CreateStoryDTO {
    @prop()
    @required({ message: FORM_MESSAGES.title.required })
    @notEmpty({ message: FORM_MESSAGES.title.notEmpty })
    @maxLength({ value: 100, message: FORM_MESSAGES.title.maxLength })
    title: string = '';

    @prop()
    @required({ message: FORM_MESSAGES.plot.required })
    @notEmpty({ message: FORM_MESSAGES.plot.notEmpty })
    @maxLength({ value: 10000, message: FORM_MESSAGES.plot.maxLength })
    plot: string = '';
}
