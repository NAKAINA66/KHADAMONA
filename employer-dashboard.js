// Dashboard Employeur - Gestion complète
document.addEventListener('DOMContentLoaded', function() {
    initializeEmployerDashboard();
    initializeSharedAI();
    loadEmployerData();
    loadDashboardStats();
    initializeCharts();
});

// Initialisation du dashboard employeur
function initializeEmployerDashboard() {
    // Navigation entre sections
    const navLinks = document.querySelectorAll('.nav-link[data-section]');
    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            const targetSection = this.getAttribute('data-section');
            switchSection(targetSection);
        });
    });

    // Gestion du menu utilisateur
    initializeUserMenu();

    // Gestion des onglets du profil
    initializeProfileTabs();

    // Initialisation des filtres
    initializeFilters();

    // Gestion des modals
    initializeModals();

    // Gestion des formulaires
    initializeForms();
}

// Changement de section
function switchSection(sectionId) {
    // Masquer toutes les sections
    document.querySelectorAll('.dashboard-section').forEach(section => {
        section.classList.remove('active');
    });

    // Afficher la section cible
    const targetSection = document.getElementById(sectionId);
    if (targetSection) {
        targetSection.classList.add('active');
    }

    // Mettre à jour la navigation
    document.querySelectorAll('.nav-link').forEach(link => {
        link.classList.remove('active');
    });
    document.querySelector(`[data-section="${sectionId}"]`).classList.add('active');

    // Charger les données spécifiques à la section
    switch (sectionId) {
        case 'dashboard':
            loadDashboardData();
            break;
        case 'offers':
            loadOffers();
            break;
        case 'candidates':
            loadCandidates();
            break;
        case 'statistics':
            loadStatistics();
            break;
        case 'profile':
            loadProfileData();
            break;
    }
}

// Gestion du menu utilisateur
function initializeUserMenu() {
    const userMenuBtn = document.querySelector('.user-menu-btn');
    const userDropdown = document.getElementById('userDropdown');

    if (userMenuBtn && userDropdown) {
        userMenuBtn.addEventListener('click', function(e) {
            e.stopPropagation();
            userDropdown.classList.toggle('show');
        });

        // Fermer le menu en cliquant ailleurs
        document.addEventListener('click', function() {
            userDropdown.classList.remove('show');
        });
    }
}

// Toggle du menu utilisateur
function toggleUserMenu() {
    const userDropdown = document.getElementById('userDropdown');
    userDropdown.classList.toggle('show');
}

// Gestion des onglets du profil
function initializeProfileTabs() {
    const tabBtns = document.querySelectorAll('.tab-btn');
    const tabContents = document.querySelectorAll('.tab-content');

    tabBtns.forEach(btn => {
        btn.addEventListener('click', function() {
            const targetTab = this.getAttribute('data-tab');

            // Désactiver tous les onglets
            tabBtns.forEach(b => b.classList.remove('active'));
            tabContents.forEach(c => c.classList.remove('active'));

            // Activer l'onglet cible
            this.classList.add('active');
            document.getElementById(targetTab).classList.add('active');
        });
    });
}

// Initialisation des filtres
function initializeFilters() {
    // Filtres des offres
    const offerFilters = ['offerStatusFilter', 'offerLocationFilter', 'offerSearch'];
    offerFilters.forEach(filterId => {
        const filter = document.getElementById(filterId);
        if (filter) {
            filter.addEventListener('change', filterOffers);
            filter.addEventListener('input', filterOffers);
        }
    });

    // Filtres des candidats
    const candidateFilters = ['candidateOfferFilter', 'candidateStatusFilter', 'candidateLocationFilter', 'candidateSearch'];
    candidateFilters.forEach(filterId => {
        const filter = document.getElementById(filterId);
        if (filter) {
            filter.addEventListener('change', filterCandidates);
            filter.addEventListener('input', filterCandidates);
        }
    });
}

// Initialisation des modals
function initializeModals() {
    // Modal de création d'offre
    const createOfferForm = document.getElementById('createOfferForm');
    if (createOfferForm) {
        createOfferForm.addEventListener('submit', handleCreateOffer);
    }

    // Initialisation de la géographie pour les modals
    initializeGeographyForModals();
}

