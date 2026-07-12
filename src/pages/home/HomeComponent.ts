import { Component } from '@angular/core';
import { StoryService } from '../../service/StoryService';

@Component({
  selector: 'app-home',
  templateUrl: 'home.html',
  standalone: true,
})
export class HomeComponent {
  node: string = "0";
  text: string = "Carregando";
  choices: any[] = [];

  constructor(private storyService: StoryService) {}

  ngOnInit(): void {
    this.getStory();
  }

  getStory() {
    return this.storyService.getStories().subscribe({
      next: (response) => {
        const data = JSON.parse(response);
        this.node = data.node;
        this.text = data.text;
        this.choices = data.choices;
      },
      error: (error) => console.log(error),
    });
  }
}
