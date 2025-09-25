// Gestion des Offres Spéciales KADAMONA
// ========================================

// Variables globales
let currentCategory = 'all';
let allOffers = [];
let countdownIntervals = [];

// Données des offres spéciales (simulées - en production, viendraient d'une API)
const offersData = [
    {
        id: 1,
        title: "Salon de l'emploi 2025 - Inscription gratuite",
        description: "Participez au plus grand salon de l'emploi du Tchad. Plus de 100 entreprises, 2000+ offres d'emploi, formations gratuites.",
        type: "event",
        category: "event",
        startDate: "2025-03-15",
        endDate: "2025-12-01",
        location: "HOTEL 3 ETOILS, ABECHE",
        image: "assets/3.jpg",
        fallbackImage: "assets/3.jpg",
        featured: true,
        active: true,
        participants: 1500,
        maxParticipants: 2000,
        primaryAction: "S'inscrire",
        primaryLink: "emplois.html",
        secondaryAction: "En savoir plus",
        secondaryLink: "actualites.html"
    },
    {
        id: 2,
        title: "Formation développement web - 50% de réduction",
        description: "Formation intensive de 3 mois en développement web. Réduction de 50% pour les 50 premiers inscrits.",
        type: "promotion",
        category: "promotion",
        startDate: "2025-11-20",
        endDate: "2026-02-15",
        originalPrice: 300000,
        discountedPrice: 150000,
        image: "assets/formation2.jpg",
        fallbackImage: "assets/formation2.jpg",
        featured: false,
        active: true,
        participants: 35,
        maxParticipants: 50,
        primaryAction: "Réserver ma place",
        primaryLink: "payment.html",
        secondaryAction: "Programme détaillé",
        secondaryLink: "actualites.html"
    },
    {
        id: 3,
        title: "Partenariat BEAC - Fonds d'amorçage entrepreneurs",
        description: "Accédez à un fonds de 2 milliards FCFA pour financer votre projet entrepreneurial. Formation et accompagnement inclus.",
        type: "partnership",
        category: "partnership",
        startDate: "2025-11-10",
        endDate: "2025-12-31",
        fundAmount: 2000000000,
        image: "assets/TOBOM1.png",
        fallbackImage: "assets/TOBOM1.png",
        featured: false,
        active: true,
        participants: 120,
        maxParticipants: 500,
        primaryAction: "Postuler au fonds",
        primaryLink: "contact.html",
        secondaryAction: "Critères d'éligibilité",
        secondaryLink: "actualites.html"
    },
    {
        id: 4,
        title: "Nouveau service : Coaching carrière personnalisé",
        description: "Bénéficiez d'un accompagnement personnalisé pour votre carrière. CV, entretien, stratégie de recherche d'emploi.",
        type: "new",
        category: "new",
        startDate: "2025-11-15",
        endDate: "2026-06-30",
        price: 50000,
        image: "assets/TOBOM1.png",
        fallbackImage: "assets/TOBOM1.png",
        featured: false,
        active: true,
        participants: 25,
        maxParticipants: 100,
        primaryAction: "Réserver une séance",
        primaryLink: "payment.html",
        secondaryAction: "Témoignages",
        secondaryLink: "contact.html"
    },
    {
        id: 5,
        title: "Formation agriculture moderne - Places limitées",
        description: "Formation de 6 mois en agriculture moderne. Techniques d'irrigation, gestion des cultures, commercialisation.",
        type: "promotion",
        category: "promotion",
        startDate: "2025-12-01",
        endDate: "2026-02-28",
        originalPrice: 200000,
        discountedPrice: 120000,
        image: "assets/TOBOM1.png",
        fallbackImage: "assets/TOBOM1.png",
        featured: false,
        active: true,
        participants: 80,
        maxParticipants: 150,
        primaryAction: "S'inscrire",
        primaryLink: "payment.html",
        secondaryAction: "Programme",
        secondaryLink: "actualites.html"
    },
    {
        id: 6,
        title: "Partenariat Université de N'Djamena - Stages étudiants",
        description: "Accédez à des stages rémunérés dans les entreprises partenaires. Programme exclusif pour les étudiants de l'Université.",
        type: "partnership",
        category: "partnership",
        startDate: "2025-11-20",
        endDate: "2026-05-31",
        image: "assets/TOBOM1.png",
        fallbackImage: "assets/TOBOM1.png",
        featured: false,
        active: true,
        participants: 200,
        maxParticipants: 300,
        primaryAction: "Postuler aux stages",
        primaryLink: "emplois.html",
        secondaryAction: "Entreprises partenaires",
        secondaryLink: "contact.html"
    }
];

