import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { StoryService } from './story.service';
import { Observable, tap } from 'rxjs';
import { PageableResultDTO } from '../dto/pageable-result-dto';
import { AttributeByStoryIdSearchDTO } from '../dto/attribute/attribute-by-storyId-search-dto';
import { AttributeDTO } from '../dto/attribute/attribute-dto';
import { MinimalAttributeSelectDTO } from '../dto/attribute/minimal-attribute-select-dto';
import { ParagraphByEnemyIdSearchDTO } from '../dto/paragraph/paragraph-by-enemy-id-search-dto';
import { MinimalParagraphDTO } from '../dto/paragraph/minimal-paragraph-dto';
import { ParagraphByAttributeIdSearchDTO } from '../dto/paragraph/paragraph-by-attribute-id-search-dto';

@Injectable({
    providedIn: 'root',
})
export class AttributeService {
    constructor(
        private http: HttpClient,
        private storyService: StoryService,
    ) {}

    private readonly baseUrl = 'http://localhost:8081/attribute';

    createAttribute(attributeData: AttributeDTO): Observable<AttributeDTO> {
        return this.http.post<AttributeDTO>(this.baseUrl, attributeData);
    }

    getMinimalSelectAttributes(storyId: string): Observable<MinimalAttributeSelectDTO[]> {
        return this.http.get<MinimalAttributeSelectDTO[]>(`${this.baseUrl}/${storyId}/all-minimal`);
    }

    getAttributeById(attributeId: string): Observable<AttributeDTO> {
        return this.http.get<AttributeDTO>(`${this.baseUrl}/${attributeId}`);
    }

    search(searchDTO: AttributeByStoryIdSearchDTO): Observable<PageableResultDTO<AttributeDTO>> {
        return this.http.post<PageableResultDTO<AttributeDTO>>(`${this.baseUrl}/${searchDTO.storyId}/all`,searchDTO);
    }

    updateAttribute(attributeId: string, attributeData: AttributeDTO): Observable<AttributeDTO> {
        return this.http.put<AttributeDTO>(`${this.baseUrl}/${attributeId}`, attributeData);
    }

    deleteAttribute(attributeId: string): Observable<void> {
        return this.http.delete<void>(`${this.baseUrl}/${attributeId}`).pipe(
            tap(() => {
                this.storyService.triggerRefresh();
            }),
        );
    }

    searchParagraphsByAttributeId(searchDTO: ParagraphByAttributeIdSearchDTO): Observable<PageableResultDTO<MinimalParagraphDTO>> {
        return this.http.post<PageableResultDTO<MinimalParagraphDTO>>(`${this.baseUrl}/${searchDTO.attributeId}/related-paragraphs`, searchDTO);
    }
}
