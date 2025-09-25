// Gestion de la page des emplois
document.addEventListener('DOMContentLoaded', function() {
    initializeEmplois();
    initializeGeography();
    initializeFilters();
    initializeSearch();
    initializeModals();
    initializeAI();
    loadJobs();
});

// Variables globales
let allJobs = [];
let filteredJobs = [];
let currentPage = 1;
let jobsPerPage = 5;
let currentJobId = null;

// Données fictives des emplois
const sampleJobs = [
    {
        id: 1,
        title: "Développeur Full Stack",
        company: "Tech Solutions Tchad",
        location: {
            province: "N'Djamena",
            prefecture: "N'Djamena",
            subPrefecture: "Centre-ville"
        },
        sector: "informatique",
        contractType: "CDI",
        salary: "250,000 FCFA",
        openPositions: 2,
        educationLevel: "Bac+3",
        experienceRequired: "3-5 ans",
        description: "Nous recherchons un développeur Full Stack expérimenté pour rejoindre notre équipe de développement. Vous serez responsable du développement d'applications web modernes utilisant les dernières technologies.",
        requirements: [
            "Maîtrise de JavaScript, React, Node.js",
            "Expérience avec les bases de données SQL et NoSQL",
            "Connaissance des bonnes pratiques de développement",
            "Capacité à travailler en équipe"
        ],
        applicationStart: "2025-11-15",
        applicationEnd: "2025-12-15",
        publishedDate: "2024-11-10",
        documents: ["Description_detaillee.pdf", "Profil_poste.docx"]
    },
    {
        id: 2,
        title: "Comptable Senior",
        company: "Banque Commerciale du Tchad",
        location: {
            province: "N'Djamena",
            prefecture: "N'Djamena",
            subPrefecture: "Quartier administratif"
        },
        sector: "finance",
        contractType: "CDI",
        salary: "180,000 FCFA",
        openPositions: 1,
        educationLevel: "Bac+2",
        experienceRequired: "5-10 ans",
        description: "La Banque Commerciale du Tchad recherche un comptable senior pour superviser les opérations comptables et financières de l'établissement.",
        requirements: [
            "Diplôme en comptabilité ou finance",
            "Expérience en comptabilité bancaire",
            "Maîtrise des logiciels comptables",
            "Rigueur et précision"
        ],
        applicationStart: "2025-11-12",
        applicationEnd: "2025-12-12",
        publishedDate: "2025-11-08",
        documents: ["Fiche_poste_comptable.pdf"]
    },
    {
        id: 3,
        title: "Infirmier(e) Diplômé(e)",
        company: "Centre Hospitalier Universitaire",
        location: {
            province: "N'Djamena",
            prefecture: "N'Djamena",
            subPrefecture: "Zone médicale"
        },
        sector: "sante",
        contractType: "CDD",
        salary: "120,000 FCFA",
        openPositions: 3,
        educationLevel: "Bac+2",
        experienceRequired: "1-2 ans",
        description: "Le CHU de N'Djamena recrute des infirmiers diplômés pour renforcer son équipe soignante dans différents services.",
        requirements: [
            "Diplôme d'État d'infirmier",
            "Expérience en milieu hospitalier",
            "Sens du relationnel",
            "Disponibilité pour les gardes"
        ],
        applicationStart: "2025-11-10",
        applicationEnd: "2025-12-10",
        publishedDate: "2024-11-05",
        documents: ["Profil_infirmier.pdf", "Conditions_travail.docx"]
    },
    {
        id: 4,
        title: "Professeur de Mathématiques",
        company: "Lycée Technique de Moundou",
        location: {
            province: "Logone Occidental",
            prefecture: "Moundou",
            subPrefecture: "Centre-ville"
        },
        sector: "education",
        contractType: "CDI",
        salary: "150,000 FCFA",
        openPositions: 2,
        educationLevel: "Bac+3",
        experienceRequired: "2-3 ans",
        description: "Le Lycée Technique de Moundou recherche des professeurs de mathématiques pour les classes de secondaire.",
        requirements: [
            "Licence en mathématiques",
            "Expérience en enseignement",
            "Pédagogie et patience",
            "Maîtrise du programme scolaire"
        ],
        applicationStart: "2025-11-08",
        applicationEnd: "2025-12-08",
        publishedDate: "2025-11-03",
        documents: ["Programme_enseignement.pdf"]
    },
    {
        id: 5,
        title: "Gestionnaire de Stock",
        company: "Société Commerciale du Tchad",
        location: {
            province: "N'Djamena",
            prefecture: "N'Djamena",
            subPrefecture: "Zone industrielle"
        },
        sector: "commerce",
        contractType: "CDD",
        salary: "100,000 FCFA",
        openPositions: 1,
        educationLevel: "Bac",
        experienceRequired: "1-2 ans",
        description: "La SCT recherche un gestionnaire de stock pour organiser et superviser la gestion des stocks de l'entreprise.",
        requirements: [
            "Baccalauréat en gestion ou commerce",
            "Expérience en gestion de stock",
            "Maîtrise des outils informatiques",
            "Organisation et rigueur"
        ],
        applicationStart: "2025-11-05",
        applicationEnd: "2025-12-05",
        publishedDate: "2025-11-01",
        documents: ["Fiche_stock.pdf"]
    },
    {
        id: 6,
        title: "Ingénieur Agronome",
        company: "Institut de Recherche Agronomique",
        location: {
            province: "Ouaddaï",
            prefecture: "Abéché",
            subPrefecture: "Zone rurale"
        },
        sector: "agriculture",
        contractType: "CDI",
        salary: "200,000 FCFA",
        openPositions: 1,
        educationLevel: "Bac+5",
        experienceRequired: "3-5 ans",
        description: "L'IRAT recherche un ingénieur agronome pour développer des projets de recherche en agriculture durable.",
        requirements: [
            "Master en agronomie",
            "Expérience en recherche agricole",
            "Connaissance des techniques modernes",
            "Capacité d'analyse et de synthèse"
        ],
        applicationStart: "2025-11-20",
        applicationEnd: "2024-12-20",
        publishedDate: "2025-11-15",
        documents: ["Projet_recherche.pdf", "Profil_agronome.docx"]
    },
    {
        id: 7,
        title: "Chauffeur Routier",
        company: "Transport Express Tchad",
        location: {
            province: "N'Djamena",
            prefecture: "N'Djamena",
            subPrefecture: "Zone logistique"
        },
        sector: "transport",
        contractType: "CDD",
        salary: "80,000 FCFA",
        openPositions: 5,
        educationLevel: "Primaire",
        experienceRequired: "2-3 ans",
        description: "TET recrute des chauffeurs routiers pour assurer le transport de marchandises sur les routes nationales.",
        requirements: [
            "Permis de conduire poids lourd",
            "Expérience en transport routier",
            "Connaissance des routes du Tchad",
            "Responsabilité et ponctualité"
        ],
        applicationStart: "2024-01-18",
        applicationEnd: "2024-02-18",
        publishedDate: "2024-01-12",
        documents: ["Conditions_chauffeur.pdf"]
    },
    {
        id: 8,
        title: "Chef de Chantier",
        company: "Construction Moderne Tchad",
        location: {
            province: "N'Djamena",
            prefecture: "N'Djamena",
            subPrefecture: "Zone de développement"
        },
        sector: "construction",
        contractType: "CDI",
        salary: "220,000 FCFA",
        openPositions: 2,
        educationLevel: "Bac+2",
        experienceRequired: "5-10 ans",
        description: "CMT recherche des chefs de chantier expérimentés pour superviser des projets de construction d'envergure.",
        requirements: [
            "Formation en BTP ou génie civil",
            "Expérience en gestion de chantier",
            "Maîtrise des normes de sécurité",
            "Leadership et communication"
        ],
        applicationStart: "2025-11-22",
        applicationEnd: "2025-12-22",
        publishedDate: "2025-11-18",
        documents: ["Profil_chef_chantier.pdf", "Projets_construction.docx"]
    }
];