// Initialisation au chargement de la page
document.addEventListener('DOMContentLoaded', function() {
    initializeOffers();
    initializeFilters();
    initializeNavigation();
    updateStats();
    startCountdowns();
});

// Initialiser les offres
function initializeOffers() {
    allOffers = offersData.filter(offer => offer.active);
    displayOffers();
}

// Afficher les offres
function displayOffers() {
    const offersGrid = document.getElementById('offersGrid');
    const filteredOffers = filterOffersByCategory(currentCategory);
    
    offersGrid.innerHTML = '';
    
    filteredOffers.forEach(offer => {
        const offerCard = createOfferCard(offer);
        offersGrid.appendChild(offerCard);
    });
}

// Créer une carte d'offre
function createOfferCard(offer) {
    const card = document.createElement('div');
    card.className = `offer-card fade-in-on-scroll ${offer.featured ? 'featured-offer' : ''}`;
    
    const badgeText = getBadgeText(offer.type);
    const countdownId = `countdown-${offer.id}`;
    
    card.innerHTML = `
        <div class="offer-badge ${offer.type}">${badgeText}</div>
        <div class="offer-image">
            <img src="${offer.image}" alt="${offer.title}" 
                 onerror="this.src='${offer.fallbackImage}'"
                 onload="this.style.opacity='1'"
                 style="opacity: 0; transition: opacity 0.3s ease;">
        </div>
        <div class="offer-content">
            <h3 class="offer-title">${offer.title}</h3>
            <p class="offer-description">${offer.description}</p>
            
            ${offer.type === 'promotion' && offer.originalPrice ? `
                <div class="countdown">
                    <div class="countdown-title">Prix réduit - Fin de l'offre dans :</div>
                    <div class="countdown-timer" id="${countdownId}">
                        <div class="countdown-item">
                            <div class="countdown-number" id="days-${offer.id}">00</div>
                            <div class="countdown-label">Jours</div>
                        </div>
                        <div class="countdown-item">
                            <div class="countdown-number" id="hours-${offer.id}">00</div>
                            <div class="countdown-label">Heures</div>
                        </div>
                        <div class="countdown-item">
                            <div class="countdown-number" id="minutes-${offer.id}">00</div>
                            <div class="countdown-label">Minutes</div>
                        </div>
                        <div class="countdown-item">
                            <div class="countdown-number" id="seconds-${offer.id}">00</div>
                            <div class="countdown-label">Secondes</div>
                        </div>
                    </div>
                </div>
            ` : ''}
            
            <div class="offer-meta">
                <div class="offer-dates">
                    <span><i class="fas fa-calendar-alt"></i> Début : ${formatDate(offer.startDate)}</span>
                    <span><i class="fas fa-calendar-check"></i> Fin : ${formatDate(offer.endDate)}</span>
                    ${offer.location ? `<span><i class="fas fa-map-marker-alt"></i> ${offer.location}</span>` : ''}
                </div>
                <div class="offer-type ${offer.type}">${getTypeLabel(offer.type)}</div>
            </div>
            
            <div class="offer-actions">
                <a href="${offer.primaryLink}" class="offer-btn primary">${offer.primaryAction}</a>
                <a href="${offer.secondaryLink}" class="offer-btn secondary">${offer.secondaryAction}</a>
            </div>
        </div>
    `;
    
    return card;
}

// Filtrer les offres par catégorie
function filterOffersByCategory(category) {
    if (category === 'all') {
        return allOffers;
    }
    return allOffers.filter(offer => offer.category === category);
}

