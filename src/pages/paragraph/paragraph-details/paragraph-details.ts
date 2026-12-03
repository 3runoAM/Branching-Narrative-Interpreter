import { Component, OnInit, signal } from '@angular/core';
import { ParagraphService } from '../../../service/paragraph.service';
import { ActivatedRoute, Router } from '@angular/router';
import { ButtonDirective } from 'primeng/button';
import { ConfirmationService } from 'primeng/api';
import { FeedbackMessageService } from '../../../service/feedback-message.service';
import { OrganizationChart, OrgChartNode } from 'primeng/organizationchart';
import { Accordion, AccordionContent, AccordionHeader, AccordionPanel } from 'primeng/accordion';
import { Chip } from 'primeng/chip';
import { FullParagraphDTO } from '../../../dto/paragraph/full-paragraph-dto';
import { Fluid } from 'primeng/fluid';
import { RequirementType } from '../../../enum/requirement-type';
import { OperationChoiceRequirementPipe } from '../../../pipes/operation-choice-requirement';

@Component({
    selector: 'paragraph-details',
    templateUrl: './paragraph-details.html',
    standalone: true,
    imports: [
        ButtonDirective,
        OrganizationChart,
        Accordion,
        AccordionContent,
        AccordionHeader,
        AccordionPanel,
        Chip,
        Fluid,
        OperationChoiceRequirementPipe
    ],
})
export class ParagraphDetails implements OnInit {
    paragraphId?: string;
    paragraph? = signal<FullParagraphDTO>(new FullParagraphDTO());
    paragraphChart?: OrgChartNode[];

    constructor(
        private paragraphService: ParagraphService,
        private feedbackMessageService: FeedbackMessageService,
        private confirmationService: ConfirmationService,
        private route: ActivatedRoute,
        private router: Router,
    ) {}

    ngOnInit() {
        this.loadParagraphDetails();
    }

    loadParagraphDetails() {
        this.paragraphId = this.route.snapshot.paramMap.get('paragraphId');
        if (this.paragraphId) {
            this.paragraphService.getFullParagraphById(this.paragraphId).subscribe({
                next: (res) => {
                    this.paragraph.set(res);
                    const cleanDescription = res.description?.replace(/&nbsp;/gi, ' ') ?? '';
                    this.paragraph.set({ ...res, description: cleanDescription });
                    this.paragraphChart = this.createParagraphChart();

                    console.log('Paragraph details loaded successfully:', res);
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

    edit() {
        if (this.paragraphId) {
            this.router.navigate(
                ['/paragraph/form/:paragraphId'.replace(':paragraphId', this.paragraphId)],
                {
                    state: { storyId: this.paragraph().storyId },
                },
            );
        }
    }

    deleteParagraph() {
        this.paragraphService.deleteParagraph(this.paragraphId!).subscribe({
            next: () => {
                this.feedbackMessageService.showSuccessResponse(
                    'Success',
                    'Paragraph deleted successfully',
                );
                this.router.navigate([
                    'stories/:storyId/all'.replace(':storyId', this.paragraph()?.storyId || ''),
                ]);
            },
            error: (err) => {
                this.feedbackMessageService.showErrorsResponse('Error deleting paragraph', err);
            },
        });
    }

    confirmDeletion() {
        if (this.paragraphId) {
            this.confirmationService.confirm({
                message: 'Are you sure you want to delete this paragraph?',
                header: 'Confirm Delete',
                icon: 'pi pi-exclamation-triangle',
                accept: () => this.deleteParagraph(),
            });
        }
    }

    createParagraphChart() {
        return [
            {
                key: '0',
                label: `${this.paragraph()?.paragraphNumber}`,
                children:
                    this.paragraph()?.choices?.map((choice, index) => ({
                        key: '0-0',
                        label: `${choice.destinationNumber}`,
                    })) || [],
            },
        ];
    }

    protected readonly RequirementType = RequirementType;
}
