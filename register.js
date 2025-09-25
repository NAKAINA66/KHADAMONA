// Gestion de l'inscription des candidats
document.addEventListener('DOMContentLoaded', function() {
    initializeRegistration();
    initializeFileUploads();
    initializeFormValidation();
    initializePasswordStrength();
});

// Initialisation de l'inscription
function initializeRegistration() {
    const candidateForm = document.getElementById('candidateForm');
    if (candidateForm) {
        candidateForm.addEventListener('submit', handleCandidateRegistration);
    }
}

// Gestion de l'inscription candidat
function handleCandidateRegistration(e) {
    e.preventDefault();
    
    const formData = new FormData(e.target);
    const candidateData = {
        firstName: formData.get('firstName'),
        lastName: formData.get('lastName'),
        email: formData.get('email'),
        phone: formData.get('phone'),
        dateOfBirth: formData.get('dateOfBirth'),
        gender: formData.get('gender'),
        province: formData.get('province'),
        prefecture: formData.get('prefecture'),
        subPrefecture: formData.get('subPrefecture'),
        address: formData.get('address'),
        education: formData.get('education'),
        experience: formData.get('experience'),
        skills: formData.get('skills'),
        password: formData.get('password'),
        confirmPassword: formData.get('confirmPassword'),
        terms: formData.get('terms'),
        newsletter: formData.get('newsletter')
    };

    // Validation du formulaire
    const errors = validateCandidateForm(candidateData);
    if (errors.length > 0) {
        errors.forEach(error => showError(error));
        return;
    }

    // Validation des fichiers
    const fileErrors = validateFiles();
    if (fileErrors.length > 0) {
        fileErrors.forEach(error => showError(error));
        return;
    }

    // Simulation de l'inscription
    const submitBtn = e.target.querySelector('.auth-btn');
    submitBtn.classList.add('loading');
    submitBtn.disabled = true;
    submitBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Création du compte...';

    // Simuler une requête API
    setTimeout(() => {
        // Simulation de succès
        showSuccess('Compte créé avec succès ! Redirection vers le paiement...');
        
        // Stocker les données temporairement
        sessionStorage.setItem('candidate_data', JSON.stringify(candidateData));
        
        // Redirection vers le paiement
        setTimeout(() => {
            window.location.href = 'payment.html';
        }, 2000);
    }, 3000);
}

// Validation du formulaire candidat
function validateCandidateForm(data) {
    const errors = [];

    // Validation des informations personnelles
    if (!data.firstName || data.firstName.trim().length < 2) {
        errors.push('Le prénom doit contenir au moins 2 caractères');
    }

    if (!data.lastName || data.lastName.trim().length < 2) {
        errors.push('Le nom doit contenir au moins 2 caractères');
    }

    if (!data.email || !isValidEmail(data.email)) {
        errors.push('Email invalide');
    }

    if (!data.phone || !isValidPhone(data.phone)) {
        errors.push('Numéro de téléphone invalide');
    }

    if (!data.dateOfBirth) {
        errors.push('Date de naissance requise');
    } else {
        const age = calculateAge(data.dateOfBirth);
        if (age < 18) {
            errors.push('Vous devez avoir au moins 18 ans');
        }
    }

    if (!data.gender) {
        errors.push('Veuillez sélectionner votre genre');
    }

    // Validation de la localisation
    if (!data.province) {
        errors.push('Veuillez sélectionner une province');
    }

    if (!data.prefecture) {
        errors.push('Veuillez sélectionner une préfecture');
    }

    if (!data.subPrefecture) {
        errors.push('Veuillez sélectionner une sous-préfecture');
    }

    // Validation des informations professionnelles
    if (!data.education) {
        errors.push('Veuillez sélectionner votre niveau d\'éducation');
    }

    // Validation de la sécurité
    if (!data.password || data.password.length < 6) {
        errors.push('Le mot de passe doit contenir au moins 6 caractères');
    }

    if (data.password !== data.confirmPassword) {
        errors.push('Les mots de passe ne correspondent pas');
    }

    if (!data.terms) {
        errors.push('Vous devez accepter les conditions générales');
    }

    return errors;
}

