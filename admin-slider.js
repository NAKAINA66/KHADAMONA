// Administration du slider publicitaire
document.addEventListener('DOMContentLoaded', function() {
    initializeAdminSlider();
    initializeSharedAI();
    loadSlides();
    initializeEventListeners();
});

let currentSlides = [];
let editingSlideId = null;

// Données des slides (simulées - en production, cela viendrait d'une base de données)
let slideData = [
    {
        id: 1,
        title: "Nouveaux Emplois Disponibles",
        description: "Découvrez les dernières offres d'emploi dans le secteur informatique et finance. Plus de 50 nouvelles opportunités ajoutées cette semaine.",
        image: "assets/slider/slide1.jpg",
        buttonText: "Voir les offres",
        buttonLink: "emplois.html",
        backgroundColor: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
        order: 1,
        active: true,
        createdAt: "2024-01-15",
        views: 1250
    },
    {
        id: 2,
        title: "Paiement de Caution Simplifié",
        description: "Payez votre caution en toute sécurité via Airtel Money ou Moov Money. Processus rapide et sécurisé en moins de 2 minutes.",
        image: "assets/slider/slide2.jpg",
        buttonText: "En savoir plus",
        buttonLink: "payment.html",
        backgroundColor: "linear-gradient(135deg, #f093fb 0%, #f5576c 100%)",
        order: 2,
        active: true,
        createdAt: "2024-01-14",
        views: 890
    },
    {
        id: 3,
        title: "Assistant IA Disponible 24/7",
        description: "Notre assistant intelligent vous aide à trouver des emplois, rédiger votre CV et préparer vos entretiens. Support en français et en arabe.",
        image: "assets/slider/slide3.jpg",
        buttonText: "Tester l'assistant",
        buttonLink: "#aiAssistant",
        backgroundColor: "linear-gradient(135deg, #4facfe 0%, #00f2fe 100%)",
        order: 3,
        active: true,
        createdAt: "2024-01-13",
        views: 1560
    },
    {
        id: 4,
        title: "Couverture Géographique Complète",
        description: "KHADAMONA couvre toutes les 23 provinces du Tchad. Trouvez des emplois près de chez vous, peu importe où vous vous trouvez.",
        image: "assets/slider/slide4.jpg",
        buttonText: "Explorer la carte",
        buttonLink: "#geographie",
        backgroundColor: "linear-gradient(135deg, #43e97b 0%, #38f9d7 100%)",
        order: 4,
        active: true,
        createdAt: "2024-01-12",
        views: 720
    },
    {
        id: 5,
        title: "Vérification d'Identité Sécurisée",
        description: "Notre système de vérification d'identité garantit la sécurité et la confiance entre employeurs et candidats.",
        image: "assets/slider/slide5.jpg",
        buttonText: "Vérifier mon identité",
        buttonLink: "login.html",
        backgroundColor: "linear-gradient(135deg, #fa709a 0%, #fee140 100%)",
        order: 5,
        active: false,
        createdAt: "2024-01-11",
        views: 430
    }
];

function initializeAdminSlider() {
    // Charger les données depuis localStorage si disponibles
    const savedSlides = localStorage.getItem('kadamona_slides');
    if (savedSlides) {
        slideData = JSON.parse(savedSlides);
    }
    
    updateStatistics();
}

function initializeEventListeners() {
    // Bouton d'ajout de slide
    const addSlideBtn = document.getElementById('addSlideBtn');
    if (addSlideBtn) {
        addSlideBtn.addEventListener('click', openAddSlideModal);
    }
    
    // Bouton d'aperçu
    const previewSliderBtn = document.getElementById('previewSliderBtn');
    if (previewSliderBtn) {
        previewSliderBtn.addEventListener('click', openPreviewModal);
    }
    
    // Bouton d'export
    const exportDataBtn = document.getElementById('exportDataBtn');
    if (exportDataBtn) {
        exportDataBtn.addEventListener('click', exportSlidesData);
    }
    
    // Formulaire de slide
    const slideForm = document.getElementById('slideForm');
    if (slideForm) {
        slideForm.addEventListener('submit', handleSlideSubmit);
    }
    
    // Bouton de sauvegarde
    const saveSlideBtn = document.getElementById('saveSlideBtn');
    if (saveSlideBtn) {
        saveSlideBtn.addEventListener('click', handleSlideSubmit);
    }
}

