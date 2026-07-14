import { Component } from '@angular/core';
import { CreationForm } from './components/creation-form/creation-form';

@Component({
  selector: 'app-create-story-page',
  imports: [CreationForm],
  standalone: true,
  templateUrl: './create-story-page.html',
})
export class CreateStoryPage {

}
