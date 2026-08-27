import { Component, Input, OnInit, signal } from '@angular/core';
import { PageableResultDTO } from '../../../dto/pageable-result-dto';
import { MinimalParagraphDTO } from '../../../dto/minimal-paragraph-dto';
import { ParagraphService } from '../../../service/paragraph.service';
import { FeedbackMessageService } from '../../../service/feedback-message.service';
import { ParagraphByStoryIdSearchDTO } from '../../../dto/paragraph-by-story-id-search-sto';
import { Table } from 'primeng/table';
import { ActivatedRoute } from '@angular/router';

@Component({
    selector: 'app-list-paragraph',
    templateUrl: './list-paragraph.html',
    imports: [Table],
})
export class ListParagraph implements OnInit {
    @Input()
    storyId?: string;

    paragraphsPageData = signal<PageableResultDTO<MinimalParagraphDTO>>(
        new PageableResultDTO<MinimalParagraphDTO>(),
    );
    currentParagraphsPage: number = 1;

    constructor(
        private paragraphService: ParagraphService,
        private feedbackMessageService: FeedbackMessageService,
        private route: ActivatedRoute,
    ) {}

    ngOnInit(): void {
        this.storyId = this.route.parent?.snapshot.paramMap.get('storyId');

        this.searchParagraphs();
    }

    searchParagraphs() {
        if (this.storyId) {
            const search = new ParagraphByStoryIdSearchDTO(
                this.storyId,
                '',
                this.currentParagraphsPage,
            );
            this.paragraphService.searchParagraphsByStoryId(search).subscribe({
                next: (res) => {
                    this.paragraphsPageData.set(res);
                    console.log(res);
                    this.feedbackMessageService.showSuccessResponse(
                        'Success',
                        'Paragraphs loaded successfully',
                    );
                },
                error: (err) => {
                    this.feedbackMessageService.showErrorsResponse('Error loading paragraphs', err);
                },
            });
        }
    }

    goToParagraphsPage($event) {
        this.currentParagraphsPage = $event.first / $event.rows + 1;
        this.searchParagraphs();
    }
}
