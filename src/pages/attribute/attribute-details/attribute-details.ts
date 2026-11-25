import { Component, OnInit, signal } from '@angular/core';
import { ButtonDirective } from 'primeng/button';
import { FeedbackMessageService } from '../../../service/feedback-message.service';
import { ConfirmationService } from 'primeng/api';
import { ActivatedRoute, Router } from '@angular/router';
import { AttributeDTO } from '../../../dto/attribute/attribute-dto';
import { AttributeService } from '../../../service/attribute.service';
import { FormsModule } from '@angular/forms';
import { InputText } from 'primeng/inputtext';
import { Table } from 'primeng/table';
import { PageableResultDTO } from '../../../dto/pageable-result-dto';
import { MinimalParagraphDTO } from '../../../dto/paragraph/minimal-paragraph-dto';
import { ParagraphByAttributeIdSearchDTO } from '../../../dto/paragraph/paragraph-by-attribute-id-search-dto';
import { Search } from '@primeicons/angular';

@Component({
    selector: 'app-attribute-details',
    standalone: true,
    templateUrl: './attribute-details.html',
    imports: [ButtonDirective, FormsModule, InputText, Table, Search],
})
export class AttributeDetails implements OnInit {
    attributeId?: string;
    attribute? = signal<AttributeDTO>(new AttributeDTO());

    searchTerm = signal<string>('');
    paragraphsPageData = signal<PageableResultDTO<MinimalParagraphDTO>>(
        new PageableResultDTO<MinimalParagraphDTO>(),
    );
    currentParagraphsPage: number = 1;

    constructor(
        private attributeService: AttributeService,
        private feedbackMessageService: FeedbackMessageService,
        private confirmationService: ConfirmationService,
        private route: ActivatedRoute,
        private router: Router,
    ) {}

    ngOnInit() {
        this.loadAttributeDetails();
        this.searchRelatedParagraphs();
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

    searchRelatedParagraphs() {
        if (this.attributeId) {
            const search = new ParagraphByAttributeIdSearchDTO(
                this.attributeId,
                this.searchTerm().toString(),
                this.currentParagraphsPage,
            );

            this.attributeService.searchParagraphsByAttributeId(search).subscribe({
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
                state: { storyId: this.attribute()?.storyId },
            },
        );
    }
}
