import { Component, Input, OnInit, signal } from '@angular/core';
import { PageableResultDTO } from '../../../dto/pageable-result-dto';
import { MinimalItemDTO } from '../../../dto/item/minimal-item-dto';
import { FeedbackMessageService } from '../../../service/feedback-message.service';
import { ConfirmationService, MenuItem } from 'primeng/api';
import { ActivatedRoute, Router } from '@angular/router';
import { ItemByStoryIdSearchDTO } from '../../../dto/item/item-by-storyId-search-dto';
import { ItemService } from '../../../service/item.service';
import { Table } from 'primeng/table';
import { ButtonDirective } from 'primeng/button';
import { InputText } from 'primeng/inputtext';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { Menu } from 'primeng/menu';
import { PlusCircle, Search } from '@primeicons/angular';

@Component({
    standalone: true,
    templateUrl: '../list-items/list-items.html',
    selector: 'app-list-items',
    imports: [
        Table,
        ButtonDirective,
        InputText,
        ReactiveFormsModule,
        FormsModule,
        Menu,
        Search,
        PlusCircle,
    ],
})
export class ListItems implements OnInit {
    @Input()
    storyId?: string;

    searchTerm = signal<string>('');

    itemsPageData = signal<PageableResultDTO<MinimalItemDTO>>(
        new PageableResultDTO<MinimalItemDTO>(),
    );
    currentItemsPage: number = 1;

    optionsMenuItems: MenuItem[] = [];

    constructor(
        private itemService: ItemService,
        private feedbackMessageService: FeedbackMessageService,
        private confirmationService: ConfirmationService,
        private router: Router,
        private route: ActivatedRoute,
    ) {}

    ngOnInit(): void {
        this.storyId = this.route.parent?.snapshot.paramMap.get('storyId');

        this.searchItems();
    }

    searchItems() {
        if (this.storyId) {
            const searchDTO = new ItemByStoryIdSearchDTO(
                this.storyId,
                this.searchTerm(),
                this.currentItemsPage,
            );

            this.itemService.searchItemsByStoryId(searchDTO).subscribe({
                next: (res) => {
                    this.itemsPageData.set(res);
                    this.feedbackMessageService.showSuccessResponse(
                        'Success',
                        'Items loaded successfully',
                    );
                },
                error: (err) => {
                    this.feedbackMessageService.showErrorsResponse('Error loading  items', err);
                },
            });
        }
    }

    newItem() {
        if (this.storyId) {
            this.router.navigate(['item/form'], {
                state: { storyId: this.storyId },
            });
        }
    }

    goToItemsPage($event) {
        this.currentItemsPage = $event.first / $event.rows + 1;
        this.searchItems();
    }

    openOptionsMenu($event, minimalItemDTO: MinimalItemDTO, menu: Menu) {
        this.optionsMenuItems = this.createMenu(minimalItemDTO.id);
        menu.toggle($event);
    }

    createMenu(itemId: string) {
        return [
            {
                label: 'View details',
                icon: 'pi pi-eye',
                command: () => {
                    this.router.navigate(['item/details/:itemId'.replace(':itemId', itemId)]);
                },
            },
            {
                label: 'Edit',
                icon: 'pi pi-pencil',
                command: () => {
                    this.router.navigate(['item/form/:itemId'.replace(':itemId', itemId)], {
                        state: { storyId: this.storyId },
                    });
                },
            },
            {
                label: 'Delete',
                icon: 'pi pi-trash',
                command: () => {
                    this.confirmDeletion(itemId);
                },
            },
        ];
    }

    confirmDeletion(itemId: string) {
        this.confirmationService.confirm({
            message: 'Are you sure you want to delete this paragraph?',
            icon: 'pi pi-exclamation-triangle',
            accept: () => {
                this.itemService.deleteItem(itemId).subscribe({
                    next: () => {
                        this.feedbackMessageService.showSuccessResponse(
                            'Success',
                            'Paragraph deleted successfully',
                        );
                        this.searchItems();
                    },
                    error: (err) => {
                        this.feedbackMessageService.showErrorsResponse(
                            'Error deleting paragraph',
                            err,
                        );
                    },
                });
            },
        });
    }
}
