import { Component, OnInit, signal } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { StoryService } from '../../../service/story.service';
import { StoryDashboardDTO } from '../../../dto/story-dashboard-dto';
import { Fluid } from 'primeng/fluid';
import { PageableResultDTO } from '../../../dto/pageable-result-dto';
import { MinimalParagraphDTO } from '../../../dto/minimal-paragraph-dto';
import { Table } from 'primeng/table';
import { ParagraphByStoryIdSearchDTO } from '../../../dto/paragraph-by-story-id-search-sto';
import { ParagraphService } from '../../../service/paragraph.service';
import { FeedbackMessageService } from '../../../service/feedback-message.service';
import { Accordion, AccordionContent, AccordionHeader, AccordionPanel } from 'primeng/accordion';

@Component({
    selector: 'story-details-page',
    templateUrl: './story-details-page.html',
    standalone: true,
    imports: [Fluid, Table, Accordion, AccordionPanel, AccordionHeader, AccordionContent],
})
export class StoryDetailsPage implements OnInit {
    id?: string;
    storyDashboard = signal<StoryDashboardDTO>(new StoryDashboardDTO());
    paragraphsPageData = signal<PageableResultDTO<MinimalParagraphDTO>>(new PageableResultDTO<MinimalParagraphDTO>());
    currentParagraphsPage: number = 1;

    constructor(
        private storyService: StoryService,
        private paragraphService: ParagraphService,
        private feedbackMessageService: FeedbackMessageService,
        private route: ActivatedRoute,
    ) {}

    ngOnInit() {
        this.loadStoryDetails();
        this.searchParagraphs();
    }

    loadStoryDetails() {
        this.id = this.route.snapshot.paramMap.get('storyId');

        if (this.id) {
            this.storyService.getStoryInfo(this.id).subscribe({
                next: (res) => {
                    this.storyDashboard.set(res);
                },
                error: (err) => {
                    this.feedbackMessageService.showErrorsResponse(
                        'Error loading story details',
                        err,
                    );
                },
            });
        }
    }

    searchParagraphs() {
        if (this.id) {
            const search = new ParagraphByStoryIdSearchDTO(this.id, '', this.currentParagraphsPage);
            this.paragraphService.searchParagraphsByStoryId(search).subscribe({
                next: (res) => {
                    this.paragraphsPageData.set(res);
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
        this.currentParagraphsPage = $event.page + 1;
        this.searchParagraphs();
    }
}
