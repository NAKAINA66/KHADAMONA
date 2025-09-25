// Variables globales
let currentUserType = null;
let isAIOpen = false;

// Initialisation au chargement de la page
document.addEventListener('DOMContentLoaded', function() {
    initializeNavigation();
    initializeModals();
    initializeAnimations();
    initializeGeography();
    initializeAI();
    initializeVideo(); // Initialiser la vidéo
    initializeSlider(); // Initialiser le slider
});

// Navigation mobile
function initializeNavigation() {
    const hamburger = document.querySelector('.hamburger');
    const navMenu = document.querySelector('.nav-menu');
    
    if (hamburger && navMenu) {
        hamburger.addEventListener('click', function() {
            hamburger.classList.toggle('active');
            navMenu.classList.toggle('active');
        });
        
        // Fermer le menu en cliquant sur un lien
        document.querySelectorAll('.nav-menu a').forEach(link => {
            link.addEventListener('click', () => {
                hamburger.classList.remove('active');
                navMenu.classList.remove('active');
            });
        });
    }
    
    // Navigation smooth scroll
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                target.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });
}

// Gestion des modals
function initializeModals() {
    const modal = document.getElementById('registrationModal');
    const closeBtn = document.querySelector('.close');
    
    if (closeBtn) {
        closeBtn.addEventListener('click', closeRegistrationModal);
    }
    
    if (modal) {
        modal.addEventListener('click', function(e) {
            if (e.target === modal) {
                closeRegistrationModal();
            }
        });
    }
    
    // Fermer avec la touche Escape
    document.addEventListener('keydown', function(e) {
        if (e.key === 'Escape') {
            closeRegistrationModal();
        }
    });
}

// Ouvrir le modal d'inscription
function openRegistrationModal() {
    const modal = document.getElementById('registrationModal');
    if (modal) {
        modal.style.display = 'block';
        document.body.style.overflow = 'hidden';
    }
}

// Fermer le modal d'inscription
function closeRegistrationModal() {
    const modal = document.getElementById('registrationModal');
    if (modal) {
        modal.style.display = 'none';
        document.body.style.overflow = 'auto';
    }
}

// Sélectionner le type d'utilisateur
function selectUserType(type) {
    currentUserType = type;
    closeRegistrationModal();
    
    // Rediriger vers la page d'inscription appropriée
    if (type === 'candidat') {
        window.location.href = 'register-candidate.html';
    } else if (type === 'employeur') {
        window.location.href = 'register-employer.html';
    }
}

// Animations au scroll
function initializeAnimations() {
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };
    
    const observer = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('animate-in');
            }
        });
    }, observerOptions);
    
    // Observer les éléments à animer
    document.querySelectorAll('.feature-card, .stat-item, .province-item').forEach(el => {
        observer.observe(el);
    });
}

// Scroll vers les fonctionnalités
function scrollToFeatures() {
    const featuresSection = document.getElementById('fonctionnalites');
    if (featuresSection) {
        featuresSection.scrollIntoView({
            behavior: 'smooth',
            block: 'start'
        });
    }
}

// Gestion de la géographie
function initializeGeography() {
    // Gestion des clics sur les provinces
    document.querySelectorAll('.province-item, .map-region').forEach(item => {
        item.addEventListener('click', function() {
            const province = this.getAttribute('data-province');
            showProvinceDetails(province);
        });
    });
}

// Afficher les détails d'une province
function showProvinceDetails(province) {
    // Créer un modal pour afficher les détails
    const modal = document.createElement('div');
    modal.className = 'modal';
    modal.innerHTML = `
        <div class="modal-content">
            <span class="close" onclick="this.parentElement.parentElement.remove()">&times;</span>
            <h2>${province}</h2>
            <div class="province-details">
                <h3>Préfectures</h3>
                <div class="prefectures-list" id="prefectures-${province}">
                    <p>Chargement des préfectures...</p>
                </div>
                <h3>Statistiques</h3>
                <div class="province-stats">
                    <div class="stat">
                        <span class="stat-number">0</span>
                        <span class="stat-label">Offres d'emploi</span>
                    </div>
                    <div class="stat">
                        <span class="stat-number">0</span>
                        <span class="stat-label">Candidats</span>
                    </div>
                </div>
            </div>
        </div>
    `;
    
    document.body.appendChild(modal);
    modal.style.display = 'block';
    
    // Charger les données de la province
    loadProvinceData(province);
}

