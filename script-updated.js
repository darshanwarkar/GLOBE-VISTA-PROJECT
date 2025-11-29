// Global variables and functions that need to be accessible from HTML
let currentSlideIndex = 0;
let slides = [];
let dots = [];
let autoSlideInterval;

// User authentication functions
function checkUserAuthentication() {
    const userData = localStorage.getItem('globeVistaUser');
    if (userData) {
        const user = JSON.parse(userData);
        showUserLoggedIn(user);
        return true;
    }
    return false;
}

function showUserLoggedIn(user) {
    document.querySelector('.login-nav-btn').style.display = 'none';
    document.getElementById('user-status').style.display = 'block';
    document.getElementById('logout-btn').style.display = 'block';
    document.getElementById('user-name').textContent = user.name;
}

function showUserLoggedOut() {
    document.querySelector('.login-nav-btn').style.display = 'block';
    document.getElementById('user-status').style.display = 'none';
    document.getElementById('logout-btn').style.display = 'none';
}

function logoutUser() {
    localStorage.removeItem('globeVistaUser');
    showUserLoggedOut();
    alert('You have been logged out successfully!');
}

function requireRegistration() {
    if (!checkUserAuthentication()) {
        // Store current page URL to redirect back after login
        sessionStorage.setItem('redirectAfterLogin', window.location.href);

        // Store form data for automatic processing after login
        const formData = {
            destination: document.getElementById('destination').value,
            startDate: document.getElementById('startDate').value,
            endDate: document.getElementById('endDate').value,
            budget: document.getElementById('budget').value,
            travelers: document.getElementById('travelers').value,
            interests: Array.from(document.querySelectorAll('input[type="checkbox"]:checked')).map(cb => cb.value)
        };
        sessionStorage.setItem('pendingItineraryData', JSON.stringify(formData));

        window.location.href = 'login.html';
        return false;
    }
    return true;
}

function scrollToSection(sectionId) {
    const section = document.getElementById(sectionId);
    if (section) {
        section.scrollIntoView({ behavior: 'smooth' });
    }
}

function selectDestination(destination) {
    document.getElementById('destination').value = destination;
    scrollToSection('itinerary');
}

function changeSlide(n) {
    showSlide(currentSlideIndex + n);
}

function currentSlide(n) {
    showSlide(n - 1);
}

function downloadItinerary() {
    const content = document.getElementById('itineraryContent').innerHTML;
    const textContent = content.replace(/<[^>]*>/g, '');
    const blob = new Blob([textContent], { type: 'text/plain' });
    const url = window.URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'globe-vista-itinerary.txt';
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    window.URL.revokeObjectURL(url);
    alert('Itinerary downloaded! (Note: This is a demo version. Full PDF functionality would require additional libraries.)');
}

// Show specific slide (global function)
function showSlide(n) {
    if (slides.length === 0) return;

    slides.forEach(slide => slide.classList.remove('active'));
    dots.forEach(dot => dot.classList.remove('active'));

    currentSlideIndex = (n + slides.length) % slides.length;

    slides[currentSlideIndex].classList.add('active');
    if (dots[currentSlideIndex]) {
        dots[currentSlideIndex].classList.add('active');
    }
}