// Initialisation de la page
function initializeEmplois() {
    // Charger les emplois depuis localStorage ou utiliser les données fictives
    const savedJobs = localStorage.getItem('khadamona_jobs');
    if (savedJobs) {
        allJobs = JSON.parse(savedJobs);
    } else {
        allJobs = [...sampleJobs];
        localStorage.setItem('khadamona_jobs', JSON.stringify(allJobs));
    }
    
    filteredJobs = [...allJobs];
    
    // Initialiser les boutons
    document.getElementById('newJobBtn').addEventListener('click', openNewJobModal);
    document.getElementById('refreshBtn').addEventListener('click', refreshJobs);
    document.getElementById('searchBtn').addEventListener('click', performSearch);
    
    // Initialiser la pagination
    document.getElementById('prevPage').addEventListener('click', () => changePage(currentPage - 1));
    document.getElementById('nextPage').addEventListener('click', () => changePage(currentPage + 1));
}

// Initialisation de la géographie
function initializeGeography() {
    // Charger les provinces dans les filtres
    const provinceFilter = document.getElementById('provinceFilter');
    const provinces = (window.Geography && window.Geography.getAllProvinces)
        ? window.Geography.getAllProvinces()
        : (typeof getAllProvinces === 'function' ? getAllProvinces() : []);

    // Peupler la liste déroulante Province (23 provinces)
    if (provinceFilter) {
        provinceFilter.innerHTML = '<option value="">Toutes les provinces</option>';
        provinces.forEach(province => {
            const option = document.createElement('option');
            option.value = province;
            option.textContent = province;
            provinceFilter.appendChild(option);
        });
    }
    
    provinces.forEach(province => {
        const option = document.createElement('option');
        option.value = province;
        option.textContent = province;
        provinceFilter.appendChild(option);
    });
    
    // Charger les provinces dans les formulaires
    const jobProvince = document.getElementById('jobProvince');
    const applicantProvince = document.getElementById('applicantProvince');
    
    provinces.forEach(province => {
        [jobProvince, applicantProvince].forEach(select => {
            if (select) {
                const option = document.createElement('option');
                option.value = province;
                option.textContent = province;
                select.appendChild(option);
            }
        });
    });
    
    // Désactiver la préfecture tant qu'aucune province n'est choisie
    const prefectureFilter = document.getElementById('prefectureFilter');
    if (prefectureFilter) {
        prefectureFilter.disabled = true;
    }

    // Événements pour les changements de province
    provinceFilter.addEventListener('change', updatePrefectureFilter);
    jobProvince.addEventListener('change', updateJobPrefecture);
    applicantProvince.addEventListener('change', updateApplicantPrefecture);
}

