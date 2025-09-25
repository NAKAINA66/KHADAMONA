// Administration des messages de contact
document.addEventListener('DOMContentLoaded', function() {
    initializeAdminContact();
    initializeSharedAI();
    loadMessages();
    initializeFilters();
    initializeSearch();
});

// Variables globales
let currentMessages = [];
let filteredMessages = [];
let currentPage = 1;
let messagesPerPage = 10;
let currentMessageId = null;

// Initialisation de l'administration
function initializeAdminContact() {
    // Chargement des données de test si aucune donnée n'existe
    if (!localStorage.getItem('contactMessages')) {
        loadSampleData();
    }
    
    updateStatistics();
}

// Chargement de données d'exemple
function loadSampleData() {
    const sampleMessages = [
        {
            id: '1',
            fullName: 'Ahmed Mahamat',
            email: 'ahmed.mahamat@email.com',
            subject: 'Question générale',
            message: 'Bonjour, je souhaite savoir comment fonctionne le processus de recrutement sur votre plateforme.',
            phone: '+235 66 66 53 75',
            userType: 'candidate',
            timestamp: '2024-01-15T10:30:00.000Z',
            status: 'new'
        },
        {
            id: '2',
            fullName: 'Fatimé Ousmane',
            email: 'fatime.ousmane@entreprise.td',
            subject: 'Partenariat commercial',
            message: 'Nous sommes une entreprise de N\'Djamena et nous aimerions discuter d\'un partenariat pour le recrutement.',
            phone: '+235 22 33 44 55',
            userType: 'employer',
            timestamp: '2024-01-14T14:20:00.000Z',
            status: 'treated'
        },
        {
            id: '3',
            fullName: 'Moussa Ibrahim',
            email: 'moussa.ibrahim@email.com',
            subject: 'Problème technique',
            message: 'Je n\'arrive pas à télécharger mon CV lors de l\'inscription. Pouvez-vous m\'aider ?',
            phone: '',
            userType: 'candidate',
            timestamp: '2024-01-13T09:15:00.000Z',
            status: 'closed'
        },
        {
            id: '4',
            fullName: 'Aïcha Hassan',
            email: 'aicha.hassan@visiteur.com',
            subject: 'Retour d\'expérience',
            message: 'Excellente plateforme ! J\'ai trouvé un emploi grâce à KHADAMONA. Merci pour ce service.',
            phone: '+235 77 88 99 00',
            userType: 'visitor',
            timestamp: '2024-01-12T16:45:00.000Z',
            status: 'new'
        },
        {
            id: '5',
            fullName: 'Oumar Djibrine',
            email: 'oumar.djibrine@tech.td',
            subject: 'Gestion de compte',
            message: 'Comment puis-je modifier les informations de mon entreprise dans mon profil employeur ?',
            phone: '+235 11 22 33 44',
            userType: 'employer',
            timestamp: '2024-01-11T11:30:00.000Z',
            status: 'treated'
        }
    ];
    
    localStorage.setItem('contactMessages', JSON.stringify(sampleMessages));
}

// Chargement des messages
function loadMessages() {
    const messages = JSON.parse(localStorage.getItem('contactMessages') || '[]');
    currentMessages = messages.sort((a, b) => new Date(b.timestamp) - new Date(a.timestamp));
    filteredMessages = [...currentMessages];
    displayMessages();
    updateStatistics();
}

// Affichage des messages
function displayMessages() {
    const messagesList = document.getElementById('messagesList');
    const startIndex = (currentPage - 1) * messagesPerPage;
    const endIndex = startIndex + messagesPerPage;
    const pageMessages = filteredMessages.slice(startIndex, endIndex);
    
    messagesList.innerHTML = '';
    
    if (pageMessages.length === 0) {
        messagesList.innerHTML = `
            <div class="no-messages">
                <i class="fas fa-inbox"></i>
                <p>Aucun message trouvé</p>
            </div>
        `;
        return;
    }
    
    pageMessages.forEach(message => {
        const messageElement = createMessageElement(message);
        messagesList.appendChild(messageElement);
    });
    
    updatePagination();
}