// Validation des fichiers
function validateFiles() {
    const errors = [];
    const cvFile = document.getElementById('cv').files[0];
    const photoFile = document.getElementById('photo').files[0];
    const identityDocFile = document.getElementById('identityDoc').files[0];

    // Validation CV
    if (!cvFile) {
        errors.push('Le CV est obligatoire');
    } else {
        if (cvFile.size > 5 * 1024 * 1024) { // 5MB
            errors.push('Le CV ne doit pas dépasser 5MB');
        }
        if (!cvFile.type.includes('pdf')) {
            errors.push('Le CV doit être au format PDF');
        }
    }

    // Validation photo (optionnelle)
    if (photoFile) {
        if (photoFile.size > 2 * 1024 * 1024) { // 2MB
            errors.push('La photo ne doit pas dépasser 2MB');
        }
        if (!photoFile.type.includes('image')) {
            errors.push('La photo doit être une image');
        }
    }

    // Validation document d'identité
    if (!identityDocFile) {
        errors.push('Le document d\'identité est obligatoire');
    } else {
        if (identityDocFile.size > 5 * 1024 * 1024) { // 5MB
            errors.push('Le document d\'identité ne doit pas dépasser 5MB');
        }
        if (!identityDocFile.type.includes('pdf') && !identityDocFile.type.includes('image')) {
            errors.push('Le document d\'identité doit être au format PDF ou image');
        }
    }

    return errors;
}

// Validation d'email
function isValidEmail(email) {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
}

// Validation de téléphone
function isValidPhone(phone) {
    const phoneRegex = /^(\+235|235)?[0-9]{8}$/;
    return phoneRegex.test(phone);
}

// Calcul de l'âge
function calculateAge(dateOfBirth) {
    const today = new Date();
    const birthDate = new Date(dateOfBirth);
    let age = today.getFullYear() - birthDate.getFullYear();
    const monthDiff = today.getMonth() - birthDate.getMonth();
    
    if (monthDiff < 0 || (monthDiff === 0 && today.getDate() < birthDate.getDate())) {
        age--;
    }
    
    return age;
}

// Initialisation des uploads de fichiers
function initializeFileUploads() {
    const fileInputs = document.querySelectorAll('input[type="file"]');
    
    fileInputs.forEach(input => {
        input.addEventListener('change', handleFileUpload);
    });
}

// Gestion de l'upload de fichiers
function handleFileUpload(e) {
    const file = e.target.files[0];
    const fileUpload = e.target.closest('.file-upload');
    const fileLabel = fileUpload.querySelector('.file-label');
    
    if (file) {
        // Vérifier la taille du fichier
        const maxSize = getMaxFileSize(e.target.id);
        if (file.size > maxSize) {
            showError(`Le fichier est trop volumineux. Taille maximale: ${formatFileSize(maxSize)}`);
            e.target.value = '';
            return;
        }

        // Vérifier le type de fichier
        if (!isValidFileType(e.target.id, file.type)) {
            showError('Type de fichier non autorisé');
            e.target.value = '';
            return;
        }

        // Mettre à jour l'interface
        fileUpload.classList.add('has-file');
        fileLabel.innerHTML = `
            <i class="fas fa-check"></i>
            <span>${file.name}</span>
        `;
        
        showSuccess(`Fichier "${file.name}" sélectionné avec succès`);
    } else {
        fileUpload.classList.remove('has-file');
        resetFileLabel(fileLabel, e.target.id);
    }
}

// Obtenir la taille maximale de fichier
function getMaxFileSize(inputId) {
    const sizes = {
        'cv': 5 * 1024 * 1024, // 5MB
        'photo': 2 * 1024 * 1024, // 2MB
        'identityDoc': 5 * 1024 * 1024 // 5MB
    };
    return sizes[inputId] || 5 * 1024 * 1024;
}

// Valider le type de fichier
function isValidFileType(inputId, fileType) {
    const allowedTypes = {
        'cv': ['application/pdf'],
        'photo': ['image/jpeg', 'image/jpg', 'image/png'],
        'identityDoc': ['application/pdf', 'image/jpeg', 'image/jpg', 'image/png']
    };
    
    return allowedTypes[inputId] ? allowedTypes[inputId].includes(fileType) : true;
}

// Formater la taille de fichier
function formatFileSize(bytes) {
    if (bytes === 0) return '0 Bytes';
    const k = 1024;
    const sizes = ['Bytes', 'KB', 'MB', 'GB'];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i];
}

