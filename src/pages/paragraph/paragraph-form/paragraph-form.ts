import { Component, DestroyRef, inject, ViewChild } from '@angular/core';
import { FormGroup, ReactiveFormsModule } from '@angular/forms';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { PARAGRAPH_TYPES } from '../../../../utils/enumUtils';
import { RxFormArray, RxFormBuilder, RxFormGroup } from '@rxweb/reactive-form-validators';
import { ParagraphDTO } from '../../../../dto/paragraph-dto';
import { ChoiceDTO } from '../../../../dto/choice-dto';
import { Type } from '../../../../enum/type';
import { ChoiceFormComponent } from '../choices-form/choice-form';
import { AsRxFormGroup } from '../../../../pipes/asRxFormGroup';
import { InputText } from 'primeng/inputtext';
import { Fluid } from 'primeng/fluid';
import { Select } from 'primeng/select';
import { Button, ButtonDirective } from 'primeng/button';

@Component({
  selector: 'app-paragraph-form',
  standalone: true,
  imports: [
    ReactiveFormsModule,
    ChoiceFormComponent,
    AsRxFormGroup,
    InputText,
    Fluid,
    Select,
    ButtonDirective,
  ],
  providers: [RxFormBuilder],
  templateUrl: './paragraph-form.html',
})
export class ParagraphForm {
  creationForm: FormGroup;
  types = PARAGRAPH_TYPES;
  showChoices = true;
  private destroyRef = inject(DestroyRef);

  constructor(private formBuilder: RxFormBuilder) {}

  ngOnInit() {
    this.creationForm = this.formBuilder.formGroup(new ParagraphDTO());
    this.addChoice();

    this.creationForm
      .get('type')
      ?.valueChanges.pipe(takeUntilDestroyed(this.destroyRef))
      .subscribe((value) => {
        if (value === Type.NO_RETURN) {
          this.choices.clear();
          this.choices.disable();
          this.showChoices = false;
        } else {
          if (this.choices.length === 0) this.addChoice();
          this.choices.enable();
          this.showChoices = true;
        }
      });
  }

  get choices(): RxFormArray {
    return this.creationForm.get('choices') as RxFormArray;
  }

  canAddChoices() {
    return this.choices.length < 4;
  }

  addChoice() {
    if (this.canAddChoices()) {
      this.choices.push(this.formBuilder.group(new ChoiceDTO()));
    }
  }

  canRemoveChoices() {
    return this.choices.length > 1;
  }

  removeChoice(index: number) {
    if (this.canRemoveChoices()) {
      this.choices.removeAt(index);
    }
  }

  submitForm() {
    if (this.creationForm.valid) {
      console.log('Form submitted:', this.creationForm.value);
    } else {
      console.log('Form is invalid');
    }
  }
}
