// DOM Content Loaded
document.addEventListener('DOMContentLoaded', function() {
    console.log('GLOBE VISTA Login Page Loaded!');
    
    // Initialize all functionality
    initLoginPage();
    init3DEffects();
    initFormValidation();
    initGlobeAnimation();
});

// Initialize Login Page
function initLoginPage() {
    // Flip card functionality
    const flipToSignup = document.querySelector('.flip-to-signup');
    const flipToLogin = document.querySelector('.flip-to-login');
    const loginCard = document.querySelector('.login-card-3d');
    
    if (flipToSignup) {
        flipToSignup.addEventListener('click', function(e) {
            e.preventDefault();
            loginCard.classList.add('flipped');
            animateFlip('signup');
        });
    }
    
    if (flipToLogin) {
        flipToLogin.addEventListener('click', function(e) {
            e.preventDefault();
            loginCard.classList.remove('flipped');
            animateFlip('login');
        });
    }
    
    // Form submissions
    const loginForm = document.querySelector('.login-form');
    const signupForm = document.querySelector('.signup-form');
    
    if (loginForm) {
        loginForm.addEventListener('submit', handleLogin);
    }
    
    if (signupForm) {
        signupForm.addEventListener('submit', handleSignup);
    }
    
    // Social login buttons
    const socialButtons = document.querySelectorAll('.social-btn');
    socialButtons.forEach(button => {
        button.addEventListener('click', handleSocialLogin);
    });
}

// 3D Effects Initialization
function init3DEffects() {
    // Parallax effect on mouse move
    document.addEventListener('mousemove', handleParallax);
    
    // Input focus effects
    const inputs = document.querySelectorAll('input');
    inputs.forEach(input => {
        input.addEventListener('focus', enhanceInput3D);
        input.addEventListener('blur', reduceInput3D);
    });
    
    // Button hover effects
    const buttons = document.querySelectorAll('button:not(.social-btn)');
    buttons.forEach(button => {
        button.addEventListener('mouseenter', enhanceButton3D);
        button.addEventListener('mouseleave', reduceButton3D);
    });
    
    // Animate elements on scroll
    initScrollAnimations();
}

// Parallax Effect
function handleParallax(e) {
    const mouseX = e.clientX / window.innerWidth;
    const mouseY = e.clientY / window.innerHeight;
    
    // Move background shapes
    const shapes = document.querySelectorAll('.bg-3d-shape');
    shapes.forEach((shape, index) => {
        const speed = 0.02 + (index * 0.01);
        const x = (mouseX - 0.5) * 50 * speed;
        const y = (mouseY - 0.5) * 50 * speed;
        
        shape.style.transform = `translate(${x}px, ${y}px) rotate(${x + y}deg)`;
    });
    
    // Tilt login card slightly
    const loginCard = document.querySelector('.login-card-3d');
    if (loginCard) {
        const tiltX = (mouseY - 0.5) * 5;
        const tiltY = (mouseX - 0.5) * -5;
        loginCard.style.transform = `perspective(1000px) rotateX(${tiltX}deg) rotateY(${tiltY}deg)`;
    }
}

// Input 3D Effects
function enhanceInput3D(e) {
    const input = e.target;
    const inputGroup = input.closest('.input-group-3d');
    
    if (inputGroup) {
        inputGroup.style.transform = 'translateZ(30px) scale(1.02)';
        inputGroup.style.transition = 'transform 0.3s ease';
    }
}

function reduceInput3D(e) {
    const input = e.target;
    const inputGroup = input.closest('.input-group-3d');
    
    if (inputGroup) {
        inputGroup.style.transform = 'translateZ(10px) scale(1)';
    }
}

// Button 3D Effects
function enhanceButton3D(e) {
    const button = e.target;
    button.style.transform = 'translateY(-2px) translateZ(20px)';
    button.style.boxShadow = '0 10px 25px rgba(37, 99, 235, 0.3), 0 0 30px rgba(37, 99, 235, 0.2)';
}

