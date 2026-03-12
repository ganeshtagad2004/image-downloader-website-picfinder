// ============================================
// PICFINDER - AUTHENTICATION MODULE
// User registration, login, logout, and session management
// ============================================

// ============ LOCAL STORAGE HELPERS ============

/**
 * Retrieve users array from localStorage
 * @returns {Array} Array of user objects
 */
function getUsers() {
    return JSON.parse(localStorage.getItem('users') || '[]');
}

/**
 * Save users array to localStorage
 * @param {Array} users - Array of user objects to save
 */
function saveUsers(users) {
    localStorage.setItem('users', JSON.stringify(users));
}

/**
 * Get current logged-in user from localStorage
 * @returns {Object|null} User object or null if not logged in
 */
function getLoggedInUser() {
    return JSON.parse(localStorage.getItem('loggedInUser'));
}

/**
 * Save logged-in user to localStorage
 * @param {Object} user - User object {name, email}
 */
function setLoggedInUser(user) {
    localStorage.setItem('loggedInUser', JSON.stringify(user));
}

/**
 * Clear logged-in user from localStorage (logout)
 */
function clearLoggedInUser() {
    localStorage.removeItem('loggedInUser');
}

// ============ NAVIGATION & UTILITIES ============

/**
 * Redirect to a different page
 * @param {string} to - Target page URL
 */
function redirect(to) {
    window.location.href = to;
}

/**
 * Display error message in an element
 * @param {Element} el - Error message container element
 * @param {string} message - Error message text
 */
function showError(el, message) {
    el.textContent = message;
}

/**
 * Clear error message from an element
 * @param {Element} el - Error message container element
 */
function clearError(el) {
    el.textContent = '';
}

// ============ PASSWORD VISIBILITY TOGGLE ============

/**
 * Setup password show/hide toggle functionality
 * Switches between password and text input types
 * @param {string} toggleBtnId - ID of toggle button element
 * @param {string} inputId - ID of password input element
 */
function setupPasswordToggle(toggleBtnId, inputId) {
    const toggle = document.getElementById(toggleBtnId);
    const input = document.getElementById(inputId);
    if (!toggle || !input) return;
    
    toggle.addEventListener('click', () => {
        if (input.type === 'password') {
            input.type = 'text';
            toggle.classList.remove('fa-eye');
            toggle.classList.add('fa-eye-slash');
        } else {
            input.type = 'password';
            toggle.classList.remove('fa-eye-slash');
            toggle.classList.add('fa-eye');
        }
    });
}

// ============ PAGE-SPECIFIC HANDLERS ============

/**
 * Handle signup page - process form submission
 * Validates user input, creates account, and auto-logs in user
 */
function handleSignupPage() {
    // Redirect to main app if already logged in
    if (getLoggedInUser()) {
        redirect('index.html');
        return;
    }

    const form = document.getElementById('signupForm');
    if (!form) return;

    // Setup password field toggles
    setupPasswordToggle('toggleSignupPwd', 'signupPassword');
    setupPasswordToggle('toggleSignupConfirm', 'signupConfirm');

    form.addEventListener('submit', e => {
        e.preventDefault();

        // Collect form inputs
        const nameEl = document.getElementById('signupName');
        const emailEl = document.getElementById('signupEmail');
        const pwdEl = document.getElementById('signupPassword');
        const confEl = document.getElementById('signupConfirm');

        let valid = true;

        // Validation: Name
        if (nameEl.value.trim() === '') {
            showError(document.getElementById('signupNameError'), 'Name is required');
            valid = false;
        } else {
            clearError(document.getElementById('signupNameError'));
        }

        // Validation: Email format
        const email = emailEl.value.trim();
        if (email === '') {
            showError(document.getElementById('signupEmailError'), 'Email is required');
            valid = false;
        } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
            showError(document.getElementById('signupEmailError'), 'Invalid email format');
            valid = false;
        } else {
            clearError(document.getElementById('signupEmailError'));
        }

        // Validation: Password length
        const pwd = pwdEl.value;
        if (pwd.length < 6) {
            showError(document.getElementById('signupPasswordError'), 'Password must be 6+ characters');
            valid = false;
        } else {
            clearError(document.getElementById('signupPasswordError'));
        }

        // Validation: Password match
        if (confEl.value !== pwd) {
            showError(document.getElementById('signupConfirmError'), 'Passwords do not match');
            valid = false;
        } else {
            clearError(document.getElementById('signupConfirmError'));
        }

        if (!valid) return;

        // Check for duplicate email
        const users = getUsers();
        if (users.find(u => u.email.toLowerCase() === email.toLowerCase())) {
            showError(document.getElementById('signupEmailError'), 'Email already registered');
            return;
        }

        // Create and save new user
        users.push({ name: nameEl.value.trim(), email, password: pwd });
        saveUsers(users);

        // Auto-login and redirect to app
        setLoggedInUser({ name: nameEl.value.trim(), email });
        redirect('index.html');
    });
}

