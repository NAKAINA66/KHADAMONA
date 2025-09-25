// Gestion des paiements
document.addEventListener('DOMContentLoaded', function() {
    initializePayment();
    initializePaymentMethods();
    initializeFormValidation();
    initializeCardFormatting();
});

// Initialisation du paiement
function initializePayment() {
    const paymentForm = document.getElementById('paymentForm');
    if (paymentForm) {
        paymentForm.addEventListener('submit', handlePayment);
    }
}

// Gestion du paiement
function handlePayment(e) {
    e.preventDefault();
    
    const formData = new FormData(e.target);
    const paymentMethod = formData.get('paymentMethod');
    const paymentTerms = formData.get('paymentTerms');
    
    // Validation des conditions
    if (!paymentTerms) {
        showError('Vous devez accepter les conditions de paiement');
        return;
    }
    
    // Validation selon la méthode de paiement
    const validationResult = validatePaymentMethod(paymentMethod, formData);
    if (!validationResult.valid) {
        showError(validationResult.message);
        return;
    }
    
    // Simulation du paiement
    const paymentBtn = e.target.querySelector('.payment-btn');
    paymentBtn.classList.add('loading');
    paymentBtn.disabled = true;
    paymentBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Traitement en cours...';
    
    // Simuler une transaction
    setTimeout(() => {
        // Simulation de succès
        showSuccess('Paiement traité avec succès ! Génération du reçu...');
        
        // Générer le reçu
        const receipt = generateReceipt(paymentMethod, formData);
        
        // Stocker les informations de paiement
        sessionStorage.setItem('payment_receipt', JSON.stringify(receipt));
        
        // Redirection vers le reçu
        setTimeout(() => {
            window.location.href = 'receipt.html';
        }, 2000);
    }, 3000);
}

// Validation de la méthode de paiement
function validatePaymentMethod(method, formData) {
    switch (method) {
        case 'airtel':
            return validateAirtelPayment(formData);
        case 'moov':
            return validateMoovPayment(formData);
        case 'card':
            return validateCardPayment(formData);
        default:
            return { valid: false, message: 'Méthode de paiement invalide' };
    }
}

// Validation Airtel Money
function validateAirtelPayment(formData) {
    const phone = formData.get('airtelPhone');
    const pin = formData.get('airtelPin');
    
    if (!phone) {
        return { valid: false, message: 'Numéro de téléphone requis' };
    }
    
    if (!isValidPhone(phone)) {
        return { valid: false, message: 'Numéro de téléphone invalide' };
    }
    
    if (!pin) {
        return { valid: false, message: 'Code PIN requis' };
    }
    
    if (pin.length !== 4 || !/^\d{4}$/.test(pin)) {
        return { valid: false, message: 'Code PIN doit contenir 4 chiffres' };
    }
    
    return { valid: true, message: 'Validation Airtel Money réussie' };
}

// Validation Moov Money
function validateMoovPayment(formData) {
    const phone = formData.get('moovPhone');
    const pin = formData.get('moovPin');
    
    if (!phone) {
        return { valid: false, message: 'Numéro de téléphone requis' };
    }
    
    if (!isValidPhone(phone)) {
        return { valid: false, message: 'Numéro de téléphone invalide' };
    }
    
    if (!pin) {
        return { valid: false, message: 'Code PIN requis' };
    }
    
    if (pin.length !== 4 || !/^\d{4}$/.test(pin)) {
        return { valid: false, message: 'Code PIN doit contenir 4 chiffres' };
    }
    
    return { valid: true, message: 'Validation Moov Money réussie' };
}

// Validation carte bancaire
function validateCardPayment(formData) {
    const cardNumber = formData.get('cardNumber').replace(/\s/g, '');
    const cardExpiry = formData.get('cardExpiry');
    const cardCvv = formData.get('cardCvv');
    const cardName = formData.get('cardName');
    
    if (!cardNumber) {
        return { valid: false, message: 'Numéro de carte requis' };
    }
    
    if (!isValidCardNumber(cardNumber)) {
        return { valid: false, message: 'Numéro de carte invalide' };
    }
    
    if (!cardExpiry) {
        return { valid: false, message: 'Date d\'expiration requise' };
    }
    
    if (!isValidCardExpiry(cardExpiry)) {
        return { valid: false, message: 'Date d\'expiration invalide' };
    }
    
    if (!cardCvv) {
        return { valid: false, message: 'Code CVV requis' };
    }
    
    if (!/^\d{3,4}$/.test(cardCvv)) {
        return { valid: false, message: 'Code CVV invalide' };
    }
    
    if (!cardName || cardName.trim().length < 2) {
        return { valid: false, message: 'Nom sur la carte requis' };
    }
    
    return { valid: true, message: 'Validation carte bancaire réussie' };
}

