/**
 * Interactive Product Card and User Form with Validation
 * Pure Vanilla JavaScript Implementation
 * 
 * Features:
 * - Product card with Add to Cart functionality
 * - Image error handling with fallback
 * - User registration form with validation
 * - Real-time validation on blur and submit
 * - Password visibility toggle
 * - Dark/Light mode toggle with localStorage persistence
 */

// ===================================
// DOM Elements
// ===================================

// Theme Elements
const themeToggle = document.getElementById('theme-toggle');
const themeIcon = document.querySelector('.theme-icon');
const themeText = document.querySelector('.theme-text');

// Product Card Elements
const productImage = document.getElementById('product-image');
const imageFallback = document.getElementById('image-fallback');
const addToCartBtn = document.getElementById('add-to-cart-btn');
const cartMessage = document.getElementById('cart-message');

// Form Elements
const registrationForm = document.getElementById('registration-form');
const fullNameInput = document.getElementById('fullName');
const emailInput = document.getElementById('email');
const passwordInput = document.getElementById('password');
const confirmPasswordInput = document.getElementById('confirmPassword');
const formSuccess = document.getElementById('form-success');

// Password Toggle Elements
const passwordToggle = document.getElementById('password-toggle');
const confirmPasswordToggle = document.getElementById('confirmPassword-toggle');

// ===================================
// Theme Management (Part 6)
// ===================================

/**
 * Initialize theme from localStorage or system preference
 */
function initializeTheme() {
    const savedTheme = localStorage.getItem('theme');
    
    if (savedTheme) {
        // Use saved theme preference
        setTheme(savedTheme);
    } else {
        // Check system preference
        const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
        setTheme(prefersDark ? 'dark' : 'light');
    }
}

/**
 * Set theme and update UI elements
 * @param {string} theme - 'dark' or 'light'
 */
function setTheme(theme) {
    document.documentElement.setAttribute('data-theme', theme);
    localStorage.setItem('theme', theme);
    
    // Update toggle button UI
    if (theme === 'dark') {
        themeIcon.textContent = '☀️';
        themeText.textContent = 'Light Mode';
    } else {
        themeIcon.textContent = '🌙';
        themeText.textContent = 'Dark Mode';
    }
}

/**
 * Toggle between dark and light themes
 */
function toggleTheme() {
    const currentTheme = document.documentElement.getAttribute('data-theme');
    const newTheme = currentTheme === 'dark' ? 'light' : 'dark';
    setTheme(newTheme);
}

// Theme toggle event listener
themeToggle.addEventListener('click', toggleTheme);

// ===================================
// Product Card Functions (Part 1)
// ===================================

/**
 * Handle image loading errors - show fallback placeholder
 * @param {HTMLImageElement} img - The image element that failed to load
 */
function handleImageError(img) {
    img.style.display = 'none';
    imageFallback.classList.add('show');
}

/**
 * Show success message when product is added to cart
 */
function addToCart() {
    // Show success message
    cartMessage.textContent = '✓ Product added to cart successfully!';
    cartMessage.classList.add('show');
    
    // Hide message after 3 seconds
    setTimeout(() => {
        cartMessage.classList.remove('show');
        // Clear text after animation
        setTimeout(() => {
            cartMessage.textContent = '';
        }, 300);
    }, 3000);
}

// Add to Cart button event listener
addToCartBtn.addEventListener('click', addToCart);

// ===================================
// Form Validation Functions (Part 2 & 3)
// ===================================

/**
 * Validation rules and error messages
 */
const validationRules = {
    fullName: {
        validate: (value) => value.trim().length > 0,
        errorMessage: 'Full name is required'
    },
    email: {
        validate: (value) => {
            // Standard email regex pattern
            const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            return emailPattern.test(value.trim());
        },
        errorMessage: 'Please enter a valid email address'
    },
    password: {
        validate: (value) => value.length >= 8,
        errorMessage: 'Password must be at least 8 characters long'
    },
    confirmPassword: {
        validate: (value) => {
            const password = passwordInput.value;
            return value === password && value.length > 0;
        },
        errorMessage: 'Passwords do not match'
    }
};

/**
 * Display error message for an input field
 * @param {HTMLInputElement} input - The input element
 * @param {string} message - Error message to display
 */
function showError(input, message) {
    const errorElement = document.getElementById(`${input.id}-error`);
    
    // Add error class to input
    input.classList.add('error');
    input.classList.remove('success');
    
    // Set error message
    errorElement.textContent = message;
}

/**
 * Clear error message for an input field
 * @param {HTMLInputElement} input - The input element
 */
function clearError(input) {
    const errorElement = document.getElementById(`${input.id}-error`);
    
    // Remove error class and add success class
    input.classList.remove('error');
    if (input.value.trim().length > 0) {
        input.classList.add('success');
    } else {
        input.classList.remove('success');
    }
    
    // Clear error message
    errorElement.textContent = '';
}

/**
 * Validate a single input field
 * @param {HTMLInputElement} input - The input element to validate
 * @returns {boolean} - Whether the input is valid
 */