function loadSlides() {
    const slidesList = document.getElementById('slidesList');
    if (!slidesList) return;
    
    // Trier les slides par ordre
    const sortedSlides = [...slideData].sort((a, b) => a.order - b.order);
    
    if (sortedSlides.length === 0) {
        slidesList.innerHTML = `
            <div class="empty-state">
                <i class="fas fa-images"></i>
                <h3>Aucun slide disponible</h3>
                <p>Commencez par ajouter votre premier slide publicitaire.</p>
            </div>
        `;
        return;
    }
    
    slidesList.innerHTML = '';
    
    sortedSlides.forEach(slide => {
        const slideElement = createSlideElement(slide);
        slidesList.appendChild(slideElement);
    });
    
    updateSlidesCount();
}

function createSlideElement(slide) {
    const slideDiv = document.createElement('div');
    slideDiv.className = `slide-item ${slide.active ? '' : 'inactive'}`;
    slideDiv.dataset.slideId = slide.id;
    
    slideDiv.innerHTML = `
        <div class="slide-header">
            <h3 class="slide-title">${slide.title}</h3>
            <span class="slide-order">Ordre: ${slide.order}</span>
        </div>
        <div class="slide-content">
            <div class="slide-preview ${slide.image ? '' : 'no-image'}">
                ${slide.image ? 
                    `<img src="${slide.image}" alt="${slide.title}" onerror="this.parentElement.classList.add('no-image'); this.remove();">` :
                    `<i class="fas fa-image"></i><br>Aucune image`
                }
            </div>
            <div class="slide-details">
                <p class="slide-description">${slide.description}</p>
                <div class="slide-meta">
                    <span><i class="fas fa-eye"></i> ${slide.views} vues</span>
                    <span><i class="fas fa-calendar"></i> ${formatDate(slide.createdAt)}</span>
                    <span><i class="fas fa-link"></i> ${slide.buttonText || 'Aucun bouton'}</span>
                    <span><i class="fas fa-circle ${slide.active ? 'active' : 'inactive'}"></i> ${slide.active ? 'Actif' : 'Inactif'}</span>
                </div>
                <div class="slide-actions">
                    <button class="btn btn-edit" onclick="editSlide(${slide.id})">
                        <i class="fas fa-edit"></i>
                        Modifier
                    </button>
                    <button class="btn btn-toggle ${slide.active ? '' : 'inactive'}" onclick="toggleSlide(${slide.id})">
                        <i class="fas fa-${slide.active ? 'pause' : 'play'}"></i>
                        ${slide.active ? 'Désactiver' : 'Activer'}
                    </button>
                    <button class="btn btn-delete" onclick="deleteSlide(${slide.id})">
                        <i class="fas fa-trash"></i>
                        Supprimer
                    </button>
                </div>
            </div>
        </div>
    `;
    
    return slideDiv;
}

function openAddSlideModal() {
    editingSlideId = null;
    const modal = document.getElementById('slideModal');
    const modalTitle = document.getElementById('modalTitle');
    const form = document.getElementById('slideForm');
    
    if (modalTitle) modalTitle.textContent = 'Ajouter un Slide';
    if (form) form.reset();
    
    // Définir l'ordre par défaut
    const orderInput = document.getElementById('slideOrder');
    if (orderInput) {
        orderInput.value = slideData.length + 1;
    }
    
    if (modal) {
        modal.style.display = 'block';
        document.body.style.overflow = 'hidden';
    }
}

function editSlide(slideId) {
    const slide = slideData.find(s => s.id === slideId);
    if (!slide) return;
    
    editingSlideId = slideId;
    const modal = document.getElementById('slideModal');
    const modalTitle = document.getElementById('modalTitle');
    const form = document.getElementById('slideForm');
    
    if (modalTitle) modalTitle.textContent = 'Modifier le Slide';
    
    // Remplir le formulaire avec les données du slide
    if (form) {
        document.getElementById('slideTitle').value = slide.title;
        document.getElementById('slideDescription').value = slide.description;
        document.getElementById('slideImage').value = slide.image;
        document.getElementById('slideButtonText').value = slide.buttonText || '';
        document.getElementById('slideButtonLink').value = slide.buttonLink || '';
        document.getElementById('slideOrder').value = slide.order;
        document.getElementById('slideActive').checked = slide.active;
        
        // Sélectionner la couleur de fond
        const backgroundSelect = document.getElementById('slideBackground');
        if (backgroundSelect) {
            for (let option of backgroundSelect.options) {
                if (option.value === slide.backgroundColor) {
                    option.selected = true;
                    break;
                }
            }
        }
    }
    
    if (modal) {
        modal.style.display = 'block';
        document.body.style.overflow = 'hidden';
    }
}

