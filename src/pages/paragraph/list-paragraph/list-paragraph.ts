import { Component, Input, OnInit, signal } from '@angular/core';
import { PageableResultDTO } from '../../../dto/pageable-result-dto';
import { MinimalParagraphDTO } from '../../../dto/paragraph/minimal-paragraph-dto';
import { ParagraphService } from '../../../service/paragraph.service';
import { FeedbackMessageService } from '../../../service/feedback-message.service';
import { ParagraphByStoryIdSearchDTO } from '../../../dto/paragraph/paragraph-by-story-id-search-dto';
import { Table } from 'primeng/table';
import { ActivatedRoute, Router } from '@angular/router';
import { Menu, MenuModule } from 'primeng/menu';
import { ConfirmationService, MenuItem } from 'primeng/api';
import { ButtonDirective } from 'primeng/button';
import { FormsModule } from '@angular/forms';
import { InputText } from 'primeng/inputtext';
import { PlusCircle, Search, Pencil } from '@primeicons/angular';

@Component({
    selector: 'app-list-paragraph',
    standalone: true,
    templateUrl: './list-paragraph.html',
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
export class ListParagraph implements OnInit {
    @Input()
    storyId: string;

    searchTerm = signal<string>('');

    paragraphsPageData = signal<PageableResultDTO<MinimalParagraphDTO>>(
        new PageableResultDTO<MinimalParagraphDTO>(),
    );
    currentParagraphsPage: number = 1;

    optionsMenuItems: MenuItem[] = [];

    constructor(
        private paragraphService: ParagraphService,
        private feedbackMessageService: FeedbackMessageService,
        private confirmationService: ConfirmationService,
        private router: Router,
        private route: ActivatedRoute,
    ) {}

    ngOnInit(): void {
        this.storyId = this.route.parent?.snapshot.paramMap.get('storyId');

        this.searchParagraphs();
    }

    newParagraph() {
        this.router.navigate([`/paragraph/form`], {
            state: { storyId: this.storyId },
        });
    }

    searchParagraphs() {
        if (this.storyId) {
            const search = new ParagraphByStoryIdSearchDTO(
                this.storyId,
                this.searchTerm().toString(),
                this.currentParagraphsPage,
            );
            this.paragraphService.searchParagraphsByStoryId(search).subscribe({
                next: (res) => {
                    this.paragraphsPageData.set(res);
                    this.feedbackMessageService.showSuccessResponse(
                        'Success',
                        'Paragraphs loaded successfully',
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
        this.searchParagraphs();
    }

    openOptionsMenu(event, minimalParagraph: MinimalParagraphDTO, menu: Menu) {
        this.optionsMenuItems = this.createMenu(minimalParagraph.id);
        menu.toggle(event);
    }

    createMenu(paragraphId: string) {
        return [
            {
                label: 'View details',
                icon: 'pi pi-eye',
                command: () => {
                    this.router.navigate([
                        'paragraph/details/:paragraphId'.replace(':paragraphId', paragraphId),
                    ], {
                        state: { storyId: this.storyId },
                    });
                },
            },
            {
                label: 'Edit',
                icon: 'pi pi-pencil',
                command: () => {
                    this.router.navigate(
                        ['paragraph/form/:paragraphId'.replace(':paragraphId', paragraphId)],
                        {
                            state: { storyId: this.storyId },
                        },
                    );
                },
            },
            {
                label: 'Delete',
                icon: 'pi pi-trash',
                command: () => {
                    this.confirmDeletion(paragraphId);
                },
            },
        ];
    }

    confirmDeletion(paragraphId: string) {
        this.confirmationService.confirm({
            message: 'Are you sure you want to delete this paragraph?',
            icon: 'pi pi-exclamation-triangle',
            accept: () => {
                this.paragraphService.deleteParagraph(paragraphId).subscribe({
                    next: () => {
                        this.feedbackMessageService.showSuccessResponse(
                            'Success',
                            'Paragraph deleted successfully',
                        );
                        this.searchParagraphs();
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