// Initialisation des filtres
function initializeFilters() {
    const filters = ['sectorFilter', 'provinceFilter', 'prefectureFilter', 'contractFilter'];
    
    filters.forEach(filterId => {
        const filter = document.getElementById(filterId);
        if (filter) {
            filter.addEventListener('change', applyFilters);
        }
    });
}

// Initialisation de la recherche
function initializeSearch() {
    const searchInput = document.getElementById('searchInput');
    let searchTimeout;
    
    searchInput.addEventListener('input', function() {
        clearTimeout(searchTimeout);
        searchTimeout = setTimeout(() => {
            performSearch();
        }, 300);
    });
    
    searchInput.addEventListener('keypress', function(e) {
        if (e.key === 'Enter') {
            performSearch();
        }
    });
}

// Initialisation des modals
function initializeModals() {
    // Fermer les modals en cliquant à l'extérieur
    window.addEventListener('click', function(e) {
        if (e.target.classList.contains('modal')) {
            e.target.style.display = 'none';
        }
    });
    
    // Initialiser les formulaires
    initializeNewJobForm();
    initializeApplicationForm();
}

// Initialisation du formulaire de nouveau job
function initializeNewJobForm() {
    const form = document.getElementById('newJobForm');
    const publishBtn = document.getElementById('publishJobBtn');
    
    publishBtn.addEventListener('click', function() {
        if (validateNewJobForm()) {
            publishNewJob();
        }
    });
    
    // Validation en temps réel
    const requiredFields = ['jobTitle', 'employerName', 'jobDescription', 'jobSector', 'contractType', 'jobProvince', 'jobPrefecture', 'openPositions', 'applicationStart', 'applicationEnd'];
    
    requiredFields.forEach(fieldId => {
        const field = document.getElementById(fieldId);
        if (field) {
            field.addEventListener('blur', () => validateField(fieldId));
            field.addEventListener('input', () => clearFieldError(fieldId));
        }
    });
}

// Initialisation du formulaire de candidature
function initializeApplicationForm() {
    const form = document.getElementById('applicationForm');
    const sendBtn = document.getElementById('sendApplicationBtn');
    
    sendBtn.addEventListener('click', function() {
        if (validateApplicationForm()) {
            sendApplication();
        }
    });
    
    // Validation en temps réel
    const requiredFields = ['applicantFirstName', 'applicantLastName', 'applicantBirthDate', 'applicantEducation', 'applicantProvince', 'applicantPrefecture', 'applicantPhone', 'applicantEmail', 'applicantDocuments'];
    
    requiredFields.forEach(fieldId => {
        const field = document.getElementById(fieldId);
        if (field) {
            field.addEventListener('blur', () => validateField(fieldId));
            field.addEventListener('input', () => clearFieldError(fieldId));
        }
    });
}

// Charger et afficher les emplois
function loadJobs() {
    displayJobs();
    updateJobsCount();
    updatePagination();
}

// Afficher les emplois
function displayJobs() {
    const jobsList = document.getElementById('jobsList');
    const startIndex = (currentPage - 1) * jobsPerPage;
    const endIndex = startIndex + jobsPerPage;
    const jobsToShow = filteredJobs.slice(startIndex, endIndex);
    
    if (jobsToShow.length === 0) {
        jobsList.innerHTML = `
            <div class="empty-state">
                <i class="fas fa-search"></i>
                <h3>Aucun emploi trouvé</h3>
                <p>Aucune offre ne correspond à vos critères de recherche. Essayez de modifier vos filtres.</p>
            </div>
        `;
        return;
    }
    
    jobsList.innerHTML = jobsToShow.map(job => createJobElement(job)).join('');
}

