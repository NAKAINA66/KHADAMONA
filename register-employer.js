// Gestion de l'inscription des employeurs
document.addEventListener('DOMContentLoaded', function() {
    initializeEmployerRegistration();
    initializeFileUploads();
    initializeFormValidation();
    initializePasswordStrength();
});

// Initialisation de l'inscription employeur
function initializeEmployerRegistration() {
    const form = document.getElementById('employerRegistrationForm');
    if (form) {
        form.addEventListener('submit', handleEmployerRegistration);
    }
}

// Gestion de la soumission du formulaire employeur
function handleEmployerRegistration(e) {
    e.preventDefault();
    
    const formData = new FormData(e.target);
    const data = Object.fromEntries(formData.entries());
    
    // Validation du formulaire
    const validation = validateEmployerForm(data);
    if (!validation.isValid) {
        showError(validation.message);
        return;
    }
    
    // Validation des fichiers
    const fileValidation = validateEmployerFiles();
    if (!fileValidation.isValid) {
        showError(fileValidation.message);
        return;
    }
    
    // Simulation de l'enregistrement
    const submitBtn = e.target.querySelector('.auth-btn');
    submitBtn.classList.add('loading');
    submitBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Création du compte...';
    
    setTimeout(() => {
        // Simulation de succès
        showSuccess('Compte employeur créé avec succès ! Redirection vers le dashboard...');
        
        // Stockage temporaire des données (simulation)
        const employerData = {
            ...data,
            type: 'employer',
            createdAt: new Date().toISOString(),
            status: 'pending_verification'
        };
        
        sessionStorage.setItem('currentEmployer', JSON.stringify(employerData));
        
        // Redirection vers le dashboard employeur
        setTimeout(() => {
            window.location.href = 'employer-dashboard.html';
        }, 2000);
        
    }, 3000);
}

// Validation du formulaire employeur
function validateEmployerForm(data) {
    // Informations de l'entreprise
    if (!data.companyName || data.companyName.trim().length < 2) {
        return { isValid: false, message: 'Le nom de l\'entreprise doit contenir au moins 2 caractères' };
    }
    
    if (!data.companyType) {
        return { isValid: false, message: 'Veuillez sélectionner le type d\'entreprise' };
    }
    
    if (!data.registrationNumber || data.registrationNumber.trim().length < 3) {
        return { isValid: false, message: 'Le numéro d\'enregistrement doit contenir au moins 3 caractères' };
    }
    
    if (!data.sector) {
        return { isValid: false, message: 'Veuillez sélectionner le secteur d\'activité' };
    }
    
    // Localisation
    if (!data.province) {
        return { isValid: false, message: 'Veuillez sélectionner la province' };
    }
    
    if (!data.prefecture) {
        return { isValid: false, message: 'Veuillez sélectionner la préfecture' };
    }
    
    if (!data.address || data.address.trim().length < 10) {
        return { isValid: false, message: 'L\'adresse doit contenir au moins 10 caractères' };
    }
    
    // Contact
    if (!data.contactName || data.contactName.trim().length < 2) {
        return { isValid: false, message: 'Le nom du contact doit contenir au moins 2 caractères' };
    }
    
    if (!data.contactPosition || data.contactPosition.trim().length < 2) {
        return { isValid: false, message: 'Le poste du contact doit contenir au moins 2 caractères' };
    }
    
    if (!data.email || !isValidEmail(data.email)) {
        return { isValid: false, message: 'Veuillez saisir une adresse email valide' };
    }
    
    if (!data.phone || !isValidPhone(data.phone)) {
        return { isValid: false, message: 'Veuillez saisir un numéro de téléphone valide' };
    }
    
    // Site web (optionnel mais validation si fourni)
    if (data.website && !isValidUrl(data.website)) {
        return { isValid: false, message: 'Veuillez saisir une URL valide pour le site web' };
    }
    
    // Sécurité
    if (!data.password || data.password.length < 8) {
        return { isValid: false, message: 'Le mot de passe doit contenir au moins 8 caractères' };
    }
    
    if (data.password !== data.confirmPassword) {
        return { isValid: false, message: 'Les mots de passe ne correspondent pas' };
    }
    
    const passwordStrength = calculatePasswordStrength(data.password);
    if (passwordStrength.score < 3) {
        return { isValid: false, message: 'Le mot de passe est trop faible. Utilisez des lettres, chiffres et caractères spéciaux' };
    }
    
    // Conditions
    if (!data.terms) {
        return { isValid: false, message: 'Vous devez accepter les conditions d\'utilisation' };
    }
    
    if (!data.privacy) {
        return { isValid: false, message: 'Vous devez accepter la politique de confidentialité' };
    }
    
    return { isValid: true, message: 'Formulaire valide' };
}

