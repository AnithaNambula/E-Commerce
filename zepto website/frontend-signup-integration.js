
async function handleSignup(event) {
    event.preventDefault(); 
    
    // Get form data
    const fullName = document.getElementById('fullName').value; 
    const email = document.getElementById('email').value;
    const password = document.getElementById('password').value;
    const confirmPassword = document.getElementById('confirmPassword').value;
    
    // Basic validation
    if (!fullName || !email || !password || !confirmPassword) {
        showError("All fields are required");
        return;
    }
    
    if (password !== confirmPassword) {
        showError("Passwords do not match");
        return;
    }
    
    if (password.length < 6) {
        showError("Password must be at least 6 characters long");
        return;
    }
    
    try {
        // Show loading state
        const submitButton = document.getElementById('submitButton');
        submitButton.disabled = true;
        submitButton.textContent = 'Creating Account...';
        
        // Send data to backend
        const response = await fetch(`${process.env.API_BASE_URL}/register`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({
                name: fullName,
                email: email,
                password: password,
                confirmPassword: confirmPassword
            })
        });
        
        const data = await response.json();
        
        if (response.ok) {
            // Success! User created
            showSuccess("Account created successfully! Welcome to ShopVibe!");
            
            // Optional: Redirect to login page or dashboard
            setTimeout(() => {
                window.location.href = '/login'; // Change this to your login page URL
            }, 2000);
            
        } else {
            // Show error from backend
            showError(data.message || "Failed to create account");
        }
        
    } catch (error) {
        console.error('Signup error:', error);
        showError("Cannot connect to server. Please try again.");
        
    } finally {
        // Reset button
        const submitButton = document.getElementById('submitButton');
        submitButton.disabled = false;
        submitButton.textContent = 'Create Account';
    }
}

// Function to show error messages
function showError(message) {
    // Remove any existing messages
    removeMessages();
    
    // Create error message element
    const errorDiv = document.createElement('div');
    errorDiv.id = 'error-message';
    errorDiv.style.cssText = `
        background: #f8d7da;
        color: #721c24;
        padding: 12px;
        border: 1px solid #f5c6cb;
        border-radius: 4px;
        margin: 10px 0;
        font-size: 14px;
    `;
    errorDiv.textContent = message;
    
    // Insert before the form or submit button
    const form = document.querySelector('form') || document.querySelector('.form-container');
    form.insertBefore(errorDiv, form.firstChild);
}

// Function to show success messages
function showSuccess(message) {
    // Remove any existing messages
    removeMessages();
    
    // Create success message element
    const successDiv = document.createElement('div');
    successDiv.id = 'success-message';
    successDiv.style.cssText = `
        background: #d4edda;
        color: #155724;
        padding: 12px;
        border: 1px solid #c3e6cb;
        border-radius: 4px;
        margin: 10px 0;
        font-size: 14px;
    `;
    successDiv.textContent = message;
    
    // Insert before the form or submit button
    const form = document.querySelector('form') || document.querySelector('.form-container');
    form.insertBefore(successDiv, form.firstChild);
}

// Function to remove existing messages
function removeMessages() {
    const existingError = document.getElementById('error-message');
    const existingSuccess = document.getElementById('success-message');
    
    if (existingError) existingError.remove();
    if (existingSuccess) existingSuccess.remove();
}

// Add event listener to form
document.addEventListener('DOMContentLoaded', function() {
    // Method 1: If you have a form element
    const form = document.querySelector('form');
    if (form) {
        form.addEventListener('submit', handleSignup);
    }
    
    // Method 2: If you have a submit button without form
    const submitButton = document.getElementById('submitButton') || 
                        document.querySelector('button[type="submit"]') ||
                        document.querySelector('.create-account-btn');
    
    if (submitButton && !form) {
        submitButton.addEventListener('click', handleSignup);
    }
});

// Alternative: If your button has onclick attribute, call this function
function createAccount() {
    handleSignup(event);
}