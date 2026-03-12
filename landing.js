/* ============================================
   LANDING PAGE JAVASCRIPT
   Navigation and Interactions
   ============================================ */

/**
 * Navigate to a specified page
 * @param {string} page - The page to navigate to (login.html, signup.html, etc.)
 */
function navigateTo(page) {
    window.location.href = page;
}

/**
 * Initialize page - runs on page load
 */
document.addEventListener('DOMContentLoaded', function() {
    // Add click handlers with smooth animation
    const buttons = document.querySelectorAll('.btn, .nav-login-btn, .nav-signup-btn');
    buttons.forEach(button => {
        button.addEventListener('mousedown', function() {
            this.style.transform = 'scale(0.98)';
        });
        button.addEventListener('mouseup', function() {
            this.style.transform = '';
        });
    });

    // Logo click - return to landing
    const logo = document.querySelector('.logo');
    if (logo) {
        logo.addEventListener('click', function() {
            window.location.href = 'home.html';
        });
    }
});

/**
 * Smooth scroll animation for page sections
 */
function smoothScroll(elementId) {
    const element = document.getElementById(elementId);
    if (element) {
        element.scrollIntoView({ behavior: 'smooth' });
    }
}
