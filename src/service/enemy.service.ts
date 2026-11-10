import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { StoryService } from './story.service';
import { EnemyByStoryIdSearchDTO } from '../dto/enemy/enemy-by-story-id-search-dto';
import { MinimalEnemyDTO } from '../dto/enemy/minimal-enemy-dto';
import { PageableResultDTO } from '../dto/pageable-result-dto';
import { Observable, tap } from 'rxjs';
import { EnemyDTO } from '../dto/enemy/enemy-dto';
import { CreateEnemyDTO } from '../dto/enemy/create-enemy-dto';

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

    create(createEnemyDTO: CreateEnemyDTO): Observable<CreateEnemyDTO> {
        return this.http.post<CreateEnemyDTO>(`${this.baseUrl}`, createEnemyDTO);
    }

    getEnemyById(enemyId: string): Observable<EnemyDTO> {
        return this.http.get<EnemyDTO>(`${this.baseUrl}/${enemyId}`);
    }

    update(enemyId: string, updateEnemyDTO: CreateEnemyDTO): Observable<CreateEnemyDTO> {
        return this.http.put<CreateEnemyDTO>(`${this.baseUrl}/${enemyId}`, updateEnemyDTO);
    }

    deleteEnemy(enemyId: string): Observable<String> {
        return this.http.delete<string>(`${this.baseUrl}/${enemyId}`).pipe(
            tap(() => {
                this.storyService.triggerRefresh();
            }),
        );
    }
}
