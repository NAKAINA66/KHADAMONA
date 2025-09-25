// Gestion de la page de contact
document.addEventListener('DOMContentLoaded', function() {
    initializeContactForm();
    initializeFAQ();
    initializeSharedAI();
    initializeFormValidation();
    initializeCharCounter();
});

// Initialisation du formulaire de contact
function initializeContactForm() {
    const form = document.getElementById('contactForm');
    if (form) {
        form.addEventListener('submit', handleContactSubmit);
        form.addEventListener('reset', handleFormReset);
    }
}

// Gestion de la soumission du formulaire
function handleContactSubmit(e) {
    e.preventDefault();
    
    // Validation du formulaire
    if (!validateContactForm()) {
        return;
    }
    
    // Validation du reCAPTCHA
    if (!validateRecaptcha()) {
        showError('Veuillez valider le reCAPTCHA pour continuer.');
        return;
    }
    
    // Récupération des données du formulaire
    const formData = new FormData(e.target);
    const contactData = {
        fullName: formData.get('fullName'),
        email: formData.get('email'),
        subject: formData.get('subject'),
        message: formData.get('message'),
        phone: formData.get('phone') || '',
        userType: formData.get('userType') || 'visitor',
        timestamp: new Date().toISOString(),
        status: 'new'
    };
    
    // Simulation de l'envoi
    showLoadingState(true);
    
    setTimeout(() => {
        // Simulation d'un délai d'envoi
        showLoadingState(false);
        
        // Sauvegarde dans le localStorage pour simulation
        saveContactMessage(contactData);
        
        // Affichage du message de succès
        showSuccessMessage();
        
        // Réinitialisation du formulaire
        e.target.reset();
        resetFormValidation();
        
        // Redirection optionnelle après 3 secondes
        setTimeout(() => {
            if (confirm('Voulez-vous retourner à la page d\'accueil ?')) {
                window.location.href = 'index.html';
            }
        }, 3000);
        
    }, 2000);
}

// Validation du formulaire de contact
function validateContactForm() {
    let isValid = true;
    
    // Validation du nom complet
    const fullName = document.getElementById('fullName');
    if (!fullName.value.trim()) {
        showFieldError('fullName', 'Le nom complet est obligatoire');
        isValid = false;
    } else if (fullName.value.trim().length < 2) {
        showFieldError('fullName', 'Le nom doit contenir au moins 2 caractères');
        isValid = false;
    } else {
        clearFieldError('fullName');
    }
    
    // Validation de l'email
    const email = document.getElementById('email');
    if (!email.value.trim()) {
        showFieldError('email', 'L\'adresse email est obligatoire');
        isValid = false;
    } else if (!isValidEmail(email.value)) {
        showFieldError('email', 'Veuillez saisir une adresse email valide');
        isValid = false;
    } else {
        clearFieldError('email');
    }
    
    // Validation du sujet
    const subject = document.getElementById('subject');
    if (!subject.value) {
        showFieldError('subject', 'Veuillez sélectionner un sujet');
        isValid = false;
    } else {
        clearFieldError('subject');
    }
    
    // Validation du message
    const message = document.getElementById('message');
    if (!message.value.trim()) {
        showFieldError('message', 'Le message est obligatoire');
        isValid = false;
    } else if (message.value.trim().length < 10) {
        showFieldError('message', 'Le message doit contenir au moins 10 caractères');
        isValid = false;
    } else if (message.value.trim().length > 1000) {
        showFieldError('message', 'Le message ne peut pas dépasser 1000 caractères');
        isValid = false;
    } else {
        clearFieldError('message');
    }
    
    // Validation du téléphone (optionnel)
    const phone = document.getElementById('phone');
    if (phone.value.trim() && !isValidPhone(phone.value)) {
        showFieldError('phone', 'Veuillez saisir un numéro de téléphone valide');
        isValid = false;
    } else {
        clearFieldError('phone');
    }
    
    return isValid;
}

// Validation du reCAPTCHA
function validateRecaptcha() {
    const response = grecaptcha.getResponse();
    return response.length > 0;
}

// Affichage des erreurs de champ
function showFieldError(fieldId, message) {
    const field = document.getElementById(fieldId);
    const errorElement = document.getElementById(fieldId + 'Error');
    
    if (field && errorElement) {
        field.classList.add('error');
        field.classList.remove('success');
        errorElement.textContent = message;
        errorElement.style.display = 'block';
    }
}