/**
 * Handle login page - process form submission
 * Validates credentials and logs in user
 */
function handleLoginPage() {
    // Redirect to main app if already logged in
    if (getLoggedInUser()) {
        redirect('index.html');
        return;
    }

    const form = document.getElementById('loginForm');
    if (!form) return;

    // Setup password field toggle
    setupPasswordToggle('toggleLoginPwd', 'loginPassword');

    form.addEventListener('submit', e => {
        e.preventDefault();
        const emailEl = document.getElementById('loginEmail');
        const pwdEl = document.getElementById('loginPassword');

        let valid = true;

        // Validation: Email required
        const email = emailEl.value.trim();
        if (email === '') {
            showError(document.getElementById('loginEmailError'), 'Email required');
            valid = false;
        } else {
            clearError(document.getElementById('loginEmailError'));
        }

        // Validation: Password required
        if (pwdEl.value === '') {
            showError(document.getElementById('loginPasswordError'), 'Password required');
            valid = false;
        } else {
            clearError(document.getElementById('loginPasswordError'));
        }

        if (!valid) return;

        // Check credentials against stored users
        const users = getUsers();
        const user = users.find(u => u.email.toLowerCase() === email.toLowerCase() && u.password === pwdEl.value);
        
        if (!user) {
            showError(document.getElementById('loginPasswordError'), 'Invalid credentials');
            return;
        }

        // Login successful - save user and redirect
        setLoggedInUser({ name: user.name, email: user.email });
        redirect('index.html');
    });
}

/**
 * Protect main app page (index.html)
 * Checks if user is logged in, shows username, and wires logout button
 */
function protectMainPage() {
    const user = getLoggedInUser();
    
    // Redirect to login if not authenticated
    if (!user) {
        redirect('login.html');
        return;
    }

    // Display username and setup logout
    const nameSpan = document.getElementById('username');
    const logoutBtn = document.getElementById('logoutBtn');
    
    if (nameSpan) nameSpan.textContent = `Hi, ${user.name}`;
    
    if (logoutBtn) {
        logoutBtn.addEventListener('click', () => {
            // Clear session and redirect to login
            clearLoggedInUser();
            redirect('login.html');
        });
    }
}

// ============ INITIALIZATION ============

/**
 * Initialize authentication on page load
 * Detects current page and runs appropriate handler
 * - signup.html → handleSignupPage()
 * - login.html → handleLoginPage()
 * - index.html → protectMainPage() (requires authentication)
 * - root (/) → Redirect to home.html
 */
(function() {
    const path = window.location.pathname;
    
    if (path.endsWith('signup.html')) {
        handleSignupPage();
    } else if (path.endsWith('login.html')) {
        handleLoginPage();
    } else if (path.endsWith('index.html')) {
        // Only protect the main app page when explicitly accessing index.html
        protectMainPage();
    } else if (path === '/' || path === '') {
        // Redirect root access to the landing page (no auth required)
        redirect('home.html');
    }
})();