// Charger les données d'une province
function loadProvinceData(province) {
    // Simuler le chargement des données
    setTimeout(() => {
        const prefecturesContainer = document.getElementById(`prefectures-${province}`);
        if (prefecturesContainer) {
            prefecturesContainer.innerHTML = `
                <div class="prefecture-item">Préfecture 1</div>
                <div class="prefecture-item">Préfecture 2</div>
                <div class="prefecture-item">Préfecture 3</div>
            `;
        }
    }, 1000);
}

// Assistant IA
function initializeAI() {
    const aiInput = document.getElementById('aiInput');
    if (aiInput) {
        aiInput.addEventListener('keypress', function(e) {
            if (e.key === 'Enter') {
                sendAIMessage();
            }
        });
    }
}

// Basculer l'assistant IA
function toggleAI() {
    const aiChat = document.getElementById('aiChat');
    if (aiChat) {
        isAIOpen = !isAIOpen;
        aiChat.style.display = isAIOpen ? 'flex' : 'none';
    }
}

// Envoyer un message à l'IA
function sendAIMessage() {
    const aiInput = document.getElementById('aiInput');
    const aiMessages = document.getElementById('aiMessages');
    
    if (aiInput && aiMessages) {
        const message = aiInput.value.trim();
        if (message) {
            // Ajouter le message de l'utilisateur
            addAIMessage('user', message);
            aiInput.value = '';
            
            // Simuler la réponse de l'IA
            setTimeout(() => {
                const response = generateAIResponse(message);
                addAIMessage('ai', response);
            }, 1000);
        }
    }
}

// Ajouter un message dans le chat IA
function addAIMessage(type, content) {
    const aiMessages = document.getElementById('aiMessages');
    if (aiMessages) {
        const messageDiv = document.createElement('div');
        messageDiv.className = `ai-message ${type}-message`;
        
        if (type === 'user') {
            messageDiv.innerHTML = `
                <div class="message-content user">
                    <p>${content}</p>
                    <i class="fas fa-user"></i>
                </div>
            `;
        } else {
            messageDiv.innerHTML = `
                <i class="fas fa-robot"></i>
                <p>${content}</p>
            `;
        }
        
        aiMessages.appendChild(messageDiv);
        aiMessages.scrollTop = aiMessages.scrollHeight;
    }
}

// Générer une réponse IA
function generateAIResponse(message) {
    const responses = {
        'bonjour': 'Bonjour ! Je suis l\'assistant KADAMONA. Comment puis-je vous aider ?',
        'aide': 'Je peux vous aider avec :\n- Création de compte\n- Recherche d\'emploi\n- Paiement de caution\n- Questions sur les provinces',
        'compte': 'Pour créer un compte, cliquez sur "Créer un compte" en haut de la page et choisissez entre Candidat ou Employeur.',
        'paiement': 'Le paiement de caution se fait via Airtel Money pour un montant de 1,000 FCFA.',
        'provinces': 'KADAMONA couvre les 23 provinces du Tchad. Vous pouvez consulter la section Géographie pour plus de détails.'
    };
    
    const lowerMessage = message.toLowerCase();
    
    for (const [key, response] of Object.entries(responses)) {
        if (lowerMessage.includes(key)) {
            return response;
        }
    }
    
    return 'Merci pour votre message. Je vais vous rediriger vers notre équipe support qui vous répondra dans les plus brefs délais.';
}

// Validation des formulaires
function validateForm(formData) {
    const errors = [];
    
    // Validation email
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(formData.email)) {
        errors.push('Email invalide');
    }
    
    // Validation mot de passe
    if (formData.password && formData.password.length < 6) {
        errors.push('Le mot de passe doit contenir au moins 6 caractères');
    }
    
    // Validation téléphone
    const phoneRegex = /^(\+235|235)?[0-9]{8}$/;
    if (!phoneRegex.test(formData.phone)) {
        errors.push('Numéro de téléphone invalide');
    }
    
    return errors;
}

