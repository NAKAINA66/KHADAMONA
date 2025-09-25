// Gestion des Actualités KADAMONA
// ========================================

// Variables globales
let currentPage = 0;
let currentCategory = 'all';
let newsPerPage = 6;
let allNews = [];

// Données des actualités (simulées - en production, viendraient d'une API)
const newsData = [
    {
        id: 1,
        title: "Nouveau partenariat avec l'Université de N'Djamena",
        excerpt: "KHADAMONA signe un accord de partenariat avec l'Université de N'Djamena pour faciliter l'insertion professionnelle des étudiants.",
        content: `
            <p>KHADAMONA est fier d'annoncer la signature d'un partenariat stratégique avec l'Université de N'Djamena. Cet accord vise à renforcer l'insertion professionnelle des étudiants tchadiens en facilitant leur accès au marché du travail.</p>
            
            <h2>Objectifs du partenariat</h2>
            <ul>
                <li>Faciliter l'accès des étudiants aux offres d'emploi</li>
                <li>Organiser des événements de networking</li>
                <li>Proposer des formations en préparation à l'emploi</li>
                <li>Développer des programmes de stage</li>
            </ul>
            
            <p>Ce partenariat s'inscrit dans notre mission de connecter les talents du Tchad avec les opportunités d'emploi disponibles sur notre territoire.</p>
            
            <blockquote>
                "Ce partenariat représente une étape importante dans notre engagement en faveur de l'emploi des jeunes au Tchad" - Directeur KHADAMONA
            </blockquote>
        `,
        image: "assets/TOBOM1.png",
        fallbackImage: "assets/TOBOM1.png",
        category: "partenariat",
        author: "Équipe KHADAMONA",
        date: "2025-10-15",
        published: true
    },
    {
        id: 2,
        title: "Formation en développement web : 50 places disponibles",
        excerpt: "Une formation intensive de 3 mois en développement web sera organisée à N'Djamena avec le soutien de KADAMONA.",
        content: `
            <p>KHADAMONA lance une formation intensive en développement web destinée aux jeunes tchadiens souhaitant se reconvertir dans le secteur numérique.</p>
            
            <h2>Programme de formation</h2>
            <ul>
                <li>HTML, CSS et JavaScript avancé</li>
                <li>Frameworks modernes (React, Vue.js)</li>
                <li>Développement backend avec Node.js</li>
                <li>Bases de données et API REST</li>
                <li>Déploiement et DevOps</li>
            </ul>
            
            <h3>Informations pratiques</h3>
            <p><strong>Durée :</strong> 3 mois (12 semaines)<br>
            <strong>Lieu :</strong> Centre de formation KHADAMONA, N'Djamena<br>
            <strong>Coût :</strong> 150 000 FCFA (possibilité de financement)</p>
            
            <p>Les inscriptions sont ouvertes jusqu'au 15 octobre 2025. Les candidats sélectionnés bénéficieront d'un accompagnement personnalisé et d'un suivi post-formation.</p>
        `,
        image: "assets/TOBOM1.png",
        fallbackImage: "assets/TOBOM1.png",
        category: "formation",
        author: "Service Formation",
        date: "2025-11-12",
        published: true
    },
    {
        id: 3,
        title: "Salon de l'emploi 2025 : Plus de 100 entreprises participantes",
        excerpt: "Le grand salon de l'emploi KHADAMONA 2025 se tiendra les 15 et 16 mars à N'Djamena avec plus de 100 entreprises.",
        content: `
            <p>Le salon de l'emploi KHADAMONA 2025 promet d'être l'événement de l'année pour l'emploi au Tchad. Plus de 100 entreprises de tous secteurs seront présentes pour recruter des talents locaux.</p>
            
            <h2>Programme du salon</h2>
            <h3>Vendredi 15 Décembre 2025</h3>
            <ul>
                <li>9h00 - 10h00 : Cérémonie d'ouverture</li>
                <li>10h00 - 17h00 : Rencontres entreprises-candidats</li>
                <li>14h00 - 16h00 : Conférences sur l'emploi</li>
            </ul>
            
            <h3>Samedi 16 Novembre 2025</h3>
            <ul>
                <li>9h00 - 17h00 : Suite des rencontres</li>
                <li>11h00 - 12h00 : Ateliers CV et entretien</li>
                <li>15h00 - 16h00 : Cérémonie de clôture</li>
            </ul>
            
            <h2>Secteurs représentés</h2>
            <p>Banque, Télécommunications, Pétrole, Agriculture, Commerce, Services, Administration publique, ONG...</p>
            
            <p><strong>Lieu :</strong> Palais du 15 Janvier, N'Djamena<br>
            <strong>Entrée :</strong> Gratuite (inscription obligatoire)<br>
            <strong>Inscription :</strong> Via la plateforme KHADAMONA</p>
        `,
        image: "assets/TOBOM1.png",
        fallbackImage: "assets/TOBOM1.png",
        category: "evenement",
        author: "Équipe Événements",
        date: "2025-11-10",
        published: true
    },
    {
        id: 4,
        title: "Nouvelles offres d'emploi dans le secteur pétrolier",
        excerpt: "Plus de 200 postes à pourvoir dans le secteur pétrolier tchadien. Opportunités pour ingénieurs et techniciens.",
        content: `
            <p>Le secteur pétrolier tchadien connaît un regain d'activité avec l'ouverture de nouveaux postes dans plusieurs entreprises du secteur.</p>
            
            <h2>Postes disponibles</h2>
            <ul>
                <li>Ingénieurs pétroliers (50 postes)</li>
                <li>Techniciens de maintenance (80 postes)</li>
                <li>Opérateurs de production (40 postes)</li>
                <li>Analystes de laboratoire (20 postes)</li>
                <li>Responsables sécurité (10 postes)</li>
            </ul>
            
            <h2>Exigences</h2>
            <ul>
                <li>Formation technique ou ingénierie</li>
                <li>Expérience de 2 à 5 ans selon le poste</li>
                <li>Maîtrise du français et de l'anglais</li>
                <li>Disponibilité pour travailler en zone pétrolière</li>
            </ul>
            
            <h2>Avantages</h2>
            <ul>
                <li>Salaires compétitifs</li>
                <li>Formation continue</li>
                <li>Évolution de carrière</li>
                <li>Avantages sociaux complets</li>
            </ul>
            
            <p>Les candidatures sont ouvertes jusqu'au 28 janvier 2025. Postulez directement sur la plateforme KHADAMONA.</p>
        `,
        image: "assets/TOBOM1.png",
        fallbackImage: "assets/TOBOM1.png",
        category: "emploi",
        author: "Service Recrutement",
        date: "2025-11-08",
        published: true
    },
    {
        id: 5,
        title: "Partenariat avec la Banque des États de l'Afrique Centrale",
        excerpt: "KHADAMONA signe un accord avec la BEAC pour faciliter l'accès au crédit des entrepreneurs tchadiens.",
        content: `
            <p>KHADAMONA et la Banque des États de l'Afrique Centrale (BEAC) ont signé un partenariat historique pour soutenir l'entrepreneuriat au Tchad.</p>
            
            <h2>Objectifs du partenariat</h2>
            <ul>
                <li>Faciliter l'accès au crédit pour les entrepreneurs</li>
                <li>Former les entrepreneurs à la gestion financière</li>
                <li>Accompagner les projets de création d'entreprise</li>
                <li>Développer l'écosystème entrepreneurial tchadien</li>
            </ul>
            
            <h2>Programmes mis en place</h2>
            <h3>Fonds d'amorçage</h3>
            <p>Un fonds de 2 milliards de FCFA sera mis à disposition pour financer les projets innovants.</p>
            
            <h3>Formation entrepreneuriale</h3>
            <p>Des sessions de formation gratuites seront organisées dans toutes les régions du Tchad.</p>
            
            <h3>Accompagnement personnalisé</h3>
            <p>Chaque entrepreneur bénéficiera d'un mentor pour l'accompagner dans son projet.</p>
            
            <blockquote>
                "Ce partenariat marque une étape importante dans le développement économique du Tchad" - Gouverneur BEAC
            </blockquote>
        `,
        image: "assets/TOBOM1.png",
        fallbackImage: "assets/TOBOM1.png",
        category: "partenariat",
        author: "Service Partenariats",
        date: "2025-12-05",
        published: true
    },
    {
        id: 6,
        title: "Formation en agriculture moderne : 100 jeunes formés",
        excerpt: "Cent jeunes tchadiens ont terminé avec succès leur formation en agriculture moderne et techniques d'irrigation.",
        content: `
            <p>Cent jeunes tchadiens ont récemment terminé leur formation en agriculture moderne, marquant une étape importante dans le développement du secteur agricole du pays.</p>
            
            <h2>Programme de formation</h2>
            <p>La formation de 6 mois a couvert :</p>
            <ul>
                <li>Techniques d'agriculture moderne</li>
                <li>Systèmes d'irrigation intelligents</li>
                <li>Gestion des cultures</li>
                <li>Commercialisation des produits</li>
                <li>Gestion financière agricole</li>
            </ul>
            
            <h2>Résultats</h2>
            <ul>
                <li>100% de réussite à l'examen final</li>
                <li>85% des participants ont déjà un projet agricole</li>
                <li>60% ont obtenu un financement</li>
                <li>Création de 50 micro-entreprises agricoles</li>
            </ul>
            
            <h2>Témoignages</h2>
            <blockquote>
                "Cette formation m'a permis de créer ma propre exploitation agricole et de subvenir aux besoins de ma famille" - Mariam, participante
            </blockquote>
            
            <p>La prochaine session de formation débutera en mars 2025 avec 150 places disponibles.</p>
        `,
        image: "assets/TOBOM1.png",
        fallbackImage: "assets/TOBOM1.png",
        category: "formation",
        author: "Service Formation",
        date: "2025-11-03",
        published: true
    }
];

