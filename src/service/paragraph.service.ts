import { Injectable } from '@angular/core';
import { Observable, tap } from 'rxjs';
import { ParagraphByStoryIdSearchDTO } from '../dto/paragraph/paragraph-by-story-id-search-dto';
import { PageableResultDTO } from '../dto/pageable-result-dto';
import { MinimalParagraphDTO } from '../dto/paragraph/minimal-paragraph-dto';
import { HttpClient } from '@angular/common/http';
import { OrphanChoicesByStorySearchDTO } from '../dto/story/orphan-choices-by-story-search-dto';
import { ParagraphDTO } from '../dto/paragraph/paragraph-dto';
import { FullParagraphDTO } from '../dto/paragraph/full-paragraph-dto';
import { StoryService } from './story.service';

@Injectable({
    providedIn: 'root',
})
export class ParagraphService {
    constructor(
        private http: HttpClient,
        private storyService: StoryService,
    ) {}

    private readonly baseUrl = 'http://localhost:8081/paragraph';

    createParagraph(paragraphDTO: ParagraphDTO): Observable<string> {
        return this.http.post<string>(`${this.baseUrl}`, paragraphDTO);
    }

    getParagraphById(paragraphId: string): Observable<ParagraphDTO> {
        return this.http.get<ParagraphDTO>(`${this.baseUrl}/${paragraphId}`);
    }

    getFullParagraphById(paragraphId: string): Observable<FullParagraphDTO> {
        return this.http.get<FullParagraphDTO>(`${this.baseUrl}/${paragraphId}/full`);
    }

    searchParagraphsByStoryId(searchDTO: ParagraphByStoryIdSearchDTO): Observable<PageableResultDTO<MinimalParagraphDTO>> {
        return this.http.post<PageableResultDTO<MinimalParagraphDTO>>(
            `${this.baseUrl}/${searchDTO.storyId}/all`,
            searchDTO,
        );
    }

    searchOrphanChoicesByStoryId(searchDTO: OrphanChoicesByStorySearchDTO): Observable<PageableResultDTO<number>> {
        return this.http.post<PageableResultDTO<number>>(
            `${this.baseUrl}/${searchDTO.storyId}/orphan`,
            searchDTO,
        );
    }

    updateParagraph(paragraphId: string, paragraphDTO: ParagraphDTO): Observable<string> {
        return this.http.put<string>(`${this.baseUrl}/${paragraphId}`, paragraphDTO);
    }

    deleteParagraph(paragraphId: string): Observable<string> {
        return this.http.delete<string>(`${this.baseUrl}/${paragraphId}`).pipe(
            tap(() => {
                this.storyService.triggerRefresh();
            }),
        );
    }
}
