// Gestion de la page de confirmation d'envoi
document.addEventListener('DOMContentLoaded', function() {
    initializeResetPasswordSent();
});

// Initialisation de la page
function initializeResetPasswordSent() {
    displayUserEmail();
    initializeResendButton();
}

// Affichage de l'email de l'utilisateur
function displayUserEmail() {
    const emailSpan = document.getElementById('userEmail');
    const resetData = sessionStorage.getItem('passwordReset');
    
    if (resetData && emailSpan) {
        try {
            const data = JSON.parse(resetData);
            emailSpan.textContent = data.email;
        } catch (error) {
            console.error('Erreur lors de la lecture des données de réinitialisation:', error);
            emailSpan.textContent = 'email@example.com';
        }
    }
}

// Initialisation du bouton de renvoi
function initializeResendButton() {
    const resendBtn = document.querySelector('.auth-btn.secondary');
    if (resendBtn) {
        resendBtn.addEventListener('click', resendEmail);
    }
}

// Fonction de renvoi d'email
function resendEmail() {
    const resetData = sessionStorage.getItem('passwordReset');
    
    if (!resetData) {
        showError('Aucune demande de réinitialisation trouvée. Veuillez refaire une demande.');
        return;
    }
    
    try {
        const data = JSON.parse(resetData);
        
        // Vérifier si le token n'a pas expiré
        const expiresAt = new Date(data.expiresAt);
        const now = new Date();
        
        if (now > expiresAt) {
            showError('Le lien de réinitialisation a expiré. Veuillez refaire une demande.');
            sessionStorage.removeItem('passwordReset');
            return;
        }
        
        // Simulation du renvoi
        const resendBtn = document.querySelector('.auth-btn.secondary');
        const originalContent = resendBtn.innerHTML;
        
        resendBtn.classList.add('loading');
        resendBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Envoi en cours...';
        resendBtn.disabled = true;
        
        setTimeout(() => {
            // Générer un nouveau token
            const newToken = generateResetToken();
            const newExpiresAt = new Date(Date.now() + 60 * 60 * 1000).toISOString();
            
            // Mettre à jour les données
            const updatedData = {
                ...data,
                token: newToken,
                expiresAt: newExpiresAt,
                resentAt: new Date().toISOString()
            };
            
            sessionStorage.setItem('passwordReset', JSON.stringify(updatedData));
            
            // Restaurer le bouton
            resendBtn.classList.remove('loading');
            resendBtn.innerHTML = originalContent;
            resendBtn.disabled = false;
            
            showSuccess('Email de réinitialisation renvoyé avec succès !');
            
        }, 2000);
        
    } catch (error) {
        console.error('Erreur lors du renvoi:', error);
        showError('Une erreur est survenue lors du renvoi. Veuillez réessayer.');
        
        const resendBtn = document.querySelector('.auth-btn.secondary');
        if (resendBtn) {
            resendBtn.classList.remove('loading');
            resendBtn.disabled = false;
        }
    }
}

// Génération d'un nouveau token de réinitialisation
function generateResetToken() {
    const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789';
    let token = '';
    for (let i = 0; i < 32; i++) {
        token += chars.charAt(Math.floor(Math.random() * chars.length));
    }
    return token;
}

// Vérification de l'expiration du token
function checkTokenExpiration() {
    const resetData = sessionStorage.getItem('passwordReset');
    
    if (resetData) {
        try {
            const data = JSON.parse(resetData);
            const expiresAt = new Date(data.expiresAt);
            const now = new Date();
            
            if (now > expiresAt) {
                showError('Le lien de réinitialisation a expiré. Veuillez refaire une demande.');
                sessionStorage.removeItem('passwordReset');
                return false;
            }
            
            return true;
        } catch (error) {
            console.error('Erreur lors de la vérification du token:', error);
            return false;
        }
    }
    
    return false;
}

// Export des fonctions pour utilisation dans d'autres fichiers
window.ResetPasswordSent = {
    displayUserEmail,
    resendEmail,
    checkTokenExpiration,
    generateResetToken
};
