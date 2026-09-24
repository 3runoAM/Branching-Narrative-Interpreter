import { Component, EventEmitter, Input, OnInit, Output, signal } from '@angular/core';
import { RxFormArray, RxFormBuilder, RxFormGroup } from '@rxweb/reactive-form-validators';
import { ReactiveFormsModule } from '@angular/forms';
import { RequirementDTO } from '../../../dto/requirement-dto';
import { RequirementFormComponent } from '../../requirement/requirement-form/requirement-form';
import { AsRxFormGroup } from '../../../pipes/asRxFormGroup';
import { InputText } from 'primeng/inputtext';
import { Textarea } from 'primeng/textarea';
import { ButtonDirective } from 'primeng/button';
import { MinimalSelectItemDTO } from '../../../dto/minimal-select-item-dto';
import { ItemService } from '../../../service/item.service';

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
export class ChoiceFormComponent implements OnInit {
    @Input()
    choiceForm: RxFormGroup;

    @Input()
    storyId: string;

    minimalItemsSelectOptions? = signal<MinimalSelectItemDTO[]>(new Array<MinimalSelectItemDTO>());

    @Input()
    canAdd: boolean;

    @Input()
    canRemove: boolean;

    @Output()
    removeChoiceEvent = new EventEmitter<void>();

    constructor(
        private formBuilder: RxFormBuilder,
        private itemService: ItemService,
    ) {}

    ngOnInit() {
        this.getMinimalSelectItems();
    }

    removeChoice() {
        this.removeChoiceEvent.emit();
    }

    getMinimalSelectItems() {
        this.itemService.getMinimalSelectItems(this.storyId.toString()).subscribe({
            next: (items) => {
                this.minimalItemsSelectOptions.set(items);
            },
            error: (error) => {
                console.error('Error fetching minimal select items:', error);
            },
        });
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
            requirements.push(this.formBuilder.formGroup(new RequirementDTO()));
        }
    }

    removeRequirements(requirementIndex: number) {
        const requirements = this.choiceForm.get('requirements') as RxFormArray;
        requirements.removeAt(requirementIndex);
    }
}
