import { Component, OnInit, signal } from '@angular/core';
import { FeedbackMessageService } from '../../../service/feedback-message.service';
import { ConfirmationService } from 'primeng/api';
import { ActivatedRoute, Router } from '@angular/router';
import { ItemDTO } from '../../../dto/item/item-dto';
import { ItemService } from '../../../service/item.service';
import { ButtonDirective } from 'primeng/button';
import { FormsModule } from '@angular/forms';
import { InputText } from 'primeng/inputtext';
import { Table } from 'primeng/table';
import { Search} from '@primeicons/angular';
import { PageableResultDTO } from '../../../dto/pageable-result-dto';
import { MinimalParagraphDTO } from '../../../dto/paragraph/minimal-paragraph-dto';
import { ParagraphByItemIdSearchDTO } from '../../../dto/paragraph/paragraph-by-item-id-search-dto';

@Component({
    selector: 'app-item-details',
    standalone: true,
    templateUrl: './item-details.html',
    imports: [ButtonDirective, FormsModule, InputText, Table, Search],
})
export class ItemDetails implements OnInit {
    itemId?: string;
    item? = signal<ItemDTO>(new ItemDTO());

    searchTerm = signal<string>('');
    paragraphsPageData = signal<PageableResultDTO<MinimalParagraphDTO>>(
        new PageableResultDTO<MinimalParagraphDTO>(),
    );
    currentParagraphsPage: number = 1;

    constructor(
        private itemService: ItemService,
        private feedbackMessageService: FeedbackMessageService,
        private confirmationService: ConfirmationService,
        private route: ActivatedRoute,
        private router: Router,
    ) {}

    ngOnInit() {
        this.loadItemDetails();
        this.searchRelatedParagraphs();
    }

    loadItemDetails() {
        this.itemId = this.route.snapshot.paramMap.get('itemId');
        if (this.itemId) {
            this.itemService.getItemById(this.itemId).subscribe({
                next: (res) => {
                    this.item.set(res);
                    const cleanDescription = res.description?.replace(/&nbsp;/gi, ' ') ?? '';
                    this.item.set({ ...res, description: cleanDescription });
                },
                error: (err) => {
                    this.feedbackMessageService.showErrorsResponse(
                        'Error loading paragraph details',
                        err,
                    );
                },
            });
        }
    }

    confirmDeletion() {
        if (this.itemId) {
            this.confirmationService.confirm({
                message: 'Are you sure you want to delete this item?',
                header: 'Confirm Delete',
                icon: 'pi pi-exclamation-triangle',
                accept: () => this.delete(),
            });
        }
    }

    delete() {
        this.itemService.deleteItem(this.itemId).subscribe({
            next: () => {
                this.feedbackMessageService.showSuccessResponse(
                    'Success',
                    'Item deleted successfully.',
                );
                this.router.navigate([
                    'stories/:storyId/items'.replace(':storyId', this.item()?.storyId || ''),
                ]);
            },
        });
    }

    edit() {
        if (this.itemId) {
            this.router.navigate(['/item/form/:itemId'.replace(':itemId', this.itemId)], {
                state: { storyId: this.item()?.storyId },
            });
        }
    }

    searchRelatedParagraphs() {
        if (this.itemId) {
            const search = new ParagraphByItemIdSearchDTO(
                this.itemId,
                this.searchTerm().toString(),
                this.currentParagraphsPage,
            );

            this.itemService.searchParagraphsByItemId(search).subscribe({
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
                state: { storyId: this.item()?.storyId },
            },
        );
    }
}