// Initialiser les filtres
function initializeFilters() {
    const filterButtons = document.querySelectorAll('.filter-btn');
    
    filterButtons.forEach(button => {
        button.addEventListener('click', function() {
            // Retirer la classe active de tous les boutons
            filterButtons.forEach(btn => btn.classList.remove('active'));
            
            // Ajouter la classe active au bouton cliqué
            this.classList.add('active');
            
            // Mettre à jour la catégorie
            currentCategory = this.dataset.category;
            
            // Afficher les offres filtrées
            displayOffers();
        });
    });
}

// Mettre à jour les statistiques
function updateStats() {
    const activeOffers = allOffers.filter(offer => offer.active).length;
    const upcomingEvents = allOffers.filter(offer => offer.type === 'event' && new Date(offer.startDate) > new Date()).length;
    const partnerships = allOffers.filter(offer => offer.type === 'partnership').length;
    const totalParticipants = allOffers.reduce((sum, offer) => sum + offer.participants, 0);
    
    document.getElementById('activeOffers').textContent = activeOffers;
    document.getElementById('upcomingEvents').textContent = upcomingEvents;
    document.getElementById('partnerships').textContent = partnerships;
    document.getElementById('participants').textContent = totalParticipants.toLocaleString() + '+';
}

// Démarrer les compteurs
function startCountdowns() {
    allOffers.forEach(offer => {
        if (offer.type === 'promotion' && offer.endDate) {
            startCountdown(offer.id, offer.endDate);
        }
    });
}

// Démarrer un compteur pour une offre
function startCountdown(offerId, endDate) {
    const interval = setInterval(() => {
        const now = new Date().getTime();
        const end = new Date(endDate).getTime();
        const distance = end - now;
        
        if (distance < 0) {
            clearInterval(interval);
            document.getElementById(`countdown-${offerId}`).innerHTML = '<div class="countdown-title">Offre terminée</div>';
            return;
        }
        
        const days = Math.floor(distance / (1000 * 60 * 60 * 24));
        const hours = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
        const minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
        const seconds = Math.floor((distance % (1000 * 60)) / 1000);
        
        document.getElementById(`days-${offerId}`).textContent = days.toString().padStart(2, '0');
        document.getElementById(`hours-${offerId}`).textContent = hours.toString().padStart(2, '0');
        document.getElementById(`minutes-${offerId}`).textContent = minutes.toString().padStart(2, '0');
        document.getElementById(`seconds-${offerId}`).textContent = seconds.toString().padStart(2, '0');
    }, 1000);
    
    countdownIntervals.push(interval);
}

// Initialiser la navigation mobile
function initializeNavigation() {
    const hamburger = document.querySelector('.hamburger');
    const navMenu = document.querySelector('.nav-menu');
    
    if (hamburger && navMenu) {
        hamburger.addEventListener('click', function() {
            hamburger.classList.toggle('active');
            navMenu.classList.toggle('active');
        });
    }
}

// Utilitaires
function formatDate(dateString) {
    const date = new Date(dateString);
    return date.toLocaleDateString('fr-FR', {
        year: 'numeric',
        month: 'long',
        day: 'numeric'
    });
}

function getTypeLabel(type) {
    const labels = {
        'promotion': 'Promotion',
        'event': 'Événement',
        'partnership': 'Partenariat',
        'new': 'Nouveau'
    };
    return labels[type] || type;
}

function getBadgeText(type) {
    const badges = {
        'promotion': 'PROMO',
        'event': 'ÉVÉNEMENT',
        'partnership': 'PARTENARIAT',
        'new': 'NOUVEAU'
    };
    return badges[type] || type.toUpperCase();
}

// Animation au scroll
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver(function(entries) {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('visible');
        }
    });
}, observerOptions);

// Observer les cartes d'offres
document.addEventListener('DOMContentLoaded', function() {
    setTimeout(() => {
        document.querySelectorAll('.offer-card').forEach(card => {
            observer.observe(card);
        });
    }, 100);
});

// Nettoyer les intervalles au déchargement de la page
window.addEventListener('beforeunload', function() {
    countdownIntervals.forEach(interval => clearInterval(interval));
});
