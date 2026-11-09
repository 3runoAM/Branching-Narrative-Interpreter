import { Component, Input, OnInit, signal } from '@angular/core';
import { Table } from 'primeng/table';
import { Menu, MenuModule } from 'primeng/menu';
import { ButtonDirective } from 'primeng/button';
import { FormsModule } from '@angular/forms';
import { InputText } from 'primeng/inputtext';
import { Pencil, PlusCircle, Search } from '@primeicons/angular';
import { PageableResultDTO } from '../../../dto/pageable-result-dto';
import { ConfirmationService, MenuItem } from 'primeng/api';
import { MinimalEnemyDTO } from '../../../dto/enemy/minimal-enemy-dto';
import { FeedbackMessageService } from '../../../service/feedback-message.service';
import { ActivatedRoute, Router } from '@angular/router';
import { EnemyService } from '../../../service/enemy.service';
import { AttributeByStoryIdSearchDTO } from '../../../dto/attribute/attribute-by-storyId-search-dto';
import { EnemyByStoryIdSearchDTO } from '../../../dto/enemy/enemy-by-story-id-search-dto';
import { AttributeDTO } from '../../../dto/attribute/attribute-dto';

@Component({
    selector: 'app-list-enemies',
    standalone: true,
    templateUrl: './list-enemies.html',
    imports: [
        Table,
        Menu,
        MenuModule,
        ButtonDirective,
        FormsModule,
        InputText,
        Search,
        PlusCircle,
        Pencil,
    ],
})
export class ListEnemies implements OnInit {
    @Input()
    storyId: string;

    searchTerm = signal<string>('');
    enemiesPageData = signal<PageableResultDTO<MinimalEnemyDTO>>(
        new PageableResultDTO<MinimalEnemyDTO>(),
    );
    currentEnemyPage: number = 1;
    optionsMenuItems: MenuItem[] = [];

    constructor(
        private enemyService: EnemyService,
        private feedbackMessageService: FeedbackMessageService,
        private confirmationService: ConfirmationService,
        private router: Router,
        private route: ActivatedRoute,
    ) {}

    ngOnInit(): void {
        this.storyId = this.route.parent?.snapshot.paramMap.get('storyId');

        this.searchEnemy();
    }

    searchEnemy() {
        if (this.storyId) {
            const search = new EnemyByStoryIdSearchDTO(
                this.storyId,
                this.searchTerm().toString(),
                this.currentEnemyPage,
            );

            this.enemyService.searchEnemiesByStoryId(search).subscribe({
                next: (res) => {
                    this.enemiesPageData.set(res);
                    this.feedbackMessageService.showSuccessResponse(
                        'Success',
                        'Enemies loaded successfully',
                    );
                },
                error: (err) => {
                    this.feedbackMessageService.showErrorsResponse('Error loading enemies', err);
                },
            });
        }
    }

    goToEnemyPage($event) {
        this.currentEnemyPage = $event.first / $event.rows + 1;
        this.searchEnemy();
    }

    openOptionsMenu(event, minimalEnemyDTO: MinimalEnemyDTO, menu: Menu) {
        this.optionsMenuItems = this.createMenu(minimalEnemyDTO.id);
        menu.toggle(event);
    }

    createMenu(enemyId: string) {
        return [
            {
                label: 'View details',
                icon: 'pi pi-eye',
                command: () => {
                    this.router.navigate(['enemy/details/:enemyId'.replace(':enemyId', enemyId)], {
                        state: { storyId: this.storyId },
                    });
                },
            },
            {
                label: 'Edit',
                icon: 'pi pi-pencil',
                command: () => {
                    this.router.navigate(['enemy/form/:enemyId'.replace(':enemyId', enemyId)], {
                        state: { storyId: this.storyId },
                    });
                },
            },
            {
                label: 'Delete',
                icon: 'pi pi-trash',
                command: () => {
                    this.confirmDeletion(enemyId);
                },
            },
        ];
    }

    confirmDeletion(enemyId: string) {
        this.confirmationService.confirm({
            message: 'Are you sure you want to delete this attribute?',
            icon: 'pi pi-exclamation-triangle',
            accept: () => {
                this.enemyService.deleteEnemy(enemyId).subscribe({
                    next: () => {
                        this.feedbackMessageService.showSuccessResponse(
                            'Success',
                            'Attribute deleted successfully',
                        );
                        this.searchEnemy();
                    },
                    error: (err) => {
                        this.feedbackMessageService.showErrorsResponse(
                            'Error deleting attribute',
                            err,
                        );
                    },
                });
            },
        });
    }

    protected newEnemy() {
        this.router.navigate(['enemy/form'], {
            state: { storyId: this.storyId },
        });
    }
}