// Gestion des erreurs
function showError(message) {
    const errorDiv = document.createElement('div');
    errorDiv.className = 'error-message';
    errorDiv.textContent = message;
    errorDiv.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        background: #dc3545;
        color: white;
        padding: 1rem;
        border-radius: 5px;
        z-index: 3000;
        animation: slideIn 0.3s ease;
    `;
    
    document.body.appendChild(errorDiv);
    
    setTimeout(() => {
        errorDiv.remove();
    }, 5000);
}

// Gestion des succès
function showSuccess(message) {
    const successDiv = document.createElement('div');
    successDiv.className = 'success-message';
    successDiv.textContent = message;
    successDiv.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        background: #28a745;
        color: white;
        padding: 1rem;
        border-radius: 5px;
        z-index: 3000;
        animation: slideIn 0.3s ease;
    `;
    
    document.body.appendChild(successDiv);
    
    setTimeout(() => {
        successDiv.remove();
    }, 5000);
}

// Animation slideIn
const style = document.createElement('style');
style.textContent = `
    @keyframes slideIn {
        from {
            transform: translateX(100%);
            opacity: 0;
        }
        to {
            transform: translateX(0);
            opacity: 1;
        }
    }
    
    .animate-in {
        animation: fadeInUp 0.6s ease forwards;
    }
    
    @keyframes fadeInUp {
        from {
            opacity: 0;
            transform: translateY(30px);
        }
        to {
            opacity: 1;
            transform: translateY(0);
        }
    }
    
    .user-message {
        justify-content: flex-end;
    }
    
    .user-message .message-content {
        background: #002664;
        color: white;
        padding: 0.5rem 1rem;
        border-radius: 15px 15px 0 15px;
        max-width: 80%;
    }
    
    .ai-message .message-content {
        background: #f0f0f0;
        padding: 0.5rem 1rem;
        border-radius: 15px 15px 15px 0;
        max-width: 80%;
    }
`;
document.head.appendChild(style);

// ========================================
// GESTION DE LA VIDÉO DÉMO
// ========================================

let videoPlayer = null;
let videoOverlay = null;

function initializeVideo() {
    videoPlayer = document.getElementById('demoVideo');
    videoOverlay = document.getElementById('videoOverlay');
    
    if (videoPlayer && videoOverlay) {
        // Masquer l'overlay quand la vidéo commence
        videoPlayer.addEventListener('play', function() {
            videoOverlay.style.display = 'none';
        });
        
        // Afficher l'overlay quand la vidéo se termine
        videoPlayer.addEventListener('ended', function() {
            videoOverlay.style.display = 'flex';
        });
        
        // Afficher l'overlay quand la vidéo est en pause
        videoPlayer.addEventListener('pause', function() {
            if (videoPlayer.currentTime > 0) {
                videoOverlay.style.display = 'flex';
            }
        });
    }
}

function playVideo() {
    if (videoPlayer) {
        videoPlayer.play();
    }
}

// ========================================
// GESTION DU SLIDER PUBLICITAIRE
// ========================================

let currentSlide = 0;
let slideInterval = null;
let slides = [];

