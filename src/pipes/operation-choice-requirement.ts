import { Pipe } from '@angular/core';
import { OperationChoiceRequirement } from '../enum/operation-choice-requirement';

@Pipe({ name: 'operationChoiceRequirement', standalone: true })
export class OperationChoiceRequirementPipe {

    private readonly labels: Record<OperationChoiceRequirement, string> = {
        [OperationChoiceRequirement.EQUAL]: 'equal',
        [OperationChoiceRequirement.GREATER_THAN]: 'greater than',
        [OperationChoiceRequirement.LESS_THAN]: 'less than',
    }

    transform(value: OperationChoiceRequirement): string {
        return this.labels[value];
    }
}
