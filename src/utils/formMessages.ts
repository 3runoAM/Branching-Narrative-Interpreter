export const FORM_MESSAGES = {
  title: {
    required: 'O título é obrigatório',
    notEmpty: 'O título não pode estar vazio',
    maxLength: 'O título não pode ter mais de 40 caracteres',
  },
  description: {
    required: 'A descrição é obrigatória',
    notEmpty: 'A descrição não pode estar vazia',
    maxLength: 'A descrição não pode ter mais de 2000  caracteres',
  },
  paragraphType: {
    required: 'O tipo de parágrafo é obrigatório',
    oneOf: 'O tipo de parágrafo deve ser um dos tipos válidos',
  },
  choices: {
    required: 'Escolhas são obrigatórias se o tipo não for NO RETURN',
    maxLength: 'O número máximo de escolhas é 4',
  },
  destinationTitle: {
    required: 'O título do destino é obrigatório',
    notEmpty: 'O título não pode estar vazio',
    maxLength: 'O título não pode ter mais de 40 caracteres',
  },
  destinationDescription: {
    required: 'A descrição do destino é obrigatória',
    notEmpty: 'A descrição não pode estar vazia',
    maxLength: 'A descrição não pode ter mais de 80 caracteres',
  },
  requirementType: {
    required: 'O tipo do requisito é obrigatório',
    oneOf: 'O tipo do requisito deve ser um dos tipos válidos',
  },
  requirementRef: {
    unique: 'A referência do requisito deve ser única',
    required: 'A referência do requisito é obrigatória',
    notEmpty: 'A referência do requisito não pode estar vazia',
  },
};
