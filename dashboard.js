// Dashboard général - Fonctions communes
document.addEventListener('DOMContentLoaded', function() {
    initializeDashboard();
});

// Initialisation générale du dashboard
function initializeDashboard() {
    // Vérification de l'authentification
    if (!checkAuthStatus()) {
        window.location.href = 'login.html';
        return;
    }

    // Initialisation des composants communs
    initializeCommonComponents();
    initializeNotifications();
    initializeSearch();
}

// Vérification du statut d'authentification
function checkAuthStatus() {
    const user = sessionStorage.getItem('khadamona_user');
    const currentEmployer = sessionStorage.getItem('currentEmployer');
    const currentCandidate = sessionStorage.getItem('currentCandidate');
    
    return user || currentEmployer || currentCandidate;
}

// Initialisation des composants communs
function initializeCommonComponents() {
    // Gestion des notifications
    initializeNotificationSystem();
    
    // Gestion de la recherche globale
    initializeGlobalSearch();
    
    // Gestion des raccourcis clavier
    initializeKeyboardShortcuts();
    
    // Gestion des thèmes
    initializeThemeSystem();
}

// Système de notifications
function initializeNotificationSystem() {
    // Créer le conteneur de notifications s'il n'existe pas
    if (!document.getElementById('notificationContainer')) {
        const notificationContainer = document.createElement('div');
        notificationContainer.id = 'notificationContainer';
        notificationContainer.className = 'notification-container';
        document.body.appendChild(notificationContainer);
    }
}

// Affichage de notifications
function showNotification(message, type = 'info', duration = 5000) {
    const container = document.getElementById('notificationContainer');
    if (!container) return;

    const notification = document.createElement('div');
    notification.className = `notification notification-${type}`;
    notification.innerHTML = `
        <div class="notification-content">
            <i class="fas ${getNotificationIcon(type)}"></i>
            <span>${message}</span>
        </div>
        <button class="notification-close" onclick="this.parentElement.remove()">
            <i class="fas fa-times"></i>
        </button>
    `;

    container.appendChild(notification);

    // Animation d'entrée
    setTimeout(() => {
        notification.classList.add('show');
    }, 100);

    // Auto-suppression
    if (duration > 0) {
        setTimeout(() => {
            notification.classList.remove('show');
            setTimeout(() => {
                if (notification.parentElement) {
                    notification.remove();
                }
            }, 300);
        }, duration);
    }
}

// Icônes pour les notifications
function getNotificationIcon(type) {
    const icons = {
        'success': 'fa-check-circle',
        'error': 'fa-exclamation-circle',
        'warning': 'fa-exclamation-triangle',
        'info': 'fa-info-circle'
    };
    return icons[type] || icons.info;
}

// Fonctions de notification rapides
function showSuccess(message, duration = 5000) {
    showNotification(message, 'success', duration);
}

function showError(message, duration = 8000) {
    showNotification(message, 'error', duration);
}

function showWarning(message, duration = 6000) {
    showNotification(message, 'warning', duration);
}

function showInfo(message, duration = 5000) {
    showNotification(message, 'info', duration);
}

// Recherche globale
function initializeGlobalSearch() {
    // Créer la barre de recherche globale si elle n'existe pas
    const searchContainer = document.createElement('div');
    searchContainer.id = 'globalSearchContainer';
    searchContainer.className = 'global-search-container';
    searchContainer.innerHTML = `
        <div class="global-search">
            <input type="text" id="globalSearchInput" placeholder="Rechercher...">
            <button id="globalSearchBtn">
                <i class="fas fa-search"></i>
            </button>
        </div>
        <div id="globalSearchResults" class="global-search-results"></div>
    `;
    
    // Ajouter au body
    document.body.appendChild(searchContainer);

    // Gestion de la recherche
    const searchInput = document.getElementById('globalSearchInput');
    const searchBtn = document.getElementById('globalSearchBtn');
    const searchResults = document.getElementById('globalSearchResults');

    if (searchInput && searchBtn) {
        searchBtn.addEventListener('click', performGlobalSearch);
        searchInput.addEventListener('keypress', function(e) {
            if (e.key === 'Enter') {
                performGlobalSearch();
            }
        });

        // Recherche en temps réel
        searchInput.addEventListener('input', function() {
            if (this.value.length >= 2) {
                performGlobalSearch();
            } else {
                searchResults.innerHTML = '';
                searchResults.style.display = 'none';
            }
        });
    }
}