function validateField(input) {
    const fieldName = input.id;
    const rule = validationRules[fieldName];
    
    if (!rule) return true;
    
    const isValid = rule.validate(input.value);
    
    if (!isValid) {
        showError(input, rule.errorMessage);
    } else {
        clearError(input);
    }
    
    return isValid;
}

/**
 * Validate all form fields
 * @returns {boolean} - Whether all fields are valid
 */
function validateForm() {
    const inputs = [fullNameInput, emailInput, passwordInput, confirmPasswordInput];
    let isFormValid = true;
    
    inputs.forEach(input => {
        const isFieldValid = validateField(input);
        if (!isFieldValid) {
            isFormValid = false;
        }
    });
    
    return isFormValid;
}

/**
 * Clear all form fields and reset state
 */
function resetForm() {
    registrationForm.reset();
    
    // Remove all validation classes
    const inputs = [fullNameInput, emailInput, passwordInput, confirmPasswordInput];
    inputs.forEach(input => {
        input.classList.remove('error', 'success');
        const errorElement = document.getElementById(`${input.id}-error`);
        errorElement.textContent = '';
    });
    
    // Reset password visibility
    passwordInput.type = 'password';
    confirmPasswordInput.type = 'password';
    passwordToggle.querySelector('.eye-icon').textContent = '👁️';
    confirmPasswordToggle.querySelector('.eye-icon').textContent = '👁️';
}

/**
 * Show success message after form submission
 */
function showFormSuccess() {
    formSuccess.textContent = '✓ Registration successful! Welcome aboard!';
    formSuccess.classList.add('show');
    
    // Hide message after 5 seconds
    setTimeout(() => {
        formSuccess.classList.remove('show');
        setTimeout(() => {
            formSuccess.textContent = '';
        }, 300);
    }, 5000);
}

// ===================================
// Form Event Listeners (Part 2 & 5)
// ===================================

// Blur event validation for each input field
fullNameInput.addEventListener('blur', () => validateField(fullNameInput));
emailInput.addEventListener('blur', () => validateField(emailInput));
passwordInput.addEventListener('blur', () => {
    validateField(passwordInput);
    // Also re-validate confirm password if it has a value
    if (confirmPasswordInput.value.length > 0) {
        validateField(confirmPasswordInput);
    }
});
confirmPasswordInput.addEventListener('blur', () => validateField(confirmPasswordInput));

// Real-time validation - clear errors as user types correct values
fullNameInput.addEventListener('input', () => {
    if (fullNameInput.classList.contains('error')) {
        validateField(fullNameInput);
    }
});

emailInput.addEventListener('input', () => {
    if (emailInput.classList.contains('error')) {
        validateField(emailInput);
    }
});

passwordInput.addEventListener('input', () => {
    if (passwordInput.classList.contains('error')) {
        validateField(passwordInput);
    }
    // Re-validate confirm password if it has a value
    if (confirmPasswordInput.value.length > 0 && confirmPasswordInput.classList.contains('error')) {
        validateField(confirmPasswordInput);
    }
});

confirmPasswordInput.addEventListener('input', () => {
    if (confirmPasswordInput.classList.contains('error')) {
        validateField(confirmPasswordInput);
    }
});

// Form submission handler
registrationForm.addEventListener('submit', (event) => {
    // Prevent default form submission
    event.preventDefault();
    
    // Validate all fields
    const isValid = validateForm();
    
    if (isValid) {
        // Form is valid - show success and reset
        showFormSuccess();
        resetForm();
    }
    // If not valid, errors are already displayed by validateForm()
});

// ===================================
// Password Visibility Toggle (Part 4)
// ===================================

/**
 * Toggle password visibility for an input field
 * @param {HTMLInputElement} input - The password input element
 * @param {HTMLButtonElement} toggleBtn - The toggle button element
 */
function togglePasswordVisibility(input, toggleBtn) {
    const eyeIcon = toggleBtn.querySelector('.eye-icon');
    
    if (input.type === 'password') {
        input.type = 'text';
        eyeIcon.textContent = '🙈';
        toggleBtn.setAttribute('aria-label', 'Hide password');
    } else {
        input.type = 'password';
        eyeIcon.textContent = '👁️';
        toggleBtn.setAttribute('aria-label', 'Show password');
    }
}

// Password toggle event listeners
passwordToggle.addEventListener('click', () => {
    togglePasswordVisibility(passwordInput, passwordToggle);
});

confirmPasswordToggle.addEventListener('click', () => {
    togglePasswordVisibility(confirmPasswordInput, confirmPasswordToggle);
});

// ===================================
// Initialize Application
// ===================================

/**
 * Initialize all application features
 */
function init() {
    // Initialize theme
    initializeTheme();
    
    // Log initialization
    console.log('Application initialized successfully');
}

// Run initialization when DOM is fully loaded
document.addEventListener('DOMContentLoaded', init);

// Also run if DOM is already loaded
if (document.readyState === 'complete' || document.readyState === 'interactive') {
    init();
}
