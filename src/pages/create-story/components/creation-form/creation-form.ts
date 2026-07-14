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
      type: ['STORY', Validators.required],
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
    if (this.canAddChoices()) {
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

  //--------------------------------------------------------------------------------------------------------------------

  getRequirements(choiceIndex: number): FormArray {
    const choice = this.choices.at(choiceIndex);
    return choice.get('requirements') as FormArray;
  }

  canAddRequirements(choiceIndex: number) {
    const choice = this.choices.at(choiceIndex);
    const requirements = choice.get('requirements') as FormArray;
    return requirements.length < 2;
  }

  addRequirements(choiceIndex: number) {
    if (this.canAddRequirements(choiceIndex)) {
      const choice = this.choices.at(choiceIndex);
      const requirements = choice.get('requirements') as FormArray;
      requirements.push(
        this.formBuilder.group({
          requirementReference: '',
          requirementType: '',
        }),
      );
    }
  }

  removeRequirements(choiceIndex: number, requirementIndex: number) {
    const choice = this.choices.at(choiceIndex);
    const requirements = choice.get('requirements') as FormArray;
    
    requirements.removeAt(requirementIndex);
  }

  submitForm() {
    if (this.form.valid) {
      console.log('Form submitted:', this.form.value);
    } else {
      console.log('Form is invalid');
    }
  }
}