// Initialisation au chargement de la page
document.addEventListener('DOMContentLoaded', function() {
    initializeNews();
    initializeFilters();
    initializeNavigation();
});

// Initialiser les actualités
function initializeNews() {
    allNews = newsData.filter(news => news.published);
    displayNews();
}

// Afficher les actualités
function displayNews() {
    const newsGrid = document.getElementById('newsGrid');
    const filteredNews = filterNewsByCategory(currentCategory);
    const startIndex = currentPage * newsPerPage;
    const endIndex = startIndex + newsPerPage;
    const newsToShow = filteredNews.slice(startIndex, endIndex);
    
    newsGrid.innerHTML = '';
    
    newsToShow.forEach(news => {
        const newsCard = createNewsCard(news);
        newsGrid.appendChild(newsCard);
    });
    
    // Masquer le bouton "Charger plus" s'il n'y a plus d'actualités
    const loadMoreBtn = document.querySelector('.load-more-btn');
    if (endIndex >= filteredNews.length) {
        loadMoreBtn.style.display = 'none';
    } else {
        loadMoreBtn.style.display = 'block';
    }
}

// Créer une carte d'actualité
function createNewsCard(news) {
    const card = document.createElement('div');
    card.className = 'news-card fade-in-on-scroll';
    
    const formattedDate = formatDate(news.date);
    
    card.innerHTML = `
        <div class="news-image">
            <img src="${news.image}" alt="${news.title}" 
                 onerror="this.src='${news.fallbackImage}'"
                 onload="this.style.opacity='1'"
                 style="opacity: 0; transition: opacity 0.3s ease;">
            <div class="news-category">${getCategoryLabel(news.category)}</div>
            <div class="news-date">${formattedDate}</div>
        </div>
        <div class="news-content">
            <h3 class="news-title">${news.title}</h3>
            <p class="news-excerpt">${news.excerpt}</p>
            <div class="news-meta">
                <div class="news-author">
                    <i class="fas fa-user"></i>
                    ${news.author}
                </div>
                <a href="#" class="read-more" onclick="openNewsDetail(${news.id}); return false;">
                    Lire la suite <i class="fas fa-arrow-right"></i>
                </a>
            </div>
        </div>
    `;
    
    return card;
}