// Créer un élément d'emploi
function createJobElement(job) {
    const location = `${job.location.province}${job.location.prefecture !== job.location.province ? ', ' + job.location.prefecture : ''}`;
    const tags = [job.sector, job.contractType, job.salary ? job.salary : 'Salaire à négocier'];
    
    return `
        <div class="job-item" data-job-id="${job.id}">
            <div class="job-header">
                <div>
                    <div class="job-title">${job.title}</div>
                    <div class="job-company">${job.company}</div>
                </div>
                <div class="job-date">${formatDate(job.publishedDate)}</div>
            </div>
            
            <div class="job-details">
                <div class="job-detail">
                    <i class="fas fa-map-marker-alt"></i>
                    <span>${location}</span>
                </div>
                <div class="job-detail">
                    <i class="fas fa-briefcase"></i>
                    <span>${job.sector}</span>
                </div>
                <div class="job-detail">
                    <i class="fas fa-file-contract"></i>
                    <span>${job.contractType}</span>
                </div>
                <div class="job-detail">
                    <i class="fas fa-users"></i>
                    <span>${job.openPositions} poste(s)</span>
                </div>
            </div>
            
            <div class="job-tags">
                ${tags.map(tag => `<span class="job-tag">${tag}</span>`).join('')}
            </div>
            
            <div class="job-actions">
                <button class="btn-details" onclick="showJobDetail(${job.id})">
                    <i class="fas fa-eye"></i>
                    Détails
                </button>
            </div>
        </div>
    `;
}

// Afficher les détails d'un emploi
function showJobDetail(jobId) {
    const job = allJobs.find(j => j.id === jobId);
    if (!job) return;
    
    currentJobId = jobId;
    
    const modal = document.getElementById('jobDetailModal');
    const modalTitle = document.getElementById('modalJobTitle');
    const modalContent = document.getElementById('modalJobContent');
    
    modalTitle.textContent = job.title;
    
    const location = `${job.location.province}${job.location.prefecture !== job.location.province ? ', ' + job.location.prefecture : ''}${job.location.subPrefecture ? ', ' + job.location.subPrefecture : ''}`;
    
    modalContent.innerHTML = `
        <div class="job-detail-content">
            <div class="job-detail-section">
                <h3><i class="fas fa-building"></i> Informations de l'entreprise</h3>
                <div class="job-detail-grid">
                    <div class="job-detail-item">
                        <div class="job-detail-label">Entreprise</div>
                        <div class="job-detail-value">${job.company}</div>
                    </div>
                    <div class="job-detail-item">
                        <div class="job-detail-label">Localisation</div>
                        <div class="job-detail-value">${location}</div>
                    </div>
                    <div class="job-detail-item">
                        <div class="job-detail-label">Secteur</div>
                        <div class="job-detail-value">${job.sector}</div>
                    </div>
                    <div class="job-detail-item">
                        <div class="job-detail-label">Type de contrat</div>
                        <div class="job-detail-value">${job.contractType}</div>
                    </div>
                </div>
            </div>
            
            <div class="job-detail-section">
                <h3><i class="fas fa-info-circle"></i> Description du poste</h3>
                <div class="job-description">${job.description}</div>
            </div>
            
            <div class="job-detail-section">
                <h3><i class="fas fa-list-check"></i> Exigences et conditions</h3>
                <div class="job-detail-grid">
                    <div class="job-detail-item">
                        <div class="job-detail-label">Niveau d'étude</div>
                        <div class="job-detail-value">${job.educationLevel}</div>
                    </div>
                    <div class="job-detail-item">
                        <div class="job-detail-label">Expérience requise</div>
                        <div class="job-detail-value">${job.experienceRequired}</div>
                    </div>
                    <div class="job-detail-item">
                        <div class="job-detail-label">Salaire</div>
                        <div class="job-detail-value">${job.salary}</div>
                    </div>
                    <div class="job-detail-item">
                        <div class="job-detail-label">Postes ouverts</div>
                        <div class="job-detail-value">${job.openPositions}</div>
                    </div>
                </div>
                
                <div class="job-requirements">
                    <h4>Compétences requises :</h4>
                    <ul>
                        ${job.requirements.map(req => `<li>${req}</li>`).join('')}
                    </ul>
                </div>
            </div>
            
            <div class="job-detail-section">
                <h3><i class="fas fa-calendar"></i> Dates importantes</h3>
                <div class="job-detail-grid">
                    <div class="job-detail-item">
                        <div class="job-detail-label">Début des candidatures</div>
                        <div class="job-detail-value">${formatDate(job.applicationStart)}</div>
                    </div>
                    <div class="job-detail-item">
                        <div class="job-detail-label">Fin des candidatures</div>
                        <div class="job-detail-value">${formatDate(job.applicationEnd)}</div>
                    </div>
                    <div class="job-detail-item">
                        <div class="job-detail-label">Date de publication</div>
                        <div class="job-detail-value">${formatDate(job.publishedDate)}</div>
                    </div>
                </div>
            </div>
            
            ${job.documents && job.documents.length > 0 ? `
                <div class="job-detail-section">
                    <h3><i class="fas fa-file-alt"></i> Documents disponibles</h3>
                    <div class="job-detail-grid">
                        ${job.documents.map(doc => `
                            <div class="job-detail-item">
                                <div class="job-detail-value">
                                    <i class="fas fa-file-pdf"></i>
                                    <a href="#" onclick="downloadDocument('${doc}')">${doc}</a>
                                </div>
                            </div>
                        `).join('')}
                    </div>
                </div>
            ` : ''}
        </div>
    `;
    
    modal.style.display = 'block';
}

// Fermer le modal des détails
function closeJobDetailModal() {
    document.getElementById('jobDetailModal').style.display = 'none';
    currentJobId = null;
}

