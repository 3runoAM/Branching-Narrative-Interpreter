import { Component, EventEmitter, Input, OnInit, Output } from '@angular/core';
import { Fluid } from 'primeng/fluid';
import { InputText } from 'primeng/inputtext';
import { ButtonDirective } from 'primeng/button';
import { FormsModule } from '@angular/forms';
import { PlusCircle, Search } from '@primeicons/angular';
import { Paginator } from 'primeng/paginator';
import { MinimalStoryDTO } from '../../../dto/minimal-story-dto';

@Component({
    selector: 'app-story-minimal',
    templateUrl: './minimal-story.html',
    standalone: true,
    imports: [ButtonDirective],
})
export class MinimalStory {
    @Input()
    story: MinimalStoryDTO;

    @Output()
    editEvent = new EventEmitter<MinimalStoryDTO>();

    @Output()
    seeDetailsEvent = new EventEmitter<MinimalStoryDTO>();

    edit() {
        this.editEvent.emit();
    }

    seeDetails() {
        this.seeDetailsEvent.emit();
    }
}
