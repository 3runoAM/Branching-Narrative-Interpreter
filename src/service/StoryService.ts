import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';

@Injectable({
  providedIn: 'root',
})
export class StoryService {
  private readonly baseUrl = 'http://localhost:8081/story';

  constructor(private http: HttpClient) {}

  public getStories() {
    return this.http.get(`${this.baseUrl}`, { responseType: 'text' });
  }
}