// Filtrer les actualités par catégorie
function filterNewsByCategory(category) {
    if (category === 'all') {
        return allNews;
    }
    return allNews.filter(news => news.category === category);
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
            
            // Mettre à jour la catégorie et réinitialiser la pagination
            currentCategory = this.dataset.category;
            currentPage = 0;
            
            // Afficher les actualités filtrées
            displayNews();
        });
    });
}

// Charger plus d'actualités
function loadMoreNews() {
    currentPage++;
    displayNews();
}

// Ouvrir le détail d'une actualité
function openNewsDetail(newsId) {
    const news = allNews.find(n => n.id === newsId);
    if (!news) return;
    
    // Remplir le modal avec les données de l'actualité
    document.getElementById('detailImage').src = news.image;
    document.getElementById('detailImage').onerror = function() {
        this.src = news.fallbackImage;
    };
    document.getElementById('detailTitle').textContent = news.title;
    document.getElementById('detailDate').textContent = formatDate(news.date);
    document.getElementById('detailAuthor').textContent = news.author;
    document.getElementById('detailCategory').textContent = getCategoryLabel(news.category);
    document.getElementById('detailText').innerHTML = news.content;
    
    // Afficher le modal
    document.getElementById('newsDetail').style.display = 'block';
    document.body.style.overflow = 'hidden';
}

