import { Component, Input, OnInit, signal } from '@angular/core';
import { PageableResultDTO } from '../../../dto/pageable-result-dto';
import { MinimalItemDTO } from '../../../dto/minimal-item-dto';
import { FeedbackMessageService } from '../../../service/feedback-message.service';
import { ConfirmationService } from 'primeng/api';
import { ActivatedRoute, Router } from '@angular/router';
import { ItemByStoryIdSearchDTO } from '../../../dto/item-by-storyId-search-dto';
import { ItemService } from '../../../service/item.service';
import { Table } from 'primeng/table';
import { ButtonDirective } from 'primeng/button';
import { InputText } from 'primeng/inputtext';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { Search } from '@primeicons/angular';

@Component({
    standalone: true,
    templateUrl: '../list-items/list-items.html',
    selector: 'app-list-items',
    imports: [Table, ButtonDirective, InputText, ReactiveFormsModule, FormsModule, Search],
})
export class ListItems implements OnInit {
    @Input()
    storyId?: string;

    searchTerm = signal<string>('');

    itemsPageData = signal<PageableResultDTO<MinimalItemDTO>>(
        new PageableResultDTO<MinimalItemDTO>(),
    );
    currentItemsPage: number = 1;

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
                    this.feedbackMessageService.showSuccessResponse('Success','Items loaded successfully');
                },
                error: (err) => {
                    this.feedbackMessageService.showErrorsResponse('Error loading  items', err);
                },
            });
        }
    }

    goToItemsPage($event) {
        this.currentItemsPage = $event.first / $event.rows + 1;
        this.searchItems();
    }
}