// Validation des fichiers employeur
function validateEmployerFiles() {
    const registrationDoc = document.getElementById('registrationDocument');
    const taxDoc = document.getElementById('taxDocument');
    const logo = document.getElementById('logo');
    const otherDocs = document.getElementById('otherDocuments');
    
    // Certificat d'enregistrement (obligatoire)
    if (!registrationDoc.files[0]) {
        return { isValid: false, message: 'Le certificat d\'enregistrement est obligatoire' };
    }
    
    const registrationFile = registrationDoc.files[0];
    if (!isValidFileType(registrationFile, ['pdf', 'jpg', 'jpeg', 'png'])) {
        return { isValid: false, message: 'Le certificat d\'enregistrement doit être au format PDF, JPG ou PNG' };
    }
    
    if (registrationFile.size > 5 * 1024 * 1024) { // 5MB
        return { isValid: false, message: 'Le certificat d\'enregistrement ne doit pas dépasser 5MB' };
    }
    
    // Attestation fiscale (optionnelle mais validation si fournie)
    if (taxDoc.files[0]) {
        const taxFile = taxDoc.files[0];
        if (!isValidFileType(taxFile, ['pdf', 'jpg', 'jpeg', 'png'])) {
            return { isValid: false, message: 'L\'attestation fiscale doit être au format PDF, JPG ou PNG' };
        }
        
        if (taxFile.size > 5 * 1024 * 1024) {
            return { isValid: false, message: 'L\'attestation fiscale ne doit pas dépasser 5MB' };
        }
    }
    
    // Logo (optionnel mais validation si fourni)
    if (logo.files[0]) {
        const logoFile = logo.files[0];
        if (!isValidFileType(logoFile, ['jpg', 'jpeg', 'png', 'gif'])) {
            return { isValid: false, message: 'Le logo doit être au format JPG, PNG ou GIF' };
        }
        
        if (logoFile.size > 2 * 1024 * 1024) { // 2MB
            return { isValid: false, message: 'Le logo ne doit pas dépasser 2MB' };
        }
    }
    
    // Autres documents (optionnels mais validation si fournis)
    if (otherDocs.files.length > 0) {
        for (let i = 0; i < otherDocs.files.length; i++) {
            const file = otherDocs.files[i];
            if (!isValidFileType(file, ['pdf', 'jpg', 'jpeg', 'png'])) {
                return { isValid: false, message: `Le document "${file.name}" doit être au format PDF, JPG ou PNG` };
            }
            
            if (file.size > 5 * 1024 * 1024) {
                return { isValid: false, message: `Le document "${file.name}" ne doit pas dépasser 5MB` };
            }
        }
    }
    
    return { isValid: true, message: 'Fichiers valides' };
}

// Validation d'URL
function isValidUrl(string) {
    try {
        new URL(string);
        return true;
    } catch (_) {
        return false;
    }
}

// Initialisation de la validation des champs
function initializeFormValidation() {
    const inputs = document.querySelectorAll('.auth-form input, .auth-form select, .auth-form textarea');
    
    inputs.forEach(input => {
        input.addEventListener('blur', () => validateField(input));
        input.addEventListener('input', () => clearFieldError(input));
    });
}

// Validation d'un champ spécifique
function validateField(field) {
    const value = field.value.trim();
    const fieldName = field.name;
    
    // Validation selon le type de champ
    switch (fieldName) {
        case 'companyName':
            if (!value || value.length < 2) {
                showFieldError(field, 'Le nom de l\'entreprise doit contenir au moins 2 caractères');
                return false;
            }
            break;
            
        case 'registrationNumber':
            if (!value || value.length < 3) {
                showFieldError(field, 'Le numéro d\'enregistrement doit contenir au moins 3 caractères');
                return false;
            }
            break;
            
        case 'contactName':
            if (!value || value.length < 2) {
                showFieldError(field, 'Le nom du contact doit contenir au moins 2 caractères');
                return false;
            }
            break;
            
        case 'contactPosition':
            if (!value || value.length < 2) {
                showFieldError(field, 'Le poste du contact doit contenir au moins 2 caractères');
                return false;
            }
            break;
            
        case 'email':
            if (!value || !isValidEmail(value)) {
                showFieldError(field, 'Veuillez saisir une adresse email valide');
                return false;
            }
            break;
            
        case 'phone':
            if (!value || !isValidPhone(value)) {
                showFieldError(field, 'Veuillez saisir un numéro de téléphone valide');
                return false;
            }
            break;
            
        case 'website':
            if (value && !isValidUrl(value)) {
                showFieldError(field, 'Veuillez saisir une URL valide');
                return false;
            }
            break;
            
        case 'address':
            if (!value || value.length < 10) {
                showFieldError(field, 'L\'adresse doit contenir au moins 10 caractères');
                return false;
            }
            break;
            
        case 'password':
            if (!value || value.length < 8) {
                showFieldError(field, 'Le mot de passe doit contenir au moins 8 caractères');
                return false;
            }
            break;
            
        case 'confirmPassword':
            const password = document.getElementById('password').value;
            if (!value || value !== password) {
                showFieldError(field, 'Les mots de passe ne correspondent pas');
                return false;
            }
            break;
    }
    
    clearFieldError(field);
    return true;
}

