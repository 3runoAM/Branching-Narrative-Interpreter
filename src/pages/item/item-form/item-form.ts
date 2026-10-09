import { Component, Input, OnInit } from '@angular/core';
import {
    ReactiveTypedFormsModule,
    RxFormBuilder,
    RxFormGroup,
} from '@rxweb/reactive-form-validators';
import { FeedbackMessageService } from '../../../service/feedback-message.service';
import { ActivatedRoute, Router } from '@angular/router';
import { ItemService } from '../../../service/item.service';
import { ItemDTO } from '../../../dto/item-dto';
import { Fluid } from 'primeng/fluid';
import { InputText } from 'primeng/inputtext';
import { Editor } from 'primeng/editor';
import { ButtonDirective } from 'primeng/button';
import { UUID } from 'node:crypto';
import { InputTags } from 'primeng/inputtags';

@Component({
    selector: 'app-item-form',
    templateUrl: './item-form.html',
    standalone: true,
    imports: [Fluid, ReactiveTypedFormsModule, InputText, Editor, ButtonDirective, InputTags],
    providers: [RxFormBuilder],
})
export class ItemForm implements OnInit {
    itemId?: string;
    @Input()
    storyId: UUID;

    creationForm: RxFormGroup;

    constructor(
        private itemService: ItemService,
        private feedbackService: FeedbackMessageService,
        private formBuilder: RxFormBuilder,
        private route: ActivatedRoute,
        private router: Router,
    ) {
        const navigation = this.router.currentNavigation();

        if (navigation?.extras.state) {
            if (navigation.extras.state['storyId']) {
                this.storyId = navigation.extras.state['storyId'];
            }
        }
    }

    ngOnInit(): void {
        this.creationForm = this.formBuilder.formGroup(new ItemDTO()) as RxFormGroup;
        this.loadItemData();
    }

    loadItemData() {
        this.itemId = this.route.snapshot.paramMap.get('itemId');
        if (this.itemId) {
            this.itemService.getItemById(this.itemId).subscribe({
                next: (item) => {
                    this.creationForm.patchValue(item);
                },
                error: (error) => {
                    this.feedbackService.showErrorMessage('Error', 'Failed to load item data');
                },
            });
        }
    }

    submitForm() {
        if (this.creationForm.valid) {
            const itemData = this.creationForm.value as ItemDTO;
            itemData.storyId = this.storyId;
            itemData.tagGroup = this.creationForm.get('tagGroup')?.value?.join('') || null;
            if (this.itemId) {
                console.log('Updating item with ID:', this.itemId, 'Data:', itemData);
                this.itemService.updateItem(this.itemId, itemData).subscribe({
                    next: () => {
                        this.feedbackService.showSuccessResponse(
                            'Success',
                            'Item updated successfully',
                        );
                        this.router.navigate([
                            '/stories/:storyId/items'.replace(':storyId', this.storyId!.toString()),
                        ]);
                    },
                    error: (error) => {
                        this.feedbackService.showErrorMessage('Error', 'Failed to update item');
                    },
                });
            } else {
                console.log('Creating item with ID:', this.itemId, 'Data:', itemData);
                this.itemService.createItem(itemData).subscribe({
                    next: () => {
                        this.feedbackService.showSuccessResponse(
                            'Success',
                            'Item created successfully',
                        );
                        this.router.navigate([
                            '/stories/:storyId/items'.replace(':storyId', this.storyId!.toString()),
                        ]);
                    },
                    error: (error) => {
                        this.feedbackService.showErrorsResponse('Failed to create item', error);
                    },
                });
            }
        }
    }

    cancel() {
        this.router.navigate([
            '/stories/:storyId/items'.replace(':storyId', this.storyId!.toString()),
        ]);
    }
}