// Ouvrir le modal de nouveau job
function openNewJobModal() {
    const modal = document.getElementById('newJobModal');
    modal.style.display = 'block';
    
    // Pré-remplir le nom de l'employeur si connecté
    const currentUser = JSON.parse(sessionStorage.getItem('currentUser') || '{}');
    if (currentUser.type === 'employer' && currentUser.companyName) {
        document.getElementById('employerName').value = currentUser.companyName;
    }
}

// Fermer le modal de nouveau job
function closeNewJobModal() {
    document.getElementById('newJobModal').style.display = 'none';
    document.getElementById('newJobForm').reset();
    clearAllErrors();
}

// Ouvrir le modal de candidature
function openApplicationModal() {
    const modal = document.getElementById('applicationModal');
    modal.style.display = 'block';
    
    // Pré-remplir les informations si connecté
    const currentUser = JSON.parse(sessionStorage.getItem('currentUser') || '{}');
    if (currentUser.type === 'candidate') {
        document.getElementById('applicantFirstName').value = currentUser.firstName || '';
        document.getElementById('applicantLastName').value = currentUser.lastName || '';
        document.getElementById('applicantEmail').value = currentUser.email || '';
        document.getElementById('applicantPhone').value = currentUser.phone || '';
    }
}

// Fermer le modal de candidature
function closeApplicationModal() {
    document.getElementById('applicationModal').style.display = 'none';
    document.getElementById('applicationForm').reset();
    clearAllErrors();
}

// Appliquer les filtres
function applyFilters() {
    const sectorFilter = document.getElementById('sectorFilter').value;
    const provinceFilter = document.getElementById('provinceFilter').value;
    const prefectureFilter = document.getElementById('prefectureFilter').value;
    const contractFilter = document.getElementById('contractFilter').value;
    
    filteredJobs = allJobs.filter(job => {
        const sectorMatch = !sectorFilter || job.sector === sectorFilter;
        const provinceMatch = !provinceFilter || job.location.province === provinceFilter;
        const prefectureMatch = !prefectureFilter || job.location.prefecture === prefectureFilter;
        const contractMatch = !contractFilter || job.contractType === contractFilter;
        
        return sectorMatch && provinceMatch && prefectureMatch && contractMatch;
    });
    
    currentPage = 1;
    loadJobs();
}

// Effectuer la recherche
function performSearch() {
    const searchTerm = document.getElementById('searchInput').value.toLowerCase().trim();
    
    if (!searchTerm) {
        filteredJobs = [...allJobs];
    } else {
        filteredJobs = allJobs.filter(job => {
            return job.title.toLowerCase().includes(searchTerm) ||
                   job.company.toLowerCase().includes(searchTerm) ||
                   job.location.province.toLowerCase().includes(searchTerm) ||
                   job.location.prefecture.toLowerCase().includes(searchTerm) ||
                   job.sector.toLowerCase().includes(searchTerm) ||
                   job.description.toLowerCase().includes(searchTerm);
        });
    }
    
    currentPage = 1;
    loadJobs();
}

// Mettre à jour le filtre des préfectures
function updatePrefectureFilter() {
    const provinceFilter = document.getElementById('provinceFilter');
    const prefectureFilter = document.getElementById('prefectureFilter');
    
    prefectureFilter.innerHTML = '<option value="">Toutes les préfectures</option>';
    
    if (provinceFilter.value) {
        const prefectures = (window.Geography && window.Geography.getPrefectures)
            ? window.Geography.getPrefectures(provinceFilter.value)
            : (typeof getPrefectures === 'function' ? getPrefectures(provinceFilter.value) : []);
        prefectures.forEach(prefecture => {
            const option = document.createElement('option');
            option.value = prefecture;
            option.textContent = prefecture;
            prefectureFilter.appendChild(option);
        });
        prefectureFilter.disabled = false;
    }
    
    applyFilters();
}

// Mettre à jour les préfectures dans le formulaire de job
function updateJobPrefecture() {
    const provinceSelect = document.getElementById('jobProvince');
    const prefectureSelect = document.getElementById('jobPrefecture');
    const subPrefectureSelect = document.getElementById('jobSubPrefecture');
    
    prefectureSelect.innerHTML = '<option value="">Sélectionner une préfecture</option>';
    subPrefectureSelect.innerHTML = '<option value="">Sélectionner une sous-préfecture</option>';
    
    if (provinceSelect.value) {
        const prefectures = getPrefectures(provinceSelect.value);
        prefectures.forEach(prefecture => {
            const option = document.createElement('option');
            option.value = prefecture;
            option.textContent = prefecture;
            prefectureSelect.appendChild(option);
        });
    }
}

