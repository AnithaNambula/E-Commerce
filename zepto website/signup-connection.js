async function handleSignup() {
 
    const fullName = document.querySelector('input[placeholder="Full Name"], input[name="name"], #fullName, #name').value;
    const email = document.querySelector('input[placeholder="Email"], input[name="email"], #email').value;
    const password = document.querySelector('input[placeholder="Password"], input[name="password"], #password').value;
    const confirmPassword = document.querySelector('input[placeholder="Confirm Password"], input[name="confirmPassword"], #confirmPassword').value;
    
    console.log('Form data:', { fullName, email, password, confirmPassword });
    
   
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
    
    try {
        console.log('Sending request to backend...');
        
      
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
        
        console.log('Response status:', response.status);
        
        const data = await response.json();
        console.log('Response data:', data);
        
        if (response.ok) {
            alert('Account created successfully! Welcome to ShopVibe!');
            document.querySelector('input[placeholder="Full Name"], input[name="name"], #fullName, #name').value = '';
            document.querySelector('input[placeholder="Email"], input[name="email"], #email').value = '';
            document.querySelector('input[placeholder="Password"], input[name="password"], #password').value = '';
            document.querySelector('input[placeholder="Confirm Password"], input[name="confirmPassword"], #confirmPassword').value = '';
            
        } else {
            alert('Error: ' + data.message);
        }
        
    } catch (error) {
        console.error('Signup error:', error);
        alert('Cannot connect to server. Make sure backend is running on port 5000');
    }
}


document.addEventListener('DOMContentLoaded', function() {
 
    const createAccountBtn = document.querySelector('button[type="submit"], .create-account-btn, button:contains("Create Account")') || 
                            document.querySelector('button');
    
    if (createAccountBtn) {
        createAccountBtn.addEventListener('click', function(e) {
            e.preventDefault();
            handleSignup();
        });
        console.log('Event listener added to Create Account button');
    } else {
        console.error('Create Account button not found');
    }
});


function createAccount() {
    handleSignup();
}