// Initialisation des formulaires
function initializeForms() {
    // Formulaire général du profil
    const generalForm = document.getElementById('generalForm');
    if (generalForm) {
        generalForm.addEventListener('submit', handleGeneralProfileUpdate);
    }

    // Formulaire de contact
    const contactForm = document.getElementById('contactForm');
    if (contactForm) {
        contactForm.addEventListener('submit', handleContactProfileUpdate);
    }

    // Formulaire de sécurité
    const securityForm = document.getElementById('securityForm');
    if (securityForm) {
        securityForm.addEventListener('submit', handleSecurityUpdate);
    }
}

// Chargement des données de l'employeur
function loadEmployerData() {
    const employerData = sessionStorage.getItem('currentEmployer');
    if (employerData) {
        try {
            const data = JSON.parse(employerData);
            updateEmployerUI(data);
        } catch (error) {
            console.error('Erreur lors du chargement des données employeur:', error);
        }
    }
}

// Mise à jour de l'interface utilisateur employeur
function updateEmployerUI(data) {
    // Mise à jour du nom de l'entreprise
    const companyNameElements = document.querySelectorAll('#companyName, #profileCompanyName');
    companyNameElements.forEach(element => {
        if (element) element.textContent = data.companyName || 'Nom de l\'entreprise';
    });

    // Mise à jour du logo
    const logoElements = document.querySelectorAll('#companyLogo, #profileLogo');
    logoElements.forEach(element => {
        if (element && data.logo) {
            element.src = data.logo;
        }
    });

    // Mise à jour des informations du profil
    if (data.companyName) {
        const profileCompanyNameInput = document.getElementById('profileCompanyNameInput');
        if (profileCompanyNameInput) profileCompanyNameInput.value = data.companyName;
    }

    if (data.companyType) {
        const profileCompanyType = document.getElementById('profileCompanyType');
        if (profileCompanyType) profileCompanyType.value = data.companyType;
    }

    if (data.sector) {
        const profileSectorInput = document.getElementById('profileSectorInput');
        if (profileSectorInput) profileSectorInput.value = data.sector;
    }

    if (data.employeeCount) {
        const profileEmployeeCount = document.getElementById('profileEmployeeCount');
        if (profileEmployeeCount) profileEmployeeCount.value = data.employeeCount;
    }

    if (data.companyDescription) {
        const profileDescription = document.getElementById('profileDescription');
        if (profileDescription) profileDescription.value = data.companyDescription;
    }

    // Mise à jour des informations de contact
    if (data.contactName) {
        const profileContactName = document.getElementById('profileContactName');
        if (profileContactName) profileContactName.value = data.contactName;
    }

    if (data.contactPosition) {
        const profileContactPosition = document.getElementById('profileContactPosition');
        if (profileContactPosition) profileContactPosition.value = data.contactPosition;
    }

    if (data.email) {
        const profileEmail = document.getElementById('profileEmail');
        if (profileEmail) profileEmail.value = data.email;
    }

    if (data.phone) {
        const profilePhone = document.getElementById('profilePhone');
        if (profilePhone) profilePhone.value = data.phone;
    }

    if (data.website) {
        const profileWebsite = document.getElementById('profileWebsite');
        if (profileWebsite) profileWebsite.value = data.website;
    }
}

// Chargement des statistiques du dashboard
function loadDashboardStats() {
    // Simulation de données de statistiques
    const stats = {
        totalOffers: 12,
        totalCandidates: 45,
        totalViews: 234,
        validatedCandidates: 8
    };

    // Mise à jour des éléments UI
    document.getElementById('totalOffers').textContent = stats.totalOffers;
    document.getElementById('totalCandidates').textContent = stats.totalCandidates;
    document.getElementById('totalViews').textContent = stats.totalViews;
    document.getElementById('validatedCandidates').textContent = stats.validatedCandidates;

    // Charger les offres récentes
    loadRecentOffers();
    
    // Charger les candidatures récentes
    loadRecentCandidates();
}

