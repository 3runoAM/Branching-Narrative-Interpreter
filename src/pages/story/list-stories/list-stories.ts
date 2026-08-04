import { Component, OnInit, signal } from '@angular/core';
import { Fluid } from 'primeng/fluid';
import { StoryService } from '../../../service/story.service';
import { InputText } from 'primeng/inputtext';
import { ButtonDirective } from 'primeng/button';
import { FormsModule } from '@angular/forms';
import { Search, PlusCircle } from '@primeicons/angular';
import { MinimalStoryDTO } from '../../../dto/minimal-story-dto';
import { SearchDTO } from '../../../dto/search-dto';
import { PageableResultDTO } from '../../../dto/pageable-result-dto';
import { range } from 'rxjs';
import { Paginator } from 'primeng/paginator';

@Component({
    selector: 'app-list-stories',
    templateUrl: './list-stories.html',
    standalone: true,
    imports: [Fluid, InputText, ButtonDirective, FormsModule, Search, PlusCircle, Paginator],
})
export class ListStoriesPage implements OnInit {
    searchTerm = signal<string>('');
    currentPage: number = 1;
    pageCount: number = 0;
    pageSize: number = 10;
    elementCount: number = 0;
    stories = signal<MinimalStoryDTO[]>(new Array<MinimalStoryDTO>());

    constructor(private storyService: StoryService) {}

    ngOnInit() {
        this.search();
    }

    onSearchTermChange(value: string) {
        this.searchTerm.set(value);
        this.resetPage();
        this.search();
    }

    search() {
        const searchDTO = new SearchDTO(this.searchTerm(), this.currentPage);
        console.log('Procurando por ' + this.searchTerm());
        this.storyService.search(searchDTO).subscribe({
            next: (response) => {
                this.stories.set(response.data);
                this.pageCount = response.pageCount;
                this.currentPage = response.currentPage;
                this.pageSize = response.pageSize;
                this.elementCount = response.elementCount;
                console.log('==NOSSO ESTADO ATUAL==');
                console.log('Estamos na pagina ' + this.currentPage);
                console.log('Temos ' + this.pageCount + ' paginas');
                console.log('Temos ' + this.elementCount + ' elementos no total');
                console.log('O tamanho da pagina é ' + this.pageSize);
                console.log('Temos ' + this.stories());
            },
            error: (err: Error) => console.log(err),
        });
    }

    goToPage(event: any) {
        this.currentPage = event.page + 1;
        this.search();
    }

    private resetPage(): void {
        this.currentPage = 1;
        this.pageCount = 0;
        this.pageSize = 10;
        this.elementCount = 0;
    }
}
