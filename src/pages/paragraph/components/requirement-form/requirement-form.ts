import { Component, EventEmitter, Input, Output } from '@angular/core';
import { ReactiveFormsModule } from '@angular/forms';
import { RxFormBuilder, RxFormGroup } from '@rxweb/reactive-form-validators';
import { REQUIREMENT_TYPES } from '../../../../utils/enumUtils';
import { InputText } from 'primeng/inputtext';
import { Select } from 'primeng/select';
import { ButtonDirective } from 'primeng/button';
import { Fluid } from 'primeng/fluid';

@Component({
    selector: 'app-requirement-form',
    standalone: true,
    templateUrl: 'requirement-form.html',
    imports: [ReactiveFormsModule, InputText, Select, ButtonDirective, Fluid],
    providers: [RxFormBuilder],
})
export class RequirementFormComponent {
    @Input()
    requirementForm: RxFormGroup;

    @Output()
    removeRequirementEvent: EventEmitter<void> = new EventEmitter();

    requirementTypes = REQUIREMENT_TYPES;

    constructor(private formBuilder: RxFormBuilder) {}

    removeRequirement() {
        this.removeRequirementEvent.emit();
    }
}
