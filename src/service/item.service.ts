import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, tap } from 'rxjs';
import { PageableResultDTO } from '../dto/pageable-result-dto';
import { MinimalItemDTO } from '../dto/item/minimal-item-dto';
import { ItemByStoryIdSearchDTO } from '../dto/item/item-by-storyId-search-dto';
import { ItemDTO } from '../dto/item/item-dto';
import { MinimalSelectItemDTO } from '../dto/item/minimal-select-item-dto';
import { StoryService } from './story.service';
import { MinimalParagraphDTO } from '../dto/paragraph/minimal-paragraph-dto';
import { ParagraphByItemIdSearchDTO } from '../dto/paragraph/paragraph-by-item-id-search-dto';

@Injectable({
    providedIn: 'root',
})
export class ItemService {
    constructor(private http: HttpClient,
                private storyService: StoryService) {}

    private readonly baseUrl = 'http://localhost:8081/item';

    createItem(itemDTO: ItemDTO): Observable<ItemDTO> {
        return this.http.post<ItemDTO>(this.baseUrl, itemDTO);
    }

    getMinimalSelectItems(storyId: string): Observable<MinimalSelectItemDTO[]> {
        return this.http.get<MinimalSelectItemDTO[]>(`${this.baseUrl}/${storyId}/all-minimal`);
    }

    getItemById(ItemId: string): Observable<ItemDTO> {
        return this.http.get<ItemDTO>(`${this.baseUrl}/${ItemId}`);
    }

    searchItemsByStoryId(
        searchDTO: ItemByStoryIdSearchDTO,
    ): Observable<PageableResultDTO<MinimalItemDTO>> {
        return this.http.post<PageableResultDTO<MinimalItemDTO>>(
            `${this.baseUrl}/${searchDTO.storyId}/all`,
            searchDTO,
        );
    }

    updateItem(itemId: string, itemDTO: ItemDTO): Observable<ItemDTO> {
        return this.http.put<ItemDTO>(`${this.baseUrl}/${itemId}`, itemDTO);
    }

    deleteItem(itemId: string) {
        return this.http.delete(`${this.baseUrl}/${itemId}`).pipe(
            tap(() => {
                this.storyService.triggerRefresh();
            })
        )
    }

    searchParagraphsByItemId(searchDTO: ParagraphByItemIdSearchDTO): Observable<PageableResultDTO<MinimalParagraphDTO>> {
        return this.http.post<PageableResultDTO<MinimalParagraphDTO>>(`${this.baseUrl}/${searchDTO.itemId}/related-paragraphs`, searchDTO);
    }
}
