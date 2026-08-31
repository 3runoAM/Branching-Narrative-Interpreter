import { Component, Input, signal } from '@angular/core';
import { PageableResultDTO } from '../../../dto/pageable-result-dto';
import { ParagraphService } from '../../../service/paragraph.service';
import { FeedbackMessageService } from '../../../service/feedback-message.service';
import { ActivatedRoute, Router } from '@angular/router';
import { OrphanChoicesByStorySearchDTO } from '../../../dto/orphan-choices-by-story-search-dto';
import { Table } from 'primeng/table';
import { Menu } from 'primeng/menu';
import { MenuItem } from 'primeng/api';
import { ButtonDirective } from 'primeng/button';
import { write } from 'node:fs';

@Component({
    selector: 'list-orphan-choices',
    templateUrl: './list-orphan-choices.html',
    standalone: true,
    imports: [Table, ButtonDirective],
})
export class ListOrphanChoices {
    @Input()
    storyId?: string;

    orphanChoicesPageData = signal<PageableResultDTO<Number>>(new PageableResultDTO<Number>());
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
            const search = new OrphanChoicesByStorySearchDTO(
                this.storyId,
                this.currentOrphanChoicesPage,
            );

            this.paragraphService.searchOrphanChoicesByStoryId(search).subscribe({
                next: (res) => {
                    this.orphanChoicesPageData.set(res);
                    this.feedbackMessageService.showSuccessResponse(
                        'Success',
                        'Orphan choices loaded successfully',
                    );
                },
                error: (err) => {
                    this.feedbackMessageService.showErrorsResponse(
                        'Error loading orphan choices',
                        err,
                    );
                },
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
}
