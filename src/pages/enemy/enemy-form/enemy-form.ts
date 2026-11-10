import { Component, OnInit } from '@angular/core';
import { RxFormBuilder, RxFormGroup } from '@rxweb/reactive-form-validators';
import { FeedbackMessageService } from '../../../service/feedback-message.service';
import { ActivatedRoute, Router } from '@angular/router';
import { EnemyService } from '../../../service/enemy.service';
import { CreateEnemyDTO } from '../../../dto/enemy/create-enemy-dto';
import { Fluid } from 'primeng/fluid';
import {
    AbstractControl,
    FormArray,
    FormControl,
    FormGroup,
    FormsModule,
    ReactiveFormsModule,
} from '@angular/forms';
import { Select } from 'primeng/select';
import { ConfirmationService } from 'primeng/api';
import { AttributeService } from '../../../service/attribute.service';
import { MinimalAttributeSelectDTO } from '../../../dto/attribute/minimal-attribute-select-dto';
import { ButtonDirective } from 'primeng/button';
import { Editor } from 'primeng/editor';
import { InputText } from 'primeng/inputtext';
import { InputTags } from 'primeng/inputtags';

@Component({
    selector: 'app-enemy-form',
    standalone: true,
    templateUrl: './enemy-form.html',
    imports: [
        Fluid,
        FormsModule,
        ReactiveFormsModule,
        Select,
        ButtonDirective,
        Editor,
        InputText,
        InputTags,
    ],
    providers: [RxFormBuilder],
})
export class EnemyForm implements OnInit {
    enemyId?: string;
    storyId: string;

    creationForm: RxFormGroup;

    minimalAttributesSelectOptions: MinimalAttributeSelectDTO[];

    constructor(
        private enemyService: EnemyService,
        private attributeService: AttributeService,
        private feedbackService: FeedbackMessageService,
        private confirmationService: ConfirmationService,
        private formBuilder: RxFormBuilder,
        private route: ActivatedRoute,
        private router: Router,
    ) {
        const navigation = this.router.currentNavigation();

        if (navigation?.extras.state) {
            if (navigation.extras.state['storyId']) {
                console.log('Story ID from navigation state:', navigation.extras.state['storyId']);
                this.storyId = navigation.extras.state['storyId'];
            }
        }
    }

    ngOnInit() {
        this.getAttributesSelectOptions();
        this.creationForm = this.formBuilder.formGroup(new CreateEnemyDTO()) as RxFormGroup;
        this.loadEnemyData();
    }

    getAttributesSelectOptions() {
        this.attributeService.getMinimalSelectAttributes(this.storyId).subscribe({
            next: (attributes) => {
                this.minimalAttributesSelectOptions = attributes;
                console.log('Atributos carregados com sucesso');
                console.log(this.minimalAttributesSelectOptions);
            },
            error: (error) => {
                this.feedbackService.showErrorMessage('Failed to fetch attributes', error);
            },
        });
    }

    loadEnemyData() {
        this.enemyId = this.route.snapshot.paramMap.get('enemyId');
        if (this.enemyId) {
            this.enemyService.getEnemyById(this.enemyId).subscribe({
                next: (enemy) => {
                    this.creationForm.patchValue({
                        ...enemy,
                        attributes:
                            enemy.attributes?.map((attribute) => attribute.attributeId) ?? [],
                        tagGroup: enemy.tagGroup ? [enemy.tagGroup] : [],
                    });
                },
                error: (error) => {
                    this.feedbackService.showErrorMessage(`Error loading enemy data`, error);
                },
            });
        }
    }

    confirmation() {
        this.confirmationService.confirm({
            message: `Are you sure you want to ${this.enemyId ? 'update' : 'create'} this story?`,
            header: `Confirm ${this.enemyId ? 'update' : 'creation'}`,
            icon: 'pi pi-exclamation-triangle',

            accept: () => {
                this.submitForm();
            },
        });
    }

    submitForm() {
        const createEnemyDTO: CreateEnemyDTO = this.creationForm.value as CreateEnemyDTO;
        createEnemyDTO.storyId = this.storyId;
        createEnemyDTO.tagGroup = this.creationForm.get('tagGroup')?.value?.join('') || null;
        createEnemyDTO.attributes = this.creationForm.get('attributes')?.value || [];
        console.log('Form submission data:', createEnemyDTO);
        this.findInvalidControls(this.creationForm);

        if (this.enemyId) {
            createEnemyDTO.id = this.enemyId;

            this.enemyService.update(this.enemyId, createEnemyDTO).subscribe({
                next: () => {
                    this.feedbackService.showSuccessResponse(
                        'Success',
                        'Enemy updated successfully',
                    );

                    this.router.navigate([`/stories/${this.storyId}/enemies`]);
                },
                error: (error) => {
                    this.feedbackService.showErrorsResponse('Error updating enemy', error);
                },
            });
        } else {
            this.enemyService.create(createEnemyDTO).subscribe({
                next: () => {
                    this.feedbackService.showSuccessResponse(
                        'Success',
                        'Enemy created successfully',
                    );
                    this.router.navigate([`/stories/${this.storyId}/enemies`]);
                },
                error: (error) => {
                    this.feedbackService.showErrorsResponse('Error creating enemy', error);
                },
            });
        }
    }

    cancelForm() {
        this.router.navigate(['/stories']);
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
}