function handleSlideSubmit(e) {
    e.preventDefault();
    
    const formData = new FormData(e.target);
    const slideData = {
        title: formData.get('slideTitle'),
        description: formData.get('slideDescription'),
        image: formData.get('slideImage'),
        buttonText: formData.get('slideButtonText'),
        buttonLink: formData.get('slideButtonLink'),
        order: parseInt(formData.get('slideOrder')) || 1,
        active: formData.get('slideActive') === 'on',
        backgroundColor: formData.get('slideBackground')
    };
    
    // Validation
    if (!validateSlideForm(slideData)) {
        return;
    }
    
    if (editingSlideId) {
        // Modifier un slide existant
        updateSlideData(editingSlideId, slideData);
    } else {
        // Ajouter un nouveau slide
        addNewSlide(slideData);
    }
    
    closeSlideModal();
    loadSlides();
    updateStatistics();
    showSuccessMessage('Slide enregistré avec succès !');
}

function validateSlideForm(data) {
    let isValid = true;
    
    // Réinitialiser les erreurs
    clearFormErrors();
    
    if (!data.title.trim()) {
        showFieldError('slideTitle', 'Le titre est requis');
        isValid = false;
    }
    
    if (!data.description.trim()) {
        showFieldError('slideDescription', 'La description est requise');
        isValid = false;
    }
    
    if (!data.image.trim()) {
        showFieldError('slideImage', 'L\'URL de l\'image est requise');
        isValid = false;
    }
    
    if (data.buttonText && !data.buttonLink) {
        showFieldError('slideButtonLink', 'Le lien est requis si un texte de bouton est fourni');
        isValid = false;
    }
    
    return isValid;
}

function clearFormErrors() {
    const errorElements = document.querySelectorAll('.error-message');
    errorElements.forEach(el => {
        el.style.display = 'none';
        el.textContent = '';
    });
    
    const errorInputs = document.querySelectorAll('.form-group input.error, .form-group textarea.error');
    errorInputs.forEach(input => {
        input.classList.remove('error');
    });
}

function showFieldError(fieldId, message) {
    const field = document.getElementById(fieldId);
    const errorElement = document.getElementById(fieldId + 'Error');
    
    if (field) field.classList.add('error');
    if (errorElement) {
        errorElement.textContent = message;
        errorElement.style.display = 'block';
    }
}

function addNewSlide(data) {
    const newSlide = {
        id: Date.now(),
        ...data,
        createdAt: new Date().toISOString().split('T')[0],
        views: 0
    };
    
    slideData.push(newSlide);
    saveSlidesToStorage();
}

function updateSlideData(slideId, data) {
    const index = slideData.findIndex(s => s.id === slideId);
    if (index !== -1) {
        slideData[index] = { ...slideData[index], ...data };
        saveSlidesToStorage();
    }
}

function toggleSlide(slideId) {
    const slide = slideData.find(s => s.id === slideId);
    if (slide) {
        slide.active = !slide.active;
        saveSlidesToStorage();
        loadSlides();
        updateStatistics();
        showSuccessMessage(`Slide ${slide.active ? 'activé' : 'désactivé'} avec succès !`);
    }
}

function deleteSlide(slideId) {
    if (confirm('Êtes-vous sûr de vouloir supprimer ce slide ?')) {
        const index = slideData.findIndex(s => s.id === slideId);
        if (index !== -1) {
            slideData.splice(index, 1);
            saveSlidesToStorage();
            loadSlides();
            updateStatistics();
            showSuccessMessage('Slide supprimé avec succès !');
        }
    }
}

function closeSlideModal() {
    const modal = document.getElementById('slideModal');
    if (modal) {
        modal.style.display = 'none';
        document.body.style.overflow = 'auto';
    }
    editingSlideId = null;
    clearFormErrors();
}

