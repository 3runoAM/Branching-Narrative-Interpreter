import { Component, OnInit, signal } from '@angular/core';
import { Fluid } from 'primeng/fluid';
import { StoryService } from '../../../service/story.service';
import { InputText } from 'primeng/inputtext';
import { ButtonDirective } from 'primeng/button';
import { FormsModule } from '@angular/forms';
import { Search, PlusCircle } from '@primeicons/angular';
import { MinimalStoryDTO } from '../../../dto/minimal-story-dto';
import { SearchDTO } from '../../../dto/search-dto';
import { PageableResultDTO } from '../../../dto/pageable-result-dto';

@Component({
    selector: 'app-list-stories',
    templateUrl: './list-stories.html',
    standalone: true,
    imports: [Fluid, InputText, ButtonDirective, FormsModule, Search, PlusCircle],
})
export class ListStoriesPage implements OnInit {
    searchTerm = signal<string>('');
    stories = signal<PageableResultDTO<MinimalStoryDTO>>(new PageableResultDTO<MinimalStoryDTO>());

    constructor(private storyService: StoryService) {}

    ngOnInit() {
        this.search();
    }

    onSearchTermChange(value: string) {
        this.searchTerm.set(value);
        this.search();
    }

    search() {
        const searchDTO = new SearchDTO();
        searchDTO.searchTerm = this.searchTerm();
        console.log('Procurando por ' + this.searchTerm());
        this.storyService.search(searchDTO).subscribe({
            next: (response) => this.stories.set(response),
            error: (err: Error) => console.log(err),
        });
    }
}
