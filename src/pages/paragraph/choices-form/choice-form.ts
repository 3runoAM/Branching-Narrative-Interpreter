import { Component, EventEmitter, Input, Output } from '@angular/core';
import { RxFormArray, RxFormBuilder, RxFormGroup } from '@rxweb/reactive-form-validators';
import { ReactiveFormsModule } from '@angular/forms';
import { REQUIREMENT_TYPES } from '../../../../utils/enumUtils';
import { RequirementDTO } from '../../../../dto/requirement-dto';
import { RequirementFormComponent } from '../requirement-form/requirement-form';
import { AsRxFormGroup } from '../../../../pipes/asRxFormGroup';
import { InputText } from 'primeng/inputtext';
import { Textarea } from 'primeng/textarea';
import { ButtonDirective } from 'primeng/button';

@Component({
    templateUrl: './choice-form.html',
    standalone: true,
    selector: 'app-choice-form',
    imports: [
        ReactiveFormsModule,
        RequirementFormComponent,
        AsRxFormGroup,
        InputText,
        Textarea,
        ButtonDirective,
    ],
    providers: [RxFormBuilder],
})
export class ChoiceFormComponent {
    @Input()
    choiceForm: RxFormGroup;

    @Input()
    canAdd: boolean;

    @Input()
    canRemove: boolean;

    @Output()
    removeChoiceEvent = new EventEmitter<void>();

    constructor(private formBuilder: RxFormBuilder) {}

    removeChoice() {
        this.removeChoiceEvent.emit();
    }

    //REQUIREMENT-METHODS-----------------------------------------------------------------------------
    get requirements(): RxFormArray {
        return this.choiceForm.get('requirements') as RxFormArray;
    }

    canAddRequirements() {
        return this.requirements.length < 2;
    }

    addRequirements() {
        if (this.canAddRequirements()) {
            const requirements = this.choiceForm.get('requirements') as RxFormArray;
            requirements.push(this.formBuilder.group(new RequirementDTO()));
        }
    }

    removeRequirements(requirementIndex: number) {
        const requirements = this.choiceForm.get('requirements') as RxFormArray;
        requirements.removeAt(requirementIndex);
    }
}