// Effacement des erreurs de champ
function clearFieldError(fieldId) {
    const field = document.getElementById(fieldId);
    const errorElement = document.getElementById(fieldId + 'Error');
    
    if (field && errorElement) {
        field.classList.remove('error');
        field.classList.add('success');
        errorElement.textContent = '';
        errorElement.style.display = 'none';
    }
}

// Réinitialisation de la validation du formulaire
function resetFormValidation() {
    const fields = ['fullName', 'email', 'subject', 'message', 'phone'];
    fields.forEach(fieldId => {
        const field = document.getElementById(fieldId);
        const errorElement = document.getElementById(fieldId + 'Error');
        
        if (field && errorElement) {
            field.classList.remove('error', 'success');
            errorElement.textContent = '';
            errorElement.style.display = 'none';
        }
    });
    
    // Réinitialisation du reCAPTCHA
    if (typeof grecaptcha !== 'undefined') {
        grecaptcha.reset();
    }
}

// Affichage de l'état de chargement
function showLoadingState(show) {
    const submitBtn = document.getElementById('submitBtn');
    const btnText = submitBtn.querySelector('.btn-text');
    const btnLoading = submitBtn.querySelector('.btn-loading');
    
    if (show) {
        submitBtn.disabled = true;
        btnText.style.display = 'none';
        btnLoading.style.display = 'flex';
    } else {
        submitBtn.disabled = false;
        btnText.style.display = 'inline';
        btnLoading.style.display = 'none';
    }
}

// Affichage du message de succès
function showSuccessMessage() {
    const formCard = document.querySelector('.form-card');
    const successMessage = document.createElement('div');
    successMessage.className = 'success-message';
    successMessage.innerHTML = `
        <i class="fas fa-check-circle"></i>
        Votre message a été envoyé avec succès ! Nous vous répondrons dans les plus brefs délais.
    `;
    
    formCard.insertBefore(successMessage, formCard.firstChild);
    
    // Suppression du message après 5 secondes
    setTimeout(() => {
        if (successMessage.parentNode) {
            successMessage.remove();
        }
    }, 5000);
}

// Sauvegarde du message de contact (simulation)
function saveContactMessage(contactData) {
    let contactMessages = JSON.parse(localStorage.getItem('contactMessages') || '[]');
    contactMessages.push({
        ...contactData,
        id: Date.now().toString()
    });
    localStorage.setItem('contactMessages', JSON.stringify(contactMessages));
}

// Gestion de la réinitialisation du formulaire
function handleFormReset() {
    resetFormValidation();
    updateCharCounter(0);
}

// Initialisation de la validation en temps réel
function initializeFormValidation() {
    const fields = ['fullName', 'email', 'subject', 'message', 'phone'];
    
    fields.forEach(fieldId => {
        const field = document.getElementById(fieldId);
        if (field) {
            field.addEventListener('blur', () => validateField(fieldId));
            field.addEventListener('input', () => {
                if (field.classList.contains('error')) {
                    validateField(fieldId);
                }
            });
        }
    });
}

// Validation d'un champ individuel
function validateField(fieldId) {
    const field = document.getElementById(fieldId);
    const value = field.value.trim();
    
    switch (fieldId) {
        case 'fullName':
            if (!value) {
                showFieldError(fieldId, 'Le nom complet est obligatoire');
            } else if (value.length < 2) {
                showFieldError(fieldId, 'Le nom doit contenir au moins 2 caractères');
            } else {
                clearFieldError(fieldId);
            }
            break;
            
        case 'email':
            if (!value) {
                showFieldError(fieldId, 'L\'adresse email est obligatoire');
            } else if (!isValidEmail(value)) {
                showFieldError(fieldId, 'Veuillez saisir une adresse email valide');
            } else {
                clearFieldError(fieldId);
            }
            break;
            
        case 'subject':
            if (!value) {
                showFieldError(fieldId, 'Veuillez sélectionner un sujet');
            } else {
                clearFieldError(fieldId);
            }
            break;
            
        case 'message':
            if (!value) {
                showFieldError(fieldId, 'Le message est obligatoire');
            } else if (value.length < 10) {
                showFieldError(fieldId, 'Le message doit contenir au moins 10 caractères');
            } else if (value.length > 1000) {
                showFieldError(fieldId, 'Le message ne peut pas dépasser 1000 caractères');
            } else {
                clearFieldError(fieldId);
            }
            break;
            
        case 'phone':
            if (value && !isValidPhone(value)) {
                showFieldError(fieldId, 'Veuillez saisir un numéro de téléphone valide');
            } else {
                clearFieldError(fieldId);
            }
            break;
    }
}