function reduceButton3D(e) {
    const button = e.target;
    button.style.transform = 'translateY(0) translateZ(10px)';
    button.style.boxShadow = '0 5px 15px rgba(0, 0, 0, 0.1)';
}

// Flip Animation
function animateFlip(direction) {
    const loginCard = document.querySelector('.login-card-inner');
    loginCard.style.transition = 'transform 0.8s cubic-bezier(0.4, 0.2, 0.2, 1)';
    
    // Add some extra 3D effect during flip
    if (direction === 'signup') {
        loginCard.style.transform = 'rotateY(180deg) scale(1.05)';
        setTimeout(() => {
            loginCard.style.transform = 'rotateY(180deg) scale(1)';
        }, 400);
    } else {
        loginCard.style.transform = 'rotateY(0deg) scale(1.05)';
        setTimeout(() => {
            loginCard.style.transform = 'rotateY(0deg) scale(1)';
        }, 400);
    }
}

// Form Validation
function initFormValidation() {
    const forms = document.querySelectorAll('form');
    
    forms.forEach(form => {
        form.addEventListener('submit', function(e) {
            e.preventDefault();
            
            // Basic validation
            const inputs = form.querySelectorAll('input[required]');
            let isValid = true;
            
            inputs.forEach(input => {
                if (!input.value.trim()) {
                    isValid = false;
                    highlightError(input);
                } else {
                    removeError(input);
                }
            });
            
            // Email validation
            const emailInput = form.querySelector('input[type="email"]');
            if (emailInput && emailInput.value) {
                if (!isValidEmail(emailInput.value)) {
                    isValid = false;
                    highlightError(emailInput, 'Please enter a valid email address');
                }
            }
            
            // Password validation for signup
            if (form.classList.contains('signup-form')) {
                const password = form.querySelector('input[type="password"]');
                const confirmPassword = form.querySelectorAll('input[type="password"]')[1];
                
                if (password && confirmPassword && password.value !== confirmPassword.value) {
                    isValid = false;
                    highlightError(confirmPassword, 'Passwords do not match');
                }
                
                if (password && password.value.length < 6) {
                    isValid = false;
                    highlightError(password, 'Password must be at least 6 characters');
                }
            }
            
            if (isValid) {
                showLoading();
                simulateFormSubmission(form);
            }
        });
    });
}

function isValidEmail(email) {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
}

function highlightError(input, message = 'This field is required') {
    const inputGroup = input.closest('.input-group-3d');
    inputGroup.style.transform = 'translateZ(30px) scale(1.02)';
    inputGroup.style.transition = 'transform 0.3s ease, box-shadow 0.3s ease';
    inputGroup.style.boxShadow = '0 0 20px rgba(239, 68, 68, 0.3)';
    
    // Remove any existing error message
    removeError(input);
    
    // Create error message
    const errorDiv = document.createElement('div');
    errorDiv.className = 'error-message';
    errorDiv.style.color = '#ef4444';
    errorDiv.style.fontSize = '0.8rem';
    errorDiv.style.marginTop = '5px';
    errorDiv.style.transform = 'translateZ(10px)';
    errorDiv.textContent = message;
    
    inputGroup.appendChild(errorDiv);
    
    // Shake animation
    inputGroup.style.animation = 'shake 0.5s ease-in-out';
    setTimeout(() => {
        inputGroup.style.animation = '';
    }, 500);
}

function removeError(input) {
    const inputGroup = input.closest('.input-group-3d');
    const errorMessage = inputGroup.querySelector('.error-message');
    
    if (errorMessage) {
        errorMessage.remove();
    }
    
    inputGroup.style.boxShadow = '';
}

// Form Submission Handlers
function handleLogin(e) {
    e.preventDefault();
    showLoading();
    simulateFormSubmission(e.target);
}

function handleSignup(e) {
    e.preventDefault();
    showLoading();
    simulateFormSubmission(e.target);
}

