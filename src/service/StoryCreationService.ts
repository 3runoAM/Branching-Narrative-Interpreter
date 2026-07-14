import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';

@Injectable({
  providedIn: 'root',
})
export class StoryCreationService {
  private readonly baseUrl = 'http://localhost:8081/story';

  constructor(private http: HttpClient) {}


}