// Validation de numéro de téléphone
function isValidPhone(phone) {
    const phoneRegex = /^(\+235|235)?[0-9]{8}$/;
    return phoneRegex.test(phone);
}

// Validation de numéro de carte (algorithme de Luhn)
function isValidCardNumber(cardNumber) {
    if (!/^\d{13,19}$/.test(cardNumber)) {
        return false;
    }
    
    let sum = 0;
    let isEven = false;
    
    for (let i = cardNumber.length - 1; i >= 0; i--) {
        let digit = parseInt(cardNumber[i]);
        
        if (isEven) {
            digit *= 2;
            if (digit > 9) {
                digit -= 9;
            }
        }
        
        sum += digit;
        isEven = !isEven;
    }
    
    return sum % 10 === 0;
}

// Validation de date d'expiration
function isValidCardExpiry(expiry) {
    const expiryRegex = /^(0[1-9]|1[0-2])\/([0-9]{2})$/;
    if (!expiryRegex.test(expiry)) {
        return false;
    }
    
    const [month, year] = expiry.split('/');
    const currentDate = new Date();
    const currentYear = currentDate.getFullYear() % 100;
    const currentMonth = currentDate.getMonth() + 1;
    
    const expiryYear = parseInt(year);
    const expiryMonth = parseInt(month);
    
    if (expiryYear < currentYear || (expiryYear === currentYear && expiryMonth < currentMonth)) {
        return false;
    }
    
    return true;
}

// Initialisation des méthodes de paiement
function initializePaymentMethods() {
    const methodOptions = document.querySelectorAll('input[name="paymentMethod"]');
    
    methodOptions.forEach(option => {
        option.addEventListener('change', function() {
            switchPaymentMethod(this.value);
        });
    });
}

// Basculer entre les méthodes de paiement
function switchPaymentMethod(method) {
    // Masquer tous les formulaires
    const formSections = document.querySelectorAll('.payment-form-section');
    formSections.forEach(section => {
        section.classList.remove('active');
    });
    
    // Afficher le formulaire correspondant
    const targetForm = document.getElementById(`${method}Form`);
    if (targetForm) {
        targetForm.classList.add('active');
    }
    
    // Mettre à jour les options sélectionnées
    const methodOptions = document.querySelectorAll('.method-option');
    methodOptions.forEach(option => {
        option.classList.remove('active');
    });
    
    const selectedOption = document.querySelector(`input[value="${method}"]`).closest('.method-option');
    if (selectedOption) {
        selectedOption.classList.add('active');
    }
}

// Initialisation de la validation des formulaires
function initializeFormValidation() {
    const inputs = document.querySelectorAll('.input-group input');
    
    inputs.forEach(input => {
        input.addEventListener('blur', validatePaymentField);
        input.addEventListener('input', clearFieldError);
    });
}