// Données des slides publicitaires (simulées)
const slideData = [
    {
        id: 1,
        title: "Nouveaux Emplois Disponibles",
        description: "Découvrez les dernières offres d'emploi dans le secteur informatique et finance. Plus de 50 nouvelles opportunités ajoutées cette semaine.",
        image: "assets/slider/slide1.jpg",
        fallbackImage: "data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNDAwIiBoZWlnaHQ9IjMwMCIgdmlld0JveD0iMCAwIDQwMCAzMDAiIGZpbGw9Im5vbmUiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+CjxyZWN0IHdpZHRoPSI0MDAiIGhlaWdodD0iMzAwIiBmaWxsPSJ1cmwoI2dyYWRpZW50KSIvPgo8ZGVmcz4KPGxpbmVhckdyYWRpZW50IGlkPSJncmFkaWVudCIgeDE9IjAlIiB5MT0iMCUiIHgyPSIxMDAlIiB5Mj0iMTAwJSI+CjxzdG9wIG9mZnNldD0iMCUiIHN0eWxlPSJzdG9wLWNvbG9yOiM2NjdlZWE7c3RvcC1vcGFjaXR5OjEiIC8+CjxzdG9wIG9mZnNldD0iMTAwJSIgc3R5bGU9InN0b3AtY29sb3I6Izc2NGJhMjtzdG9wLW9wYWNpdHk6MSIgLz4KPC9saW5lYXJHcmFkaWVudD4KPC9kZWZzPgo8dGV4dCB4PSIyMDAiIHk9IjE1MCIgZm9udC1mYW1pbHk9IkFyaWFsLCBzYW5zLXNlcmlmIiBmb250LXNpemU9IjI0IiBmaWxsPSJ3aGl0ZSIgdGV4dC1hbmNob3I9Im1pZGRsZSI+RW1wbG9pcyBJVCAmIEZpbmFuY2U8L3RleHQ+Cjx0ZXh0IHg9IjIwMCIgeT0iMTgwIiBmb250LWZhbWlseT0iQXJpYWwsIHNhbnMtc2VyaWYiIGZvbnQtc2l6ZT0iMTYiIGZpbGw9IndoaXRlIiB0ZXh0LWFuY2hvcj0ibWlkZGxlIj41MCsgbm91dmVsbGVzIG9mZnJlczwvdGV4dD4KPC9zdmc+",
        buttonText: "Voir les offres",
        buttonLink: "emplois.html",
        backgroundColor: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)"
    },
    {
        id: 2,
        title: "Paiement de Caution Simplifié",
        description: "Payez votre caution en toute sécurité via Airtel Money ou Moov Money. Processus rapide et sécurisé en moins de 2 minutes.",
        image: "assets/slider/slide2.jpg",
        fallbackImage: "data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNDAwIiBoZWlnaHQ9IjMwMCIgdmlld0JveD0iMCAwIDQwMCAzMDAiIGZpbGw9Im5vbmUiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+CjxyZWN0IHdpZHRoPSI0MDAiIGhlaWdodD0iMzAwIiBmaWxsPSJ1cmwoI2dyYWRpZW50KSIvPgo8ZGVmcz4KPGxpbmVhckdyYWRpZW50IGlkPSJncmFkaWVudCIgeDE9IjAlIiB5MT0iMCUiIHgyPSIxMDAlIiB5Mj0iMTAwJSI+CjxzdG9wIG9mZnNldD0iMCUiIHN0eWxlPSJzdG9wLWNvbG9yOiNmMDkzZmI7c3RvcC1vcGFjaXR5OjEiIC8+CjxzdG9wIG9mZnNldD0iMTAwJSIgc3R5bGU9InN0b3AtY29sb3I6I2Y1NTc2YztzdG9wLW9wYWNpdHk6MSIgLz4KPC9saW5lYXJHcmFkaWVudD4KPC9kZWZzPgo8dGV4dCB4PSIyMDAiIHk9IjE1MCIgZm9udC1mYW1pbHk9IkFyaWFsLCBzYW5zLXNlcmlmIiBmb250LXNpemU9IjI0IiBmaWxsPSJ3aGl0ZSIgdGV4dC1hbmNob3I9Im1pZGRsZSI+UGFpZW1lbnQgQ2F1dGlvbjwvdGV4dD4KPHRleHQgeD0iMjAwIiB5PSIxODAiIGZvbnQtZmFtaWx5PSJBcmlhbCwgc2Fucy1zZXJpZiIgZm9udC1zaXplPSIxNiIgZmlsbD0id2hpdGUiIHRleHQtYW5jaG9yPSJtaWRkbGUiPkFpcnRlbCBNb25leSAmIE1vb3Y8L3RleHQ+Cjwvc3ZnPg==",
        buttonText: "En savoir plus",
        buttonLink: "payment.html",
        backgroundColor: "linear-gradient(135deg, #f093fb 0%, #f5576c 100%)"
    },
    {
        id: 3,
        title: "Assistant IA Disponible 24/7",
        description: "Notre assistant intelligent vous aide à trouver des emplois, rédiger votre CV et préparer vos entretiens. Support en français et en arabe.",
        image: "assets/slider/slide3.jpg",
        fallbackImage: "data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNDAwIiBoZWlnaHQ9IjMwMCIgdmlld0JveD0iMCAwIDQwMCAzMDAiIGZpbGw9Im5vbmUiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+CjxyZWN0IHdpZHRoPSI0MDAiIGhlaWdodD0iMzAwIiBmaWxsPSJ1cmwoI2dyYWRpZW50KSIvPgo8ZGVmcz4KPGxpbmVhckdyYWRpZW50IGlkPSJncmFkaWVudCIgeDE9IjAlIiB5MT0iMCUiIHgyPSIxMDAlIiB5Mj0iMTAwJSI+CjxzdG9wIG9mZnNldD0iMCUiIHN0eWxlPSJzdG9wLWNvbG9yOiM0ZmFjZmU7c3RvcC1vcGFjaXR5OjEiIC8+CjxzdG9wIG9mZnNldD0iMTAwJSIgc3R5bGU9InN0b3AtY29sb3I6IzAwZjJmZTtzdG9wLW9wYWNpdHk6MSIgLz4KPC9saW5lYXJHcmFkaWVudD4KPC9kZWZzPgo8dGV4dCB4PSIyMDAiIHk9IjE1MCIgZm9udC1mYW1pbHk9IkFyaWFsLCBzYW5zLXNlcmlmIiBmb250LXNpemU9IjI0IiBmaWxsPSJ3aGl0ZSIgdGV4dC1hbmNob3I9Im1pZGRsZSI+QXNzaXN0YW50IElBPC90ZXh0Pgo8dGV4dCB4PSIyMDAiIHk9IjE4MCIgZm9udC1mYW1pbHk9IkFyaWFsLCBzYW5zLXNlcmlmIiBmb250LXNpemU9IjE2IiBmaWxsPSJ3aGl0ZSIgdGV4dC1hbmNob3I9Im1pZGRsZSI+MjQvNyAtIEZyYW7Dp2FpcyAmIEFyYWJlPC90ZXh0Pgo8L3N2Zz4=",
        buttonText: "Tester l'assistant",
        buttonLink: "#aiAssistant",
        backgroundColor: "linear-gradient(135deg, #4facfe 0%, #00f2fe 100%)"
    },
    {
        id: 4,
        title: "Couverture Géographique Complète",
        description: "KADAMONA couvre toutes les 23 provinces du Tchad. Trouvez des emplois près de chez vous, peu importe où vous vous trouvez.",
        image: "assets/slider/slide4.jpg",
        fallbackImage: "data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNDAwIiBoZWlnaHQ9IjMwMCIgdmlld0JveD0iMCAwIDQwMCAzMDAiIGZpbGw9Im5vbmUiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+CjxyZWN0IHdpZHRoPSI0MDAiIGhlaWdodD0iMzAwIiBmaWxsPSJ1cmwoI2dyYWRpZW50KSIvPgo8ZGVmcz4KPGxpbmVhckdyYWRpZW50IGlkPSJncmFkaWVudCIgeDE9IjAlIiB5MT0iMCUiIHgyPSIxMDAlIiB5Mj0iMTAwJSI+CjxzdG9wIG9mZnNldD0iMCUiIHN0eWxlPSJzdG9wLWNvbG9yOiM0M2U5N2I7c3RvcC1vcGFjaXR5OjEiIC8+CjxzdG9wIG9mZnNldD0iMTAwJSIgc3R5bGU9InN0b3AtY29sb3I6IzM4ZjlkNztzdG9wLW9wYWNpdHk6MSIgLz4KPC9saW5lYXJHcmFkaWVudD4KPC9kZWZzPgo8dGV4dCB4PSIyMDAiIHk9IjE1MCIgZm9udC1mYW1pbHk9IkFyaWFsLCBzYW5zLXNlcmlmIiBmb250LXNpemU9IjI0IiBmaWxsPSJ3aGl0ZSIgdGV4dC1hbmNob3I9Im1pZGRsZSI+MjMgUHJvdmluY2VzPC90ZXh0Pgo8dGV4dCB4PSIyMDAiIHk9IjE4MCIgZm9udC1mYW1pbHk9IkFyaWFsLCBzYW5zLXNlcmlmIiBmb250LXNpemU9IjE2IiBmaWxsPSJ3aGl0ZSIgdGV4dC1hbmNob3I9Im1pZGRsZSI+Q291dmVydHVyZSBjb21wbMOodGU8L3RleHQ+Cjwvc3ZnPg==",
        buttonText: "Explorer la carte",
        buttonLink: "#geographie",
        backgroundColor: "linear-gradient(135deg, #43e97b 0%, #38f9d7 100%)"
    },
    {
        id: 5,
        title: "Vérification d'Identité Sécurisée",
        description: "Notre système de vérification d'identité garantit la sécurité et la confiance entre employeurs et candidats.",
        image: "assets/slider/slide5.jpg",
        fallbackImage: "data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNDAwIiBoZWlnaHQ9IjMwMCIgdmlld0JveD0iMCAwIDQwMCAzMDAiIGZpbGw9Im5vbmUiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+CjxyZWN0IHdpZHRoPSI0MDAiIGhlaWdodD0iMzAwIiBmaWxsPSJ1cmwoI2dyYWRpZW50KSIvPgo8ZGVmcz4KPGxpbmVhckdyYWRpZW50IGlkPSJncmFkaWVudCIgeDE9IjAlIiB5MT0iMCUiIHgyPSIxMDAlIiB5Mj0iMTAwJSI+CjxzdG9wIG9mZnNldD0iMCUiIHN0eWxlPSJzdG9wLWNvbG9yOiNmYTcwOWE7c3RvcC1vcGFjaXR5OjEiIC8+CjxzdG9wIG9mZnNldD0iMTAwJSIgc3R5bGU9InN0b3AtY29sb3I6I2ZlZTE0MDtzdG9wLW9wYWNpdHk6MSIgLz4KPC9saW5lYXJHcmFkaWVudD4KPC9kZWZzPgo8dGV4dCB4PSIyMDAiIHk9IjE1MCIgZm9udC1mYW1pbHk9IkFyaWFsLCBzYW5zLXNlcmlmIiBmb250LXNpemU9IjI0IiBmaWxsPSJ3aGl0ZSIgdGV4dC1hbmNob3I9Im1pZGRsZSI+VmVyaWZpY2F0aW9uIElkZW50aXQ8L3RleHQ+Cjx0ZXh0IHg9IjIwMCIgeT0iMTgwIiBmb250LWZhbWlseT0iQXJpYWwsIHNhbnMtc2VyaWYiIGZvbnQtc2l6ZT0iMTYiIGZpbGw9IndoaXRlIiB0ZXh0LWFuY2hvcj0ibWlkZGxlIj5Tw6ljdXJpc8OpIGV0IGNvbmZpYW5jZTwvdGV4dD4KPC9zdmc+",
        buttonText: "Vérifier mon identité",
        buttonLink: "login.html",
        backgroundColor: "linear-gradient(135deg, #fa709a 0%, #fee140 100%)"
    }
];

