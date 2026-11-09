import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { StoryService } from './story.service';
import { EnemyByStoryIdSearchDTO } from '../dto/enemy/enemy-by-story-id-search-dto';
import { MinimalEnemyDTO } from '../dto/enemy/minimal-enemy-dto';
import { PageableResultDTO } from '../dto/pageable-result-dto';
import { Observable, tap } from 'rxjs';

@Injectable({
    providedIn: 'root',
})
export class EnemyService {

    constructor(
        private http: HttpClient,
        private storyService: StoryService,
    ) {}

    private readonly baseUrl = 'http://localhost:8081/enemy';

    searchEnemiesByStoryId(searchDTO: EnemyByStoryIdSearchDTO): Observable<PageableResultDTO<MinimalEnemyDTO>> {
        return this.http.post<PageableResultDTO<MinimalEnemyDTO>>(
            `${this.baseUrl}/${searchDTO.storyId}/all`,
            searchDTO,
        );
    }

    deleteEnemy(enemyId: string): Observable<String> {
        return this.http.delete<string>(`${this.baseUrl}/${enemyId}`).pipe(
            tap(() => {
                this.storyService.triggerRefresh();
            }),
        );
    }

}