// Validation d'un champ de paiement
function validatePaymentField(e) {
    const input = e.target;
    const inputGroup = input.closest('.input-group');
    const value = input.value.trim();
    
    // Supprimer les classes d'erreur précédentes
    inputGroup.classList.remove('error', 'success');
    
    // Validation selon le type de champ
    let isValid = true;
    
    switch (input.type) {
        case 'tel':
            isValid = value === '' || isValidPhone(value);
            break;
        case 'password':
            if (input.id.includes('Pin')) {
                isValid = value === '' || (/^\d{4}$/.test(value));
            }
            break;
        case 'text':
            if (input.id === 'cardNumber') {
                isValid = value === '' || isValidCardNumber(value.replace(/\s/g, ''));
            } else if (input.id === 'cardExpiry') {
                isValid = value === '' || isValidCardExpiry(value);
            } else if (input.id === 'cardCvv') {
                isValid = value === '' || /^\d{3,4}$/.test(value);
            } else if (input.id === 'cardName') {
                isValid = value === '' || value.trim().length >= 2;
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

// Initialisation du formatage des cartes
function initializeCardFormatting() {
    const cardNumberInput = document.getElementById('cardNumber');
    const cardExpiryInput = document.getElementById('cardExpiry');
    const cardCvvInput = document.getElementById('cardCvv');
    
    if (cardNumberInput) {
        cardNumberInput.addEventListener('input', formatCardNumber);
    }
    
    if (cardExpiryInput) {
        cardExpiryInput.addEventListener('input', formatCardExpiry);
    }
    
    if (cardCvvInput) {
        cardCvvInput.addEventListener('input', formatCardCvv);
    }
}

// Formater le numéro de carte
function formatCardNumber(e) {
    let value = e.target.value.replace(/\s/g, '');
    value = value.replace(/\D/g, '');
    
    if (value.length > 16) {
        value = value.substring(0, 16);
    }
    
    value = value.replace(/(\d{4})(?=\d)/g, '$1 ');
    e.target.value = value;
}

// Formater la date d'expiration
function formatCardExpiry(e) {
    let value = e.target.value.replace(/\D/g, '');
    
    if (value.length > 4) {
        value = value.substring(0, 4);
    }
    
    if (value.length >= 2) {
        const month = parseInt(value.substring(0, 2));
        if (month > 12) {
            value = '12' + value.substring(2);
        }
        value = value.replace(/(\d{2})(\d{0,2})/, '$1/$2');
    }
    
    e.target.value = value;
}

// Formater le CVV
function formatCardCvv(e) {
    let value = e.target.value.replace(/\D/g, '');
    
    if (value.length > 4) {
        value = value.substring(0, 4);
    }
    
    e.target.value = value;
}

// Toggle du code PIN Airtel
function togglePin() {
    const pinInput = document.getElementById('airtelPin');
    const toggleBtn = document.querySelector('#airtelForm .password-toggle i');
    
    if (pinInput.type === 'password') {
        pinInput.type = 'text';
        toggleBtn.classList.remove('fa-eye');
        toggleBtn.classList.add('fa-eye-slash');
    } else {
        pinInput.type = 'password';
        toggleBtn.classList.remove('fa-eye-slash');
        toggleBtn.classList.add('fa-eye');
    }
}

// Toggle du code PIN Moov
function toggleMoovPin() {
    const pinInput = document.getElementById('moovPin');
    const toggleBtn = document.querySelector('#moovForm .password-toggle i');
    
    if (pinInput.type === 'password') {
        pinInput.type = 'text';
        toggleBtn.classList.remove('fa-eye');
        toggleBtn.classList.add('fa-eye-slash');
    } else {
        pinInput.type = 'password';
        toggleBtn.classList.remove('fa-eye-slash');
        toggleBtn.classList.add('fa-eye');
    }
}

// Générer un reçu
function generateReceipt(paymentMethod, formData) {
    const receipt = {
        id: generateReceiptId(),
        date: new Date().toISOString(),
        amount: 1000,
        currency: 'FCFA',
        method: paymentMethod,
        status: 'completed',
        description: 'Caution de sécurité - Inscription candidat KADAMONA',
        customerInfo: {
            phone: paymentMethod === 'airtel' ? formData.get('airtelPhone') : 
                   paymentMethod === 'moov' ? formData.get('moovPhone') : '',
            cardLast4: paymentMethod === 'card' ? formData.get('cardNumber').slice(-4) : ''
        }
    };
    
    return receipt;
}

// Générer un ID de reçu
function generateReceiptId() {
    const timestamp = Date.now();
    const random = Math.floor(Math.random() * 1000);
    return `KAD-${timestamp}-${random}`;
}

// Obtenir le type de carte
function getCardType(cardNumber) {
    const cleanNumber = cardNumber.replace(/\s/g, '');
    
    if (/^4/.test(cleanNumber)) {
        return 'Visa';
    } else if (/^5[1-5]/.test(cleanNumber)) {
        return 'Mastercard';
    } else if (/^3[47]/.test(cleanNumber)) {
        return 'American Express';
    } else if (/^6/.test(cleanNumber)) {
        return 'Discover';
    }
    
    return 'Unknown';
}

// Export des fonctions pour utilisation dans d'autres fichiers
window.Payment = {
    validatePaymentMethod,
    validateAirtelPayment,
    validateMoovPayment,
    validateCardPayment,
    isValidPhone,
    isValidCardNumber,
    isValidCardExpiry,
    switchPaymentMethod,
    generateReceipt,
    getCardType
};
