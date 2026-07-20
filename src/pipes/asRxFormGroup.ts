import { Pipe, PipeTransform } from '@angular/core';
import { AbstractControl } from '@angular/forms';
import { RxFormGroup } from '@rxweb/reactive-form-validators';

@Pipe({
  name: 'asRxFormGroup',
  standalone: true,
})
export class AsRxFormGroup implements PipeTransform {
  transform(value: AbstractControl): RxFormGroup {
    return value as RxFormGroup;
  }
}
