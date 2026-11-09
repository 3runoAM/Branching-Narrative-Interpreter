import { Component, OnInit, signal } from '@angular/core';
import { FeedbackMessageService } from '../../../service/feedback-message.service';
import { ConfirmationService } from 'primeng/api';
import { ActivatedRoute, Router } from '@angular/router';
import { ItemDTO } from '../../../dto/item/item-dto';
import { ItemService } from '../../../service/item.service';
import { ButtonDirective } from 'primeng/button';

@Component({
    selector: 'app-item-details',
    standalone: true,
    templateUrl: './item-details.html',
    imports: [ButtonDirective],
})
export class ItemDetails implements OnInit {
    itemId?: string;
    item? = signal<ItemDTO>(new ItemDTO());

    constructor(
        private itemService: ItemService,
        private feedbackMessageService: FeedbackMessageService,
        private confirmationService: ConfirmationService,
        private route: ActivatedRoute,
        private router: Router,
    ) {}

    ngOnInit() {
        this.loadItemDetails();
        console.log("DETALHES DO ITEM CARREGADOS");
        console.log("COM ESSE ITEM ID");
        console.log(this.itemId);
        console.log("COM ESSE ITEM");
        console.log(this.item);
    }

    loadItemDetails() {
        this.itemId = this.route.snapshot.paramMap.get('itemId');
        if (this.itemId) {
            this.itemService.getItemById(this.itemId).subscribe({
                next: (res) => {
                    this.item.set(res);
                    const cleanDescription = res.description?.replace(/&nbsp;/gi, ' ') ?? '';
                    this.item.set({ ...res, description: cleanDescription });
                    console.log("SETEI ESSE ITEM " , res);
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
            this.router.navigate([
                '/item/form/:itemId'.replace(':itemId', this.itemId),
            ], { state: { storyId: this.item()?.storyId } });
        }
    }
}