// Fermer le détail d'une actualité
function closeNewsDetail() {
    document.getElementById('newsDetail').style.display = 'none';
    document.body.style.overflow = 'auto';
}

// Partager une actualité
function shareNews(platform) {
    const news = allNews.find(n => n.id === currentNewsId);
    if (!news) return;
    
    const url = encodeURIComponent(window.location.href);
    const title = encodeURIComponent(news.title);
    const text = encodeURIComponent(news.excerpt);
    
    let shareUrl = '';
    
    switch (platform) {
        case 'facebook':
            shareUrl = `https://www.facebook.com/sharer/sharer.php?u=${url}`;
            break;
        case 'twitter':
            shareUrl = `https://twitter.com/intent/tweet?url=${url}&text=${title}`;
            break;
        case 'linkedin':
            shareUrl = `https://www.linkedin.com/sharing/share-offsite/?url=${url}`;
            break;
        case 'whatsapp':
            shareUrl = `https://wa.me/?text=${title}%20${url}`;
            break;
    }
    
    if (shareUrl) {
        window.open(shareUrl, '_blank', 'width=600,height=400');
    }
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

function getCategoryLabel(category) {
    const labels = {
        'emploi': 'Emploi',
        'formation': 'Formation',
        'evenement': 'Événement',
        'partenariat': 'Partenariat'
    };
    return labels[category] || category;
}

// Fermer le modal en cliquant à l'extérieur
document.addEventListener('click', function(e) {
    const modal = document.getElementById('newsDetail');
    if (e.target === modal) {
        closeNewsDetail();
    }
});

// Fermer le modal avec la touche Escape
document.addEventListener('keydown', function(e) {
    if (e.key === 'Escape') {
        closeNewsDetail();
    }
});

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

// Observer les cartes d'actualités
document.addEventListener('DOMContentLoaded', function() {
    setTimeout(() => {
        document.querySelectorAll('.news-card').forEach(card => {
            observer.observe(card);
        });
    }, 100);
});