// Mettre à jour les préfectures dans le formulaire de candidature
function updateApplicantPrefecture() {
    const provinceSelect = document.getElementById('applicantProvince');
    const prefectureSelect = document.getElementById('applicantPrefecture');
    const subPrefectureSelect = document.getElementById('applicantSubPrefecture');
    
    prefectureSelect.innerHTML = '<option value="">Sélectionner une préfecture</option>';
    subPrefectureSelect.innerHTML = '<option value="">Sélectionner une sous-préfecture</option>';
    
    if (provinceSelect.value) {
        const prefectures = getPrefectures(provinceSelect.value);
        prefectures.forEach(prefecture => {
            const option = document.createElement('option');
            option.value = prefecture;
            option.textContent = prefecture;
            prefectureSelect.appendChild(option);
        });
    }
}

// Valider le formulaire de nouveau job
function validateNewJobForm() {
    const requiredFields = ['jobTitle', 'employerName', 'jobDescription', 'jobSector', 'contractType', 'jobProvince', 'jobPrefecture', 'openPositions', 'applicationStart', 'applicationEnd'];
    let isValid = true;
    
    requiredFields.forEach(fieldId => {
        if (!validateField(fieldId)) {
            isValid = false;
        }
    });
    
    // Validation des dates
    const startDate = document.getElementById('applicationStart').value;
    const endDate = document.getElementById('applicationEnd').value;
    
    if (startDate && endDate && new Date(startDate) >= new Date(endDate)) {
        showFieldError('applicationEnd', 'La date de fin doit être postérieure à la date de début');
        isValid = false;
    }
    
    return isValid;
}

// Valider le formulaire de candidature
function validateApplicationForm() {
    const requiredFields = ['applicantFirstName', 'applicantLastName', 'applicantBirthDate', 'applicantEducation', 'applicantProvince', 'applicantPrefecture', 'applicantPhone', 'applicantEmail', 'applicantDocuments'];
    let isValid = true;
    
    requiredFields.forEach(fieldId => {
        if (!validateField(fieldId)) {
            isValid = false;
        }
    });
    
    // Validation de l'âge
    const birthDate = document.getElementById('applicantBirthDate').value;
    if (birthDate) {
        const age = calculateAge(birthDate);
        if (age < 18) {
            showFieldError('applicantBirthDate', 'Vous devez avoir au moins 18 ans');
            isValid = false;
        }
    }
    
    return isValid;
}

// Valider un champ
function validateField(fieldId) {
    const field = document.getElementById(fieldId);
    const value = field.value.trim();
    
    clearFieldError(fieldId);
    
    // Validation spécifique selon le type de champ
    switch (fieldId) {
        case 'jobTitle':
        case 'employerName':
        case 'applicantFirstName':
        case 'applicantLastName':
            if (value.length < 2) {
                showFieldError(fieldId, 'Ce champ doit contenir au moins 2 caractères');
                return false;
            }
            break;
            
        case 'jobDescription':
            if (value.length < 20) {
                showFieldError(fieldId, 'La description doit contenir au moins 20 caractères');
                return false;
            }
            break;
            
        case 'applicantEmail':
            if (!isValidEmail(value)) {
                showFieldError(fieldId, 'Veuillez entrer une adresse email valide');
                return false;
            }
            break;
            
        case 'applicantPhone':
            if (!isValidPhone(value)) {
                showFieldError(fieldId, 'Veuillez entrer un numéro de téléphone valide');
                return false;
            }
            break;
            
        case 'openPositions':
            if (parseInt(value) < 1) {
                showFieldError(fieldId, 'Le nombre de postes doit être au moins 1');
                return false;
            }
            break;
            
        case 'applicantDocuments':
            if (!field.files || field.files.length === 0) {
                showFieldError(fieldId, 'Veuillez sélectionner au moins un document');
                return false;
            }
            break;
    }
    
    // Validation générale pour les champs requis
    if (field.hasAttribute('required') && !value) {
        showFieldError(fieldId, 'Ce champ est obligatoire');
        return false;
    }
    
    return true;
}

// Afficher une erreur de champ
function showFieldError(fieldId, message) {
    const field = document.getElementById(fieldId);
    const errorElement = document.getElementById(fieldId + 'Error');
    
    field.classList.add('error');
    if (errorElement) {
        errorElement.textContent = message;
        errorElement.style.display = 'block';
    }
}

// Effacer une erreur de champ
function clearFieldError(fieldId) {
    const field = document.getElementById(fieldId);
    const errorElement = document.getElementById(fieldId + 'Error');
    
    field.classList.remove('error');
    if (errorElement) {
        errorElement.style.display = 'none';
    }
}

// Effacer toutes les erreurs
function clearAllErrors() {
    const errorElements = document.querySelectorAll('.error-message');
    const errorFields = document.querySelectorAll('.error');
    
    errorElements.forEach(element => {
        element.style.display = 'none';
    });
    
    errorFields.forEach(field => {
        field.classList.remove('error');
    });
}

