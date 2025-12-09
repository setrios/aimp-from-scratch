class Validator {
    validate(data, rules) {
        const errors = {};

        for (const field in rules) {
            const fieldRules = rules[field];
            const value = data[field];

            // Required validation
            if (fieldRules.required && (!value || value.trim() === '')) {
                errors[field] = fieldRules.messages?.required || `${field} is required`;
                continue;
            }

            // Skip other validations if field is empty and not required
            if (!value || value.trim() === '') continue;

            // Email validation
            if (fieldRules.email) {
                const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
                if (!emailRegex.test(value)) {
                    errors[field] = fieldRules.messages?.email || 'Invalid email format';
                }
            }

            // Min length validation
            if (fieldRules.minLength && value.length < fieldRules.minLength) {
                errors[field] = fieldRules.messages?.minLength || 
                    `${field} must be at least ${fieldRules.minLength} characters`;
            }

            // Max length validation
            if (fieldRules.maxLength && value.length > fieldRules.maxLength) {
                errors[field] = fieldRules.messages?.maxLength || 
                    `${field} must not exceed ${fieldRules.maxLength} characters`;
            }

            // Pattern validation
            if (fieldRules.pattern && !fieldRules.pattern.test(value)) {
                errors[field] = fieldRules.messages?.pattern || 
                    `${field} format is invalid`;
            }

            // Match validation (for password confirmation)
            if (fieldRules.match && value !== data[fieldRules.match]) {
                errors[field] = fieldRules.messages?.match || 
                    `${field} does not match ${fieldRules.match}`;
            }

            // Custom validation
            if (fieldRules.custom && typeof fieldRules.custom === 'function') {
                const customError = fieldRules.custom(value, data);
                if (customError) {
                    errors[field] = customError;
                }
            }
        }

        return {
            isValid: Object.keys(errors).length === 0,
            errors
        };
    }
}

module.exports = new Validator();