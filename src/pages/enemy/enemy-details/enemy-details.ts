import { Component, OnInit, signal } from '@angular/core';
import { EnemyService } from '../../../service/enemy.service';
import { ActivatedRoute, Router } from '@angular/router';
import { FeedbackMessageService } from '../../../service/feedback-message.service';
import { ConfirmationService } from 'primeng/api';
import { EnemyDTO } from '../../../dto/enemy/enemy-dto';
import { ButtonDirective } from 'primeng/button';
import { PageableResultDTO } from '../../../dto/pageable-result-dto';
import { MinimalParagraphDTO } from '../../../dto/paragraph/minimal-paragraph-dto';
import { FormsModule } from '@angular/forms';
import { InputText } from 'primeng/inputtext';
import { Menu } from 'primeng/menu';
import { Table } from 'primeng/table';
import { ParagraphByEnemyIdSearchDTO } from '../../../dto/paragraph/paragraph-by-enemy-id-search-dto';
import { Search } from '@primeicons/angular';

@Component({
    selector: 'app-enemy-details',
    templateUrl: './enemy-details.html',
    standalone: true,
    imports: [ButtonDirective, FormsModule, InputText, Menu, Table, Search],
    providers: [],
})
export class EnemyDetails implements OnInit {
    enemyId?: string;

    enemy? = signal<EnemyDTO>(new EnemyDTO());

    searchTerm = signal<string>('');
    paragraphsPageData = signal<PageableResultDTO<MinimalParagraphDTO>>(
        new PageableResultDTO<MinimalParagraphDTO>(),
    );
    currentParagraphsPage: number = 1;

    constructor(
        private enemyService: EnemyService,
        private feedbackMessageService: FeedbackMessageService,
        private confirmationService: ConfirmationService,
        private route: ActivatedRoute,
        private router: Router,
    ) {}

    ngOnInit() {
        this.loadEnemyDetails();
        this.searchRelatedParagraphs();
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

    searchRelatedParagraphs() {
        if (this.enemyId) {
            const search = new ParagraphByEnemyIdSearchDTO(
                this.enemyId,
                this.searchTerm().toString(),
                this.currentParagraphsPage,
            );

            this.enemyService.searchParagraphsByEnemyId(search).subscribe({
                next: (res) => {
                    this.paragraphsPageData.set(res);
                    this.feedbackMessageService.showSuccessResponse(
                        'Success',
                        'Related paragraphs loaded successfully',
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
        this.searchRelatedParagraphs();
    }

    seeDetails(paragraphId) {
        this.router.navigate(
            ['paragraph/details/:paragraphId'.replace(':paragraphId', paragraphId)],
            {
                state: { storyId: this.enemy()?.storyId },
            },
        );
    }

}
