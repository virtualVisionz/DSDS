// Authentication System
class AuthSystem {
    constructor() {
        this.users = this.loadUsers();
        this.currentUser = this.getCurrentUser();
        this.init();
    }

    // Initialize auth system
    init() {
        // Check if user is logged in
        if (this.currentUser && window.location.pathname !== '/' && !window.location.pathname.includes('/index')) {
            // If on login/register page and already logged in, redirect to email client
            if (window.location.pathname.includes('/login') || window.location.pathname.includes('/register')) {
                window.location.href = '/index.html';
            }
        } else if (!this.currentUser && !window.location.pathname.includes('/login') && !window.location.pathname.includes('/register')) {
            // If not logged in and not on auth pages, redirect to login
            window.location.href = '/login.html';
        }

        // Setup form handlers based on current page
        this.setupFormHandlers();
    }

    // Load users from localStorage
    loadUsers() {
        const stored = localStorage.getItem('emailUsers');
        return stored ? JSON.parse(stored) : this.getDefaultUsers();
    }

    // Save users to localStorage
    saveUsers() {
        localStorage.setItem('emailUsers', JSON.stringify(this.users));
    }

    // Get default demo users
    getDefaultUsers() {
        return [
            {
                id: 1,
                fullname: 'Demo User',
                email: 'demo@example.com',
                password: this.hashPassword('demo123'),
                createdAt: new Date().toISOString()
            },
            {
                id: 2,
                fullname: 'John Doe',
                email: 'john@example.com',
                password: this.hashPassword('password123'),
                createdAt: new Date().toISOString()
            }
        ];
    }

    // Get current logged in user
    getCurrentUser() {
        const userData = localStorage.getItem('emailCurrentUser');
        return userData ? JSON.parse(userData) : null;
    }

    // Set current logged in user
    setCurrentUser(user) {
        localStorage.setItem('emailCurrentUser', JSON.stringify(user));
        this.currentUser = user;
    }

    // Clear current user (logout)
    clearCurrentUser() {
        localStorage.removeItem('emailCurrentUser');
        this.currentUser = null;
    }

    // Hash password (simple hash for demo)
    hashPassword(password) {
        // In production, use proper hashing like bcrypt
        return btoa(password + 'salt');
    }

    // Verify password
    verifyPassword(password, hash) {
        return this.hashPassword(password) === hash;
    }

    // Validate email
    validateEmail(email) {
        const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        return re.test(email);
    }

    // Validate password strength
    validatePassword(password) {
        return password.length >= 6;
    }

    // Register new user
    register(fullname, email, password) {
        // Check if email already exists
        if (this.users.find(user => user.email === email)) {
            return { success: false, message: 'Email already registered' };
        }

        // Validate inputs
        if (!fullname || !email || !password) {
            return { success: false, message: 'All fields are required' };
        }

        if (!this.validateEmail(email)) {
            return { success: false, message: 'Invalid email address' };
        }

        if (!this.validatePassword(password)) {
            return { success: false, message: 'Password must be at least 6 characters' };
        }

        // Create new user
        const newUser = {
            id: Date.now(),
            fullname: fullname.trim(),
            email: email.trim().toLowerCase(),
            password: this.hashPassword(password),
            createdAt: new Date().toISOString()
        };

        // Save user
        this.users.push(newUser);
        this.saveUsers();

        return { success: true, message: 'Account created successfully!' };
    }

    // Login user
    login(email, password, remember = false) {
        // Find user by email
        const user = this.users.find(u => u.email === email.trim().toLowerCase());
        
        if (!user) {
            return { success: false, message: 'Invalid email or password' };
        }

        // Verify password
        if (!this.verifyPassword(password, user.password)) {
            return { success: false, message: 'Invalid email or password' };
        }

        // Create user session (without password)
        const userSession = {
            id: user.id,
            fullname: user.fullname,
            email: user.email,
            createdAt: user.createdAt
        };

        // Set current user
        this.setCurrentUser(userSession);

        // Set remember me
        if (remember) {
            localStorage.setItem('emailRememberMe', 'true');
        }

        return { success: true, message: 'Login successful!' };
    }

    // Logout user
    logout() {
        this.clearCurrentUser();
        localStorage.removeItem('emailRememberMe');
        window.location.href = '/login.html';
    }