function initializeSlider() {
    const sliderWrapper = document.getElementById('sliderWrapper');
    const sliderDots = document.getElementById('sliderDots');
    
    if (!sliderWrapper) return;
    
    // Créer les slides
    slideData.forEach((slide, index) => {
        const slideElement = createSlideElement(slide, index);
        sliderWrapper.appendChild(slideElement);
        slides.push(slideElement);
        
        // Créer les points de navigation
        const dot = document.createElement('div');
        dot.className = `slider-dot ${index === 0 ? 'active' : ''}`;
        dot.onclick = () => goToSlide(index);
        sliderDots.appendChild(dot);
    });
    
    // Définir la hauteur du slider
    if (slides.length > 0) {
        const firstSlide = slides[0];
        const slideHeight = firstSlide.offsetHeight;
        sliderWrapper.style.height = slideHeight + 'px';
    }
    
    // Démarrer le défilement automatique
    startAutoSlide();
    
    // Pause au survol
    sliderWrapper.addEventListener('mouseenter', pauseAutoSlide);
    sliderWrapper.addEventListener('mouseleave', startAutoSlide);
    
    // Ajouter les contrôles tactiles pour mobile
    addTouchControls(sliderWrapper);
}

function createSlideElement(slide, index) {
    const slideDiv = document.createElement('div');
    slideDiv.className = `slider-slide ${index === 0 ? 'active' : ''}`;
    slideDiv.style.background = slide.backgroundColor;
    
    slideDiv.innerHTML = `
        <div class="slider-slide-content">
            <div class="slider-slide-image">
                <img src="${slide.image}" alt="${slide.title}" 
                     onerror="this.src='${slide.fallbackImage}'"
                     onload="this.style.opacity='1'"
                     style="opacity: 0; transition: opacity 0.3s ease;">
            </div>
            <div class="slider-slide-text">
                <h3>${slide.title}</h3>
                <p>${slide.description}</p>
                <a href="${slide.buttonLink}" class="btn">${slide.buttonText}</a>
            </div>
        </div>
    `;
    
    return slideDiv;
}

