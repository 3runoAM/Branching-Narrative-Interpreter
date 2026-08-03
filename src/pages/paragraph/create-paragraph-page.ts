import { Component } from '@angular/core';
import { ParagraphForm } from './components/paragraph-form/paragraph-form';

@Component({
  selector: 'app-create-story-page',
  imports: [ParagraphForm],
  standalone: true,
  templateUrl: './create-story-page.html',
})
export class CreateStoryPage {

}