function handleSocialLogin(e) {
    e.preventDefault();
    const platform = e.target.classList.contains('google-btn') ? 'Google' : 'Facebook';
    showLoading();

    // Simulate social login
    setTimeout(() => {
        hideLoading();

        // Create user data for social login
        const userData = {
            name: `${platform}User`,
            email: `user@${platform.toLowerCase()}.com`,
            loginTime: new Date().toISOString(),
            socialLogin: platform
        };

        // Store user data in localStorage
        localStorage.setItem('globeVistaUser', JSON.stringify(userData));

        showSuccessMessage(`Logged in with ${platform} successfully! Redirecting...`);
        setTimeout(() => {
            // Check if there's a redirect URL stored
            const redirectUrl = sessionStorage.getItem('redirectAfterLogin');
            if (redirectUrl) {
                sessionStorage.removeItem('redirectAfterLogin');
                window.location.href = redirectUrl;
            } else {
                // Default redirect to home page
                window.location.href = 'index.html';
            }
        }, 1500);
    }, 2000);
}

function simulateFormSubmission(form) {
    // Simulate API call
    setTimeout(() => {
        hideLoading();

        if (form.classList.contains('login-form')) {
            // Simulate successful login - create user data
            const email = form.querySelector('input[type="email"]').value;
            const userData = {
                name: email.split('@')[0],
                email: email,
                loginTime: new Date().toISOString()
            };

            // Store user data in localStorage
            localStorage.setItem('globeVistaUser', JSON.stringify(userData));

            showSuccessMessage('Login successful! Redirecting...');
            setTimeout(() => {
                // Check if there's a redirect URL stored
                const redirectUrl = sessionStorage.getItem('redirectAfterLogin');
                if (redirectUrl) {
                    sessionStorage.removeItem('redirectAfterLogin');
                    window.location.href = redirectUrl;
                } else {
                    // Default redirect to home page
                    window.location.href = 'index.html';
                }
            }, 1500);
        } else {
            // Handle signup
            const name = form.querySelector('input[placeholder="Full Name"]').value;
            const email = form.querySelector('input[type="email"]').value;
            const userData = {
                name: name,
                email: email,
                signupTime: new Date().toISOString()
            };

            // Store user data in localStorage
            localStorage.setItem('globeVistaUser', JSON.stringify(userData));

            showSuccessMessage('Account created successfully! Redirecting...');
            setTimeout(() => {
                // Check if there's a redirect URL stored
                const redirectUrl = sessionStorage.getItem('redirectAfterLogin');
                if (redirectUrl) {
                    sessionStorage.removeItem('redirectAfterLogin');
                    window.location.href = redirectUrl;
                } else {
                    // Default redirect to home page
                    window.location.href = 'index.html';
                }
            }, 1500);
        }
    }, 2000);
}

// Function to automatically process pending itinerary after login
function processPendingItinerary() {
    const pendingData = sessionStorage.getItem('pendingItineraryData');
    if (pendingData) {
        try {
            const formData = JSON.parse(pendingData);
            sessionStorage.removeItem('pendingItineraryData');

            // Fill the form with stored data
            if (formData.destination) document.getElementById('destination').value = formData.destination;
            if (formData.startDate) document.getElementById('startDate').value = formData.startDate;
            if (formData.endDate) document.getElementById('endDate').value = formData.endDate;
            if (formData.budget) document.getElementById('budget').value = formData.budget;
            if (formData.travelers) document.getElementById('travelers').value = formData.travelers;

            // Check the appropriate interest checkboxes
            if (formData.interests && formData.interests.length > 0) {
                formData.interests.forEach(interest => {
                    const checkbox = document.querySelector(`input[type="checkbox"][value="${interest}"]`);
                    if (checkbox) checkbox.checked = true;
                });
            }

            // Scroll to the itinerary section
            setTimeout(() => {
                scrollToSection('itinerary');

                // Show success message
                showSuccessMessage('Welcome back! Generating your itinerary...');

                // Automatically generate the itinerary after a short delay
                setTimeout(() => {
                    const submitBtn = document.querySelector('.submit-btn');
                    if (submitBtn) {
                        submitBtn.click();
                    }
                }, 1000);
            }, 500);

        } catch (error) {
            console.error('Error processing pending itinerary data:', error);
        }
    }
}

