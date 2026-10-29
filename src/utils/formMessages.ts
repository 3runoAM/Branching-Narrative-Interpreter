export const FORM_MESSAGES = {
    storyId: {
        required: 'Story ID is required',
    },
    paragraphNumber: {
        required: 'Paragraph number is required',
        notEmpty: 'Paragraph number cannot be empty',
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
    destinationNumber: {
        required: 'Destination number is required',
        notEmpty: 'Destination number cannot be empty',
        maxLength: 'Destination number cannot exceed 40 characters',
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
    operationChoiceRequirement: {
        required: 'Requirement type is required',
        oneOf: 'Requirement type must be one of the valid types',
    },
    requirementRef: {
        unique: 'Requirement reference must be unique',
        required: 'Requirement reference is required',
        notEmpty: 'Requirement reference cannot be empty',
    },
    title: {
        required: 'Title is required',
        notEmpty: 'Title cannot be empty',
        maxLength: 'Title cannot exceed 100 characters',
    },
    plot: {
        required: 'Plot is required',
        notEmpty: 'Plot cannot be empty',
        maxLength: 'Plot cannot exceed 10k characters',
    },
    name: {
        required: 'Name is required',
        maxLength: 'Name cannot exceed 80 characters',
    },
    item: {
        description: {
            required: 'Description is required',
            maxLength: 'Description cannot exceed 2000 characters',
        },
    },
    decimalPlaces: {
        required: 'Decimal places is required',
        maxLength: 'Decimal places cannot exceed 2 characters',
    },
    prefix: {
        maxLength: 'Prefix cannot exceed 10 characters',
    },
    tagGroup: {
        maxLength: 'Tag group cannot exceed 10 characters',
    },
    quantityNeeded: {
        required: 'Quantity needed is required',
    },
    itemChoices: {
        required: 'Item for an item choice is required',
        notEmpty: 'Item for an item choice is cannot be empty',
    },
    quantityGiven: {
        required: 'Quantity given is required',
        notEmpty: 'Quantity given cannot be empty',
        numeric: 'Quantity given must be a positive number',
    },
    maxValue: {
        numeric: 'Max value must be a positive number',
    },
};
