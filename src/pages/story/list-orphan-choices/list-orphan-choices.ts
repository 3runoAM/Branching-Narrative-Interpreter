import { Component, Input, signal } from '@angular/core';
import { PageableResultDTO } from '../../../dto/pageable-result-dto';
import { ParagraphService } from '../../../service/paragraph.service';
import { FeedbackMessageService } from '../../../service/feedback-message.service';
import { ActivatedRoute, Router } from '@angular/router';
import { OrphanChoicesByStorySearchDTO } from '../../../dto/orphan-choices-by-story-search-dto';
import { Table } from 'primeng/table';
import { ButtonDirective } from 'primeng/button';
import { Search } from '@primeicons/angular';
import { InputText } from 'primeng/inputtext';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';

@Component({
    selector: 'list-orphan-choices',
    templateUrl: './list-orphan-choices.html',
    standalone: true,
    imports: [Table, ButtonDirective, InputText, ReactiveFormsModule, FormsModule, Search],
})
export class ListOrphanChoices {
    @Input()
    storyId?: string;

    searchNumber = signal<number>(undefined);

    orphanChoicesPageData = signal<PageableResultDTO<number>>(new PageableResultDTO<number>());
    currentOrphanChoicesPage: number = 1;

    constructor(
        private paragraphService: ParagraphService,
        private feedbackMessageService: FeedbackMessageService,
        private route: ActivatedRoute,
        private router: Router,
    ) {}

    ngOnInit() {
        this.storyId = this.route.parent?.snapshot.paramMap.get('storyId');

        this.searchOrphanChoices();
    }

    searchOrphanChoices() {
        if (this.storyId) {
            const search = new OrphanChoicesByStorySearchDTO(this.storyId, this.currentOrphanChoicesPage);
            if (this.searchNumber() && this.searchNumber().valueOf() > 0) search.searchNumber = this.searchNumber();

            console.log('Searching orphan choices with:', search);

            this.paragraphService.searchOrphanChoicesByStoryId(search).subscribe({
                next: (res) => {
                    this.orphanChoicesPageData.set(res);
                    this.feedbackMessageService.showSuccessResponse('Success','Orphan choices loaded successfully');
                },
                error: (err) => {
                    this.feedbackMessageService.showErrorsResponse('Error loading orphan choices', err);
                }
            });
        }
    }

    goToOrphanChoicesPage($event) {
        this.currentOrphanChoicesPage = $event.first / $event.rows + 1;
        this.searchOrphanChoices();
    }

    write(paragraphNumber: number) {
        if (this.storyId) {
            this.router.navigate([`/paragraph/form`], {
                state: { storyId: this.storyId, paragraphNumber: paragraphNumber },
            });
        }
    }

    search() {
        this.currentOrphanChoicesPage = 1;
        this.searchOrphanChoices();
    }
}
