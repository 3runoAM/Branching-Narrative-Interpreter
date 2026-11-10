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
    }

    loadAttributeData() {
        this.attributeId = this.route.snapshot.paramMap.get('attributeId');
        if (this.attributeId) {
            this.attributeService.getAttributeById(this.attributeId).subscribe({
                next: (attribute) => {
                    this.creationForm.patchValue(attribute);
                },
                error: (error) => {
                    this.feedbackService.showErrorMessage(`Error loading attribute data`, error);
                },
            });
        }
    }

    submitForm() {
        this.creationForm.get('storyId')?.setValue(this.storyId);
        const attributeData: AttributeDTO = this.creationForm.value as AttributeDTO;
        if (this.creationForm.valid) {
            if (this.attributeId) {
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
}