// Création d'un élément de message
function createMessageElement(message) {
    const messageDiv = document.createElement('div');
    messageDiv.className = `message-item ${message.status === 'new' ? 'unread' : ''}`;
    messageDiv.onclick = () => showMessageDetail(message.id);
    
    const subjectText = getSubjectText(message.subject);
    const typeText = getUserTypeText(message.userType);
    const statusText = getStatusText(message.status);
    const dateText = formatDate(message.timestamp);
    
    messageDiv.innerHTML = `
        <div class="message-sender">
            <div class="sender-name">${message.fullName}</div>
            <div class="sender-email">${message.email}</div>
        </div>
        <div class="message-subject">${subjectText}</div>
        <div class="message-type">
            <span class="type-badge ${message.userType}">${typeText}</span>
        </div>
        <div class="message-date">${dateText}</div>
        <div class="message-status">
            <span class="status-badge ${message.status}">${statusText}</span>
        </div>
        <div class="message-actions">
            <button class="action-btn primary" onclick="event.stopPropagation(); showMessageDetail('${message.id}')">
                <i class="fas fa-eye"></i>
            </button>
            <button class="action-btn success" onclick="event.stopPropagation(); changeMessageStatus('${message.id}', 'treated')">
                <i class="fas fa-check"></i>
            </button>
            <button class="action-btn danger" onclick="event.stopPropagation(); changeMessageStatus('${message.id}', 'closed')">
                <i class="fas fa-times"></i>
            </button>
        </div>
    `;
    
    return messageDiv;
}

// Affichage du détail d'un message
function showMessageDetail(messageId) {
    const message = currentMessages.find(m => m.id === messageId);
    if (!message) return;
    
    currentMessageId = messageId;
    const modal = document.getElementById('messageDetailModal');
    const content = document.getElementById('messageDetailContent');
    
    const subjectText = getSubjectText(message.subject);
    const typeText = getUserTypeText(message.userType);
    const statusText = getStatusText(message.status);
    const dateText = formatDate(message.timestamp);
    
    content.innerHTML = `
        <div class="message-detail">
            <div class="detail-section">
                <h3><i class="fas fa-user"></i> Informations de l'expéditeur</h3>
                <div class="detail-info">
                    <div class="info-item">
                        <div class="info-label">Nom complet</div>
                        <div class="info-value">${message.fullName}</div>
                    </div>
                    <div class="info-item">
                        <div class="info-label">Email</div>
                        <div class="info-value">${message.email}</div>
                    </div>
                    <div class="info-item">
                        <div class="info-label">Téléphone</div>
                        <div class="info-value">${message.phone || 'Non renseigné'}</div>
                    </div>
                    <div class="info-item">
                        <div class="info-label">Type d'utilisateur</div>
                        <div class="info-value">
                            <span class="type-badge ${message.userType}">${typeText}</span>
                        </div>
                    </div>
                </div>
            </div>
            
            <div class="detail-section">
                <h3><i class="fas fa-envelope"></i> Détails du message</h3>
                <div class="detail-info">
                    <div class="info-item">
                        <div class="info-label">Sujet</div>
                        <div class="info-value">${subjectText}</div>
                    </div>
                    <div class="info-item">
                        <div class="info-label">Date d'envoi</div>
                        <div class="info-value">${dateText}</div>
                    </div>
                    <div class="info-item">
                        <div class="info-label">Statut</div>
                        <div class="info-value">
                            <span class="status-badge ${message.status}">${statusText}</span>
                        </div>
                    </div>
                </div>
            </div>
            
            <div class="detail-section">
                <h3><i class="fas fa-comment"></i> Contenu du message</h3>
                <div class="message-content">${message.message}</div>
            </div>
        </div>
    `;
    
    modal.style.display = 'block';
}

// Fermeture du modal
function closeModal() {
    const modal = document.getElementById('messageDetailModal');
    modal.style.display = 'none';
    currentMessageId = null;
}

// Changement de statut d'un message
function changeMessageStatus(messageId, newStatus) {
    const messageIndex = currentMessages.findIndex(m => m.id === messageId);
    if (messageIndex === -1) return;
    
    currentMessages[messageIndex].status = newStatus;
    localStorage.setItem('contactMessages', JSON.stringify(currentMessages));
    
    // Mise à jour de l'affichage
    loadMessages();
    
    // Fermeture du modal si ouvert
    if (currentMessageId === messageId) {
        closeModal();
    }
    
    // Notification
    showNotification(`Message marqué comme ${getStatusText(newStatus).toLowerCase()}`, 'success');
}

