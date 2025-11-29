// Mobile Navigation Toggle
const hamburger = document.querySelector('.hamburger');
const navMenu = document.querySelector('.nav-menu');

hamburger.addEventListener('click', () => {
    navMenu.classList.toggle('active');
});

// Close mobile menu when clicking on a link
document.querySelectorAll('.nav-menu a').forEach(link => {
    link.addEventListener('click', () => {
        navMenu.classList.remove('active');
    });
});

// Smooth scrolling function
function scrollToSection(sectionId) {
    const section = document.getElementById(sectionId);
    if (section) {
        section.scrollIntoView({ behavior: 'smooth' });
    }
}

// Set minimum date for date inputs
document.addEventListener('DOMContentLoaded', () => {
    const today = new Date().toISOString().split('T')[0];
    document.getElementById('startDate').setAttribute('min', today);
    document.getElementById('endDate').setAttribute('min', today);
});

// Update end date minimum when start date changes
document.getElementById('startDate').addEventListener('change', function() {
    const endDateInput = document.getElementById('endDate');
    endDateInput.setAttribute('min', this.value);
});

// Destination selection
function selectDestination(destination) {
    document.getElementById('destination').value = destination;
    scrollToSection('itinerary');
}

// Form submission handler
document.getElementById('itineraryForm').addEventListener('submit', function(e) {
    e.preventDefault();
    generateItinerary();
});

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

// Download itinerary as PDF (simulated)
function downloadItinerary() {
    const content = document.getElementById('itineraryContent').innerHTML;
    
    // Create a simple text version for download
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
document.addEventListener('DOMContentLoaded', () => {
    const animatedElements = document.querySelectorAll('.destination-card, .feature-card, .about-content');
    animatedElements.forEach(el => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(20px)';
        el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        observer.observe(el);
    });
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

// Enhanced form submission
document.getElementById('itineraryForm').addEventListener('submit', function(e) {
    e.preventDefault();
    
    if (!validateForm()) return;
    
    showLoading();
    
    // Simulate processing time
    setTimeout(() => {
        generateItinerary();
        hideLoading();
    }, 1500);
});

// Hero Slider Controls
let currentSlideIndex = 0;
const slides = document.querySelectorAll('.slide');
const dots = document.querySelectorAll('.dot');

// Initialize slider
function initSlider() {
    showSlide(currentSlideIndex);
    startAutoSlide();
}

// Show specific slide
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

// Change slide manually
function changeSlide(n) {
    showSlide(currentSlideIndex + n);
}

// Go to specific slide
function currentSlide(n) {
    showSlide(n - 1);
}

// Auto-slide functionality
function startAutoSlide() {
    setInterval(() => changeSlide(1), 4000); // Change every 4 seconds
}

document.addEventListener('DOMContentLoaded', () => {
    console.log('GLOBE VISTA - Your Ultimate Travel Planner Loaded!');
    
    // Add current year to footer
    const year = new Date().getFullYear();
    document.querySelector('.footer-bottom p').innerHTML = 
        `&copy; ${year} GLOBE VISTA. All rights reserved.`;
    
    // Initialize slider
    initSlider();
});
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

// Initialize chatbox when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    new ChatboxAI();
});