function goToSlide(index) {
    if (index < 0 || index >= slides.length) return;
    
    // Masquer le slide actuel
    slides[currentSlide].classList.remove('active');
    
    // Mettre à jour les points de navigation
    const dots = document.querySelectorAll('.slider-dot');
    dots[currentSlide].classList.remove('active');
    
    // Afficher le nouveau slide
    currentSlide = index;
    slides[currentSlide].classList.add('active');
    dots[currentSlide].classList.add('active');
    
    // Mettre à jour les boutons de navigation
    updateNavigationButtons();
}

function changeSlide(direction) {
    const newIndex = currentSlide + direction;
    goToSlide(newIndex);
}

function updateNavigationButtons() {
    const prevBtn = document.querySelector('.slider-btn.prev');
    const nextBtn = document.querySelector('.slider-btn.next');
    
    if (prevBtn) {
        prevBtn.disabled = currentSlide === 0;
    }
    
    if (nextBtn) {
        nextBtn.disabled = currentSlide === slides.length - 1;
    }
}

function startAutoSlide() {
    if (slideInterval) {
        clearInterval(slideInterval);
    }
    
    slideInterval = setInterval(() => {
        const nextIndex = (currentSlide + 1) % slides.length;
        goToSlide(nextIndex);
    }, 5000); // Change de slide toutes les 5 secondes
}

