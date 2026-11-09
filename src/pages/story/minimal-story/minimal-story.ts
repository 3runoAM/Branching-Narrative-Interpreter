import { Component, EventEmitter, Input, Output } from '@angular/core';
import { ButtonDirective } from 'primeng/button';
import { MinimalStoryDTO } from '../../../dto/story/minimal-story-dto';
import { PenLine, Trash, Eye } from '@primeicons/angular';

@Component({
    selector: 'app-story-minimal',
    templateUrl: './minimal-story.html',
    standalone: true,
    imports: [ButtonDirective, PenLine, Trash, Eye],
})
export class MinimalStory {
    @Input()
    story: MinimalStoryDTO;

    @Output()
    editEvent = new EventEmitter<MinimalStoryDTO>();

    @Output()
    seeDetailsEvent = new EventEmitter<MinimalStoryDTO>();

    @Output()
    deleteEvent = new EventEmitter<MinimalStoryDTO>();

    edit() {
        this.editEvent.emit();
    }

    seeDetails() {
        this.seeDetailsEvent.emit();
    }

    delete() {
        this.deleteEvent.emit();
    }
}
