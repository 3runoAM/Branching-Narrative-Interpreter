import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { ParagraphByStoryIdSearchDTO } from '../dto/paragraph-by-story-id-search-sto';
import { PageableResultDTO } from '../dto/pageable-result-dto';
import { MinimalParagraphDTO } from '../dto/minimal-paragraph-dto';
import { HttpClient } from '@angular/common/http';
import { OrphanChoicesByStorySearchDTO } from '../dto/orphan-choices-by-story-search-dto';

@Injectable({
    providedIn: 'root',
})
export class ParagraphService {
    constructor(private http: HttpClient) {}

    private readonly baseUrl = 'http://localhost:8081/paragraph';

    searchParagraphsByStoryId(searchDTO: ParagraphByStoryIdSearchDTO): Observable<PageableResultDTO<MinimalParagraphDTO>> {
        return this.http.post<PageableResultDTO<MinimalParagraphDTO>>(
            `${this.baseUrl}/${searchDTO.storyId}/all`,
            searchDTO,
        );
    }

    searchOrphanChoicesByStoryId(searchDTO: OrphanChoicesByStorySearchDTO): Observable<PageableResultDTO<Number>> {
        return this.http.post<PageableResultDTO<Number>>(
            `${this.baseUrl}/${searchDTO.storyId}/orphan`,
            searchDTO,
        );
    }
}
