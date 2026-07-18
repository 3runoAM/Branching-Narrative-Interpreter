import { Component, DestroyRef, inject } from '@angular/core';
import { FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { PARAGRAPH_TYPES, REQUIREMENT_TYPES } from '../../../../utils/enumUtils';
import { RxFormArray, RxFormBuilder, RxFormGroup } from '@rxweb/reactive-form-validators';
import { ParagraphDTO } from '../../../../dto/paragraph-dto';
import { ChoiceDTO } from '../../../../dto/choice-dto';
import { RequirementDTO } from '../../../../dto/requirement-dto';
import { Type } from '../../../../enum/type';

@Component({
  selector: 'app-creation-form',
  standalone: true,
  imports: [ReactiveFormsModule],
  providers: [RxFormBuilder],
  templateUrl: './creation-form.html',
})
export class CreationForm {
  creationForm: FormGroup;
  types = PARAGRAPH_TYPES;
  requirementTypes = REQUIREMENT_TYPES;
  showChoices = true;
  private destroyRef = inject(DestroyRef);

  constructor(private formBuilder: RxFormBuilder) {}

  ngOnInit() {
    this.creationForm = this.formBuilder.formGroup(new ParagraphDTO());
    this.addChoice();

    this.creationForm.get('type')?.valueChanges.pipe(takeUntilDestroyed(this.destroyRef))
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

  //CHOICES-METHODS---------------------------------------------------------------------------------

  get choices(): RxFormArray {
    return this.creationForm.get('choices') as RxFormArray;
  }

  canAddChoices() {
    return this.choices.length < 4;
  }

  addChoice() {
    if (this.canAddChoices()) {
      this.choices.push(this.formBuilder.group(new ChoiceDTO()));
      console.log('Choices:', this.choices);
      console.log('Choice added. Total choices:', this.choices.length);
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
  getRequirements(choiceIndex: number): RxFormArray {
    const choice = this.choices.at(choiceIndex);
    return choice.get('requirements') as RxFormArray;
  }

  canAddRequirements(choiceIndex: number) {
    const choice = this.choices.at(choiceIndex);
    const requirements = choice.get('requirements') as RxFormArray;
    return requirements.length < 2;
  }

  addRequirements(choiceIndex: number) {
    if (this.canAddRequirements(choiceIndex)) {
      const choice = this.choices.at(choiceIndex);
      const requirements = choice.get('requirements') as RxFormArray;
      requirements.push(this.formBuilder.group(new RequirementDTO()));
    }
  }

  removeRequirements(choiceIndex: number, requirementIndex: number) {
    const choice = this.choices.at(choiceIndex);
    const requirements = choice.get('requirements') as RxFormArray;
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
