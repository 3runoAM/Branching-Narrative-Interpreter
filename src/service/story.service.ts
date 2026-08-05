import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { SearchDTO } from '../dto/search-dto';
import { Observable } from 'rxjs';
import { PageableResultDTO } from '../dto/pageable-result-dto';
import { MinimalStoryDTO } from '../dto/minimal-story-dto';
import { CreateStoryDTO } from '../dto/create-story-dto';

@Injectable({
    providedIn: 'root',
})
export class StoryService {
    private readonly baseUrl = 'http://localhost:8081/story';

    constructor(private http: HttpClient) {}

    search(searchDTO: SearchDTO): Observable<PageableResultDTO<MinimalStoryDTO>> {
        return this.http.post<PageableResultDTO<MinimalStoryDTO>>(`${this.baseUrl}/search`, searchDTO);
    }

    create(createStoryDTO: CreateStoryDTO): Observable<string> {
        return this.http.post<string>(`${this.baseUrl}`, createStoryDTO);
    };
}