// Exécution de la recherche globale
function performGlobalSearch() {
    const searchInput = document.getElementById('globalSearchInput');
    const searchResults = document.getElementById('globalSearchResults');
    
    if (!searchInput || !searchResults) return;

    const query = searchInput.value.trim();
    if (query.length < 2) return;

    // Simulation de résultats de recherche
    const results = simulateGlobalSearch(query);
    
    if (results.length > 0) {
        searchResults.innerHTML = results.map(result => `
            <div class="search-result-item" onclick="navigateToSearchResult('${result.type}', ${result.id})">
                <i class="fas ${result.icon}"></i>
                <div class="search-result-content">
                    <div class="search-result-title">${result.title}</div>
                    <div class="search-result-subtitle">${result.subtitle}</div>
                </div>
            </div>
        `).join('');
        searchResults.style.display = 'block';
    } else {
        searchResults.innerHTML = '<div class="search-result-empty">Aucun résultat trouvé</div>';
        searchResults.style.display = 'block';
    }
}

// Simulation de recherche globale
function simulateGlobalSearch(query) {
    const results = [];
    const lowerQuery = query.toLowerCase();

    // Recherche dans les offres
    if (lowerQuery.includes('offre') || lowerQuery.includes('emploi') || lowerQuery.includes('poste')) {
        results.push({
            type: 'offer',
            id: 1,
            title: 'Développeur Web Full-Stack',
            subtitle: 'N\'Djamena - CDI',
            icon: 'fa-bullhorn'
        });
    }

    // Recherche dans les candidats
    if (lowerQuery.includes('candidat') || lowerQuery.includes('profil')) {
        results.push({
            type: 'candidate',
            id: 1,
            title: 'Ahmed Mahamat',
            subtitle: 'Développeur Web - 3 ans d\'expérience',
            icon: 'fa-user'
        });
    }

    // Recherche dans les statistiques
    if (lowerQuery.includes('stat') || lowerQuery.includes('graphique')) {
        results.push({
            type: 'statistics',
            id: 1,
            title: 'Statistiques',
            subtitle: 'Voir les analyses et rapports',
            icon: 'fa-chart-line'
        });
    }

    return results;
}

// Navigation vers un résultat de recherche
function navigateToSearchResult(type, id) {
    const searchResults = document.getElementById('globalSearchResults');
    const searchInput = document.getElementById('globalSearchInput');
    
    if (searchResults) searchResults.style.display = 'none';
    if (searchInput) searchInput.value = '';

    switch (type) {
        case 'offer':
            switchSection('offers');
            // Ici vous pourriez ouvrir une modal avec les détails de l'offre
            showInfo(`Affichage de l'offre ${id}`);
            break;
        case 'candidate':
            switchSection('candidates');
            // Ici vous pourriez ouvrir une modal avec les détails du candidat
            showInfo(`Affichage du candidat ${id}`);
            break;
        case 'statistics':
            switchSection('statistics');
            break;
    }
}

// Raccourcis clavier
function initializeKeyboardShortcuts() {
    document.addEventListener('keydown', function(e) {
        // Ctrl/Cmd + K pour la recherche globale
        if ((e.ctrlKey || e.metaKey) && e.key === 'k') {
            e.preventDefault();
            const searchInput = document.getElementById('globalSearchInput');
            if (searchInput) {
                searchInput.focus();
            }
        }

        // Échap pour fermer les modals
        if (e.key === 'Escape') {
            closeAllModals();
        }

        // Raccourcis numériques pour la navigation
        if (e.altKey) {
            switch (e.key) {
                case '1':
                    e.preventDefault();
                    switchSection('dashboard');
                    break;
                case '2':
                    e.preventDefault();
                    switchSection('offers');
                    break;
                case '3':
                    e.preventDefault();
                    switchSection('candidates');
                    break;
                case '4':
                    e.preventDefault();
                    switchSection('statistics');
                    break;
                case '5':
                    e.preventDefault();
                    switchSection('profile');
                    break;
            }
        }
    });
}

// Système de thèmes
function initializeThemeSystem() {
    // Récupérer le thème sauvegardé
    const savedTheme = localStorage.getItem('khadamona_theme') || 'light';
    applyTheme(savedTheme);

    // Créer le sélecteur de thème
    createThemeSelector();
}

// Application du thème
function applyTheme(theme) {
    document.documentElement.setAttribute('data-theme', theme);
    localStorage.setItem('khadamona_theme', theme);
}

