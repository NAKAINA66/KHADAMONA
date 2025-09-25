// Gestion de l'authentification
document.addEventListener('DOMContentLoaded', function() {
    initializeAuth();
    initializeFormValidation();
    initializePasswordToggle();
    initializeSocialLogin();
});

// Initialisation de l'authentification
function initializeAuth() {
    const loginForm = document.getElementById('loginForm');
    if (loginForm) {
        loginForm.addEventListener('submit', handleLogin);
    }
}

// Gestion de la connexion
function handleLogin(e) {
    e.preventDefault();
    
    const formData = new FormData(e.target);
    const email = formData.get('email');
    const password = formData.get('password');
    const remember = formData.get('remember');
    
    // Validation des champs
    const errors = validateLoginForm(email, password);
    if (errors.length > 0) {
        errors.forEach(error => showError(error));
        return;
    }
    
    // Simulation de la connexion
    const loginBtn = e.target.querySelector('.auth-btn');
    loginBtn.classList.add('loading');
    loginBtn.disabled = true;
    
    // Simuler une requête API
    setTimeout(() => {
        // Simulation de succès
        if (email === 'admin@kadamona.td' && password === 'password123') {
            showSuccess('Connexion réussie ! Redirection...');
            
            // Stocker les informations de session
            if (remember) {
                localStorage.setItem('khadamona_remember', 'true');
                localStorage.setItem('khadamona_email', email);
            }
            
            sessionStorage.setItem('khadamona_user', JSON.stringify({
                email: email,
                type: 'admin',
                name: 'Administrateur KHADAMONA'
            }));
            
            // Redirection vers le dashboard
            setTimeout(() => {
                window.location.href = 'dashboard.html';
            }, 1500);
        } else {
            showError('Email ou mot de passe incorrect');
            loginBtn.classList.remove('loading');
            loginBtn.disabled = false;
        }
    }, 2000);
}

// Validation du formulaire de connexion
function validateLoginForm(email, password) {
    const errors = [];
    
    if (!email) {
        errors.push('L\'email est requis');
    } else if (!isValidEmail(email)) {
        errors.push('Format d\'email invalide');
    }
    
    if (!password) {
        errors.push('Le mot de passe est requis');
    } else if (password.length < 6) {
        errors.push('Le mot de passe doit contenir au moins 6 caractères');
    }
    
    return errors;
}

// Validation d'email
function isValidEmail(email) {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
}

