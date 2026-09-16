import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { PageableResultDTO } from '../dto/pageable-result-dto';
import { MinimalItemDTO } from '../dto/minimal-item-dto';
import { ItemByStoryIdSearchDTO } from '../dto/item-by-storyId-search-dto';

@Injectable({
    providedIn: 'root',
})
export class ItemService {
    constructor(private http: HttpClient) {}

    private readonly baseUrl = 'http://localhost:8081/item';

    searchItemsByStoryId(searchDTO: ItemByStoryIdSearchDTO,): Observable<PageableResultDTO<MinimalItemDTO>> {
        return this.http.post<PageableResultDTO<MinimalItemDTO>>(`${this.baseUrl}/${searchDTO.storyId}/all`,searchDTO);
    }
}
