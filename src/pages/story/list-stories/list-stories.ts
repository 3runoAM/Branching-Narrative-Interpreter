import { Component, OnInit, signal } from '@angular/core';
import { Fluid } from 'primeng/fluid';
import { StoryService } from '../../../service/story.service';
import { InputText } from 'primeng/inputtext';
import { ButtonDirective } from 'primeng/button';
import { FormsModule } from '@angular/forms';
import { Search, PlusCircle } from '@primeicons/angular';
import { MinimalStoryDTO } from '../../../dto/minimal-story-dto';
import { SearchDTO } from '../../../dto/search-dto';
import { Router } from '@angular/router';
import { Paginator } from 'primeng/paginator';
import { UUID } from 'node:crypto';
import { MinimalStory } from '../minimal-story/minimal-story';

@Component({
    selector: 'app-list-stories',
    templateUrl: './list-stories.html',
    standalone: true,
    imports: [
        Fluid,
        InputText,
        ButtonDirective,
        FormsModule,
        Search,
        PlusCircle,
        Paginator,
        MinimalStory,
    ],
})
export class ListStoriesPage implements OnInit {
    searchTerm = signal<string>('');
    currentPage: number = 1;
    pageCount: number = 0;
    pageSize: number = 10;
    elementCount: number = 0;
    stories = signal<MinimalStoryDTO[]>(new Array<MinimalStoryDTO>());

    constructor(
        private storyService: StoryService,
        private router: Router,
    ) {}

    ngOnInit() {
        this.search();
    }

    onSearchTermChange(value: string) {
        this.searchTerm.set(value);
        this.resetPage();
        this.search();
    }

    search() {
        const searchDTO = new SearchDTO(this.searchTerm(), this.currentPage);
        this.storyService.search(searchDTO).subscribe({
            next: (response) => {
                this.stories.set(response.data);
                this.pageCount = response.pageCount;
                this.currentPage = response.currentPage;
                this.pageSize = response.pageSize;
                this.elementCount = response.elementCount;
            },
            error: (err: Error) => console.log(err),
        });
    }

    newStory() {
        this.router.navigate(['stories/form']);
    }

    goToPage(event: any) {
        this.currentPage = event.page + 1;
        this.search();
    }

    edit(storyId: UUID) {
        this.router.navigate(['stories/form/:storyId'.replace(':storyId', storyId.toString())]);
    }

    seeDetails(storyId: UUID) {
        this.router.navigate(['stories/:storyId'.replace(':storyId', storyId.toString())]);
    }

    private resetPage(): void {
        this.currentPage = 1;
        this.pageCount = 0;
        this.pageSize = 10;
        this.elementCount = 0;
    }
}
