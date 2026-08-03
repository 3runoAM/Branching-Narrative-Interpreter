import { Component } from '@angular/core';
import { ParagraphForm } from './components/paragraph-form/paragraph-form';

@Component({
  selector: 'app-create-paragraph',
  imports: [ParagraphForm],
  standalone: true,
  templateUrl: './create-paragraph-page.html',
})
export class CreateParagraphPage {

}
