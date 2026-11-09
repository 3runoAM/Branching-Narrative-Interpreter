import { Table } from 'primeng/table';
import { ActivatedRoute, Router } from '@angular/router';
import { Menu, MenuModule } from 'primeng/menu';
import { ConfirmationService, MenuItem } from 'primeng/api';
import { ButtonDirective } from 'primeng/button';
import { FormsModule } from '@angular/forms';
import { InputText } from 'primeng/inputtext';
import { PlusCircle, Search, Pencil } from '@primeicons/angular';
import { Component, Input, OnInit, signal } from '@angular/core';
import { PageableResultDTO } from '../../../dto/pageable-result-dto';
import { FeedbackMessageService } from '../../../service/feedback-message.service';
import { AttributeByStoryIdSearchDTO } from '../../../dto/attribute/attribute-by-storyId-search-dto';
import { AttributeService } from '../../../service/attribute.service';
import { AttributeDTO } from '../../../dto/attribute/attribute-dto';

@Component({
    selector: 'app-list-attributes',
    standalone: true,
    templateUrl: './list-attributes.html',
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
export class ListAttributes implements OnInit {
    @Input()
    storyId: string;

    searchTerm = signal<string>('');
    attributePageData = signal<PageableResultDTO<AttributeDTO>>(
        new PageableResultDTO<AttributeDTO>(),
    );
    currentAttributePage: number = 1;
    optionsMenuItems: MenuItem[] = [];

    constructor(
        private attributeService: AttributeService,
        private feedbackMessageService: FeedbackMessageService,
        private confirmationService: ConfirmationService,
        private router: Router,
        private route: ActivatedRoute,
    ) {}

    ngOnInit(): void {
        this.storyId = this.route.parent?.snapshot.paramMap.get('storyId');

        this.searchAttributes();
    }

    searchAttributes() {
        if (this.storyId) {
            const search = new AttributeByStoryIdSearchDTO(
                this.storyId,
                this.searchTerm().toString(),
                this.currentAttributePage,
            );

            this.attributeService.search(search).subscribe({
                next: (res) => {
                    this.attributePageData.set(res);
                    this.feedbackMessageService.showSuccessResponse('Success','Attributes loaded successfully');
                },
                error: (err) => {
                    this.feedbackMessageService.showErrorsResponse('Error loading attributes', err);
                },
            });
        }
    }

    goToAttributePage($event) {
        this.currentAttributePage = $event.first / $event.rows + 1;
        this.searchAttributes();
    }

    openOptionsMenu(event, attributeDTO: AttributeDTO, menu: Menu) {
        this.optionsMenuItems = this.createMenu(attributeDTO.attributeId);
        menu.toggle(event);
    }

    createMenu(attributeId: string) {
        return [
            {
                label: 'View details',
                icon: 'pi pi-eye',
                command: () => {
                    this.router.navigate(
                        ['attribute/details/:attributeId'.replace(':attributeId', attributeId)],
                        {
                            state: { storyId: this.storyId },
                        },
                    );
                },
            },
            {
                label: 'Edit',
                icon: 'pi pi-pencil',
                command: () => {
                    this.router.navigate(
                        ['attribute/form/:attributeId'.replace(':attributeId', attributeId)],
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
                    this.confirmDeletion(attributeId);
                },
            },
        ];
    }

    confirmDeletion(attributeId: string) {
        this.confirmationService.confirm({
            message: 'Are you sure you want to delete this attribute?',
            icon: 'pi pi-exclamation-triangle',
            accept: () => {
                this.attributeService.deleteAttribute(attributeId).subscribe({
                    next: () => {
                        this.feedbackMessageService.showSuccessResponse('Success','Attribute deleted successfully');
                        this.searchAttributes();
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

    protected newAttribute() {
        this.router.navigate(['attribute/form'], {
            state: { storyId: this.storyId },
        });
    }
}
