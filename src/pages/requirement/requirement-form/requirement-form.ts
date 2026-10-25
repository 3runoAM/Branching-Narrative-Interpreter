import { Component, EventEmitter, Input, Output, signal } from '@angular/core';
import { ReactiveFormsModule } from '@angular/forms';
import { RxFormBuilder, RxFormGroup } from '@rxweb/reactive-form-validators';
import { OPERATION_CHOICE_REQUIREMENT } from '../../../utils/enumUtils';
import { InputText } from 'primeng/inputtext';
import { Select } from 'primeng/select';
import { ButtonDirective } from 'primeng/button';
import { Fluid } from 'primeng/fluid';
import { ItemService } from '../../../service/item.service';
import { MinimalSelectItemDTO } from '../../../dto/minimal-select-item-dto';
import { InputNumber } from 'primeng/inputnumber';

@Component({
    selector: 'app-requirement-form',
    standalone: true,
    templateUrl: 'requirement-form.html',
    imports: [ReactiveFormsModule, InputText, Select, ButtonDirective, Fluid, InputNumber],
    providers: [RxFormBuilder],
})
export class RequirementFormComponent {
    @Input()
    requirementForm: RxFormGroup;

    @Input()
    index: number;

    @Output()
    removeRequirementEvent: EventEmitter<void> = new EventEmitter();

    requirementTypes = OPERATION_CHOICE_REQUIREMENT;

    @Input()
    minimalItemsSelectOptions: MinimalSelectItemDTO[];

    constructor(private formBuilder: RxFormBuilder) {}

    removeRequirement() {
        this.removeRequirementEvent.emit();
    }
}
