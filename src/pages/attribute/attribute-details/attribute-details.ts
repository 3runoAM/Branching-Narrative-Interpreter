import { Component, OnInit, signal } from '@angular/core';
import { ButtonDirective } from 'primeng/button';
import { FeedbackMessageService } from '../../../service/feedback-message.service';
import { ConfirmationService } from 'primeng/api';
import { ActivatedRoute, Router } from '@angular/router';
import { AttributeDTO } from '../../../dto/attribute/attribute-dto';
import { AttributeService } from '../../../service/attribute.service';

@Component({
    selector: 'app-attribute-details',
    standalone: true,
    templateUrl: './attribute-details.html',
    imports: [ButtonDirective],
})
export class AttributeDetails implements OnInit {
    attributeId?: string;
    attribute? = signal<AttributeDTO>(new AttributeDTO());

    constructor(
        private attributeService: AttributeService,
        private feedbackMessageService: FeedbackMessageService,
        private confirmationService: ConfirmationService,
        private route: ActivatedRoute,
        private router: Router,
    ) {}

    ngOnInit() {
        this.loadAttributeDetails();
    }

    loadAttributeDetails() {
        this.attributeId = this.route.snapshot.paramMap.get('attributeId');
        if (this.attributeId) {
            this.attributeService.getAttributeById(this.attributeId).subscribe({
                next: (res) => {
                    this.attribute.set(res);
                },
                error: (err) => {
                    this.feedbackMessageService.showErrorsResponse(
                        'Error loading attribute details',
                        err,
                    );
                },
            });
        }
    }

    confirmDeletion() {
        if (this.attributeId) {
            this.confirmationService.confirm({
                message: 'Are you sure you want to delete this item?',
                header: 'Confirm Delete',
                icon: 'pi pi-exclamation-triangle',
                accept: () => this.delete(),
            });
        }
    }

    delete() {
        this.attributeService.deleteAttribute(this.attributeId).subscribe({
            next: () => {
                this.feedbackMessageService.showSuccessResponse(
                    'Success',
                    'Item deleted successfully.',
                );
                this.router.navigate([
                    'stories/:storyId/items'.replace(':storyId', this.attribute()?.storyId || ''),
                ]);
            },
        });
    }

    edit() {
        if (this.attributeId) {
            this.router.navigate(['/attribute/form/:itemId'.replace(':itemId', this.attributeId)], {
                state: { storyId: this.attribute()?.storyId },
            });
        }
    }
}
