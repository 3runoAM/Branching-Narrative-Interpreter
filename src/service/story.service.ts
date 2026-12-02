import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { SearchDTO } from '../dto/search-dto';
import { Observable, Subject } from 'rxjs';
import { PageableResultDTO } from '../dto/pageable-result-dto';
import { MinimalStoryDTO } from '../dto/story/minimal-story-dto';
import { CreateStoryDTO } from '../dto/story/create-story-dto';
import { UpdateStoryDTO } from '../dto/story/update-story-dto';
import { StoryDashboardDTO } from '../dto/story/story-dashboard-dto';

@Injectable({
    providedIn: 'root',
})
export class StoryService {
    private readonly baseUrl = 'http://localhost:8081/story';

    constructor(private http: HttpClient) {}

    private refresh = new Subject<void>();
    refreshObservable = this.refresh.asObservable();

    search(searchDTO: SearchDTO): Observable<PageableResultDTO<MinimalStoryDTO>> {
        return this.http.post<PageableResultDTO<MinimalStoryDTO>>(
            `${this.baseUrl}/search`,
            searchDTO,
        );
    }

    create(createStoryDTO: CreateStoryDTO): Observable<string> {
        return this.http.post<string>(`${this.baseUrl}`, createStoryDTO);
    }

    getMinimalById(id: string): Observable<MinimalStoryDTO> {
        return this.http.get<MinimalStoryDTO>(`${this.baseUrl}/${id}`);
    }

    update(storyUpdateDTO: UpdateStoryDTO): Observable<string> {
        return this.http.put<string>(`${this.baseUrl}/${storyUpdateDTO.id}`, storyUpdateDTO);
    }

    getStoryInfo(id: string): Observable<StoryDashboardDTO> {
        return this.http.get<StoryDashboardDTO>(`${this.baseUrl}/${id}`);
    }

    delete(id: string): Observable<void> {
        return this.http.delete<void>(`${this.baseUrl}/${id}`);
    }

    export(storyId: string, format: 'pdf' | 'docx'): Observable<Blob> {
        return this.http.get(`${this.baseUrl}/${storyId}/export`, {
            params: { format },
            responseType: 'blob',
        });
    }

    triggerRefresh(): void {
        this.refresh.next();
    }
}
