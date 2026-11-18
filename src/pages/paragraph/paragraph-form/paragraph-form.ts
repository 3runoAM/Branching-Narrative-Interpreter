import { Component, DestroyRef } from '@angular/core';
import {
    FormControl,
    FormArray,
    ReactiveFormsModule,
    FormsModule,
    AbstractControl,
    FormGroup,
} from '@angular/forms';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { PARAGRAPH_TYPES } from '../../../utils/enumUtils';
import { RxFormArray, RxFormBuilder, RxFormGroup } from '@rxweb/reactive-form-validators';
import { ParagraphDTO } from '../../../dto/paragraph/paragraph-dto';
import { ChoiceDTO } from '../../../dto/choice/choice-dto';
import { Type } from '../../../enum/type';
import { ChoiceFormComponent } from '../../choice/choices-form/choice-form';
import { AsRxFormGroup } from '../../../pipes/asRxFormGroup';
import { InputText } from 'primeng/inputtext';
import { Fluid } from 'primeng/fluid';
import { Select } from 'primeng/select';
import { ButtonDirective } from 'primeng/button';
import { ActivatedRoute, Router } from '@angular/router';
import { ParagraphService } from '../../../service/paragraph.service';
import { EnemyService } from '../../../service/enemy.service';
import { FeedbackMessageService } from '../../../service/feedback-message.service';
import { RequirementDTO } from '../../../dto/requirement/requirement-dto';
import { Editor } from 'primeng/editor';
import { ItemChoiceDTO } from '../../../dto/item-choice/item-choice-dto';
import { MinimalEnemyDTO } from '../../../dto/enemy/minimal-enemy-dto';
import { MinimalEnemySelectDTO } from '../../../dto/enemy/minimal-enemy-select-dto';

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
        FormsModule,
    ],
    providers: [RxFormBuilder],
    templateUrl: './paragraph-form.html',
})
export class ParagraphForm {
    creationForm: RxFormGroup;

    paragraphId?: string;
    types = PARAGRAPH_TYPES;
    showChoices = true;

    storyId: string;
    writingParagraphNumber?: number;

    showEnemies = false;
    minimalEnemySelectOptions: MinimalEnemySelectDTO[] = [];
    selectedEnemyIds: string[] = [];
    toAddEnemyId: string | null = null;

    constructor(
        private paragraphService: ParagraphService,
        private enemyService: EnemyService,
        private feedbackService: FeedbackMessageService,
        private formBuilder: RxFormBuilder,
        private route: ActivatedRoute,
        private router: Router,
        private destroyRef: DestroyRef,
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
        this.creationForm.setControl('enemiesIds', new FormArray<FormControl<string | null>>([]));

        this.addChoice();
        this.loadParagraphData();
        this.loadMinimalEnemySelectOptions();
        this.patchCreationFormWithState();

        this.creationForm
            .get('type')
            ?.valueChanges.pipe(takeUntilDestroyed(this.destroyRef))
            .subscribe((value) => {
                if (value === Type.NO_RETURN) {
                    this.choices.clear();
                    this.choices.disable();
                    this.showChoices = false;
                    this.showEnemies = false;
                } else {
                    if (this.choices.length === 0) this.addChoice();
                    this.choices.enable();
                    this.showChoices = true;
                }

                if (value === Type.BATTLE) {
                    this.showEnemies = true;
                } else {
                    this.selectedEnemyIds = [];
                    this.showEnemies = false;
                }
            });

        console.log(
            'Paragraph form initialized with storyId:',
            this.storyId,
            'and writingParagraphNumber:',
            this.writingParagraphNumber,
        );
        console.log('Initial form value:', this.creationForm.getRawValue());
    }

    private loadParagraphData() {
        this.paragraphId = this.route.snapshot.paramMap.get('paragraphId');
        if (this.paragraphId) {
            this.paragraphService.getParagraphById(this.paragraphId).subscribe({
                next: (paragraph) => {
                    this.storyId = paragraph.storyId;
                    this.creationForm.patchValue(paragraph);
                    this.patchChoices(paragraph);

                    console.log('Paragraph data loaded:', paragraph);

                    this.selectedEnemyIds = paragraph.enemiesIds ?? [];
                    this.showEnemies = paragraph.type === Type.BATTLE;

                    this.loadMinimalEnemySelectOptions();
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

    private loadMinimalEnemySelectOptions() {
        if (this.storyId) {
            this.enemyService.getAllMinimalEnemyByStoryId(this.storyId).subscribe({
                next: (enemies) => {
                    console.log('ENEMIES RECEIVED ', enemies);
                    this.minimalEnemySelectOptions = enemies;
                    console.log('Minimal enemies loaded:', this.minimalEnemySelectOptions);
                },
                error: (error) => {
                    this.feedbackService.showErrorsResponse(
                        'Error',
                        'Failed to load minimal enemy options',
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

    submitForm() {
        if (this.paragraphId) {
            const updateParagraph = this.creationForm.getRawValue() as ParagraphDTO;
            updateParagraph.storyId = this.storyId;
            updateParagraph.enemiesIds = this.selectedEnemyIds;

            this.findInvalidControls(this.creationForm);

            console.log('Form submitted for update:', updateParagraph);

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
            creationParagraphDTO.enemiesIds = this.selectedEnemyIds;

            console.log('Form submitted for creation:', creationParagraphDTO);
            this.findInvalidControls(this.creationForm);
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

    /* metodos de choice */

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

    /*metodos de enemiesids*/
    canAddEnemy() {
        return !!this.toAddEnemyId && this.selectedEnemyIds.length < 2;
    }

    addEnemy() {
        if (this.canAddEnemy()) {
            console.log('Adding enemy with ID:', this.toAddEnemyId);
            this.selectedEnemyIds.push(this.toAddEnemyId!);
            this.toAddEnemyId = null;
        }

        console.log('Current selectedEnemyIds:', this.selectedEnemyIds);
    }

    removeEnemy(i: number) {
        console.log('Removing enemy at index:', i);
        this.selectedEnemyIds.splice(i, 1);
    }

    enemyName(id: string) {
        return this.minimalEnemySelectOptions.find((e) => e.id === id)?.name;
    }

    findInvalidControls(control: AbstractControl, path: string = ''): void {
        if (control.invalid) {
            if (control instanceof FormControl) {
                console.log(`❌ ${path} —`, control.errors);
            }

            if (control instanceof FormGroup) {
                Object.keys(control.controls).forEach((key) => {
                    const childPath = path ? `${path}.${key}` : key;
                    this.findInvalidControls(control.controls[key], childPath);
                });
            }

            if (control instanceof FormArray) {
                control.controls.forEach((child, index) => {
                    this.findInvalidControls(child, `${path}[${index}]`);
                });
            }
        }
    }

    protected isValidBattleType() {
        if (this.creationForm.get('type')?.value === Type.BATTLE) {
            if (this.selectedEnemyIds.length === 0) {
                return false;
            }
        }
        return true;
    }
}