// Affichage du formulaire de réponse
function showResponseForm() {
    const message = currentMessages.find(m => m.id === currentMessageId);
    if (!message) return;
    
    const responseModal = document.getElementById('responseModal');
    const subjectInput = document.getElementById('responseSubject');
    
    // Pré-remplissage du sujet
    subjectInput.value = `Re: ${getSubjectText(message.subject)}`;
    
    responseModal.style.display = 'block';
    closeModal();
}

// Fermeture du modal de réponse
function closeResponseModal() {
    const modal = document.getElementById('responseModal');
    modal.style.display = 'none';
    document.getElementById('responseForm').reset();
}

// Envoi de la réponse
function sendResponse() {
    const subject = document.getElementById('responseSubject').value;
    const message = document.getElementById('responseMessage').value;
    const markAsTreated = document.getElementById('markAsTreated').checked;
    
    if (!subject || !message) {
        showNotification('Veuillez remplir tous les champs', 'error');
        return;
    }
    
    // Simulation de l'envoi
    setTimeout(() => {
        // Marquer comme traité si demandé
        if (markAsTreated && currentMessageId) {
            changeMessageStatus(currentMessageId, 'treated');
        }
        
        closeResponseModal();
        showNotification('Réponse envoyée avec succès', 'success');
    }, 1000);
}

// Initialisation des filtres
function initializeFilters() {
    const statusFilter = document.getElementById('statusFilter');
    const subjectFilter = document.getElementById('subjectFilter');
    const userTypeFilter = document.getElementById('userTypeFilter');
    
    statusFilter.addEventListener('change', applyFilters);
    subjectFilter.addEventListener('change', applyFilters);
    userTypeFilter.addEventListener('change', applyFilters);
}

// Application des filtres
function applyFilters() {
    const statusFilter = document.getElementById('statusFilter').value;
    const subjectFilter = document.getElementById('subjectFilter').value;
    const userTypeFilter = document.getElementById('userTypeFilter').value;
    const searchQuery = document.getElementById('searchInput').value.toLowerCase();
    
    filteredMessages = currentMessages.filter(message => {
        const matchesStatus = !statusFilter || message.status === statusFilter;
        const matchesSubject = !subjectFilter || message.subject === subjectFilter;
        const matchesUserType = !userTypeFilter || message.userType === userTypeFilter;
        const matchesSearch = !searchQuery || 
            message.fullName.toLowerCase().includes(searchQuery) ||
            message.email.toLowerCase().includes(searchQuery) ||
            getSubjectText(message.subject).toLowerCase().includes(searchQuery);
        
        return matchesStatus && matchesSubject && matchesUserType && matchesSearch;
    });
    
    currentPage = 1;
    displayMessages();
}

// Initialisation de la recherche
function initializeSearch() {
    const searchInput = document.getElementById('searchInput');
    let searchTimeout;
    
    searchInput.addEventListener('input', function() {
        clearTimeout(searchTimeout);
        searchTimeout = setTimeout(applyFilters, 300);
    });
}

// Actualisation des messages
function refreshMessages() {
    loadMessages();
    showNotification('Messages actualisés', 'info');
}

// Export des messages
function exportMessages(format) {
    const data = filteredMessages.map(message => ({
        'Nom complet': message.fullName,
        'Email': message.email,
        'Téléphone': message.phone || '',
        'Sujet': getSubjectText(message.subject),
        'Type utilisateur': getUserTypeText(message.userType),
        'Statut': getStatusText(message.status),
        'Date': formatDate(message.timestamp),
        'Message': message.message
    }));
    
    if (format === 'csv') {
        exportToCSV(data);
    } else if (format === 'pdf') {
        exportToPDF(data);
    }
}

// Export CSV
function exportToCSV(data) {
    const headers = Object.keys(data[0]);
    const csvContent = [
        headers.join(','),
        ...data.map(row => headers.map(header => `"${row[header]}"`).join(','))
    ].join('\n');
    
    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const link = document.createElement('a');
    link.href = URL.createObjectURL(blob);
    link.download = `messages_contact_${new Date().toISOString().split('T')[0]}.csv`;
    link.click();
    
    showNotification('Export CSV téléchargé', 'success');
}

// Export PDF (simulation)
function exportToPDF(data) {
    // Simulation d'export PDF
    showNotification('Export PDF en cours de développement', 'info');
}

