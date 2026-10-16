import { Component, DestroyRef, inject, signal } from '@angular/core';
import { ReactiveFormsModule} from '@angular/forms';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { PARAGRAPH_TYPES } from '../../../utils/enumUtils';
import { RxFormArray, RxFormBuilder, RxFormGroup } from '@rxweb/reactive-form-validators';
import { ParagraphDTO } from '../../../dto/paragraph-dto';
import { ChoiceDTO } from '../../../dto/choice-dto';
import { Type } from '../../../enum/type';
import { ChoiceFormComponent } from '../../choice/choices-form/choice-form';
import { AsRxFormGroup } from '../../../pipes/asRxFormGroup';
import { InputText } from 'primeng/inputtext';
import { Fluid } from 'primeng/fluid';
import { Select } from 'primeng/select';
import { ButtonDirective } from 'primeng/button';
import { ActivatedRoute, Router } from '@angular/router';
import { ParagraphService } from '../../../service/paragraph.service';
import { FeedbackMessageService } from '../../../service/feedback-message.service';
import { RequirementDTO } from '../../../dto/requirement-dto';
import { Editor } from 'primeng/editor';
import { ItemChoiceDTO } from '../../../dto/item-choice-dto';

@Component({
    selector: 'app-paragraph-form',
    standalone: true,
    imports: [
        ReactiveFormsModule,
        ChoiceFormComponent,
        AsRxFormGroup,
        InputText,
        Fluid,
        Select,
        ButtonDirective,
        Editor,
    ],
    providers: [RxFormBuilder],
    templateUrl: './paragraph-form.html',
})
export class ParagraphForm {
    creationForm: RxFormGroup;

    paragraphId?: string;
    types = PARAGRAPH_TYPES;
    showChoices = true;
    private destroyRef = inject(DestroyRef);

    storyId: string;
    writingParagraphNumber?: number;

    constructor(
        private paragraphService: ParagraphService,
        private feedbackService: FeedbackMessageService,
        private formBuilder: RxFormBuilder,
        private route: ActivatedRoute,
        private router: Router,
    ) {
        const navigation = this.router.currentNavigation();

        if (navigation?.extras.state) {
            if (navigation.extras.state['storyId']) {
                this.storyId = navigation.extras.state['storyId'];
            }
            if (navigation.extras.state['paragraphNumber']) {
                this.writingParagraphNumber = navigation.extras.state['paragraphNumber'];
            }
        }
    }

    ngOnInit() {
        this.creationForm = this.formBuilder.formGroup(new ParagraphDTO()) as RxFormGroup;
        this.addChoice();
        this.loadParagraphData();
        this.patchCreationFormWithState();

        this.creationForm
            .get('type')
            ?.valueChanges.pipe(takeUntilDestroyed(this.destroyRef))
            .subscribe((value) => {
                if (value === Type.NO_RETURN) {
                    this.choices.clear();
                    this.choices.disable();
                    this.showChoices = false;
                } else {
                    if (this.choices.length === 0) this.addChoice();
                    this.choices.enable();
                    this.showChoices = true;
                }
            });
    }

    private loadParagraphData() {
        this.paragraphId = this.route.snapshot.paramMap.get('paragraphId');
        if (this.paragraphId) {
            this.paragraphService.getParagraphById(this.paragraphId).subscribe({
                next: (paragraph) => {
                    this.storyId = paragraph.storyId;
                    this.creationForm.patchValue(paragraph);
                    this.patchChoices(paragraph);
                },
                error: (error) => {
                    this.feedbackService.showErrorsResponse(
                        'Error',
                        'Failed to load paragraph data',
                    );
                },
            });
        }
    }

    private patchChoices(paragraph: ParagraphDTO) {
        this.choices.clear();

        if (paragraph.choices && paragraph.choices.length > 0) {
            paragraph.choices.forEach((choiceData) => {
                const choice = this.formBuilder.formGroup(new ChoiceDTO()) as RxFormGroup;

                const choiceRequirements = choice.get('requirements') as RxFormArray;
                choiceRequirements.clear();
                const requirementsData = choiceData.requirements || [];
                if (requirementsData.length > 0) {
                    for (let i = 0; i < requirementsData.length; i++) {
                        choiceRequirements.push(this.formBuilder.formGroup(new RequirementDTO()));
                    }
                }

                const itemChoices = choice.get('itemChoices') as RxFormArray;
                itemChoices.clear();
                const itemChoicesData = choiceData.itemChoices || [];
                if (itemChoicesData.length > 0) {
                    for (let i = 0; i < itemChoicesData.length; i++) {
                        itemChoices.push(this.formBuilder.formGroup(new ItemChoiceDTO()));
                    }
                }

                this.choices.push(choice);
                choice.patchValue(choiceData);
            });
        }
    }

    private patchCreationFormWithState() {
        if (this.storyId && this.writingParagraphNumber) {
            this.creationForm.patchValue({
                storyId: this.storyId,
                paragraphNumber: this.writingParagraphNumber,
            });
        }
    }

    get choices(): RxFormArray {
        return this.creationForm.get('choices') as RxFormArray;
    }

    canAddChoices() {
        return this.choices.length < 4;
    }

    addChoice() {
        if (this.canAddChoices()) {
            this.choices.push(this.formBuilder.formGroup(new ChoiceDTO()));
        }
    }

    canRemove() {
        return this.choices.length > 1;
    }

    removeChoice(index: number) {
        if (this.canRemove()) {
            this.choices.removeAt(index);
        }
    }

    submitForm() {
        if (this.paragraphId) {
            console.log('Updating existing paragraph');
            console.log(this.creationForm.getRawValue());
            const updateParagraph = this.creationForm.getRawValue() as ParagraphDTO;
            updateParagraph.storyId = this.storyId;
            this.paragraphService.updateParagraph(this.paragraphId, updateParagraph).subscribe({
                next: (res) => {
                    this.feedbackService.showSuccessResponse(
                        'Success',
                        'Paragraph updated successfully',
                    );
                    this.router.navigate([
                        '/stories/:storyId'.replace(':storyId', this.storyId!.toString()),
                    ]);
                },
                error: (error) => {
                    this.feedbackService.showErrorsResponse('Error', 'Failed to update paragraph');
                },
            });
        } else {
            const creationParagraphDTO = this.creationForm.getRawValue() as ParagraphDTO;
            creationParagraphDTO.storyId = this.storyId;
            this.paragraphService.createParagraph(creationParagraphDTO).subscribe({
                next: (res) => {
                    this.feedbackService.showSuccessResponse(
                        'Success',
                        'Paragraph created successfully',
                    );
                    this.router.navigate([
                        '/stories/:storyId'.replace(':storyId', this.storyId!.toString()),
                    ]);
                },
                error: (error) => {
                    this.feedbackService.showErrorsResponse('Error', 'Failed to create paragraph');
                },
            });
        }
    }

    cancel() {
        if (this.storyId) {
            this.router.navigate([
                '/stories/:storyId'.replace(':storyId', this.storyId!.toString()),
            ]);
        } else {
            this.router.navigate(['/stories']);
        }
    }
}
