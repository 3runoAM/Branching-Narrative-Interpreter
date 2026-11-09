import { Component, EventEmitter, Input, Output, signal } from '@angular/core';
import { ReactiveFormsModule } from '@angular/forms';
import { RxFormBuilder, RxFormGroup } from '@rxweb/reactive-form-validators';
import { OPERATION_CHOICE_REQUIREMENT, REQUIREMENT_TYPES } from '../../../utils/enumUtils';
import { InputText } from 'primeng/inputtext';
import { Select } from 'primeng/select';
import { ButtonDirective } from 'primeng/button';
import { Fluid } from 'primeng/fluid';
import { MinimalSelectItemDTO } from '../../../dto/item/minimal-select-item-dto';
import { InputNumber } from 'primeng/inputnumber';
import { MinimalAttributeSelectDTO } from '../../../dto/attribute/minimal-attribute-select-dto';
import { RequirementType } from '../../../enum/requirement-type';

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

    operationRequired = OPERATION_CHOICE_REQUIREMENT;

    requirementType = REQUIREMENT_TYPES;

    @Input()
    minimalItemsSelectOptions: MinimalSelectItemDTO[];

    @Input()
    minimalAttributesSelectOptions: MinimalAttributeSelectDTO[];

    constructor(private formBuilder: RxFormBuilder) {}

    removeRequirement() {
        this.removeRequirementEvent.emit();
    }

    protected readonly REQUIREMENT_TYPES = REQUIREMENT_TYPES;
    protected readonly RequirementType = RequirementType;
}