// Mise à jour des statistiques
function updateStatistics() {
    const total = currentMessages.length;
    const newCount = currentMessages.filter(m => m.status === 'new').length;
    const treatedCount = currentMessages.filter(m => m.status === 'treated').length;
    const closedCount = currentMessages.filter(m => m.status === 'closed').length;
    
    document.getElementById('totalMessages').textContent = total;
    document.getElementById('newMessages').textContent = newCount;
    document.getElementById('treatedMessages').textContent = treatedCount;
    document.getElementById('closedMessages').textContent = closedCount;
}

// Mise à jour de la pagination
function updatePagination() {
    const totalPages = Math.ceil(filteredMessages.length / messagesPerPage);
    const pagination = document.getElementById('pagination');
    
    if (totalPages <= 1) {
        pagination.innerHTML = '';
        return;
    }
    
    let paginationHTML = '';
    
    // Bouton précédent
    paginationHTML += `
        <button onclick="changePage(${currentPage - 1})" ${currentPage === 1 ? 'disabled' : ''}>
            <i class="fas fa-chevron-left"></i>
        </button>
    `;
    
    // Pages
    for (let i = 1; i <= totalPages; i++) {
        if (i === 1 || i === totalPages || (i >= currentPage - 2 && i <= currentPage + 2)) {
            paginationHTML += `
                <button onclick="changePage(${i})" class="${i === currentPage ? 'active' : ''}">
                    ${i}
                </button>
            `;
        } else if (i === currentPage - 3 || i === currentPage + 3) {
            paginationHTML += '<span>...</span>';
        }
    }
    
    // Bouton suivant
    paginationHTML += `
        <button onclick="changePage(${currentPage + 1})" ${currentPage === totalPages ? 'disabled' : ''}>
            <i class="fas fa-chevron-right"></i>
        </button>
    `;
    
    pagination.innerHTML = paginationHTML;
}

// Changement de page
function changePage(page) {
    const totalPages = Math.ceil(filteredMessages.length / messagesPerPage);
    if (page < 1 || page > totalPages) return;
    
    currentPage = page;
    displayMessages();
}

// Fonctions utilitaires
function getSubjectText(subject) {
    const subjects = {
        'general': 'Question générale',
        'technical': 'Problème technique',
        'account': 'Gestion de compte',
        'payment': 'Paiement et facturation',
        'security': 'Sécurité et confidentialité',
        'partnership': 'Partenariat commercial',
        'feedback': 'Retour d\'expérience',
        'other': 'Autre'
    };
    return subjects[subject] || subject;
}

function getUserTypeText(userType) {
    const types = {
        'candidate': 'Candidat',
        'employer': 'Employeur',
        'visitor': 'Visiteur'
    };
    return types[userType] || userType;
}

function getStatusText(status) {
    const statuses = {
        'new': 'Nouveau',
        'treated': 'Traité',
        'closed': 'Fermé'
    };
    return statuses[status] || status;
}

function formatDate(timestamp) {
    const date = new Date(timestamp);
    return date.toLocaleDateString('fr-FR', {
        day: '2-digit',
        month: '2-digit',
        year: 'numeric',
        hour: '2-digit',
        minute: '2-digit'
    });
}

function showNotification(message, type = 'info') {
    const notification = document.createElement('div');
    notification.className = `notification ${type}`;
    notification.innerHTML = `
        <i class="fas fa-${type === 'success' ? 'check-circle' : type === 'error' ? 'exclamation-circle' : 'info-circle'}"></i>
        <span>${message}</span>
    `;
    
    document.body.appendChild(notification);
    
    setTimeout(() => {
        if (notification.parentNode) {
            notification.remove();
        }
    }, 5000);
}

// Initialisation de l'assistant IA partagé
function initializeSharedAI() {
    const aiHeader = document.querySelector('.ai-header-shared');
    const aiContent = document.querySelector('.ai-content-shared');
    const aiToggleIcon = document.getElementById('aiToggleIcon');
    
    if (aiHeader && aiContent && aiToggleIcon) {
        // L'assistant est ouvert par défaut sur la page d'administration
        aiContent.style.display = 'block';
        aiToggleIcon.classList.remove('fa-chevron-down');
        aiToggleIcon.classList.add('fa-chevron-up');
    }
}

// Export des fonctions pour utilisation globale
window.showMessageDetail = showMessageDetail;
window.changeMessageStatus = changeMessageStatus;
window.showResponseForm = showResponseForm;
window.closeResponseModal = closeResponseModal;
window.sendResponse = sendResponse;
window.closeModal = closeModal;
window.refreshMessages = refreshMessages;
window.exportMessages = exportMessages;
window.changePage = changePage;
