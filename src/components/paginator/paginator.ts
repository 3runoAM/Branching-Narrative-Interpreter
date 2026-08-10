import { Component, EventEmitter, Input, Output } from '@angular/core';
import { Paginator } from 'primeng/paginator';
import { PageableResultDTO } from '../../dto/pageable-result-dto';

@Component({
    selector: 'app-paginator',
    templateUrl: './paginator.html',
    standalone: true,
    imports: [Paginator],
})
export class PaginatorComponent {
    @Input()
    pageData: PageableResultDTO<any>;

    @Output()
    pageChangeEvent = new EventEmitter<number>();

    onPageChange(event: any) {
        this.pageChangeEvent.emit(event.page + 1);
    }
}
