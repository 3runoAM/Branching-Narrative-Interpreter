import { Component, OnInit } from '@angular/core';
import { Fluid } from 'primeng/fluid';
import { StoryService } from '../../../service/story.service';
import { RxFormBuilder, RxReactiveFormsModule } from '@rxweb/reactive-form-validators';
import { FormGroup, ReactiveFormsModule } from '@angular/forms';
import { CreateStoryDTO } from '../../../dto/create-story-dto';
import { InputText } from 'primeng/inputtext';
import { ButtonDirective } from 'primeng/button';
import { Textarea } from 'primeng/textarea';
import { ActivatedRoute, Router } from '@angular/router';
import { ButtonGroup } from 'primeng/buttongroup';
import { InputGroup } from 'primeng/inputgroup';
import { UpdateStoryDTO } from '../../../dto/update-story-dto';
import { UUID } from 'node:crypto';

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
    creationForm: FormGroup;
    id?: string;

    constructor(
        private storyService: StoryService,
        private formBuilder: RxFormBuilder,
        private router: Router,
        private route: ActivatedRoute,
    ) {}

    ngOnInit() {
        this.creationForm = this.formBuilder.formGroup(new CreateStoryDTO());
        this.loadStoryForm();
    }

    submitForm() {
        if (this.creationForm.valid) {
            if (this.id) {
                const storyUpdateForm: UpdateStoryDTO = this.creationForm.value as UpdateStoryDTO;
                storyUpdateForm.id = this.id;
                this.storyService.update(storyUpdateForm).subscribe({
                    next: (res) => {
                        alert('Story updated successfully');
                        this.router.navigate(['/stories']);
                    },
                    error: (err) => {
                        alert('Error updating story: ' + err.error);
                    },
                });
            } else {
                const storyCreationForm: CreateStoryDTO = this.creationForm.value as CreateStoryDTO;
                this.storyService.create(storyCreationForm).subscribe({
                    next: (res) => {
                        alert('Story saved successfully');
                        this.router.navigate(['/stories']);
                    },
                    error: (err) => {
                        alert('Error creating story: ' + err.error);
                    },
                });
            }
        } else {
            alert('Form is invalid');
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
                    alert('Error loading story: ' + err.error);
                }
            });
        }
    }
}