function openPreviewModal() {
    const modal = document.getElementById('previewModal');
    const previewSlider = document.getElementById('previewSlider');
    
    if (previewSlider) {
        const activeSlides = slideData.filter(s => s.active).sort((a, b) => a.order - b.order);
        
        if (activeSlides.length === 0) {
            previewSlider.innerHTML = `
                <div class="preview-slide active">
                    <h3>Aucun slide actif</h3>
                    <p>Activez au moins un slide pour voir l'aperçu.</p>
                </div>
            `;
        } else {
            previewSlider.innerHTML = activeSlides.map((slide, index) => `
                <div class="preview-slide ${index === 0 ? 'active' : ''}" style="background: ${slide.backgroundColor}">
                    <h3>${slide.title}</h3>
                    <p>${slide.description}</p>
                    ${slide.buttonText && slide.buttonLink ? 
                        `<a href="${slide.buttonLink}" class="btn">${slide.buttonText}</a>` : 
                        ''
                    }
                </div>
            `).join('');
        }
    }
    
    if (modal) {
        modal.style.display = 'block';
        document.body.style.overflow = 'hidden';
    }
}

function closePreviewModal() {
    const modal = document.getElementById('previewModal');
    if (modal) {
        modal.style.display = 'none';
        document.body.style.overflow = 'auto';
    }
}

function exportSlidesData() {
    const dataStr = JSON.stringify(slideData, null, 2);
    const dataBlob = new Blob([dataStr], { type: 'application/json' });
    const url = URL.createObjectURL(dataBlob);
    
    const link = document.createElement('a');
    link.href = url;
    link.download = 'kadamona-slides-' + new Date().toISOString().split('T')[0] + '.json';
    link.click();
    
    URL.revokeObjectURL(url);
    showSuccessMessage('Données exportées avec succès !');
}

function updateStatistics() {
    const totalSlides = document.getElementById('totalSlides');
    const totalViews = document.getElementById('totalViews');
    const lastUpdate = document.getElementById('lastUpdate');
    
    const activeSlides = slideData.filter(s => s.active);
    const totalViewsCount = slideData.reduce((sum, slide) => sum + slide.views, 0);
    
    if (totalSlides) totalSlides.textContent = activeSlides.length;
    if (totalViews) totalViews.textContent = totalViewsCount.toLocaleString();
    if (lastUpdate) lastUpdate.textContent = new Date().toLocaleDateString('fr-FR');
}

function updateSlidesCount() {
    const slidesCount = document.getElementById('slidesCount');
    if (slidesCount) {
        slidesCount.textContent = `${slideData.length} slide(s)`;
    }
}

function saveSlidesToStorage() {
    localStorage.setItem('kadamona_slides', JSON.stringify(slideData));
}

function formatDate(dateString) {
    const date = new Date(dateString);
    return date.toLocaleDateString('fr-FR');
}

function showSuccessMessage(message) {
    // Créer une notification de succès
    const notification = document.createElement('div');
    notification.className = 'notification notification-success show';
    notification.innerHTML = `
        <i class="fas fa-check-circle"></i>
        <span>${message}</span>
    `;
    
    document.body.appendChild(notification);
    
    // Supprimer la notification après 3 secondes
    setTimeout(() => {
        notification.classList.remove('show');
        setTimeout(() => {
            if (notification.parentNode) {
                notification.parentNode.removeChild(notification);
            }
        }, 300);
    }, 3000);
}

function initializeSharedAI() {
    // Initialiser l'assistant IA partagé
    if (typeof initializeAI === 'function') {
        initializeAI();
    }
}

// Fermer les modals en cliquant à l'extérieur
window.addEventListener('click', function(e) {
    const slideModal = document.getElementById('slideModal');
    const previewModal = document.getElementById('previewModal');
    
    if (e.target === slideModal) {
        closeSlideModal();
    }
    
    if (e.target === previewModal) {
        closePreviewModal();
    }
});

// Fermer les modals avec la touche Escape
document.addEventListener('keydown', function(e) {
    if (e.key === 'Escape') {
        closeSlideModal();
        closePreviewModal();
    }
});

// Exporter les fonctions pour l'utilisation globale
window.editSlide = editSlide;
window.toggleSlide = toggleSlide;
window.deleteSlide = deleteSlide;
window.closeSlideModal = closeSlideModal;
window.closePreviewModal = closePreviewModal;