// Initialisation du compteur de caractères
function initializeCharCounter() {
    const messageField = document.getElementById('message');
    const charCount = document.getElementById('charCount');
    
    if (messageField && charCount) {
        messageField.addEventListener('input', function() {
            const length = this.value.length;
            updateCharCounter(length);
        });
    }
}

// Mise à jour du compteur de caractères
function updateCharCounter(count) {
    const charCount = document.getElementById('charCount');
    if (charCount) {
        charCount.textContent = count;
        
        if (count > 900) {
            charCount.style.color = '#e74c3c';
        } else if (count > 800) {
            charCount.style.color = '#f39c12';
        } else {
            charCount.style.color = '#95a5a6';
        }
    }
}

// Initialisation de la FAQ
function initializeFAQ() {
    const faqQuestions = document.querySelectorAll('.faq-question');
    
    faqQuestions.forEach(question => {
        question.addEventListener('click', function() {
            const faqItem = this.parentElement;
            const isActive = faqItem.classList.contains('active');
            
            // Fermer tous les autres éléments
            document.querySelectorAll('.faq-item').forEach(item => {
                item.classList.remove('active');
            });
            
            // Ouvrir l'élément cliqué s'il n'était pas déjà ouvert
            if (!isActive) {
                faqItem.classList.add('active');
            }
        });
    });
}

// Initialisation de l'assistant IA partagé
function initializeSharedAI() {
    const aiHeader = document.querySelector('.ai-header-shared');
    const aiContent = document.querySelector('.ai-content-shared');
    const aiToggleIcon = document.getElementById('aiToggleIcon');
    
    if (aiHeader && aiContent && aiToggleIcon) {
        // L'assistant est ouvert par défaut sur la page de contact
        aiContent.style.display = 'block';
        aiToggleIcon.classList.remove('fa-chevron-down');
        aiToggleIcon.classList.add('fa-chevron-up');
    }
}

// Fonctions utilitaires
function isValidEmail(email) {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
}

function isValidPhone(phone) {
    // Validation pour les numéros tchadiens
    const phoneRegex = /^(\+235|235)?[0-9]{8}$/;
    return phoneRegex.test(phone.replace(/\s/g, ''));
}

function showError(message) {
    // Création d'une notification d'erreur
    const notification = document.createElement('div');
    notification.className = 'notification error';
    notification.innerHTML = `
        <i class="fas fa-exclamation-circle"></i>
        <span>${message}</span>
    `;
    
    document.body.appendChild(notification);
    
    // Suppression automatique après 5 secondes
    setTimeout(() => {
        if (notification.parentNode) {
            notification.remove();
        }
    }, 5000);
}

// Styles pour les notifications
const notificationStyles = `
    .notification {
        position: fixed;
        top: 20px;
        right: 20px;
        padding: 1rem 1.5rem;
        border-radius: 10px;
        color: white;
        font-weight: 500;
        z-index: 10000;
        display: flex;
        align-items: center;
        gap: 0.5rem;
        animation: slideInRight 0.3s ease-out;
    }
    
    .notification.error {
        background: linear-gradient(45deg, #e74c3c, #c0392b);
    }
    
    .notification.success {
        background: linear-gradient(45deg, #27ae60, #2ecc71);
    }
    
    @keyframes slideInRight {
        from {
            transform: translateX(100%);
            opacity: 0;
        }
        to {
            transform: translateX(0);
            opacity: 1;
        }
    }
`;

// Ajout des styles de notification
const styleSheet = document.createElement('style');
styleSheet.textContent = notificationStyles;
document.head.appendChild(styleSheet);

// Export des fonctions pour utilisation globale
window.Contact = {
    handleContactSubmit,
    validateContactForm,
    validateRecaptcha,
    showFieldError,
    clearFieldError,
    resetFormValidation,
    showLoadingState,
    showSuccessMessage,
    saveContactMessage,
    handleFormReset,
    validateField,
    updateCharCounter,
    initializeFAQ,
    showError
};
