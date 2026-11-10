import { Component, OnInit, signal } from '@angular/core';
import { EnemyService } from '../../../service/enemy.service';
import { ActivatedRoute, Router } from '@angular/router';
import { FeedbackMessageService } from '../../../service/feedback-message.service';
import { ConfirmationService } from 'primeng/api';
import { EnemyDTO } from '../../../dto/enemy/enemy-dto';
import { ButtonDirective } from 'primeng/button';

@Component({
    selector: 'app-enemy-details',
    templateUrl: './enemy-details.html',
    standalone: true,
    imports: [ButtonDirective],
    providers: [],
})
export class EnemyDetails implements OnInit {
    enemyId?: string;

    enemy? = signal<EnemyDTO>(new EnemyDTO());

    constructor(
        private enemyService: EnemyService,
        private feedbackMessageService: FeedbackMessageService,
        private confirmationService: ConfirmationService,
        private route: ActivatedRoute,
        private router: Router,
    ) {}

    ngOnInit() {
        this.loadEnemyDetails();
    }

    loadEnemyDetails() {
        this.enemyId = this.route.snapshot.paramMap.get('enemyId');

        if (this.enemyId) {
            this.enemyService.getEnemyById(this.enemyId).subscribe({
                next: (res) => {
                    this.enemy.set(res);
                    const cleanDescription = res.description?.replace(/&nbsp;/gi, ' ') ?? '';
                    this.enemy.set({ ...res, description: cleanDescription });
                },
                error: (err) => {
                    this.feedbackMessageService.showErrorsResponse(
                        'Error loading enemy details',
                        err,
                    );
                },
            });
        }
    }

    edit() {
        if (this.enemyId) {
            this.router.navigate(['/enemy/form/:enemyId'.replace(':enemyId', this.enemyId)], {
                state: { storyId: this.enemy()?.storyId },
            });
        }
    }

    confirmDeletion() {
        if (this.enemyId) {
            this.confirmationService.confirm({
                message: 'Are you sure you want to delete this enemy?',
                header: 'Confirm Delete',
                icon: 'pi pi-exclamation-triangle',
                accept: () => this.delete(),
            });
        }
    }

    delete() {
        this.enemyService.deleteEnemy(this.enemyId).subscribe({
            next: () => {
                this.feedbackMessageService.showSuccessResponse(
                    'Success',
                    'Enemy deleted successfully.',
                );
                this.router.navigate([
                    'stories/:storyId/enemies'.replace(':storyId', this.enemy()?.storyId || ''),
                ]);
            },
        });
    }
}
