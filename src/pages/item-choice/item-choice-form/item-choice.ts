import { Component, EventEmitter, Input, Output } from '@angular/core';
import { ReactiveFormsModule } from '@angular/forms';
import { RequirementFormComponent } from '../../requirement/requirement-form/requirement-form';
import { AsRxFormGroup } from '../../../pipes/asRxFormGroup';
import { InputText } from 'primeng/inputtext';
import { Textarea } from 'primeng/textarea';
import { ButtonDirective } from 'primeng/button';
import { RxFormBuilder, RxFormGroup } from '@rxweb/reactive-form-validators';
import { MinimalSelectItemDTO } from '../../../dto/item/minimal-select-item-dto';
import { Fluid } from 'primeng/fluid';
import { Select } from 'primeng/select';
import { InputNumber } from 'primeng/inputnumber';

@Component({
    selector: 'app-item-choice-form',
    standalone: true,
    templateUrl: './item-choice-form.html',
    imports: [
        ReactiveFormsModule,
        RequirementFormComponent,
        AsRxFormGroup,
        InputText,
        Textarea,
        ButtonDirective,
        Fluid,
        Select,
        InputNumber,
    ],
    providers: [RxFormBuilder],
})
export class ItemChoiceForm {
    @Input()
    itemChoiceForm: RxFormGroup;

    @Input()
    index: number;

    @Output()
    removeItemChoiceEvent: EventEmitter<void> = new EventEmitter();

    @Input()
    minimalItemsSelectOptions: MinimalSelectItemDTO[];

    constructor(private formBuilder: RxFormBuilder) {}

    removeItemChoices() {
        this.removeItemChoiceEvent.emit();
    }
}
