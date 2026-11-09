import { Component, EventEmitter, Input, OnInit, Output, signal } from '@angular/core';
import { RxFormArray, RxFormBuilder, RxFormGroup } from '@rxweb/reactive-form-validators';
import { ReactiveFormsModule } from '@angular/forms';
import { RequirementDTO } from '../../../dto/requirement/requirement-dto';
import { RequirementFormComponent } from '../../requirement/requirement-form/requirement-form';
import { AsRxFormGroup } from '../../../pipes/asRxFormGroup';
import { InputText } from 'primeng/inputtext';
import { Textarea } from 'primeng/textarea';
import { ButtonDirective } from 'primeng/button';
import { MinimalSelectItemDTO } from '../../../dto/item/minimal-select-item-dto';
import { ItemService } from '../../../service/item.service';
import { ItemChoiceDTO } from '../../../dto/item-choice/item-choice-dto';
import { ItemChoiceForm } from '../../item-choice/item-choice-form/item-choice';
import { FeedbackMessageService } from '../../../service/feedback-message.service';
import { AttributeDTO } from '../../../dto/attribute/attribute-dto';
import { AttributeService } from '../../../service/attribute.service';
import { MinimalAttributeSelectDTO } from '../../../dto/attribute/minimal-attribute-select-dto';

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
        ItemChoiceForm,
    ],
    providers: [RxFormBuilder],
})
export class ChoiceFormComponent implements OnInit {
    @Input()
    choiceForm: RxFormGroup;

    @Input()
    index: number;

    @Input()
    storyId: string;

    minimalItemsSelectOptions? = signal<MinimalSelectItemDTO[]>(new Array<MinimalSelectItemDTO>());
    minimalAttributesSelectOptions? = signal<MinimalAttributeSelectDTO[]>(new Array<MinimalAttributeSelectDTO>());

    @Input()
    canAdd: boolean;

    @Input()
    canRemove: boolean;

    @Output()
    removeChoiceEvent = new EventEmitter<void>();

    constructor(
        private formBuilder: RxFormBuilder,
        private itemService: ItemService,
        private attributeService: AttributeService,
        private feedbackService: FeedbackMessageService,
    ) {}

    ngOnInit() {
        this.getMinimalSelectItems();
        this.getAttributesSelectOptions();
    }

    removeChoice() {
        this.removeChoiceEvent.emit();
    }

    getMinimalSelectItems() {
        this.itemService.getMinimalSelectItems(this.storyId).subscribe({
            next: (items) => {
                this.minimalItemsSelectOptions.set(items);
                this.feedbackService.showSuccessResponse(
                    'Success',
                    'Minimal select items fetched successfully',
                );
            },
            error: (error) => {
                this.feedbackService.showErrorMessage(
                    'Failed to fetch minimal select items',
                    error,
                );
            },
        });
    }

    getAttributesSelectOptions() {
        this.attributeService.getMinimalSelectAttributes(this.storyId).subscribe({
            next: (attributes) => {
                this.minimalAttributesSelectOptions.set(attributes);
                this.feedbackService.showSuccessResponse('Success','Attributes fetched successfully');
                console.log('Attributes fetched successfully:', attributes);

                console.log('minimalAttributesSelectOptions:', this.minimalAttributesSelectOptions());
            },
            error: (error) => {
                this.feedbackService.showErrorMessage('Failed to fetch attributes', error);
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

    // ITEM-CHOICE-METHODS-----------------------------------------------------------------------------
    get itemChoices(): RxFormArray {
        return this.choiceForm.get('itemChoices') as RxFormArray;
    }

    canAddItemChoices() {
        return this.itemChoices.length < 2;
    }

    addItemChoices() {
        if (this.canAddItemChoices()) {
            const itemChoices = this.choiceForm.get('itemChoices') as RxFormArray;
            itemChoices.push(this.formBuilder.formGroup(new ItemChoiceDTO()));
        }
    }

    removeItemChoices(itemChoiceIndex: number) {
        const itemChoices = this.choiceForm.get('itemChoices') as RxFormArray;
        itemChoices.removeAt(itemChoiceIndex);
    }
}
