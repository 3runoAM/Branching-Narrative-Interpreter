export const FORM_MESSAGES = {
    title: {
        required: 'Title is required',
        notEmpty: 'Title cannot be empty',
        maxLength: 'Title cannot exceed {{0}} characters',
    },
    description: {
        required: 'Description is required',
        notEmpty: 'Description cannot be empty',
        maxLength: 'Description cannot exceed 2000 characters',
    },
    paragraphType: {
        required: 'Paragraph type is required',
        oneOf: 'Paragraph type must be one of the valid types',
    },
    choices: {
        required: 'Choices are required if type is not NO RETURN',
        maxLength: 'Maximum number of choices is 4',
    },
    destinationTitle: {
        required: 'Destination title is required',
        notEmpty: 'Title cannot be empty',
        maxLength: 'Title cannot exceed 40 characters',
    },
    destinationDescription: {
        required: 'Destination description is required',
        notEmpty: 'Description cannot be empty',
        maxLength: 'Description cannot exceed 80 characters',
    },
    requirementType: {
        required: 'Requirement type is required',
        oneOf: 'Requirement type must be one of the valid types',
    },
    requirementRef: {
        unique: 'Requirement reference must be unique',
        required: 'Requirement reference is required',
        notEmpty: 'Requirement reference cannot be empty',
    },
    plot: {
        required: 'Plot is required',
        notEmpty: 'Plot cannot be empty',
        maxLength: 'Plot cannot exceed 10k characters',
    }
};