// Chargement des offres récentes
function loadRecentOffers() {
    const recentOffersContainer = document.getElementById('recentOffers');
    if (!recentOffersContainer) return;

    // Simulation de données d'offres récentes
    const recentOffers = [
        {
            id: 1,
            title: 'Développeur Web Full-Stack',
            status: 'active',
            location: 'N\'Djamena',
            candidates: 8,
            views: 45,
            createdAt: '2024-01-15'
        },
        {
            id: 2,
            title: 'Comptable Senior',
            status: 'active',
            location: 'Moundou',
            candidates: 12,
            views: 67,
            createdAt: '2024-01-12'
        },
        {
            id: 3,
            title: 'Chef de Projet',
            status: 'draft',
            location: 'Sarh',
            candidates: 0,
            views: 0,
            createdAt: '2024-01-10'
        }
    ];

    recentOffersContainer.innerHTML = recentOffers.map(offer => `
        <div class="offer-card">
            <div class="offer-header">
                <h3 class="offer-title">${offer.title}</h3>
                <span class="offer-status ${offer.status}">${getStatusText(offer.status)}</span>
            </div>
            <div class="offer-details">
                <div class="detail-item">
                    <span class="detail-label">Localisation</span>
                    <span class="detail-value">${offer.location}</span>
                </div>
                <div class="detail-item">
                    <span class="detail-label">Candidatures</span>
                    <span class="detail-value">${offer.candidates}</span>
                </div>
                <div class="detail-item">
                    <span class="detail-label">Vues</span>
                    <span class="detail-value">${offer.views}</span>
                </div>
                <div class="detail-item">
                    <span class="detail-label">Date</span>
                    <span class="detail-value">${formatDate(offer.createdAt)}</span>
                </div>
            </div>
            <div class="offer-actions">
                <button class="action-btn-small primary" onclick="viewOffer(${offer.id})">
                    <i class="fas fa-eye"></i>
                    <span>Voir</span>
                </button>
                <button class="action-btn-small secondary" onclick="editOffer(${offer.id})">
                    <i class="fas fa-edit"></i>
                    <span>Modifier</span>
                </button>
            </div>
        </div>
    `).join('');
}

// Chargement des candidatures récentes
function loadRecentCandidates() {
    const recentCandidatesContainer = document.getElementById('recentCandidates');
    if (!recentCandidatesContainer) return;

    // Simulation de données de candidatures récentes
    const recentCandidates = [
        {
            id: 1,
            name: 'Ahmed Mahamat',
            offer: 'Développeur Web Full-Stack',
            status: 'new',
            location: 'N\'Djamena',
            appliedAt: '2024-01-15T10:30:00'
        },
        {
            id: 2,
            name: 'Fatimé Hassan',
            offer: 'Comptable Senior',
            status: 'reviewing',
            location: 'Moundou',
            appliedAt: '2024-01-14T14:20:00'
        },
        {
            id: 3,
            name: 'Oumar Djibrine',
            offer: 'Développeur Web Full-Stack',
            status: 'accepted',
            location: 'N\'Djamena',
            appliedAt: '2024-01-13T09:15:00'
        }
    ];

    recentCandidatesContainer.innerHTML = recentCandidates.map(candidate => `
        <div class="candidate-card">
            <div class="candidate-header">
                <h3 class="candidate-name">${candidate.name}</h3>
                <span class="candidate-status ${candidate.status}">${getCandidateStatusText(candidate.status)}</span>
            </div>
            <div class="candidate-details">
                <div class="detail-item">
                    <span class="detail-label">Offre</span>
                    <span class="detail-value">${candidate.offer}</span>
                </div>
                <div class="detail-item">
                    <span class="detail-label">Localisation</span>
                    <span class="detail-value">${candidate.location}</span>
                </div>
                <div class="detail-item">
                    <span class="detail-label">Date de candidature</span>
                    <span class="detail-value">${formatDateTime(candidate.appliedAt)}</span>
                </div>
            </div>
            <div class="candidate-actions">
                <button class="action-btn-small primary" onclick="viewCandidate(${candidate.id})">
                    <i class="fas fa-eye"></i>
                    <span>Voir profil</span>
                </button>
                <button class="action-btn-small secondary" onclick="reviewCandidate(${candidate.id})">
                    <i class="fas fa-user-check"></i>
                    <span>Évaluer</span>
                </button>
            </div>
        </div>
    `).join('');
}

