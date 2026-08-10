import { Component, OnInit, signal } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { StoryService } from '../../../service/story.service';
import { StoryDashboardDTO } from '../../../dto/story-dashboard-dto';
import { Fluid } from 'primeng/fluid';

@Component({
    selector: 'story-details-page',
    templateUrl: './story-details-page.html',
    standalone: true,
    imports: [Fluid],
})
export class StoryDetailsPage implements OnInit {
    id?: string;
    storyDashboard = signal<StoryDashboardDTO>(new StoryDashboardDTO());

    constructor(
        private storyService: StoryService,
        private route: ActivatedRoute,
    ) {}

    ngOnInit() {
        this.loadStoryDetails();
    }

    loadStoryDetails() {
        this.id = this.route.snapshot.paramMap.get('storyId');
        console.log('Loading story details for ID:', this.id);
        if (this.id) {
            this.storyService.getStoryInfo(this.id).subscribe({
                next: (res) => {
                    console.log(res);
                    this.storyDashboard.set(res);
                },
                error: (err) => {
                    alert('Error loading story: ' + err.error);
                },
            });
        }
    }
}