// Affichage d'erreur pour un champ
function showFieldError(field, message) {
    field.classList.add('error');
    
    // Supprimer l'ancien message d'erreur s'il existe
    const existingError = field.parentNode.querySelector('.field-error');
    if (existingError) {
        existingError.remove();
    }
    
    // Créer le nouveau message d'erreur
    const errorElement = document.createElement('div');
    errorElement.className = 'field-error';
    errorElement.textContent = message;
    field.parentNode.appendChild(errorElement);
}

// Suppression de l'erreur d'un champ
function clearFieldError(field) {
    field.classList.remove('error');
    const errorElement = field.parentNode.querySelector('.field-error');
    if (errorElement) {
        errorElement.remove();
    }
}

// Initialisation de la force du mot de passe
function initializePasswordStrength() {
    const passwordInput = document.getElementById('password');
    if (passwordInput) {
        passwordInput.addEventListener('input', () => {
            updatePasswordStrengthIndicator(passwordInput.value);
        });
    }
}

// Mise à jour de l'indicateur de force du mot de passe
function updatePasswordStrengthIndicator(password) {
    const strengthFill = document.getElementById('strengthFill');
    const strengthText = document.getElementById('strengthText');
    
    if (!strengthFill || !strengthText) return;
    
    const strength = calculatePasswordStrength(password);
    
    // Mise à jour de la barre
    strengthFill.style.width = `${(strength.score / 5) * 100}%`;
    strengthFill.className = `strength-fill ${strength.level}`;
    
    // Mise à jour du texte
    strengthText.textContent = strength.message;
    strengthText.className = `strength-text ${strength.level}`;
}

// Initialisation des uploads de fichiers
function initializeFileUploads() {
    const fileInputs = document.querySelectorAll('input[type="file"]');
    
    fileInputs.forEach(input => {
        input.addEventListener('change', (e) => handleFileUpload(e.target));
    });
}

// Gestion de l'upload de fichiers
function handleFileUpload(input) {
    const file = input.files[0];
    const label = input.parentNode.querySelector('.file-label span');
    
    if (file) {
        // Validation de la taille
        const maxSize = getMaxFileSize(input.id);
        if (file.size > maxSize) {
            showError(`Le fichier "${file.name}" est trop volumineux (max ${formatFileSize(maxSize)})`);
            resetFileLabel(input);
            return;
        }
        
        // Validation du type
        const allowedTypes = getAllowedFileTypes(input.id);
        if (!isValidFileType(file, allowedTypes)) {
            showError(`Le fichier "${file.name}" n'est pas dans un format autorisé`);
            resetFileLabel(input);
            return;
        }
        
        // Mise à jour du label
        label.textContent = file.name;
        input.parentNode.classList.add('has-file');
        
        showSuccess(`Fichier "${file.name}" sélectionné avec succès`);
    } else {
        resetFileLabel(input);
    }
}

// Obtention de la taille maximale de fichier
function getMaxFileSize(inputId) {
    switch (inputId) {
        case 'logo':
            return 2 * 1024 * 1024; // 2MB
        default:
            return 5 * 1024 * 1024; // 5MB
    }
}

// Obtention des types de fichiers autorisés
function getAllowedFileTypes(inputId) {
    switch (inputId) {
        case 'logo':
            return ['jpg', 'jpeg', 'png', 'gif'];
        default:
            return ['pdf', 'jpg', 'jpeg', 'png'];
    }
}

// Réinitialisation du label de fichier
function resetFileLabel(input) {
    const label = input.parentNode.querySelector('.file-label span');
    label.textContent = 'Choisir un fichier';
    input.parentNode.classList.remove('has-file');
}

// Fonction pour basculer la visibilité du mot de passe
function togglePassword(fieldId) {
    const field = document.getElementById(fieldId);
    const toggleBtn = field.parentNode.querySelector('.password-toggle i');
    
    if (field.type === 'password') {
        field.type = 'text';
        toggleBtn.className = 'fas fa-eye-slash';
    } else {
        field.type = 'password';
        toggleBtn.className = 'fas fa-eye';
    }
}

// Export des fonctions pour utilisation dans d'autres fichiers
window.RegisterEmployer = {
    validateEmployerForm,
    validateEmployerFiles,
    isValidUrl,
    handleEmployerRegistration,
    handleFileUpload,
    updatePasswordStrengthIndicator,
    togglePassword
};
