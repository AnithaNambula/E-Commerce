
async function handleSignup() {
    console.log('🚀 Starting signup process...');
    
    // Get form values using multiple selectors to ensure we find the inputs
    const fullNameInput = document.querySelector('input[placeholder*="Full Name"], input[name="name"], input[name="fullName"], #fullName, #name') || 
                         document.querySelectorAll('input[type="text"]')[0];
    const emailInput = document.querySelector('input[placeholder*="Email"], input[name="email"], input[type="email"], #email') || 
                      document.querySelectorAll('input[type="email"]')[0];
    const passwordInput = document.querySelector('input[placeholder*="Password"]:not([placeholder*="Confirm"]), input[name="password"], #password') || 
                         document.querySelectorAll('input[type="password"]')[0];
    const confirmPasswordInput = document.querySelector('input[placeholder*="Confirm"], input[name="confirmPassword"], #confirmPassword') || 
                                document.querySelectorAll('input[type="password"]')[1];
    
    console.log('📋 Found inputs:', {
        fullName: !!fullNameInput,
        email: !!emailInput,
        password: !!passwordInput,
        confirmPassword: !!confirmPasswordInput
    });
    
    if (!fullNameInput || !emailInput || !passwordInput || !confirmPasswordInput) {
        alert('Could not find all form inputs. Please check the form structure.');
        return;
    }
    
    const fullName = fullNameInput.value.trim();
    const email = emailInput.value.trim();
    const password = passwordInput.value;
    const confirmPassword = confirmPasswordInput.value;
    
    console.log('📊 Form data:', { 
        fullName: fullName || 'empty', 
        email: email || 'empty', 
        password: password ? 'provided' : 'empty', 
        confirmPassword: confirmPassword ? 'provided' : 'empty' 
    });
    
    // Validation
    if (!fullName || !email || !password || !confirmPassword) {
        alert('All fields are required');
        return;
    }
    
    if (password !== confirmPassword) {
        alert('Passwords do not match');
        return;
    }
    
    if (password.length < 6) {
        alert('Password must be at least 6 characters long');
        return;
    }
    
    // Email validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
        alert('Please enter a valid email address');
        return;
    }
    
    try {
        console.log('🌐 Sending request to backend...');
        
        // Send data to backend
        const response = await fetch(`${process.env.API_BASE_URL}/register`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                'Accept': 'application/json'
            },
            body: JSON.stringify({
                name: fullName,
                email: email,
                password: password,
                confirmPassword: confirmPassword
            })
        });
        
        console.log('📡 Response status:', response.status);
        
        const data = await response.json();
        console.log('📦 Response data:', data);
        
        if (response.ok) {
            alert('✅ Account created successfully! Welcome to ShopVibe!');
            
            // Clear form
            fullNameInput.value = '';
            emailInput.value = '';
            passwordInput.value = '';
            confirmPasswordInput.value = '';
            
            // Optional: redirect to login page after 2 seconds
            setTimeout(() => {
                // window.location.href = '/login';
                console.log('Ready to redirect to login page');
            }, 2000);
            
        } else {
            alert('❌ Registration failed: ' + data.message);
        }
        
    } catch (error) {
        console.error('💥 Signup error:', error);
        alert('❌ Cannot connect to server. Please make sure:\n1. Backend is running on port 5000\n2. You have internet connection\n3. No firewall is blocking the request');
    }
}

// Add event listener when page loads
document.addEventListener('DOMContentLoaded', function() {
    console.log('📄 Page loaded, setting up event listeners...');
    
    // Find the Create Account button using multiple selectors
    const createAccountBtn = document.querySelector('button[type="submit"]') || 
                            document.querySelector('button:contains("Create Account")') || 
                            document.querySelector('.create-account-btn') ||
                            document.querySelector('button');
    
    if (createAccountBtn) {
        console.log('🔘 Found Create Account button:', createAccountBtn.textContent);
        
        // Add new event listener
        createAccountBtn.addEventListener('click', function(e) {
            e.preventDefault(); // Prevent default form submission
            e.stopPropagation(); // Stop event bubbling
            console.log('🖱️ Create Account button clicked');
            handleSignup();
        });
        
        console.log('✅ Event listener added to Create Account button');
    } else {
        console.error('❌ Create Account button not found');
    }
    
    // Also try to find and handle form submission
    const form = document.querySelector('form');
    if (form) {
        form.addEventListener('submit', function(e) {
            e.preventDefault();
            console.log('📝 Form submitted');
            handleSignup();
        });
        console.log('✅ Form submit handler added');
    }
});

// Alternative function that can be called directly
function createAccount() {
    console.log('🔄 createAccount() called directly');
    handleSignup();
}

// Global function for testing
window.testSignup = function() {
    console.log('🧪 Testing signup functionality...');
    handleSignup();
};