// Chargement des offres complètes
function loadOffers() {
    const offersContainer = document.getElementById('offersContainer');
    if (!offersContainer) return;

    // Simulation de données d'offres
    const offers = [
        {
            id: 1,
            title: 'Développeur Web Full-Stack',
            status: 'active',
            location: 'N\'Djamena',
            contractType: 'CDI',
            salary: '250000',
            candidates: 8,
            views: 45,
            createdAt: '2024-01-15',
            expiresAt: '2024-02-15'
        },
        {
            id: 2,
            title: 'Comptable Senior',
            status: 'active',
            location: 'Moundou',
            contractType: 'CDD',
            salary: '180000',
            candidates: 12,
            views: 67,
            createdAt: '2024-01-12',
            expiresAt: '2024-02-12'
        },
        {
            id: 3,
            title: 'Chef de Projet',
            status: 'draft',
            location: 'Sarh',
            contractType: 'CDI',
            salary: '350000',
            candidates: 0,
            views: 0,
            createdAt: '2024-01-10',
            expiresAt: null
        }
    ];

    offersContainer.innerHTML = offers.map(offer => `
        <div class="offer-card">
            <div class="offer-header">
                <h3 class="offer-title">${offer.title}</h3>
                <span class="offer-status ${offer.status}">${getStatusText(offer.status)}</span>
            </div>
            <div class="offer-details">
                <div class="detail-item">
                    <span class="detail-label">Localisation</span>
                    <span class="detail-value">${offer.location}</span>
                </div>
                <div class="detail-item">
                    <span class="detail-label">Type de contrat</span>
                    <span class="detail-value">${offer.contractType}</span>
                </div>
                <div class="detail-item">
                    <span class="detail-label">Salaire</span>
                    <span class="detail-value">${offer.salary ? offer.salary + ' FCFA' : 'Non spécifié'}</span>
                </div>
                <div class="detail-item">
                    <span class="detail-label">Candidatures</span>
                    <span class="detail-value">${offer.candidates}</span>
                </div>
                <div class="detail-item">
                    <span class="detail-label">Vues</span>
                    <span class="detail-value">${offer.views}</span>
                </div>
                <div class="detail-item">
                    <span class="detail-label">Date d'expiration</span>
                    <span class="detail-value">${offer.expiresAt ? formatDate(offer.expiresAt) : 'Non définie'}</span>
                </div>
            </div>
            <div class="offer-actions">
                <button class="action-btn-small primary" onclick="viewOffer(${offer.id})">
                    <i class="fas fa-eye"></i>
                    <span>Voir</span>
                </button>
                <button class="action-btn-small secondary" onclick="editOffer(${offer.id})">
                    <i class="fas fa-edit"></i>
                    <span>Modifier</span>
                </button>
                <button class="action-btn-small danger" onclick="deleteOffer(${offer.id})">
                    <i class="fas fa-trash"></i>
                    <span>Supprimer</span>
                </button>
            </div>
        </div>
    `).join('');
}

