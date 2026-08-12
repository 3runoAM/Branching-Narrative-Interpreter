import { Component, OnInit } from '@angular/core';
import { Fluid } from 'primeng/fluid';
import { StoryService } from '../../../service/story.service';
import { RxFormBuilder, RxFormGroup, RxReactiveFormsModule } from '@rxweb/reactive-form-validators';
import { ReactiveFormsModule } from '@angular/forms';
import { CreateStoryDTO } from '../../../dto/create-story-dto';
import { InputText } from 'primeng/inputtext';
import { ButtonDirective } from 'primeng/button';
import { Textarea } from 'primeng/textarea';
import { ActivatedRoute, Router } from '@angular/router';
import { ButtonGroup } from 'primeng/buttongroup';
import { InputGroup } from 'primeng/inputgroup';
import { UpdateStoryDTO } from '../../../dto/update-story-dto';
import { FeedbackMessageService } from '../../../service/feedback-message.service';
import { ConfirmationService } from 'primeng/api';

@Component({
    standalone: true,
    selector: 'app-story-form',
    templateUrl: './story-form.html',
    imports: [
        Fluid,
        RxReactiveFormsModule,
        InputText,
        ButtonDirective,
        Textarea,
        ReactiveFormsModule,
        ButtonGroup,
        InputGroup,
    ],
    providers: [RxFormBuilder],
})
export class StoryFormComponent implements OnInit {
    creationForm: RxFormGroup;
    id?: string;

    constructor(
        private storyService: StoryService,
        private formBuilder: RxFormBuilder,
        private router: Router,
        private route: ActivatedRoute,
        private feedbackMessageService: FeedbackMessageService,
        private confirmationService: ConfirmationService,
    ) {
        this.creationForm = this.formBuilder.formGroup(new CreateStoryDTO()) as RxFormGroup;
    }

    ngOnInit() {
        this.loadStoryForm();
    }

    confirmation() {
        this.confirmationService.confirm({
            message: `Are you sure you want to ${this.id ? 'update' : 'create'} this story?`,
            header: `Confirm ${this.id ? 'update' : 'creation'}`,
            icon: 'pi pi-exclamation-triangle',

            accept: () => {
                this.submitForm();
            },
        });
    }

    submitForm() {
        if (this.creationForm.valid) {
            if (this.id) {
                const storyUpdateForm: UpdateStoryDTO = this.creationForm.value as UpdateStoryDTO;
                storyUpdateForm.id = this.id;
                this.storyService.update(storyUpdateForm).subscribe({
                    next: (res) => {
                        this.feedbackMessageService.exibirMensagemSucesso(
                            'Success',
                            'Story updated successfully',
                        );
                        this.router.navigate(['/stories']);
                    },
                    error: (err) => {
                        this.feedbackMessageService.exibirErrosResposta(
                            'Error updating story',
                            err,
                        );
                    },
                });
            } else {
                const storyCreationForm: CreateStoryDTO = this.creationForm.value as CreateStoryDTO;
                this.storyService.create(storyCreationForm).subscribe({
                    next: (res) => {
                        this.feedbackMessageService.exibirMensagemSucesso(
                            'Success',
                            'Story created successfully',
                        );
                        this.router.navigate(['/stories']);
                    },
                    error: (err) => {
                        this.feedbackMessageService.exibirErrosResposta(
                            'Error creating story',
                            err,
                        );
                    },
                });
            }
        }
    }

    cancelForm() {
        this.router.navigate(['/stories']);
    }

    loadStoryForm() {
        this.id = this.route.snapshot.paramMap.get('storyId');
        if (this.id) {
            this.storyService.getMinimalById(this.id).subscribe({
                next: (res) => {
                    this.creationForm.patchValue(res);
                },
                error: (err) => {
                    this.feedbackMessageService.exibirErrosResposta('Error loading story', err);
                },
            });
        }
    }
}