// Publier un nouveau job
function publishNewJob() {
    const form = document.getElementById('newJobForm');
    const formData = new FormData(form);
    
    const newJob = {
        id: Date.now(), // ID unique basé sur le timestamp
        title: formData.get('jobTitle'),
        company: formData.get('employerName'),
        location: {
            province: formData.get('jobProvince'),
            prefecture: formData.get('jobPrefecture'),
            subPrefecture: formData.get('jobSubPrefecture') || ''
        },
        sector: formData.get('jobSector'),
        contractType: formData.get('contractType'),
        salary: formData.get('salary') || 'À négocier',
        openPositions: parseInt(formData.get('openPositions')),
        educationLevel: formData.get('educationLevel') || 'Non spécifié',
        experienceRequired: formData.get('experienceRequired') || 'Non spécifié',
        description: formData.get('jobDescription'),
        requirements: ['À définir selon le profil'], // Simplifié pour l'exemple
        applicationStart: formData.get('applicationStart'),
        applicationEnd: formData.get('applicationEnd'),
        publishedDate: new Date().toISOString().split('T')[0],
        documents: []
    };
    
    // Simuler l'upload de documents
    const documents = formData.getAll('jobDocuments');
    if (documents.length > 0) {
        newJob.documents = Array.from(documents).map(doc => doc.name);
    }
    
    // Ajouter le nouveau job
    allJobs.unshift(newJob); // Ajouter au début
    filteredJobs = [...allJobs];
    
    // Sauvegarder dans localStorage
    localStorage.setItem('khadamona_jobs', JSON.stringify(allJobs));
    
    // Fermer le modal et recharger
    closeNewJobModal();
    loadJobs();
    
    // Afficher un message de succès
    showNotification('Offre d\'emploi publiée avec succès !', 'success');
}

// Envoyer une candidature
function sendApplication() {
    const form = document.getElementById('applicationForm');
    const formData = new FormData(form);
    
    const application = {
        id: Date.now(),
        jobId: currentJobId,
        firstName: formData.get('applicantFirstName'),
        lastName: formData.get('applicantLastName'),
        birthDate: formData.get('applicantBirthDate'),
        education: formData.get('applicantEducation'),
        location: {
            province: formData.get('applicantProvince'),
            prefecture: formData.get('applicantPrefecture'),
            subPrefecture: formData.get('applicantSubPrefecture') || ''
        },
        phone: formData.get('applicantPhone'),
        email: formData.get('applicantEmail'),
        message: formData.get('applicantMessage') || '',
        documents: [],
        status: 'received',
        submittedDate: new Date().toISOString(),
        jobTitle: allJobs.find(j => j.id === currentJobId)?.title || 'Emploi inconnu'
    };
    
    // Simuler l'upload de documents
    const documents = formData.getAll('applicantDocuments');
    if (documents.length > 0) {
        application.documents = Array.from(documents).map(doc => doc.name);
    }
    
    // Sauvegarder la candidature
    const applications = JSON.parse(localStorage.getItem('khadamona_applications') || '[]');
    applications.push(application);
    localStorage.setItem('khadamona_applications', JSON.stringify(applications));
    
    // Fermer le modal et afficher un message
    closeApplicationModal();
    closeJobDetailModal();
    
    showNotification('Candidature envoyée avec succès !', 'success');
}

// Actualiser les emplois
function refreshJobs() {
    loadJobs();
    showNotification('Liste des emplois actualisée', 'info');
}

// Changer de page
function changePage(page) {
    const maxPage = Math.ceil(filteredJobs.length / jobsPerPage);
    
    if (page >= 1 && page <= maxPage) {
        currentPage = page;
        loadJobs();
    }
}

// Mettre à jour le compteur d'emplois
function updateJobsCount() {
    const countElement = document.getElementById('jobsCount');
    countElement.textContent = `${filteredJobs.length} emploi(s) trouvé(s)`;
}

// Mettre à jour la pagination
function updatePagination() {
    const maxPage = Math.ceil(filteredJobs.length / jobsPerPage);
    const pageNumbers = document.getElementById('pageNumbers');
    const prevBtn = document.getElementById('prevPage');
    const nextBtn = document.getElementById('nextPage');
    
    // Mettre à jour les boutons précédent/suivant
    prevBtn.disabled = currentPage === 1;
    nextBtn.disabled = currentPage === maxPage;
    
    // Générer les numéros de page
    pageNumbers.innerHTML = '';
    
    const startPage = Math.max(1, currentPage - 2);
    const endPage = Math.min(maxPage, currentPage + 2);
    
    for (let i = startPage; i <= endPage; i++) {
        const pageBtn = document.createElement('button');
        pageBtn.className = `page-number ${i === currentPage ? 'active' : ''}`;
        pageBtn.textContent = i;
        pageBtn.onclick = () => changePage(i);
        pageNumbers.appendChild(pageBtn);
    }
}

// Initialisation de l'IA
function initializeAI() {
    // Réponses prédéfinies pour l'assistant IA
    window.aiResponses = {
        'emploi': 'Je peux vous aider à trouver des emplois sur KHADAMONA. Utilisez les filtres pour affiner votre recherche par secteur, localisation ou type de contrat.',
        'candidature': 'Pour postuler à un emploi, cliquez sur "Détails" puis "Postuler". Vous devrez remplir un formulaire avec vos informations personnelles et documents.',
        'filtre': 'Les filtres vous permettent de rechercher des emplois par secteur d\'activité, province, préfecture et type de contrat.',
        'recherche': 'Utilisez la barre de recherche pour trouver des emplois par mot-clé, nom d\'entreprise ou localisation.',
        'nouveau': 'Pour publier une nouvelle offre d\'emploi, cliquez sur le bouton "Nouveau Emploi" en haut de la page.',
        'aide': 'Je suis là pour vous aider ! Posez-moi des questions sur la recherche d\'emploi, les candidatures ou l\'utilisation de la plateforme.'
    };
}