// Loading Animation
function showLoading() {
    let loadingDiv = document.querySelector('.loading');
    
    if (!loadingDiv) {
        loadingDiv = document.createElement('div');
        loadingDiv.className = 'loading';
        loadingDiv.innerHTML = '<div class="loading-spinner"></div>';
        document.body.appendChild(loadingDiv);
    }
    
    setTimeout(() => {
        loadingDiv.classList.add('active');
    }, 10);
}

function hideLoading() {
    const loadingDiv = document.querySelector('.loading');
    if (loadingDiv) {
        loadingDiv.classList.remove('active');
        setTimeout(() => {
            loadingDiv.remove();
        }, 300);
    }
}

// Success Message
function showSuccessMessage(message) {
    // Create success message
    const successDiv = document.createElement('div');
    successDiv.className = 'success-message';
    successDiv.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        background: #10b981;
        color: white;
        padding: 15px 20px;
        border-radius: 10px;
        box-shadow: 0 10px 25px rgba(16, 185, 129, 0.3);
        z-index: 1000;
        transform: translateX(100%);
        transition: transform 0.3s ease;
        max-width: 300px;
    `;
    successDiv.textContent = message;
    
    document.body.appendChild(successDiv);
    
    // Animate in
    setTimeout(() => {
        successDiv.style.transform = 'translateX(0)';
    }, 10);
    
    // Remove after delay
    setTimeout(() => {
        successDiv.style.transform = 'translateX(100%)';
        setTimeout(() => {
            successDiv.remove();
        }, 300);
    }, 3000);
}

// Globe Animation
function initGlobeAnimation() {
    const globe = document.querySelector('.globe');
    if (!globe) return;
    
    // Add interactive rotation on hover
    globe.addEventListener('mouseenter', () => {
        globe.style.animation = 'rotateGlobe 5s linear infinite';
    });
    
    globe.addEventListener('mouseleave', () => {
        globe.style.animation = 'rotateGlobe 20s linear infinite';
    });
}

// Scroll Animations
function initScrollAnimations() {
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0) translateZ(0)';
            }
        });
    }, {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    });
    
    // Observe all 3D elements
    const elements = document.querySelectorAll('.login-card-3d, .globe-animation');
    elements.forEach(el => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(30px) translateZ(-50px)';
        el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        observer.observe(el);
    });
}

// Add shake animation for errors
const style = document.createElement('style');
style.textContent = `
    @keyframes shake {
        0%, 100% { transform: translateX(0) translateZ(30px); }
        25% { transform: translateX(-5px) translateZ(30px); }
        50% { transform: translateX(5px) translateZ(30px); }
        75% { transform: translateX(-5px) translateZ(30px); }
    }
`;
document.head.appendChild(style);

// Handle browser resize
window.addEventListener('resize', function() {
    // Reset any transformations that might break on resize
    const loginCard = document.querySelector('.login-card-3d');
    if (loginCard) {
        loginCard.style.transform = '';
    }
});

// Keyboard navigation
document.addEventListener('keydown', function(e) {
    // Escape key to go back
    if (e.key === 'Escape') {
        window.location.href = 'index.html';
    }
    
    // Enter key to submit form
    if (e.key === 'Enter' && !e.target.matches('textarea, [contenteditable]')) {
        const activeForm = document.querySelector('form:not([style*="display: none"])');
        if (activeForm) {
            const submitButton = activeForm.querySelector('button[type="submit"]');
            if (submitButton) {
                submitButton.click();
            }
        }
    }
});