// Chargement des candidatures
function loadCandidates() {
    const candidatesContainer = document.getElementById('candidatesContainer');
    if (!candidatesContainer) return;

    // Simulation de données de candidatures
    const candidates = [
        {
            id: 1,
            name: 'Ahmed Mahamat',
            offer: 'Développeur Web Full-Stack',
            status: 'new',
            location: 'N\'Djamena',
            experience: '3 ans',
            education: 'Master Informatique',
            appliedAt: '2024-01-15T10:30:00'
        },
        {
            id: 2,
            name: 'Fatimé Hassan',
            offer: 'Comptable Senior',
            status: 'reviewing',
            location: 'Moundou',
            experience: '5 ans',
            education: 'Licence Comptabilité',
            appliedAt: '2024-01-14T14:20:00'
        },
        {
            id: 3,
            name: 'Oumar Djibrine',
            offer: 'Développeur Web Full-Stack',
            status: 'accepted',
            location: 'N\'Djamena',
            experience: '4 ans',
            education: 'Ingénieur Informatique',
            appliedAt: '2024-01-13T09:15:00'
        }
    ];

    candidatesContainer.innerHTML = candidates.map(candidate => `
        <div class="candidate-card">
            <div class="candidate-header">
                <h3 class="candidate-name">${candidate.name}</h3>
                <span class="candidate-status ${candidate.status}">${getCandidateStatusText(candidate.status)}</span>
            </div>
            <div class="candidate-details">
                <div class="detail-item">
                    <span class="detail-label">Offre</span>
                    <span class="detail-value">${candidate.offer}</span>
                </div>
                <div class="detail-item">
                    <span class="detail-label">Localisation</span>
                    <span class="detail-value">${candidate.location}</span>
                </div>
                <div class="detail-item">
                    <span class="detail-label">Expérience</span>
                    <span class="detail-value">${candidate.experience}</span>
                </div>
                <div class="detail-item">
                    <span class="detail-label">Formation</span>
                    <span class="detail-value">${candidate.education}</span>
                </div>
                <div class="detail-item">
                    <span class="detail-label">Date de candidature</span>
                    <span class="detail-value">${formatDateTime(candidate.appliedAt)}</span>
                </div>
            </div>
            <div class="candidate-actions">
                <button class="action-btn-small primary" onclick="viewCandidate(${candidate.id})">
                    <i class="fas fa-eye"></i>
                    <span>Voir profil</span>
                </button>
                <button class="action-btn-small secondary" onclick="reviewCandidate(${candidate.id})">
                    <i class="fas fa-user-check"></i>
                    <span>Évaluer</span>
                </button>
                <button class="action-btn-small danger" onclick="rejectCandidate(${candidate.id})">
                    <i class="fas fa-times"></i>
                    <span>Rejeter</span>
                </button>
            </div>
        </div>
    `).join('');
}

