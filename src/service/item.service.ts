import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { PageableResultDTO } from '../dto/pageable-result-dto';
import { MinimalItemDTO } from '../dto/minimal-item-dto';
import { ItemByStoryIdSearchDTO } from '../dto/item-by-storyId-search-dto';
import { ItemDTO } from '../dto/item-dto';
import { MinimalSelectItemDTO } from '../dto/minimal-select-item-dto';
import { UUID } from 'node:crypto';

@Injectable({
    providedIn: 'root',
})
export class ItemService {
    constructor(private http: HttpClient) {}

    private readonly baseUrl = 'http://localhost:8081/item';

    createItem(itemDTO: ItemDTO): Observable<ItemDTO> {
        return this.http.post<ItemDTO>(this.baseUrl, itemDTO);
    }

    getMinimalSelectItems(storyId: string): Observable<MinimalSelectItemDTO[]> {
        console.log('getMinimalSelectItems ' + storyId);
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
        return this.http.delete(`${this.baseUrl}/${itemId}`);
    }
}
