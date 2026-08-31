import { Component, DestroyRef, inject } from '@angular/core';
import {
    AbstractControl,
    FormArray,
    FormControl,
    FormGroup,
    ReactiveFormsModule,
} from '@angular/forms';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { PARAGRAPH_TYPES } from '../../../utils/enumUtils';
import { RxFormArray, RxFormBuilder, RxFormGroup } from '@rxweb/reactive-form-validators';
import { ParagraphDTO } from '../../../dto/paragraph-dto';
import { ChoiceDTO } from '../../../dto/choice-dto';
import { Type } from '../../../enum/type';
import { ChoiceFormComponent } from '../choices-form/choice-form';
import { AsRxFormGroup } from '../../../pipes/asRxFormGroup';
import { InputText } from 'primeng/inputtext';
import { Fluid } from 'primeng/fluid';
import { Select } from 'primeng/select';
import { ButtonDirective } from 'primeng/button';
import { Router } from '@angular/router';
import { ParagraphService } from '../../../service/paragraph.service';
import { FeedbackMessageService } from '../../../service/feedback-message.service';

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
    ],
    providers: [RxFormBuilder],
    templateUrl: './paragraph-form.html',
})
export class ParagraphForm {
    creationForm: RxFormGroup;
    types = PARAGRAPH_TYPES;
    showChoices = true;
    private destroyRef = inject(DestroyRef);

    storyId?: string;
    writingParagraphNumber?: number;

    constructor(
        private paragraphService: ParagraphService,
        private feedbackService: FeedbackMessageService,
        private formBuilder: RxFormBuilder,
        private router: Router,
    ) {
        const navigation = this.router.currentNavigation();

        if (navigation?.extras.state) {
            this.storyId = navigation.extras.state['storyId'];
            this.writingParagraphNumber = navigation.extras.state['paragraphNumber'];
        }
    }

    ngOnInit() {
        this.creationForm = this.formBuilder.formGroup(new ParagraphDTO()) as RxFormGroup;
        this.addChoice();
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

    canRemoveChoices() {
        return this.choices.length > 1;
    }

    removeChoice(index: number) {
        if (this.canRemoveChoices()) {
            this.choices.removeAt(index);
        }
    }

    submitForm() {
        if (this.creationForm.valid) {
            const creationParagraphDTO = this.creationForm.getRawValue() as ParagraphDTO;
            console.log(creationParagraphDTO);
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
}
