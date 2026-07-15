import { Component, DestroyRef, inject } from '@angular/core';
import { FormArray, FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { PARAGRAPH_TYPES, REQUIREMENT_TYPES } from '../../../../enum/enumUtils';

@Component({
  selector: 'app-creation-form',
  imports: [ReactiveFormsModule],
  templateUrl: './creation-form.html',
})
export class CreationForm {
  creationForm: FormGroup;
  types = PARAGRAPH_TYPES;
  requirementTypes = REQUIREMENT_TYPES;
  showChoices = true;
  private destroyRef = inject(DestroyRef);

  constructor(private formBuilder: FormBuilder) {}

  ngOnInit() {
    this.creationForm = this.formBuilder.group({
      title: ['', Validators.required],
      description: ['', Validators.required],
      type: ['STORY', Validators.required],
      choices: this.formBuilder.array([
        this.formBuilder.group({
          destinationName: ['', Validators.required],
          description: ['', Validators.required],
          requirements: this.formBuilder.array([]),
        }),
      ], Validators.required),
    });

    this.creationForm.get('type')?.valueChanges.pipe(takeUntilDestroyed(this.destroyRef)).subscribe((value) => {
        if (value === 'NO_RETURN' && this.choices.length > 0) {
          this.choices.clear();
          this.choices.clearValidators();
          this.showChoices = false;
        } else {
          this.addChoice();
          this.choices.addValidators(Validators.required);
          this.showChoices = true;
        }
      });
  }

  //CHOICES-METHODS---------------------------------------------------------------------------------

  get choices(): FormArray {
    return this.creationForm.get('choices') as FormArray;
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

  canRemoveChoices() {
    return this.choices.length > 1;
  }

  removeChoice(index: number) {
    if (this.canRemoveChoices()) {
      this.choices.removeAt(index);
    }
  }

  //REQUIREMENT-METHODS-----------------------------------------------------------------------------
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
    if (this.creationForm.valid) {
      console.log('Form submitted:', this.creationForm.value);
    } else {
      console.log('Form is invalid');
    }
  }
}