// Toggle de l'IA
function toggleAI() {
    const aiBody = document.getElementById('aiBody');
    const aiToggleIcon = document.getElementById('aiToggleIcon');
    
    if (aiBody.style.display === 'none') {
        aiBody.style.display = 'block';
        aiToggleIcon.className = 'fas fa-chevron-up';
    } else {
        aiBody.style.display = 'none';
        aiToggleIcon.className = 'fas fa-chevron-down';
    }
}

// Envoyer un message à l'IA
function sendAIMessage() {
    const input = document.getElementById('aiInput');
    const message = input.value.trim();
    
    if (!message) return;
    
    // Ajouter le message utilisateur
    addAIMessage(message, 'user');
    input.value = '';
    
    // Simuler une réponse de l'IA
    setTimeout(() => {
        const response = getAIResponse(message);
        addAIMessage(response, 'ai');
    }, 1000);
}

// Ajouter un message à l'IA
function addAIMessage(message, type) {
    const messagesContainer = document.getElementById('aiMessages');
    const messageDiv = document.createElement('div');
    messageDiv.className = `ai-message ${type}`;
    
    const icon = type === 'user' ? 'fas fa-user' : 'fas fa-robot';
    
    messageDiv.innerHTML = `
        <i class="${icon}"></i>
        <div class="message-content">
            <p>${message}</p>
        </div>
    `;
    
    messagesContainer.appendChild(messageDiv);
    messagesContainer.scrollTop = messagesContainer.scrollHeight;
}

// Obtenir une réponse de l'IA
function getAIResponse(message) {
    const lowerMessage = message.toLowerCase();
    
    if (lowerMessage.includes('emploi') || lowerMessage.includes('travail')) {
        return window.aiResponses.emploi;
    } else if (lowerMessage.includes('candidature') || lowerMessage.includes('postuler')) {
        return window.aiResponses.candidature;
    } else if (lowerMessage.includes('filtre') || lowerMessage.includes('rechercher')) {
        return window.aiResponses.filtre;
    } else if (lowerMessage.includes('nouveau') || lowerMessage.includes('publier')) {
        return window.aiResponses.nouveau;
    } else if (lowerMessage.includes('aide') || lowerMessage.includes('help')) {
        return window.aiResponses.aide;
    } else {
        return 'Je ne comprends pas votre question. Essayez de me demander de l\'aide sur les emplois, les candidatures ou les filtres de recherche.';
    }
}

// Fonctions utilitaires
function formatDate(dateString) {
    const date = new Date(dateString);
    return date.toLocaleDateString('fr-FR', {
        day: '2-digit',
        month: '2-digit',
        year: 'numeric'
    });
}

function calculateAge(birthDate) {
    const today = new Date();
    const birth = new Date(birthDate);
    let age = today.getFullYear() - birth.getFullYear();
    const monthDiff = today.getMonth() - birth.getMonth();
    
    if (monthDiff < 0 || (monthDiff === 0 && today.getDate() < birth.getDate())) {
        age--;
    }
    
    return age;
}

function isValidEmail(email) {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
}

function isValidPhone(phone) {
    const phoneRegex = /^(\+235|235)?[0-9]{8}$/;
    return phoneRegex.test(phone.replace(/\s/g, ''));
}

function showNotification(message, type = 'info') {
    // Créer une notification
    const notification = document.createElement('div');
    notification.className = `notification notification-${type}`;
    notification.innerHTML = `
        <i class="fas fa-${type === 'success' ? 'check-circle' : type === 'error' ? 'exclamation-circle' : 'info-circle'}"></i>
        <span>${message}</span>
    `;
    
    // Ajouter au body
    document.body.appendChild(notification);
    
    // Afficher avec animation
    setTimeout(() => {
        notification.classList.add('show');
    }, 100);
    
    // Supprimer après 5 secondes
    setTimeout(() => {
        notification.classList.remove('show');
        setTimeout(() => {
            document.body.removeChild(notification);
        }, 300);
    }, 5000);
}

function downloadDocument(filename) {
    // Simuler le téléchargement
    showNotification(`Téléchargement de ${filename} en cours...`, 'info');
}

// Exporter les fonctions pour l'utilisation globale
window.showJobDetail = showJobDetail;
window.closeJobDetailModal = closeJobDetailModal;
window.closeNewJobModal = closeNewJobModal;
window.closeApplicationModal = closeApplicationModal;
window.openApplicationModal = openApplicationModal;
window.toggleAI = toggleAI;
window.sendAIMessage = sendAIMessage;
window.downloadDocument = downloadDocument;
