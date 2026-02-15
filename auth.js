document.addEventListener('DOMContentLoaded', () => {
    // Check if already logged in
    const user = JSON.parse(localStorage.getItem('prepAIUser'));
    if (user && window.location.pathname.includes('login.html')) {
        // window.location.href = 'index.html'; // Optional: Auto-redirect if already logged in
    }

    // Elements
    const loginForm = document.getElementById('login-form');
    const signupForm = document.getElementById('signup-form');
    const showSignupBtn = document.getElementById('show-signup');
    const showLoginBtn = document.getElementById('show-login');

    // Toggle Forms
    showSignupBtn.addEventListener('click', () => {
        loginForm.classList.remove('active');
        signupForm.classList.add('active');
    });

    showLoginBtn.addEventListener('click', () => {
        signupForm.classList.remove('active');
        loginForm.classList.add('active');
    });

    // Handle Login
    loginForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const email = document.getElementById('login-email').value;
        const password = document.getElementById('login-password').value;

        // Simple validation simulation
        if (email && password) {
            // In a real app, verify against DB. Here we simulate success.
            // Check if user exists in local mock DB or just allow test login
            const storedUsers = JSON.parse(localStorage.getItem('prepAIUsers')) || [];
            const validUser = storedUsers.find(u => u.email === email && u.password === password);

            if (validUser || email === 'admin@test.com') { // simplified for demo
                const userData = validUser || { name: 'Admin User', email: email, role: 'Premium' };
                localStorage.setItem('prepAIUser', JSON.stringify(userData));
                window.location.href = 'index.html';
            } else {
                alert('Invalid credentials! Try creating an account.');
            }
        }
    });

    // Google Login Simulation
    const googleBtn = document.getElementById('google-login-btn');
    if (googleBtn) {
        googleBtn.addEventListener('click', () => {
            const width = 500;
            const height = 600;
            const left = (screen.width / 2) - (width / 2);
            const top = (screen.height / 2) - (height / 2);

            // Open a blank popup to simulate Google Auth Window
            const popup = window.open("", "Google Login", `width=${width},height=${height},top=${top},left=${left}`);

            popup.document.write(`
                <html>
                <head>
                    <title>Google Sign-In</title>
                    <style>
                        body { font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif; display: flex; flex-direction: column; align-items: center; justify-content: center; height: 100vh; margin: 0; background: #fff; }
                        .loader { border: 4px solid #f3f3f3; border-top: 4px solid #4285F4; border-radius: 50%; width: 40px; height: 40px; animation: spin 1s linear infinite; margin-bottom: 20px; }
                        @keyframes spin { 0% { transform: rotate(0deg); } 100% { transform: rotate(360deg); } }
                        h2 { color: #555; font-weight: 500; }
                    </style>
                </head>
                <body>
                    <div class="loader"></div>
                    <h2>Connecting to Google...</h2>
                    <script>
                        setTimeout(() => {
                            window.close();
                            if(window.opener) window.opener.postMessage('google-login-success', '*');
                        }, 2000);
                    </script>
                </body>
                </html>
            `);

            // Listen for the popup closing or message
            window.addEventListener('message', (event) => {
                if (event.data === 'google-login-success') {
                    const googleUser = {
                        name: "Google User",
                        email: "user@gmail.com",
                        role: "Premium",
                        provider: "google"
                    };
                    localStorage.setItem('prepAIUser', JSON.stringify(googleUser));

                    // Show success on parent
                    const btnContent = googleBtn.innerHTML;
                    googleBtn.innerHTML = '<i class="fa-solid fa-circle-check"></i> Success';
                    googleBtn.style.borderColor = 'var(--success-color)';
                    googleBtn.style.color = 'var(--success-color)';

                    setTimeout(() => {
                        window.location.href = 'index.html';
                    }, 1000);
                }
            }, { once: true });
        });
    }

    // Handle Signup
    signupForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const name = document.getElementById('signup-name').value;
        const email = document.getElementById('signup-email').value;
        const password = document.getElementById('signup-password').value;

        if (name && email && password) {
            const newUser = { name, email, password, role: 'Free Tier' };

            // Save to mock DB
            const storedUsers = JSON.parse(localStorage.getItem('prepAIUsers')) || [];
            storedUsers.push(newUser);
            localStorage.setItem('prepAIUsers', JSON.stringify(storedUsers));

            // Auto login
            localStorage.setItem('prepAIUser', JSON.stringify(newUser));

            alert('Account created successfully! Redirecting...');
            window.location.href = 'index.html';
        }
    });
});