document.addEventListener('DOMContentLoaded', () => {
    // Check user authentication on page load
    checkUserAuthentication();

    // Check for pending itinerary data and process it
    if (typeof processPendingItinerary === 'function') {
        processPendingItinerary();
    }

    // Mobile Navigation Toggle
    const hamburger = document.querySelector('.hamburger');
    const navMenu = document.querySelector('.nav-menu');

    if (hamburger && navMenu) {
        hamburger.addEventListener('click', () => {
            navMenu.classList.toggle('active');
        });

        // Close mobile menu when clicking on a link
        document.querySelectorAll('.nav-menu a').forEach(link => {
            if (link) {
                link.addEventListener('click', () => {
                    navMenu.classList.remove('active');
                });
            }
        });
    }

    // Set minimum date for date inputs
    const today = new Date().toISOString().split('T')[0];
    const startDateInput = document.getElementById('startDate');
    const endDateInput = document.getElementById('endDate');

    if (startDateInput) {
        startDateInput.setAttribute('min', today);
    }
    if (endDateInput) {
        endDateInput.setAttribute('min', today);
    }

    // Update end date minimum when start date changes
    if (startDateInput && endDateInput) {
        startDateInput.addEventListener('change', function() {
            endDateInput.setAttribute('min', this.value);
        });
    }

    // Form submission handler
    const itineraryForm = document.getElementById('itineraryForm');
    if (itineraryForm) {
        itineraryForm.addEventListener('submit', function(e) {
            e.preventDefault();

            // Check if user is registered/logged in
            if (!requireRegistration()) {
                return; // User will be redirected to login page
            }

            if (!validateForm()) return;

            showLoading();

            // Simulate processing time (reduced for faster response)
            setTimeout(() => {
                generateItinerary();
                hideLoading();
            }, 300);
        });
    }

    // Generate itinerary based on form data
    function generateItinerary() {
        const destination = document.getElementById('destination').value;
        const startDate = new Date(document.getElementById('startDate').value);
        const endDate = new Date(document.getElementById('endDate').value);
        const budget = document.getElementById('budget').value;
        const travelers = document.getElementById('travelers').value;

        // Get selected interests
        const interests = Array.from(document.querySelectorAll('input[type="checkbox"]:checked'))
            .map(cb => cb.value);

        // Calculate days
        const days = Math.ceil((endDate - startDate) / (1000 * 60 * 60 * 24)) + 1;

        // Generate itinerary content
        const itineraryContent = createItineraryContent(destination, days, budget, interests, travelers);

        // Display result
        document.getElementById('itineraryContent').innerHTML = itineraryContent;
        document.getElementById('itineraryResult').style.display = 'block';

        // Scroll to result
        document.getElementById('itineraryResult').scrollIntoView({ behavior: 'smooth' });
    }

    // New function to process pending itinerary data after login
    function processPendingItinerary() {
        const pendingDataJSON = sessionStorage.getItem('pendingItineraryData');
        if (!pendingDataJSON) return;

        const pendingData = JSON.parse(pendingDataJSON);

        // Pre-fill form fields
        if (pendingData.destination) {
            document.getElementById('destination').value = pendingData.destination;
        }
        if (pendingData.startDate) {
            document.getElementById('startDate').value = pendingData.startDate;
        }
        if (pendingData.endDate) {
            document.getElementById('endDate').value = pendingData.endDate;
        }
        if (pendingData.budget) {
            document.getElementById('budget').value = pendingData.budget;
        }
        if (pendingData.travelers) {
            document.getElementById('travelers').value = pendingData.travelers;
        }
        if (pendingData.interests && Array.isArray(pendingData.interests)) {
            // Uncheck all interests first
            document.querySelectorAll('input[name="interests"]').forEach(cb => {
                cb.checked = false;
            });
            // Check saved interests
            pendingData.interests.forEach(interest => {
                const checkbox = document.querySelector(`input[name="interests"][value="${interest}"]`);
                if (checkbox) {
                    checkbox.checked = true;
                }
            });
        }

        // Auto-generate itinerary after restoring data
        generateItinerary();

        // Clear sessionStorage keys
        sessionStorage.removeItem('pendingItineraryData');
        sessionStorage.removeItem('redirectAfterLogin');
    }

    // Create detailed itinerary content
    function createItineraryContent(destination, days, budget, interests, travelers) {
        const destinations = {
            paris: {
                name: 'Paris, France',
                activities: {
                    culture: ['Visit the Louvre Museum', 'Explore Notre-Dame Cathedral', 'Walk through Montmartre'],
                    food: ['Try croissants at a local bakery', 'Dine at a traditional bistro', 'Visit a wine bar'],
                    shopping: ['Browse Champs-Élysées', 'Visit Galeries Lafayette', 'Explore local markets'],
                    relaxation: ['Picnic at Luxembourg Gardens', 'Seine River cruise', 'Visit a café']
                }
            },
            tokyo: {
                name: 'Tokyo, Japan',
                activities: {
                    culture: ['Visit Senso-ji Temple', 'Explore Meiji Shrine', 'Experience Shibuya Crossing'],
                    food: ['Try sushi at Tsukiji', 'Ramen tasting tour', 'Visit a traditional tea house'],
                    shopping: ['Explore Harajuku', 'Visit Shibuya 109', 'Browse electronics in Akihabara'],
                    relaxation: ['Visit Ueno Park', 'Onsen experience', 'Traditional garden visit']
                }
            },
            bali: {
                name: 'Bali, Indonesia',
                activities: {
                    culture: ['Visit Uluwatu Temple', 'Explore Ubud Monkey Forest', 'Traditional dance show'],
                    food: ['Try nasi goreng', 'Seafood dinner at Jimbaran', 'Visit local warungs'],
                    adventure: ['Surfing lessons', 'Mount Batur sunrise trek', 'Snorkeling at Blue Lagoon'],
                    relaxation: ['Beach day at Nusa Dua', 'Spa treatment', 'Yoga class']
                }
            },
            newyork: {
                name: 'New York, USA',
                activities: {
                    culture: ['Visit MoMA', 'Explore Central Park', 'Broadway show'],
                    food: ['Pizza tour', 'Bagel breakfast', 'Food truck experience'],
                    shopping: ['Fifth Avenue', 'SoHo boutiques', 'Brooklyn flea market'],
                    nightlife: ['Rooftop bar', 'Jazz club', 'Times Square at night']
                }
            },
            goa: {
                name: 'Goa, India',
                activities: {
                    culture: ['Visit Basilica of Bom Jesus', 'Explore Old Goa churches', 'Portuguese heritage walk'],
                    food: ['Beach shack seafood', 'Goan fish curry rice', 'Feni tasting experience'],
                    adventure: ['Water sports at Baga Beach', 'Dolphin watching tour', 'Scuba diving'],
                    relaxation: ['Sunset at Anjuna Beach', 'Beach yoga session', 'Ayurvedic spa treatment'],
                    nightlife: ['Club Cubana nightclub', 'Beach parties', 'Live music at shacks']
                }
            },
            delhi: {
                name: 'Delhi, India',
                activities: {
                    culture: ['Visit Red Fort', 'Explore Qutub Minar', 'Humayun\'s Tomb tour'],
                    food: ['Chandni Chowk street food', 'Butter chicken at Moti Mahal', 'Paratha Wali Gali'],
                    shopping: ['Dilli Haat handicrafts', 'Connaught Place boutiques', 'Sarojini Nagar market'],
                    relaxation: ['Lodi Garden walk', 'India Gate evening', 'Akshardham Temple visit']
                }
            },
            mumbai: {
                name: 'Mumbai, India',
                activities: {
                    culture: ['Gateway of India', 'Elephanta Caves', 'Chhatrapati Shivaji Terminus'],
                    food: ['Vada Pav street food', 'Irani cafe experience', 'Seafood at Colaba'],
                    shopping: ['Crawford Market', 'High Street Phoenix', 'Colaba Causeway'],
                    nightlife: ['Marine Drive night walk', 'Bandra pubs', 'Juhu Beach evening']
                }
            },
            jaipur: {
                name: 'Jaipur, India',
                activities: {
                    culture: ['Amber Fort tour', 'City Palace visit', 'Hawa Mahal photography'],
                    food: ['Traditional Rajasthani thali', 'Lassi at Lassiwala', 'Street food at Bapu Bazaar'],
                    shopping: ['Jaipur handicrafts', 'Gemstone jewelry', 'Blue pottery shopping'],
                    adventure: ['Elephant ride at Amber', 'Hot air balloon ride', 'Camel safari']
                }
            },
            kerala: {
                name: 'Kerala, India',
                activities: {
                    culture: ['Kathakali dance show', 'Backwater houseboat stay', 'Tea plantation tour'],
                    food: ['Kerala sadya feast', 'Seafood in Kochi', 'Traditional banana leaf meal'],
                    relaxation: ['Ayurvedic massage', 'Beach relaxation at Kovalam', 'Yoga retreat'],
                    adventure: ['Periyar wildlife safari', 'Bamboo rafting', 'Spice garden tour']
                }
            }
        };

        const dest = destinations[destination];
        let content = `<h4>Your ${days}-day itinerary for ${dest.name}</h4>`;

        for (let day = 1; day <= days; day++) {
            content += `<div class="day-plan">
                <h4>Day ${day}</h4>`;

            // Add activities based on interests
            interests.forEach(interest => {
                if (dest.activities[interest]) {
                    const activities = dest.activities[interest];
                    const randomActivity = activities[Math.floor(Math.random() * activities.length)];
                    content += `<div class="activity">
                        <span>${randomActivity}</span>
                        <span>${getTimeForActivity(interest)}</span>
                    </div>`;
                }
            });

            content += `</div>`;
        }

        // Add budget estimate
        content += `<div class="budget-summary">
            <h4>Budget Summary</h4>
            <p>Estimated total for ${travelers} traveler(s): ${getBudgetEstimate(budget, days, travelers)}</p>
        </div>`;

        return content;
    }

    // Get appropriate time for activities
    function getTimeForActivity(interest) {
        const times = {
            culture: '9:00 AM - 12:00 PM',
            food: '12:00 PM - 2:00 PM',
            shopping: '2:00 PM - 5:00 PM',
            relaxation: '5:00 PM - 7:00 PM',
            adventure: '8:00 AM - 11:00 AM',
            nightlife: '8:00 PM - 11:00 PM'
        };
        return times[interest] || 'Flexible';
    }

    // Get budget estimate
    function getBudgetEstimate(budget, days, travelers) {
        const budgets = {
            budget: 6000,
            mid: 16000,
            luxury: 40000
        };

        const dailyBudget = budgets[budget] || 12000;
        const total = dailyBudget * days * travelers;

        if (budget === 'budget') return `₹${total.toLocaleString()} - ₹${(total * 1.2).toLocaleString()}`;
        if (budget === 'mid') return `₹${(total * 0.8).toLocaleString()} - ₹${(total * 1.2).toLocaleString()}`;
        return `₹${(total * 0.8).toLocaleString()} - ₹${(total * 1.5).toLocaleString()}`;
    }



    // Add scroll effect to navbar
    window.addEventListener('scroll', () => {
        const navbar = document.querySelector('.navbar');
        if (window.scrollY > 100) {
            navbar.style.background = 'rgba(255, 255, 255, 0.98)';
            navbar.style.boxShadow = '0 2px 20px rgba(0, 0, 0, 0.1)';
        } else {
            navbar.style.background = 'rgba(255, 255, 255, 0.95)';
            navbar.style.boxShadow = 'none';
        }
    });

    // Intersection Observer for animations
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, observerOptions);

    // Add animation to elements
    const animatedElements = document.querySelectorAll('.destination-card, .feature-card, .about-content');
    animatedElements.forEach(el => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(20px)';
        el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        observer.observe(el);
    });

    // Form validation
    function validateForm() {
        const form = document.getElementById('itineraryForm');
        const startDate = new Date(document.getElementById('startDate').value);
        const endDate = new Date(document.getElementById('endDate').value);

        if (endDate <= startDate) {
            alert('End date must be after start date');
            return false;
        }

        return true;
    }

    // Add loading animation
    function showLoading() {
        const button = document.querySelector('.submit-btn');
        button.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Generating...';
        button.disabled = true;
    }

    function hideLoading() {
        const button = document.querySelector('.submit-btn');
        button.innerHTML = 'Generate Itinerary';
        button.disabled = false;
    }


    // Initialize slider
    function initSlider() {
        console.log("Initializing slider...");
        slides = document.querySelectorAll('.slide');
        dots = document.querySelectorAll('.dot');
        console.log("Slides found:", slides);
        console.log("Total slides:", slides.length);
        console.log("Current slide index:", currentSlideIndex);
        showSlide(currentSlideIndex);
        startAutoSlide();

        // Add hover pause functionality
        const heroSlider = document.querySelector('.hero-slider');
        if (heroSlider) {
            heroSlider.addEventListener('mouseenter', () => {
                clearInterval(autoSlideInterval);
                console.log("Auto-slide paused");
            });
            heroSlider.addEventListener('mouseleave', () => {
                startAutoSlide();
                console.log("Auto-slide resumed");
            });
        }
    }

    // Auto-slide functionality
    function startAutoSlide() {
        clearInterval(autoSlideInterval); // Clear any existing interval
        autoSlideInterval = setInterval(() => {
            console.log("Auto-sliding to next slide");
            changeSlide(1);
        }, 4000); // Change every 4 seconds
    }

    // Chatbox AI JavaScript
    class ChatboxAI {
        constructor() {
            this.container = document.getElementById('chatbox-container');
            this.messages = document.getElementById('chat-messages');
            this.input = document.getElementById('chat-input');
            this.sendBtn = document.getElementById('send-btn');
            this.toggleBtn = document.getElementById('chatbox-toggle');

            this.init();
        }

        init() {
            this.toggleBtn.addEventListener('click', () => this.toggleChatbox());
            this.sendBtn.addEventListener('click', () => this.sendMessage());
            this.input.addEventListener('keypress', (e) => {
                if (e.key === 'Enter') this.sendMessage();
            });

            this.addWelcomeMessage();
        }

        toggleChatbox() {
            this.container.classList.toggle('minimized');
        }

        addWelcomeMessage() {
            this.addMessage('Hello! I\'m your AI travel assistant. How can I help you plan your perfect trip?', 'ai');
        }

        addMessage(text, sender) {
            const messageDiv = document.createElement('div');
            messageDiv.className = `message ${sender}`;
            messageDiv.textContent = text;
            this.messages.appendChild(messageDiv);
            this.messages.scrollTop = this.messages.scrollHeight;
        }

        async sendMessage() {
            const message = this.input.value.trim();
            if (!message) return;

            this.addMessage(message, 'user');
            this.input.value = '';

            // Simulate AI response (replace with actual API call)
            const response = await this.getAIResponse(message);
            this.addMessage(response, 'ai');
        }

        async getAIResponse(message) {
            // This is a placeholder - replace with actual AI API integration
            const responses = [
                "I'd be happy to help you plan your trip! What destination are you interested in?",
                "Based on your preferences, I recommend checking out our Paris itinerary.",
                "For budget travel, consider our mid-range packages starting at $100/day.",
                "Would you like me to create a personalized itinerary for you?"
            ];

            // Simple keyword-based responses
            if (message.toLowerCase().includes('paris')) {
                return "Paris is amazing! Would you like a 3-day or 5-day itinerary?";
            } else if (message.toLowerCase().includes('budget')) {
                return "We have great budget options! Check out our packages under $100/day.";
            } else {
                return responses[Math.floor(Math.random() * responses.length)];
            }
        }
    }

    // Initialize slider
    initSlider();

    // Testimonials auto swipe functionality
    function initTestimonialsAutoSwipe() {
        const nextBtn = document.querySelector('.testimonial-arrow.next');
        const prevBtn = document.querySelector('.testimonial-arrow.prev');
        const testimonialsGrid = document.querySelector('.testimonials-grid');
        let testimonialsInterval;
        let currentGroup = 0;
        const totalGroups = 3; // 3 groups of 3 testimonials each

        function showGroup(groupIndex) {
            if (!testimonialsGrid) return;

            const cards = testimonialsGrid.querySelectorAll('.testimonial-card');
            const cardsPerGroup = 3;

            // Hide all cards
            cards.forEach(card => {
                card.style.display = 'none';
            });

            // Show cards for current group
            const startIndex = groupIndex * cardsPerGroup;
            const endIndex = startIndex + cardsPerGroup;

            for (let i = startIndex; i < endIndex && i < cards.length; i++) {
                cards[i].style.display = 'block';
            }
        }

        function nextGroup() {
            currentGroup = (currentGroup + 1) % totalGroups;
            showGroup(currentGroup);
        }

        function prevGroup() {
            currentGroup = (currentGroup - 1 + totalGroups) % totalGroups;
            showGroup(currentGroup);
        }

        function autoSwipe() {
            nextGroup();
        }

        function startAutoSwipe() {
            testimonialsInterval = setInterval(autoSwipe, 5000); // Auto swipe every 5 seconds
        }

        function stopAutoSwipe() {
            clearInterval(testimonialsInterval);
        }

        // Initialize first group
        showGroup(currentGroup);

        // Start auto swipe
        startAutoSwipe();

        // Pause on hover
        if (testimonialsGrid) {
            testimonialsGrid.addEventListener('mouseenter', stopAutoSwipe);
            testimonialsGrid.addEventListener('mouseleave', startAutoSwipe);
        }

        // Handle manual navigation
        if (nextBtn) {
            nextBtn.addEventListener('click', () => {
                nextGroup();
                stopAutoSwipe();
                setTimeout(startAutoSwipe, 10000); // Resume after 10 seconds
            });
        }
        if (prevBtn) {
            prevBtn.addEventListener('click', () => {
                prevGroup();
                stopAutoSwipe();
                setTimeout(startAutoSwipe, 10000); // Resume after 10 seconds
            });
        }
    }

    // Initialize testimonials auto swipe
    initTestimonialsAutoSwipe();

    // Initialize gallery auto-swipe
    initGalleryAutoSwipe();

    // Initialize chatbox when DOM is loaded
    new ChatboxAI();
});

function initGalleryAutoSwipe() {
    const galleries = document.querySelectorAll('.gallery-section .destination-gallery');

    galleries.forEach((gallery, galleryIndex) => {
        const photoItems = gallery.querySelectorAll('.photo-item');

        if (photoItems.length === 0) return;

        // Show all photos
        photoItems.forEach(item => {
            item.style.display = 'block';
        });

        // Remove any existing navigation controls if present
        const nav = gallery.querySelector('.gallery-nav');
        if (nav) {
            nav.remove();
        }
    });
}

// Removed addGalleryNavigation function and references as gallery is now a simple grid with no navigation

