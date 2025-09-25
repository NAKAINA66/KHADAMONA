// Gestion de la récupération de mot de passe
document.addEventListener('DOMContentLoaded', function() {
    initializeForgotPassword();
    initializeFormValidation();
});

// Initialisation de la page de mot de passe oublié
function initializeForgotPassword() {
    const form = document.getElementById('forgotPasswordForm');
    if (form) {
        form.addEventListener('submit', handleForgotPassword);
    }
}

// Gestion de la soumission du formulaire
function handleForgotPassword(e) {
    e.preventDefault();
    
    const formData = new FormData(e.target);
    const email = formData.get('email');
    
    // Validation de l'email
    if (!email || !isValidEmail(email)) {
        showError('Veuillez saisir une adresse email valide');
        return;
    }
    
    // Simulation de l'envoi du lien de réinitialisation
    const submitBtn = e.target.querySelector('.auth-btn');
    submitBtn.classList.add('loading');
    submitBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Envoi en cours...';
    
    setTimeout(() => {
        // Simulation de succès
        showSuccess('Lien de réinitialisation envoyé ! Vérifiez votre boîte email.');
        
        // Stockage temporaire pour simulation
        const resetData = {
            email: email,
            token: generateResetToken(),
            expiresAt: new Date(Date.now() + 60 * 60 * 1000).toISOString(), // 1 heure
            createdAt: new Date().toISOString()
        };
        
        sessionStorage.setItem('passwordReset', JSON.stringify(resetData));
        
        // Redirection vers une page de confirmation
        setTimeout(() => {
            window.location.href = 'reset-password-sent.html';
        }, 2000);
        
    }, 3000);
}

// Génération d'un token de réinitialisation
function generateResetToken() {
    const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789';
    let token = '';
    for (let i = 0; i < 32; i++) {
        token += chars.charAt(Math.floor(Math.random() * chars.length));
    }
    return token;
}

// Initialisation de la validation des champs
function initializeFormValidation() {
    const emailInput = document.getElementById('email');
    if (emailInput) {
        emailInput.addEventListener('blur', () => validateEmailField(emailInput));
        emailInput.addEventListener('input', () => clearFieldError(emailInput));
    }
}

// Validation du champ email
function validateEmailField(field) {
    const value = field.value.trim();
    
    if (!value) {
        showFieldError(field, 'L\'adresse email est obligatoire');
        return false;
    }
    
    if (!isValidEmail(value)) {
        showFieldError(field, 'Veuillez saisir une adresse email valide');
        return false;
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

// Export des fonctions pour utilisation dans d'autres fichiers
window.ForgotPassword = {
    handleForgotPassword,
    generateResetToken,
    validateEmailField
};
