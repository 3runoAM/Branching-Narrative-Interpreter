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
import { UUID } from 'node:crypto';
import { MinimalStory } from '../minimal-story/minimal-story';
import { PageableResultDTO } from '../../../dto/pageable-result-dto';
import { PaginatorComponent } from '../../../components/paginator/paginator';
import { FeedbackMessageService } from '../../../service/feedback-message.service';
import { ConfirmationService } from 'primeng/api';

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
        MinimalStory,
        PaginatorComponent,
    ],
})
export class ListStoriesPage implements OnInit {
    searchTerm = signal<string>('');
    currentPage: number = 1;
    pageData = signal<PageableResultDTO<MinimalStoryDTO>>(new PageableResultDTO<MinimalStoryDTO>());

    constructor(
        private storyService: StoryService,
        private router: Router,
        private feedbackMessageService: FeedbackMessageService,
        private confirmationService: ConfirmationService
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
                this.pageData.set(response);
            },
            error: (err: Error) => {
                this.feedbackMessageService.exibirErrosResposta('Error loading stories', err);
            },
        });
    }

    newStory() {
        this.router.navigate(['stories/form']);
    }

    edit(storyId: UUID) {
        this.router.navigate(['stories/form/:storyId'.replace(':storyId', storyId.toString())]);
    }

    seeDetails(storyId: UUID) {
        this.router.navigate(['stories/:storyId'.replace(':storyId', storyId.toString())]);
    }

    confirmation(storyId: UUID) {
        this.confirmationService.confirm({
            message: 'Are you sure you want to delete this story?',
            header: 'Confirm deletion',
            icon: 'pi pi-exclamation-triangle',

            accept: () => {
                this.delete(storyId);
            },
        });
    }

    delete(storyId: UUID) {
        this.storyService.delete(storyId).subscribe({
            next: () => {
                this.feedbackMessageService.exibirMensagemSucesso('Success', 'Story deleted successfully');
                this.resetPage();
                this.search();
            },
            error: (err: Error) => {
                this.feedbackMessageService.exibirErrosResposta('Error deleting story', err);
            },
        });

    };

    goToPage(newPage: number) {
        this.currentPage = newPage;
        this.search();
    }

    private resetPage(): void {
        this.currentPage = 1;
    }
}
