import { Component, OnInit } from '@angular/core';
import {
    ReactiveTypedFormsModule,
    RxFormBuilder,
    RxFormGroup,
} from '@rxweb/reactive-form-validators';
import { FeedbackMessageService } from '../../../service/feedback-message.service';
import { ActivatedRoute, Router } from '@angular/router';
import { AttributeService } from '../../../service/attribute.service';
import { AttributeDTO } from '../../../dto/attribute/attribute-dto';
import { Fluid } from 'primeng/fluid';
import { InputText } from 'primeng/inputtext';
import { InputNumber } from 'primeng/inputnumber';
import { Editor } from 'primeng/editor';
import { ButtonDirective } from 'primeng/button';
import { AbstractControl, FormArray, FormControl, FormGroup } from '@angular/forms';

@Component({
    selector: 'app-attribute-form',
    standalone: true,
    templateUrl: './attribute-form.html',
    imports: [Fluid, ReactiveTypedFormsModule, InputText, InputNumber, Editor, ButtonDirective],
})
export class AttributeForm implements OnInit {
    attributeId?: string;
    storyId: string;

    creationForm: RxFormGroup;

    constructor(
        private attributeService: AttributeService,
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
        }
    }

    ngOnInit(): void {
        this.creationForm = this.formBuilder.formGroup(new AttributeDTO()) as RxFormGroup;
        this.loadAttributeData();

        console.log('OBJETO CONSTRUIDO COM esse formulario');
        console.log(this.creationForm);
        console.log('COM ESSE STORY ID');
        console.log(this.storyId);
        console.log('COM ESSE ATTRIBUTE ID');
        console.log(this.attributeId);
    }

    loadAttributeData() {
        this.attributeId = this.route.snapshot.paramMap.get('attributeId');
        if (this.attributeId) {
            this.attributeService.getAttributeById(this.attributeId).subscribe({
                next: (attribute) => {
                    this.creationForm.patchValue(attribute);
                    console.log('DADOS DO ATRIBUTO CARREGADOS');
                    console.log(attribute);
                },
                error: (error) => {
                    this.feedbackService.showErrorMessage(`Error loading attribute data`, error);
                },
            });
        }
    }

    submitForm() {
        console.log('SUBMIT FORM CHAMADO');
        this.creationForm.get('storyId')?.setValue(this.storyId);
        const attributeData: AttributeDTO = this.creationForm.value as AttributeDTO;
        if (this.creationForm.valid) {
            if (this.attributeId) {
                console.log('ATUALIZANDO UM ATRIBUTO COM ESSE OBJETO');
                console.log(attributeData);
                this.attributeService.updateAttribute(this.attributeId, attributeData).subscribe({
                    next: () => {
                        this.feedbackService.showSuccessResponse(
                            'Success',
                            'Attribute updated successfully',
                        );
                        this.router.navigate([
                            '/stories/:storyId/attributes'.replace(
                                ':storyId',
                                this.storyId!.toString(),
                            ),
                        ]);
                    },
                    error: (error) => {
                        this.feedbackService.showErrorMessage('Failed to update attribute', error);
                    },
                });
            } else {
                console.log('CRIANDO UM ATRIBUTO COM ESSE OBJETO');
                console.log(attributeData);
                this.attributeService.createAttribute(attributeData).subscribe({
                    next: () => {
                        this.feedbackService.showSuccessResponse(
                            'Success',
                            'Attribute created successfully',
                        );
                        this.router.navigate([
                            '/stories/:storyId/attributes'.replace(
                                ':storyId',
                                this.storyId!.toString(),
                            ),
                        ]);
                    },
                    error: (error) => {
                        this.feedbackService.showErrorMessage('Failed to create attribute', error);
                    },
                });
            }
        }
    }

    cancel() {
        this.router.navigate([
            '/stories/storyId:/attributes'.replace('storyId:', this.storyId!.toString()),
        ]);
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