// Réinitialiser le label de fichier
function resetFileLabel(fileLabel, inputId) {
    const icons = {
        'cv': 'fas fa-upload',
        'photo': 'fas fa-camera',
        'identityDoc': 'fas fa-id-card'
    };
    
    const texts = {
        'cv': 'Choisir un fichier',
        'photo': 'Choisir une photo',
        'identityDoc': 'Choisir un document'
    };
    
    fileLabel.innerHTML = `
        <i class="${icons[inputId] || 'fas fa-upload'}"></i>
        <span>${texts[inputId] || 'Choisir un fichier'}</span>
    `;
}

// Initialisation de la validation des formulaires
function initializeFormValidation() {
    const inputs = document.querySelectorAll('.input-group input, .input-group select');
    
    inputs.forEach(input => {
        input.addEventListener('blur', validateField);
        input.addEventListener('input', clearFieldError);
    });
}

// Validation d'un champ
function validateField(e) {
    const input = e.target;
    const inputGroup = input.closest('.input-group');
    const value = input.value.trim();
    
    // Supprimer les classes d'erreur précédentes
    inputGroup.classList.remove('error', 'success');
    
    // Validation selon le type de champ
    let isValid = true;
    
    switch (input.type) {
        case 'email':
            isValid = value === '' || isValidEmail(value);
            break;
        case 'tel':
            isValid = value === '' || isValidPhone(value);
            break;
        case 'date':
            if (value !== '') {
                const age = calculateAge(value);
                isValid = age >= 18;
            }
            break;
        default:
            if (input.required) {
                isValid = value !== '';
            }
    }
    
    // Appliquer les classes CSS
    if (value !== '') {
        if (isValid) {
            inputGroup.classList.add('success');
        } else {
            inputGroup.classList.add('error');
        }
    }
}

// Effacer les erreurs de champ
function clearFieldError(e) {
    const input = e.target;
    const inputGroup = input.closest('.input-group');
    inputGroup.classList.remove('error', 'success');
}

// Initialisation de la force du mot de passe
function initializePasswordStrength() {
    const passwordInput = document.getElementById('password');
    if (passwordInput) {
        passwordInput.addEventListener('input', checkPasswordStrength);
    }
}

// Vérifier la force du mot de passe
function checkPasswordStrength(e) {
    const password = e.target.value;
    const strengthBar = document.querySelector('.password-strength-bar');
    
    if (!strengthBar) {
        // Créer l'indicateur de force si il n'existe pas
        createPasswordStrengthIndicator(e.target);
    }
    
    const strength = calculatePasswordStrength(password);
    updatePasswordStrengthIndicator(strength);
}

// Créer l'indicateur de force du mot de passe
function createPasswordStrengthIndicator(passwordInput) {
    const inputGroup = passwordInput.closest('.input-group');
    const strengthDiv = document.createElement('div');
    strengthDiv.className = 'password-strength';
    strengthDiv.innerHTML = '<div class="password-strength-bar"></div>';
    inputGroup.appendChild(strengthDiv);
}

// Calculer la force du mot de passe
function calculatePasswordStrength(password) {
    let score = 0;
    
    if (password.length >= 8) score++;
    if (/[a-z]/.test(password)) score++;
    if (/[A-Z]/.test(password)) score++;
    if (/[0-9]/.test(password)) score++;
    if (/[^A-Za-z0-9]/.test(password)) score++;
    
    if (score < 2) return 'weak';
    if (score < 3) return 'fair';
    if (score < 4) return 'good';
    return 'strong';
}

// Mettre à jour l'indicateur de force
function updatePasswordStrengthIndicator(strength) {
    const strengthBar = document.querySelector('.password-strength-bar');
    if (!strengthBar) return;
    
    strengthBar.className = `password-strength-bar ${strength}`;
}

// Toggle de mot de passe de confirmation
function toggleConfirmPassword() {
    const confirmPasswordInput = document.getElementById('confirmPassword');
    const toggleBtn = document.querySelector('.password-toggle:last-of-type i');
    
    if (confirmPasswordInput.type === 'password') {
        confirmPasswordInput.type = 'text';
        toggleBtn.classList.remove('fa-eye');
        toggleBtn.classList.add('fa-eye-slash');
    } else {
        confirmPasswordInput.type = 'password';
        toggleBtn.classList.remove('fa-eye-slash');
        toggleBtn.classList.add('fa-eye');
    }
}

// Export des fonctions pour utilisation dans d'autres fichiers
window.Register = {
    validateCandidateForm,
    validateFiles,
    isValidEmail,
    isValidPhone,
    calculateAge,
    handleFileUpload,
    checkPasswordStrength,
    calculatePasswordStrength
};
