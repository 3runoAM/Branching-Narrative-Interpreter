import { Component } from '@angular/core';
import { FormArray, FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';

import { PARAGRAPH_TYPES, REQUIREMENT_TYPES } from '../../../../enum/enumUtils';

@Component({
  selector: 'app-creation-form',
  imports: [ReactiveFormsModule],
  templateUrl: './creation-form.html',
})
export class CreationForm {
  form: FormGroup;
  types = PARAGRAPH_TYPES;
  requirementTypes = REQUIREMENT_TYPES;
  showChoices = true;

  constructor(private formBuilder: FormBuilder) {
    this.form = this.formBuilder.group({
      title: ['', Validators.required],
      description: ['', Validators.required],
      type: ['', Validators.required],
      choices: this.formBuilder.array([
        this.formBuilder.group({
          destinationName: ['', Validators.required],
          description: ['', Validators.required],
          requirements: this.formBuilder.array([]),
        }),
      ]),
    });

    this.form.get('type')?.valueChanges.subscribe((value) => {
      if (value === 'NO_RETURN' && this.choices.length > 0) {
        this.showChoices = false;
        this.choices.clear();
      } else {
        this.showChoices = true;
      }
    });
  }

  get choices(): FormArray {
    return this.form.get('choices') as FormArray;
  }

  canAddChoices() {
    return this.choices.length < 4;
  }

  addChoice() {
    if (this.choices.length !== 4) {
      this.choices.push(
        this.formBuilder.group({
          destinationName: ['', Validators.required],
          description: ['', Validators.required],
          requirements: this.formBuilder.array([]),
        }),
      );
    }
  }

  removeChoice(index: number) {
    if (this.choices.length > 1) {
      this.choices.removeAt(index);
    }
  }
}
