// FREE AI Chatbot for Globe Vista - No external APIs required
class GlobeVistaChatbot {
    constructor() {
        this.isOpen = false;
        this.messages = [];
        this.responses = {
            'greeting': [
                "Hello! Welcome to Globe Vista! I'm your AI travel assistant. How can I help you plan your perfect trip?",
                "Hi there! Ready to explore the world with Globe Vista? What destination interests you today?",
                "Welcome to Globe Vista! I'm here to help you create unforgettable travel experiences."
            ],
            'destinations': {
                'paris': "Paris is magical! Visit the Eiffel Tower, explore the Louvre, stroll along the Seine, and enjoy authentic French cuisine. Best time: April-June or September-October.",
                'tokyo': "Tokyo offers incredible experiences! Explore Shibuya Crossing, visit Senso-ji Temple, enjoy sushi at Tsukiji, and experience the bullet train. Spring for cherry blossoms or autumn for colors.",
                'bali': "Bali is paradise! Relax on beautiful beaches, visit ancient temples, try surfing, and experience the vibrant culture. Best weather: April-October.",
                'newyork': "New York never sleeps! See Times Square, Central Park, Statue of Liberty, Broadway shows, and amazing museums. Each season offers unique experiences."
            },
            'budget': {
                'budget': "For budget travel: Stay in hostels, use public transport, eat local street food, and look for free attractions. We can plan amazing trips under ₹4,000-₹8,000 per day!",
                'mid': "Mid-range travel: Comfortable hotels, guided tours, mix of local and international cuisine, and popular attractions. Great balance of comfort and value at ₹8,000-₹25,000 per day!",
                'luxury': "Luxury travel: Premium hotels, private tours, fine dining, exclusive experiences, and VIP services. Let us create your dream luxury vacation starting from ₹25,000+ per day!"
            },
            'booking': "To book your trip: 1) Choose your destination and dates, 2) Select your preferences, 3) We'll create a custom itinerary, 4) Confirm and get ready for your adventure!",
            'contact': "You can reach us at: Email: globevista@gmail.com, Phone: +91 9712481237, or visit our office in Mumbai. We're here to help 24/7!",
            'default': "I'm here to help with your travel questions! Ask me about destinations, budget planning, booking process, or anything else about your trip."
        };
        
        this.init();
    }

    init() {
        this.createChatbotUI();
        this.bindEvents();
    }

    createChatbotUI() {
        const chatbotHTML = `
            <div class="chatbot-widget">
                <button class="chatbot-button" id="chatbotToggle">
                    <i class="fas fa-comments"></i>
                </button>
                
                <div class="chatbot-container" id="chatbotContainer">
                    <div class="chatbot-header">
                        <h3>Globe Vista AI Assistant</h3>
                        <button class="close-btn" id="closeChatbot">&times;</button>
                    </div>
                    
                    <div class="chatbot-messages" id="chatbotMessages"></div>
                    
                    <div class="chatbot-input">
                        <input type="text" id="chatbotInput" placeholder="Ask about destinations, budget, booking...">
                        <button id="sendMessage">
                            <i class="fas fa-paper-plane"></i>
                        </button>
                    </div>
                </div>
            </div>
        `;
        
        document.body.insertAdjacentHTML('beforeend', chatbotHTML);
    }

    bindEvents() {
        document.getElementById('chatbotToggle').addEventListener('click', () => this.toggleChatbot());
        document.getElementById('closeChatbot').addEventListener('click', () => this.closeChatbot());
        document.getElementById('sendMessage').addEventListener('click', () => this.sendMessage());
        document.getElementById('chatbotInput').addEventListener('keypress', (e) => {
            if (e.key === 'Enter') this.sendMessage();
        });
    }

    toggleChatbot() {
        const container = document.getElementById('chatbotContainer');
        if (this.isOpen) {
            container.style.display = 'none';
            this.isOpen = false;
        } else {
            container.style.display = 'flex';
            this.isOpen = true;
            if (this.messages.length === 0) {
                this.addBotMessage(this.getRandomResponse('greeting'));
            }
        }
    }

    closeChatbot() {
        document.getElementById('chatbotContainer').style.display = 'none';
        this.isOpen = false;
    }

    sendMessage() {
        const input = document.getElementById('chatbotInput');
        const message = input.value.trim();
        
        if (message) {
            this.addUserMessage(message);
            this.processMessage(message);
            input.value = '';
        }
    }

    addUserMessage(message) {
        const messagesContainer = document.getElementById('chatbotMessages');
        const messageDiv = document.createElement('div');
        messageDiv.className = 'message user-message';
        messageDiv.textContent = message;
        messagesContainer.appendChild(messageDiv);
        messagesContainer.scrollTop = messagesContainer.scrollHeight;
    }

    addBotMessage(message) {
        const messagesContainer = document.getElementById('chatbotMessages');
        const messageDiv = document.createElement('div');
        messageDiv.className = 'message bot-message';
        messageDiv.textContent = message;
        messagesContainer.appendChild(messageDiv);
        messagesContainer.scrollTop = messagesContainer.scrollHeight;
    }

    getRandomResponse(type) {
        const responses = this.responses[type];
        if (Array.isArray(responses)) {
            return responses[Math.floor(Math.random() * responses.length)];
        }
        return responses;
    }

    processMessage(message) {
        const lowerMessage = message.toLowerCase();
        
        // Check for destination queries
        if (lowerMessage.includes('paris') || lowerMessage.includes('france')) {
            setTimeout(() => this.addBotMessage(this.responses.destinations.paris), 500);
        } else if (lowerMessage.includes('tokyo') || lowerMessage.includes('japan')) {
            setTimeout(() => this.addBotMessage(this.responses.destinations.tokyo), 500);
        } else if (lowerMessage.includes('bali') || lowerMessage.includes('indonesia')) {
            setTimeout(() => this.addBotMessage(this.responses.destinations.bali), 500);
        } else if (lowerMessage.includes('new york') || lowerMessage.includes('usa')) {
            setTimeout(() => this.addBotMessage(this.responses.destinations.newyork), 500);
        }
        
        // Check for budget queries
        else if (lowerMessage.includes('budget') || lowerMessage.includes('cheap')) {
            setTimeout(() => this.addBotMessage(this.responses.budget.budget), 500);
        } else if (lowerMessage.includes('mid-range') || lowerMessage.includes('moderate')) {
            setTimeout(() => this.addBotMessage(this.responses.budget.mid), 500);
        } else if (lowerMessage.includes('luxury') || lowerMessage.includes('expensive')) {
            setTimeout(() => this.addBotMessage(this.responses.budget.luxury), 500);
        }
        
        // Check for booking/contact
        else if (lowerMessage.includes('book') || lowerMessage.includes('reserve')) {
            setTimeout(() => this.addBotMessage(this.responses.booking), 500);
        } else if (lowerMessage.includes('contact') || lowerMessage.includes('reach')) {
            setTimeout(() => this.addBotMessage(this.responses.contact), 500);
        }
        
        // Default response
        else {
            setTimeout(() => this.addBotMessage(this.responses.default), 500);
        }
    }
}

// Initialize the chatbot when the page loads
document.addEventListener('DOMContentLoaded', function() {
    new GlobeVistaChatbot();
});
