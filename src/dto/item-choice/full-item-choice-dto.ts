import { prop } from '@rxweb/reactive-form-validators';

import { ItemDTO } from './item-dto';

export class FullItemChoiceDTO {
    @prop()
    item: ItemDTO;

    @prop()
    quantityGiven: number;
}