// Initialisation des graphiques
function initializeCharts() {
    // Graphique d'évolution des candidatures
    const applicationsCtx = document.getElementById('applicationsChart');
    if (applicationsCtx) {
        new Chart(applicationsCtx, {
            type: 'line',
            data: {
                labels: ['Jan', 'Fév', 'Mar', 'Avr', 'Mai', 'Juin'],
                datasets: [{
                    label: 'Candidatures reçues',
                    data: [12, 19, 15, 25, 22, 30],
                    borderColor: '#3498db',
                    backgroundColor: 'rgba(52, 152, 219, 0.1)',
                    tension: 0.4
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                plugins: {
                    legend: {
                        display: false
                    }
                },
                scales: {
                    y: {
                        beginAtZero: true
                    }
                }
            }
        });
    }

    // Graphique de répartition par localisation
    const locationCtx = document.getElementById('locationChart');
    if (locationCtx) {
        new Chart(locationCtx, {
            type: 'doughnut',
            data: {
                labels: ['N\'Djamena', 'Moundou', 'Sarh', 'Abéché', 'Autres'],
                datasets: [{
                    data: [45, 25, 15, 10, 5],
                    backgroundColor: [
                        '#3498db',
                        '#e74c3c',
                        '#f39c12',
                        '#27ae60',
                        '#9b59b6'
                    ]
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                plugins: {
                    legend: {
                        position: 'bottom'
                    }
                }
            }
        });
    }

    // Graphique de performance des offres
    const performanceCtx = document.getElementById('performanceChart');
    if (performanceCtx) {
        new Chart(performanceCtx, {
            type: 'bar',
            data: {
                labels: ['Développeur Web', 'Comptable', 'Chef de Projet', 'Marketing', 'RH'],
                datasets: [{
                    label: 'Candidatures',
                    data: [8, 12, 5, 7, 3],
                    backgroundColor: '#3498db'
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                plugins: {
                    legend: {
                        display: false
                    }
                },
                scales: {
                    y: {
                        beginAtZero: true
                    }
                }
            }
        });
    }

    // Graphique de statut des candidatures
    const statusCtx = document.getElementById('statusChart');
    if (statusCtx) {
        new Chart(statusCtx, {
            type: 'pie',
            data: {
                labels: ['Nouvelles', 'En cours', 'Acceptées', 'Rejetées'],
                datasets: [{
                    data: [15, 8, 5, 3],
                    backgroundColor: [
                        '#3498db',
                        '#f39c12',
                        '#27ae60',
                        '#e74c3c'
                    ]
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                plugins: {
                    legend: {
                        position: 'bottom'
                    }
                }
            }
        });
    }
}

// Assistant IA partagé
function initializeSharedAI() {
    // Toggle de l'assistant
    const aiHeader = document.querySelector('.ai-header-shared');
    const aiContent = document.getElementById('aiSharedContent');
    const aiToggleIcon = document.getElementById('aiSharedToggleIcon');

    if (aiHeader && aiContent && aiToggleIcon) {
        aiHeader.addEventListener('click', function() {
            aiContent.classList.toggle('collapsed');
            aiToggleIcon.classList.toggle('fa-chevron-up');
            aiToggleIcon.classList.toggle('fa-chevron-down');
        });
    }

    // Gestion de l'envoi de messages
    const aiInput = document.getElementById('aiSharedInput');
    if (aiInput) {
        aiInput.addEventListener('keypress', function(e) {
            if (e.key === 'Enter') {
                sendSharedAIMessage();
            }
        });
    }
}

// Toggle de l'assistant IA partagé
function toggleSharedAI() {
    const aiContent = document.getElementById('aiSharedContent');
    const aiToggleIcon = document.getElementById('aiSharedToggleIcon');
    
    aiContent.classList.toggle('collapsed');
    aiToggleIcon.classList.toggle('fa-chevron-up');
    aiToggleIcon.classList.toggle('fa-chevron-down');
}

// Envoi de message à l'assistant IA partagé
function sendSharedAIMessage() {
    const input = document.getElementById('aiSharedInput');
    const messagesContainer = document.getElementById('aiSharedMessages');
    
    if (!input || !messagesContainer || !input.value.trim()) return;

    const message = input.value.trim();
    
    // Ajouter le message de l'utilisateur
    const userMessage = document.createElement('div');
    userMessage.className = 'ai-message-shared';
    userMessage.innerHTML = `
        <div class="message-content-shared" style="margin-left: auto; background: #3498db; color: white;">
            <p>${message}</p>
        </div>
        <i class="fas fa-user"></i>
    `;
    messagesContainer.appendChild(userMessage);

    // Simuler la réponse de l'IA
    setTimeout(() => {
        const aiResponse = getAIResponse(message);
        const aiMessage = document.createElement('div');
        aiMessage.className = 'ai-message-shared';
        aiMessage.innerHTML = `
            <i class="fas fa-robot"></i>
            <div class="message-content-shared">
                <p>${aiResponse}</p>
            </div>
        `;
        messagesContainer.appendChild(aiMessage);
        
        // Scroll vers le bas
        messagesContainer.scrollTop = messagesContainer.scrollHeight;
    }, 1000);

    // Vider l'input
    input.value = '';
    
    // Scroll vers le bas
    messagesContainer.scrollTop = messagesContainer.scrollHeight;
}

// Réponses de l'IA pour l'employeur
function getAIResponse(message) {
    const responses = {
        'offre': 'Pour créer une nouvelle offre d\'emploi, cliquez sur le bouton "Créer une offre" dans la section "Mes offres". Vous pourrez spécifier le titre, la localisation, le type de contrat et les détails du poste.',
        'candidat': 'Pour consulter les candidatures, allez dans la section "Candidats". Vous pouvez filtrer par offre, statut et localisation. Cliquez sur "Voir profil" pour examiner les détails d\'un candidat.',
        'statistique': 'Les statistiques sont disponibles dans la section "Statistiques". Vous y trouverez des graphiques sur l\'évolution des candidatures, la répartition géographique et la performance de vos offres.',
        'profil': 'Pour modifier votre profil entreprise, allez dans la section "Profil". Vous pouvez mettre à jour les informations générales, de contact, et gérer vos documents légaux.',
        'aide': 'Je peux vous aider avec la gestion de vos offres d\'emploi, la consultation des candidatures, l\'analyse des statistiques et la modification de votre profil. Que souhaitez-vous faire ?',
        'default': 'Je suis l\'assistant IA de KADAMONA. Je peux vous aider avec la gestion de votre compte employeur. Posez-moi vos questions sur les offres, candidatures, statistiques ou profil.'
    };

    const lowerMessage = message.toLowerCase();
    
    for (const [key, response] of Object.entries(responses)) {
        if (lowerMessage.includes(key)) {
            return response;
        }
    }
    
    return responses.default;
}

// Actions rapides
function showCreateOfferModal() {
    const modal = document.getElementById('createOfferModal');
    if (modal) {
        modal.classList.add('show');
    }
}

function showCandidatesList() {
    switchSection('candidates');
}

function showStatistics() {
    switchSection('statistics');
}

function showProfileSettings() {
    switchSection('profile');
}

// Gestion des offres
function handleCreateOffer(e) {
    e.preventDefault();
    
    const formData = new FormData(e.target);
    const offerData = Object.fromEntries(formData.entries());
    
    // Simulation de création d'offre
    showSuccess('Offre créée avec succès !');
    closeModal('createOfferModal');
    
    // Recharger les offres
    setTimeout(() => {
        loadOffers();
        loadDashboardStats();
    }, 1000);
}

function viewOffer(id) {
    showInfo(`Affichage de l'offre ${id}`);
}

function editOffer(id) {
    showInfo(`Modification de l'offre ${id}`);
}

function deleteOffer(id) {
    if (confirm('Êtes-vous sûr de vouloir supprimer cette offre ?')) {
        showSuccess('Offre supprimée avec succès');
        loadOffers();
    }
}

// Gestion des candidatures
function viewCandidate(id) {
    showInfo(`Affichage du profil candidat ${id}`);
}

function reviewCandidate(id) {
    showInfo(`Évaluation du candidat ${id}`);
}

function rejectCandidate(id) {
    if (confirm('Êtes-vous sûr de vouloir rejeter ce candidat ?')) {
        showSuccess('Candidat rejeté');
        loadCandidates();
    }
}

// Gestion du profil
function handleGeneralProfileUpdate(e) {
    e.preventDefault();
    showSuccess('Profil mis à jour avec succès');
}

function handleContactProfileUpdate(e) {
    e.preventDefault();
    showSuccess('Informations de contact mises à jour');
}

function handleSecurityUpdate(e) {
    e.preventDefault();
    showSuccess('Paramètres de sécurité mis à jour');
}

// Utilitaires
function getStatusText(status) {
    const statusMap = {
        'active': 'Active',
        'draft': 'Brouillon',
        'archived': 'Archivée',
        'expired': 'Expirée'
    };
    return statusMap[status] || status;
}

function getCandidateStatusText(status) {
    const statusMap = {
        'new': 'Nouvelle',
        'reviewing': 'En cours',
        'accepted': 'Acceptée',
        'rejected': 'Rejetée'
    };
    return statusMap[status] || status;
}

function formatDate(dateString) {
    return new Date(dateString).toLocaleDateString('fr-FR');
}

function formatDateTime(dateTimeString) {
    return new Date(dateString).toLocaleString('fr-FR');
}

function closeModal(modalId) {
    const modal = document.getElementById(modalId);
    if (modal) {
        modal.classList.remove('show');
    }
}

function exportStats(format) {
    showInfo(`Export des statistiques en ${format.toUpperCase()} en cours...`);
}

// Fonctions globales
window.showCreateOfferModal = showCreateOfferModal;
window.showCandidatesList = showCandidatesList;
window.showStatistics = showStatistics;
window.showProfileSettings = showProfileSettings;
window.toggleSharedAI = toggleSharedAI;
window.sendSharedAIMessage = sendSharedAIMessage;
window.toggleUserMenu = toggleUserMenu;
window.closeModal = closeModal;
window.exportStats = exportStats;
window.viewOffer = viewOffer;
window.editOffer = editOffer;
window.deleteOffer = deleteOffer;
window.viewCandidate = viewCandidate;
window.reviewCandidate = reviewCandidate;
window.rejectCandidate = rejectCandidate;
