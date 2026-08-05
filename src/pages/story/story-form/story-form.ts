import { Component, OnInit } from '@angular/core';
import { Fluid } from 'primeng/fluid';
import { StoryService } from '../../../service/story.service';
import { RxFormBuilder, RxReactiveFormsModule } from '@rxweb/reactive-form-validators';
import { FormGroup, ReactiveFormsModule } from '@angular/forms';
import { CreateStoryDTO } from '../../../dto/create-story-dto';
import { InputText } from 'primeng/inputtext';
import { ButtonDirective } from 'primeng/button';
import { Textarea } from 'primeng/textarea';
import { Router } from '@angular/router';
import { ButtonGroup } from 'primeng/buttongroup';
import { InputGroup } from 'primeng/inputgroup';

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

    constructor(
        private storyService: StoryService,
        private formBuilder: RxFormBuilder,
        private router: Router,
    ) {}

    ngOnInit() {
        this.creationForm = this.formBuilder.formGroup(new CreateStoryDTO());
    }

    submitForm() {
        if (this.creationForm.valid) {
            const storyCreationForm: CreateStoryDTO = this.creationForm.value as CreateStoryDTO;
            this.storyService.create(storyCreationForm).subscribe({
                next: (res) => {
                    alert('Story created successfully');
                    this.router.navigate(['/stories']);
                },
                error: (err) => {
                    alert('Error creating story: ' + err.error);
                },
            });
        } else {
            alert('Form is invalid');
        }
    }

    cancelForm() {
        this.router.navigate(['/stories']);
    }
}