function pauseAutoSlide() {
    if (slideInterval) {
        clearInterval(slideInterval);
        slideInterval = null;
    }
}

function addTouchControls(sliderWrapper) {
    let startX = 0;
    let endX = 0;
    
    sliderWrapper.addEventListener('touchstart', (e) => {
        startX = e.touches[0].clientX;
    });
    
    sliderWrapper.addEventListener('touchend', (e) => {
        endX = e.changedTouches[0].clientX;
        handleSwipe();
    });
    
    function handleSwipe() {
        const swipeThreshold = 50;
        const diff = startX - endX;
        
        if (Math.abs(diff) > swipeThreshold) {
            if (diff > 0) {
                // Swipe gauche - slide suivant
                changeSlide(1);
            } else {
                // Swipe droite - slide précédent
                changeSlide(-1);
            }
        }
    }
}

// ========================================
// INITIALISATION DES NOUVELLES FONCTIONNALITÉS
// ========================================

// ========================================
// FONCTIONS D'ADMINISTRATION POUR LE SLIDER
// ========================================

// Fonction pour ajouter un nouveau slide (pour l'administration)
function addSlide(slideData) {
    const newSlide = {
        id: Date.now(),
        ...slideData
    };
    
    // Ajouter aux données
    slideData.push(newSlide);
    
    // Recréer le slider
    const sliderWrapper = document.getElementById('sliderWrapper');
    const sliderDots = document.getElementById('sliderDots');
    
    if (sliderWrapper && sliderDots) {
        sliderWrapper.innerHTML = '';
        sliderDots.innerHTML = '';
        slides = [];
        
        initializeSlider();
    }
}

// Fonction pour supprimer un slide
function removeSlide(slideId) {
    const index = slideData.findIndex(slide => slide.id === slideId);
    if (index !== -1) {
        slideData.splice(index, 1);
        
        // Recréer le slider
        const sliderWrapper = document.getElementById('sliderWrapper');
        const sliderDots = document.getElementById('sliderDots');
        
        if (sliderWrapper && sliderDots) {
            sliderWrapper.innerHTML = '';
            sliderDots.innerHTML = '';
            slides = [];
            
            initializeSlider();
        }
    }
}

// Fonction pour modifier un slide
function updateSlide(slideId, newData) {
    const index = slideData.findIndex(slide => slide.id === slideId);
    if (index !== -1) {
        slideData[index] = { ...slideData[index], ...newData };
        
        // Recréer le slider
        const sliderWrapper = document.getElementById('sliderWrapper');
        const sliderDots = document.getElementById('sliderDots');
        
        if (sliderWrapper && sliderDots) {
            sliderWrapper.innerHTML = '';
            sliderDots.innerHTML = '';
            slides = [];
            
            initializeSlider();
        }
    }
}

// Exporter les fonctions pour l'utilisation globale
window.playVideo = playVideo;
window.changeSlide = changeSlide;
window.addSlide = addSlide;
window.removeSlide = removeSlide;
window.updateSlide = updateSlide;