    // Setup form handlers
    setupFormHandlers() {
        // Login form
        const loginForm = document.getElementById('login-form');
        if (loginForm) {
            loginForm.addEventListener('submit', (e) => {
                e.preventDefault();
                this.handleLogin();
            });

            // Toggle password visibility
            const togglePassword = document.getElementById('toggle-password');
            const passwordInput = document.getElementById('password');
            if (togglePassword && passwordInput) {
                togglePassword.addEventListener('click', () => {
                    const type = passwordInput.getAttribute('type') === 'password' ? 'text' : 'password';
                    passwordInput.setAttribute('type', type);
                    togglePassword.querySelector('i').classList.toggle('fa-eye');
                    togglePassword.querySelector('i').classList.toggle('fa-eye-slash');
                });
            }

            // Check remember me
            const rememberCheckbox = document.getElementById('remember');
            const emailInput = document.getElementById('email');
            if (localStorage.getItem('emailRememberMe') === 'true' && emailInput && rememberCheckbox) {
                emailInput.value = this.currentUser?.email || '';
                rememberCheckbox.checked = true;
            }
        }

        // Register form
        const registerForm = document.getElementById('register-form');
        if (registerForm) {
            registerForm.addEventListener('submit', (e) => {
                e.preventDefault();
                this.handleRegister();
            });

            // Toggle password visibility
            const togglePassword = document.getElementById('toggle-password');
            const passwordInput = document.getElementById('password');
            if (togglePassword && passwordInput) {
                togglePassword.addEventListener('click', () => {
                    const type = passwordInput.getAttribute('type') === 'password' ? 'text' : 'password';
                    passwordInput.setAttribute('type', type);
                    togglePassword.querySelector('i').classList.toggle('fa-eye');
                    togglePassword.querySelector('i').classList.toggle('fa-eye-slash');
                });
            }

            // Toggle confirm password visibility
            const toggleConfirmPassword = document.getElementById('toggle-confirm-password');
            const confirmPasswordInput = document.getElementById('confirm-password');
            if (toggleConfirmPassword && confirmPasswordInput) {
                toggleConfirmPassword.addEventListener('click', () => {
                    const type = confirmPasswordInput.getAttribute('type') === 'password' ? 'text' : 'password';
                    confirmPasswordInput.setAttribute('type', type);
                    toggleConfirmPassword.querySelector('i').classList.toggle('fa-eye');
                    toggleConfirmPassword.querySelector('i').classList.toggle('fa-eye-slash');
                });
            }
        }
    }

    // Handle login
    handleLogin() {
        const email = document.getElementById('email').value;
        const password = document.getElementById('password').value;
        const remember = document.getElementById('remember').checked;

        const result = this.login(email, password, remember);
        
        if (result.success) {
            this.showNotification(result.message, 'success');
            setTimeout(() => {
                window.location.href = '/index.html';
            }, 1000);
        } else {
            this.showNotification(result.message, 'error');
        }
    }

    // Handle registration
    handleRegister() {
        const fullname = document.getElementById('fullname').value;
        const email = document.getElementById('email').value;
        const password = document.getElementById('password').value;
        const confirmPassword = document.getElementById('confirm-password').value;
        const terms = document.getElementById('terms').checked;

        // Check if passwords match
        if (password !== confirmPassword) {
            this.showNotification('Passwords do not match', 'error');
            return;
        }

        // Check terms acceptance
        if (!terms) {
            this.showNotification('Please accept the terms and conditions', 'error');
            return;
        }

        const result = this.register(fullname, email, password);
        
        if (result.success) {
            this.showNotification(result.message, 'success');
            setTimeout(() => {
                // Auto-login after registration
                this.login(email, password);
                window.location.href = '/index.html';
            }, 1500);
        } else {
            this.showNotification(result.message, 'error');
        }
    }

    // Show notification
    showNotification(message, type = 'info') {
        const notification = document.createElement('div');
        const bgColor = type === 'success' ? 'bg-green-500' : type === 'error' ? 'bg-red-500' : 'bg-blue-500';
        notification.className = `fixed top-4 right-4 ${bgColor} text-white px-6 py-3 rounded-lg shadow-lg z-50 transform transition-all duration-300 translate-x-full`;
        notification.innerHTML = `
            <div class="flex items-center">
                <i class="fas ${type === 'success' ? 'fa-check-circle' : type === 'error' ? 'fa-exclamation-circle' : 'fa-info-circle'} mr-2"></i>
                <span>${message}</span>
            </div>
        `;
        
        document.body.appendChild(notification);
        
        // Animate in
        setTimeout(() => {
            notification.classList.remove('translate-x-full');
        }, 100);
        
        // Remove after 3 seconds
        setTimeout(() => {
            notification.classList.add('translate-x-full');
            setTimeout(() => {
                notification.remove();
            }, 300);
        }, 3000);
    }
}

// Initialize auth system
const auth = new AuthSystem();

// Export for use in other scripts
if (typeof module !== 'undefined' && module.exports) {
    module.exports = AuthSystem;
}
