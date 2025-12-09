const UserService = require('../services/UserService');
const PromptService = require('../services/PromptService');
const validator = require('../utils/validator');

class FormController {
    // Render signup page with errors
    renderSignup(req, res, errors = {}, oldData = {}) {
        res.render('signup', { errors, oldData });
    }

    // Render login page with errors
    renderLogin(req, res, errors = {}, oldData = {}) {
        res.render('login', { errors, oldData });
    }

    // Render sell-prompt page with errors
    renderSellPrompt(req, res, errors = {}, oldData = {}) {
        res.render('sell_prompt', { errors, oldData });
    }

    // Handle signup form submission
    async handleSignup(req, res) {
        const { email, password, 'password-confirm': passwordConfirm } = req.body;

        // Validation rules
        const rules = {
            email: {
                required: true,
                email: true,
                maxLength: 255,
                messages: {
                    required: 'Email is required',
                    email: 'Please enter a valid email address',
                    maxLength: 'Email must not exceed 255 characters'
                }
            },
            password: {
                required: true,
                minLength: 6,
                maxLength: 255,
                messages: {
                    required: 'Password is required',
                    minLength: 'Password must be at least 6 characters',
                    maxLength: 'Password must not exceed 255 characters'
                }
            },
            'password-confirm': {
                required: true,
                match: 'password',
                messages: {
                    required: 'Please confirm your password',
                    match: 'Passwords do not match'
                }
            }
        };

        const { isValid, errors } = validator.validate(req.body, rules);

        if (!isValid) {
            return this.renderSignup(req, res, errors, req.body);
        }

        try {
            // Check if user already exists
            const existingUser = await UserService.getByEmail(email);
            if (existingUser) {
                return this.renderSignup(req, res, { 
                    email: 'User with this email already exists' 
                }, req.body);
            }

            // Create new user
            await UserService.create({
                email,
                password, // In production, hash the password!
                createdAt: new Date().toISOString()
            });

            // Redirect to home page
            res.redirect('/');
        } catch (error) {
            console.error('Signup error:', error);
            return this.renderSignup(req, res, { 
                general: 'An error occurred. Please try again.' 
            }, req.body);
        }
    }

    // Handle login form submission
    async handleLogin(req, res) {
        const { email, password } = req.body;

        // Validation rules
        const rules = {
            email: {
                required: true,
                email: true,
                maxLength: 255,
                messages: {
                    required: 'Email is required',
                    email: 'Please enter a valid email address',
                    maxLength: 'Email must not exceed 255 characters'
                }
            },
            password: {
                required: true,
                messages: {
                    required: 'Password is required'
                }
            }
        };

        const { isValid, errors } = validator.validate(req.body, rules);

        if (!isValid) {
            return this.renderLogin(req, res, errors, req.body);
        }

        try {
            // Find user by email
            const user = await UserService.getByEmail(email);
            
            if (!user || user.password !== password) {
                return this.renderLogin(req, res, { 
                    general: 'Invalid email or password' 
                }, req.body);
            }

            // In production, set session/JWT here
            res.redirect('/');
        } catch (error) {
            console.error('Login error:', error);
            return this.renderLogin(req, res, { 
                general: 'An error occurred. Please try again.' 
            }, req.body);
        }
    }

    // Handle sell-prompt form submission
    async handleSellPrompt(req, res) {
        const { title, description, category, price, promptText } = req.body;

        // Validation rules
        const rules = {
            title: {
                required: true,
                minLength: 3,
                maxLength: 255,
                messages: {
                    required: 'Title is required',
                    minLength: 'Title must be at least 3 characters',
                    maxLength: 'Title must not exceed 255 characters'
                }
            },
            description: {
                required: true,
                minLength: 10,
                maxLength: 255,
                messages: {
                    required: 'Description is required',
                    minLength: 'Description must be at least 10 characters',
                    maxLength: 'Description must not exceed 255 characters'
                }
            },
            category: {
                required: true,
                maxLength: 255,
                messages: {
                    required: 'Category is required',
                    maxLength: 'Category must not exceed 255 characters'
                }
            },
            price: {
                required: true,
                custom: (value) => {
                    const num = parseFloat(value);
                    if (isNaN(num) || num <= 0) {
                        return 'Price must be a positive number';
                    }
                    return null;
                },
                messages: {
                    required: 'Price is required'
                }
            },
            promptText: {
                required: true,
                minLength: 20,
                messages: {
                    required: 'Prompt text is required',
                    minLength: 'Prompt text must be at least 20 characters'
                }
            }
        };

        const { isValid, errors } = validator.validate(req.body, rules);

        if (!isValid) {
            return this.renderSellPrompt(req, res, errors, req.body);
        }

        try {
            // Create new product (prompt) matching the products schema
            await PromptService.create({
                name: title,
                description,
                category,
                promptText,
                author: 'Anonymous',
                image: '/images/product_image.webp',
                price: parseFloat(price).toFixed(2),
                currency: 'USD'
            });

            // Redirect to home page
            res.redirect('/');
        } catch (error) {
            console.error('Sell prompt error:', error);
            return this.renderSellPrompt(req, res, { 
                general: 'An error occurred. Please try again.' 
            }, req.body);
        }
    }
}

module.exports = new FormController();