// Création du sélecteur de thème
function createThemeSelector() {
    const themeSelector = document.createElement('div');
    themeSelector.className = 'theme-selector';
    themeSelector.innerHTML = `
        <button class="theme-toggle" onclick="toggleTheme()">
            <i class="fas fa-moon"></i>
        </button>
    `;
    
    // Ajouter au menu utilisateur ou à un endroit approprié
    const userMenu = document.querySelector('.user-menu');
    if (userMenu) {
        userMenu.appendChild(themeSelector);
    }
}

// Toggle du thème
function toggleTheme() {
    const currentTheme = document.documentElement.getAttribute('data-theme');
    const newTheme = currentTheme === 'dark' ? 'light' : 'dark';
    applyTheme(newTheme);
    
    // Mettre à jour l'icône
    const themeIcon = document.querySelector('.theme-toggle i');
    if (themeIcon) {
        themeIcon.className = newTheme === 'dark' ? 'fas fa-sun' : 'fas fa-moon';
    }
}

// Fermeture de tous les modals
function closeAllModals() {
    const modals = document.querySelectorAll('.modal.show');
    modals.forEach(modal => {
        modal.classList.remove('show');
    });
}

// Gestion des filtres
function filterOffers() {
    // Implémentation du filtrage des offres
    showInfo('Filtrage des offres...');
}

function filterCandidates() {
    // Implémentation du filtrage des candidats
    showInfo('Filtrage des candidats...');
}

// Gestion de la géographie pour les modals
function initializeGeographyForModals() {
    // Initialiser les sélecteurs de géographie dans les modals
    const provinceSelects = document.querySelectorAll('#offerProvince, #profileProvince');
    const prefectureSelects = document.querySelectorAll('#offerPrefecture, #profilePrefecture');
    const subPrefectureSelects = document.querySelectorAll('#offerSubPrefecture, #profileSubPrefecture');

    // Charger les provinces
    if (window.Geography && window.Geography.loadProvinces) {
        provinceSelects.forEach(select => {
            window.Geography.loadProvinces(select);
        });
    }

    // Gestion des changements de province
    provinceSelects.forEach(select => {
        select.addEventListener('change', function() {
            const prefectureSelect = this.closest('form').querySelector('select[id*="Prefecture"]');
            const subPrefectureSelect = this.closest('form').querySelector('select[id*="SubPrefecture"]');
            
            if (prefectureSelect && window.Geography && window.Geography.loadPrefectures) {
                window.Geography.loadPrefectures(prefectureSelect, this.value);
            }
            
            if (subPrefectureSelect) {
                subPrefectureSelect.innerHTML = '<option value="">Sélectionnez d\'abord la préfecture</option>';
            }
        });
    });

    // Gestion des changements de préfecture
    prefectureSelects.forEach(select => {
        select.addEventListener('change', function() {
            const subPrefectureSelect = this.closest('form').querySelector('select[id*="SubPrefecture"]');
            const provinceSelect = this.closest('form').querySelector('select[id*="Province"]');
            
            if (subPrefectureSelect && window.Geography && window.Geography.loadSubPrefectures) {
                window.Geography.loadSubPrefectures(subPrefectureSelect, provinceSelect.value, this.value);
            }
        });
    });
}

// Fonctions de chargement de données
function loadDashboardData() {
    // Charger les données du tableau de bord
    showInfo('Chargement des données du tableau de bord...');
}

function loadStatistics() {
    // Charger les statistiques
    showInfo('Chargement des statistiques...');
}

function loadProfileData() {
    // Charger les données du profil
    showInfo('Chargement des données du profil...');
}

// Fonctions utilitaires
function formatCurrency(amount, currency = 'FCFA') {
    return new Intl.NumberFormat('fr-FR').format(amount) + ' ' + currency;
}

function formatDate(dateString) {
    return new Date(dateString).toLocaleDateString('fr-FR');
}

function formatDateTime(dateTimeString) {
    return new Date(dateTimeString).toLocaleString('fr-FR');
}

function debounce(func, wait) {
    let timeout;
    return function executedFunction(...args) {
        const later = () => {
            clearTimeout(timeout);
            func(...args);
        };
        clearTimeout(timeout);
        timeout = setTimeout(later, wait);
    };
}

// Export des fonctions globales
window.showSuccess = showSuccess;
window.showError = showError;
window.showWarning = showWarning;
window.showInfo = showInfo;
window.toggleTheme = toggleTheme;
window.closeAllModals = closeAllModals;
window.filterOffers = filterOffers;
window.filterCandidates = filterCandidates;
window.navigateToSearchResult = navigateToSearchResult;