// Initialisation de la validation des formulaires
function initializeFormValidation() {
    const inputs = document.querySelectorAll('.input-group input');
    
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
    
    if (input.type === 'email') {
        isValid = value === '' || isValidEmail(value);
    } else if (input.type === 'password') {
        isValid = value === '' || value.length >= 6;
    } else if (input.required) {
        isValid = value !== '';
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

// Initialisation du toggle de mot de passe
function initializePasswordToggle() {
    const passwordToggles = document.querySelectorAll('.password-toggle');
    
    passwordToggles.forEach(toggle => {
        toggle.addEventListener('click', function() {
            const input = this.previousElementSibling;
            const icon = this.querySelector('i');
            
            if (input.type === 'password') {
                input.type = 'text';
                icon.classList.remove('fa-eye');
                icon.classList.add('fa-eye-slash');
            } else {
                input.type = 'password';
                icon.classList.remove('fa-eye-slash');
                icon.classList.add('fa-eye');
            }
        });
    });
}

// Toggle de mot de passe (fonction globale)
function togglePassword() {
    const passwordInput = document.getElementById('password');
    const toggleBtn = document.querySelector('.password-toggle i');
    
    if (passwordInput.type === 'password') {
        passwordInput.type = 'text';
        toggleBtn.classList.remove('fa-eye');
        toggleBtn.classList.add('fa-eye-slash');
    } else {
        passwordInput.type = 'password';
        toggleBtn.classList.remove('fa-eye-slash');
        toggleBtn.classList.add('fa-eye');
    }
}

// Initialisation de la connexion sociale
function initializeSocialLogin() {
    const socialBtns = document.querySelectorAll('.social-btn');
    
    socialBtns.forEach(btn => {
        btn.addEventListener('click', function(e) {
            e.preventDefault();
            handleSocialLogin(this.classList.contains('google') ? 'google' : 'facebook');
        });
    });
}

// Gestion de la connexion sociale
function handleSocialLogin(provider) {
    const btn = event.target.closest('.social-btn');
    const originalText = btn.innerHTML;
    
    // Afficher l'état de chargement
    btn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Connexion...';
    btn.disabled = true;
    
    // Simuler la connexion sociale
    setTimeout(() => {
        showSuccess(`Connexion avec ${provider} réussie !`);
        
        // Stocker les informations de session
        sessionStorage.setItem('kadamona_user', JSON.stringify({
            email: `user@${provider}.com`,
            type: 'user',
            name: `Utilisateur ${provider}`,
            provider: provider
        }));
        
        // Redirection
        setTimeout(() => {
            window.location.href = 'dashboard.html';
        }, 1500);
    }, 2000);
}

// Vérification de l'état de connexion
function checkAuthStatus() {
    const user = sessionStorage.getItem('khadamona_user');
    if (user) {
        return JSON.parse(user);
    }
    return null;
}

// Déconnexion
function logout() {
    sessionStorage.removeItem('khadamona_user');
    localStorage.removeItem('khadamona_remember');
    localStorage.removeItem('khadamona_email');
    
    showSuccess('Déconnexion réussie');
    setTimeout(() => {
        window.location.href = 'index.html';
    }, 1500);
}

// Protection des routes
function requireAuth() {
    const user = checkAuthStatus();
    if (!user) {
        window.location.href = 'login.html';
        return false;
    }
    return user;
}

// Récupération de mot de passe
function handleForgotPassword(email) {
    if (!email || !isValidEmail(email)) {
        showError('Veuillez entrer un email valide');
        return;
    }
    
    // Simulation de l'envoi d'email
    showSuccess('Un email de récupération a été envoyé à votre adresse');
    
    // Ici, vous intégreriez votre logique d'envoi d'email
    console.log('Email de récupération envoyé à:', email);
}

// Changement de mot de passe
function handlePasswordChange(currentPassword, newPassword, confirmPassword) {
    const errors = [];
    
    if (!currentPassword) {
        errors.push('Le mot de passe actuel est requis');
    }
    
    if (!newPassword) {
        errors.push('Le nouveau mot de passe est requis');
    } else if (newPassword.length < 6) {
        errors.push('Le nouveau mot de passe doit contenir au moins 6 caractères');
    }
    
    if (newPassword !== confirmPassword) {
        errors.push('Les mots de passe ne correspondent pas');
    }
    
    if (errors.length > 0) {
        errors.forEach(error => showError(error));
        return false;
    }
    
    // Simulation du changement de mot de passe
    showSuccess('Mot de passe modifié avec succès');
    return true;
}

// Gestion des erreurs d'authentification
function handleAuthError(error) {
    console.error('Erreur d\'authentification:', error);
    
    switch (error.code) {
        case 'auth/user-not-found':
            showError('Aucun utilisateur trouvé avec cet email');
            break;
        case 'auth/wrong-password':
            showError('Mot de passe incorrect');
            break;
        case 'auth/too-many-requests':
            showError('Trop de tentatives. Veuillez réessayer plus tard');
            break;
        case 'auth/network-request-failed':
            showError('Erreur de connexion. Vérifiez votre connexion internet');
            break;
        default:
            showError('Une erreur est survenue. Veuillez réessayer');
    }
}

// Gestion des succès d'authentification
function handleAuthSuccess(user) {
    console.log('Utilisateur connecté:', user);
    showSuccess('Connexion réussie !');
    
    // Redirection selon le type d'utilisateur
    if (user.type === 'admin') {
        window.location.href = 'admin/dashboard.html';
    } else if (user.type === 'employer') {
        window.location.href = 'employer/dashboard.html';
    } else {
        window.location.href = 'candidate/dashboard.html';
    }
}

// Export des fonctions pour utilisation dans d'autres fichiers
window.Auth = {
    checkAuthStatus,
    requireAuth,
    logout,
    handleForgotPassword,
    handlePasswordChange,
    handleAuthError,
    handleAuthSuccess,
    isValidEmail,
    validateLoginForm,
    isValidPhone
};
