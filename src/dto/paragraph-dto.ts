import { Type } from '../enum/Type';
import { ChoiceDTO } from './choice-dto';

export class ParagraphDTO {
  title: string;

  description: string;

  type: Type;

  choices: ChoiceDTO[];
}
