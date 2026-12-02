import { Component, DestroyRef, OnInit, signal } from '@angular/core';
import { ActivatedRoute, RouterLink, RouterLinkActive, RouterOutlet } from '@angular/router';
import { StoryService } from '../../../service/story.service';
import { StoryDashboardDTO } from '../../../dto/story/story-dashboard-dto';
import { Fluid } from 'primeng/fluid';
import { Table } from 'primeng/table';
import { FeedbackMessageService } from '../../../service/feedback-message.service';
import { Accordion, AccordionContent, AccordionHeader, AccordionPanel } from 'primeng/accordion';
import { switchMap } from 'rxjs';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { ButtonDirective } from 'primeng/button';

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
        RouterOutlet,
        ButtonDirective,
    ],
})
export class StoryDetailsPage implements OnInit {
    id?: string;
    storyDashboard = signal<StoryDashboardDTO>(new StoryDashboardDTO());

    constructor(
        private storyService: StoryService,
        private feedbackMessageService: FeedbackMessageService,
        private route: ActivatedRoute,
        private destroyRef: DestroyRef,
    ) {}

    ngOnInit() {
        this.loadStoryDetails();

        this.storyService.refreshObservable
            .pipe(
                switchMap(() => this.storyService.getStoryInfo(this.id)),
                takeUntilDestroyed(this.destroyRef),
            )
            .subscribe((dashboardInfo) => this.storyDashboard.set(dashboardInfo));
    }

    loadStoryDetails() {
        this.id = this.route.snapshot.paramMap.get('storyId');

        if (this.id) {
            this.storyService.getStoryInfo(this.id).subscribe({
                next: (res) => {
                    this.storyDashboard.set(res);
                    const cleanDescription = res.plot?.replace(/&nbsp;/gi, ' ') ?? '';
                    this.storyDashboard.set({ ...res, plot: cleanDescription });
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

    download(format: 'pdf' | 'docx') {
        this.storyService.export(this.id, format).subscribe((blob) => {
            const url = URL.createObjectURL(blob);
            const a = document.createElement('a');
            a.href = url;
            a.download = `${this.storyDashboard().title}.${format}`;
            a.click();
            URL.revokeObjectURL(url);
        });
    }
}
