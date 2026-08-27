import { Component, OnInit, signal } from '@angular/core';
import { ActivatedRoute, RouterLink, RouterLinkActive, RouterOutlet } from '@angular/router';
import { StoryService } from '../../../service/story.service';
import { StoryDashboardDTO } from '../../../dto/story-dashboard-dto';
import { Fluid } from 'primeng/fluid';
import { Table } from 'primeng/table';
import { FeedbackMessageService } from '../../../service/feedback-message.service';
import { Accordion, AccordionContent, AccordionHeader, AccordionPanel } from 'primeng/accordion';

@Component({
    selector: 'story-details-page',
    templateUrl: './story-details-page.html',
    standalone: true,
    imports: [
        Fluid,
        Table,
        Accordion,
        AccordionPanel,
        AccordionHeader,
        AccordionContent,
        RouterLinkActive,
        RouterLink,
        RouterOutlet
    ],
})
export class StoryDetailsPage implements OnInit {
    id?: string;
    storyDashboard = signal<StoryDashboardDTO>(new StoryDashboardDTO());

    constructor(
        private storyService: StoryService,
        private feedbackMessageService: FeedbackMessageService,
        private route: ActivatedRoute,
    ) {}

    ngOnInit() {
        this.loadStoryDetails();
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
}
