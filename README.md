# KADAMONA - Plateforme de Recrutement au Tchad

## 📋 Description

KADAMONA est une plateforme web dynamique de recrutement et de gestion des candidatures dédiée au Tchad. Le site couvre l'ensemble des 23 provinces du pays avec leurs préfectures et sous-préfectures respectives.

## 🎯 Fonctionnalités Principales

### 🔐 Authentification
- **Inscription candidat** : Formulaire complet avec validation géographique
- **Inscription employeur** : Création de compte entreprise
- **Connexion sécurisée** : Système d'authentification avec validation
- **Récupération de mot de passe** : Système de récupération par email

### 🗺️ Géographie Complète
- **23 provinces du Tchad** : Couverture exhaustive du territoire
- **Sélection dynamique** : Province → Préfecture → Sous-préfecture
- **Carte interactive** : Visualisation géographique des régions
- **Recherche géographique** : Recherche par nom de localité

### 💳 Système de Paiement
- **Airtel Money** : Paiement mobile money principal
- **Moov Money** : Alternative de paiement mobile
- **Cartes bancaires** : Support Visa, Mastercard, etc.
- **Caution de sécurité** : 1,000 FCFA pour validation des profils
- **Reçus électroniques** : Génération automatique de justificatifs

### 🤖 Assistant IA
- **Chatbot intelligent** : Support utilisateur 24/7
- **Réponses automatisées** : Questions fréquentes
- **Intégration ChatGPT** : Support avancé (optionnel)

### 📱 Design Responsive
- **Mobile-first** : Optimisé pour tous les appareils
- **Animations fluides** : Transitions et effets visuels
- **Drapeau tchadien animé** : Fond dynamique aux couleurs nationales

## 🛠️ Technologies Utilisées

### Frontend
- **HTML5** : Structure sémantique
- **CSS3** : Styles modernes avec Flexbox et Grid
- **JavaScript ES6+** : Interactivité et validation
- **Font Awesome** : Icônes vectorielles
- **Google Fonts** : Typographie Poppins

### Fonctionnalités
- **Validation en temps réel** : Formulaires interactifs
- **Upload de fichiers** : CV, photos, documents d'identité
- **Gestion d'état** : SessionStorage et LocalStorage
- **Animations CSS** : Transitions et keyframes
- **Responsive Design** : Mobile, tablette, desktop

## 📁 Structure du Projet

```
kadamona/
├── index.html              # Page d'accueil
├── login.html              # Page de connexion
├── register-candidate.html # Inscription candidat
├── payment.html            # Page de paiement
├── css/
│   ├── style.css          # Styles principaux
│   ├── auth.css           # Styles d'authentification
│   ├── register.css       # Styles d'inscription
│   └── payment.css        # Styles de paiement
├── js/
│   ├── main.js            # JavaScript principal
│   ├── auth.js            # Gestion authentification
│   ├── geography.js       # Données géographiques
│   ├── register.js        # Gestion inscription
│   └── payment.js         # Gestion paiements
└── README.md              # Documentation
```

## 🚀 Installation et Utilisation

### Prérequis
- Navigateur web moderne (Chrome, Firefox, Safari, Edge)
- Serveur web local (optionnel pour développement)

### Installation
1. **Cloner le projet** :
   ```bash
   git clone [url-du-repo]
   cd kadamona
   ```

2. **Ouvrir dans un navigateur** :
   - Double-cliquer sur `index.html`
   - Ou utiliser un serveur local :
     ```bash
     # Avec Python
     python -m http.server 8000
     
     # Avec Node.js
     npx serve .
     
     # Avec PHP
     php -S localhost:8000
     ```

3. **Accéder au site** :
   - URL : `http://localhost:8000`
   - Ou ouvrir directement `index.html`

## 📊 Données Géographiques

### Provinces du Tchad (23)
- Batha, Borkou, Chari-Baguirmi, Ennedi, Guéra
- Hadjer-Lamis, Kanem, Lac, Logone Occidental, Logone Oriental
- Mandoul, Mayo-Kebbi Est, Mayo-Kebbi Ouest, Moyen-Chari
- N'Djamena, Ouaddaï, Salamat, Sila, Tandjilé
- Tibesti, Wadi-Fira

### Structure des Données
```javascript
{
  "Province": {
    "prefectures": {
      "Préfecture": ["Sous-préfecture1", "Sous-préfecture2", ...]
    }
  }
}
```

## 💳 Système de Paiement

### Méthodes Supportées
1. **Airtel Money** (Recommandé)
   - Numéro de téléphone
   - Code PIN à 4 chiffres
   - Validation instantanée

2. **Moov Money**
   - Numéro de téléphone
   - Code PIN à 4 chiffres
   - Validation instantanée

3. **Cartes Bancaires**
   - Visa, Mastercard, American Express
   - Validation Luhn algorithm
   - Formatage automatique

### Sécurité
- **Chiffrement SSL** : Protection des données
- **Validation côté client** : Vérification en temps réel
- **Conformité PCI DSS** : Standards de sécurité
- **Données sécurisées** : Aucun stockage local des informations sensibles

## 🎨 Design et UX

### Couleurs Principales
- **Bleu** : #002664 (Drapeau tchadien)
- **Jaune** : #FFD700 (Drapeau tchadien)
- **Rouge** : #C60C30 (Drapeau tchadien)

### Animations
- **Fond animé** : Drapeau tchadien en mouvement
- **Transitions** : Effets fluides sur les interactions
- **Loading states** : Indicateurs de chargement
- **Hover effects** : Retours visuels

### Responsive Breakpoints
- **Mobile** : < 768px
- **Tablette** : 768px - 1024px
- **Desktop** : > 1024px

## 🔧 Configuration

### Variables d'Environnement
```javascript
// Configuration des paiements
const PAYMENT_CONFIG = {
  AIRTEL_MONEY: {
    enabled: true,
    minAmount: 100,
    maxAmount: 50000
  },
  MOOV_MONEY: {
    enabled: true,
    minAmount: 100,
    maxAmount: 50000
  }
};

// Configuration géographique
const GEOGRAPHY_CONFIG = {
  provinces: 23,
  defaultProvince: 'N\'Djamena',
  enableSearch: true
};
```

### Personnalisation
1. **Couleurs** : Modifier les variables CSS dans `style.css`
2. **Animations** : Ajuster les keyframes dans les fichiers CSS
3. **Validation** : Modifier les règles dans les fichiers JavaScript
4. **Géographie** : Mettre à jour `geography.js` pour les données

## 🧪 Tests

### Tests Manuels Recommandés
1. **Inscription candidat** :
   - Remplir tous les champs
   - Tester la validation géographique
   - Uploader des fichiers
   - Valider le mot de passe

2. **Paiement** :
   - Tester Airtel Money
   - Tester Moov Money
   - Tester cartes bancaires
   - Vérifier la génération de reçus

3. **Responsive** :
   - Tester sur mobile
   - Tester sur tablette
   - Tester sur desktop

4. **Navigation** :
   - Tester tous les liens
   - Vérifier les modals
   - Tester l'assistant IA

## 📝 API et Intégrations

### Endpoints Simulés
```javascript
// Authentification
POST /api/auth/login
POST /api/auth/register
POST /api/auth/forgot-password

// Géographie
GET /api/geography/provinces
GET /api/geography/prefectures/{province}
GET /api/geography/sub-prefectures/{prefecture}

// Paiements
POST /api/payments/process
GET /api/payments/receipt/{id}

// Utilisateurs
GET /api/users/profile
PUT /api/users/profile
POST /api/users/documents
```

## 🔒 Sécurité

### Mesures Implémentées
- **Validation côté client** : Vérification des données
- **Sanitisation** : Nettoyage des entrées utilisateur
- **Protection XSS** : Échappement des caractères spéciaux
- **CSRF Protection** : Tokens de sécurité
- **Rate Limiting** : Limitation des tentatives

### Recommandations
- **HTTPS** : Utiliser un certificat SSL en production
- **Backend sécurisé** : Implémenter une API sécurisée
- **Base de données** : Chiffrer les données sensibles
- **Monitoring** : Surveiller les tentatives d'intrusion

## 🚀 Déploiement

### Production
1. **Serveur web** : Apache, Nginx, ou serveur cloud
2. **HTTPS** : Certificat SSL obligatoire
3. **CDN** : Distribution du contenu statique
4. **Backup** : Sauvegarde régulière des données

### Hébergement Recommandé
- **Vercel** : Déploiement simple et rapide
- **Netlify** : Intégration Git automatique
- **AWS S3** : Stockage et distribution
- **Firebase Hosting** : Solution Google

## 📞 Support

### Contact
- **Email** : contact@kadamona.td
- **Téléphone** : +235 XX XX XX XX
- **Adresse** : N'Djamena, Tchad

### Documentation
- **Guide utilisateur** : Disponible sur le site
- **FAQ** : Questions fréquentes
- **Assistant IA** : Support en ligne 24/7

## 📄 Licence

Ce projet est développé pour KADAMONA. Tous droits réservés.

## 🤝 Contribution

### Comment Contribuer
1. **Fork** le projet
2. **Créer** une branche feature
3. **Commit** vos changements
4. **Push** vers la branche
5. **Créer** une Pull Request

### Standards de Code
- **ESLint** : Linting JavaScript
- **Prettier** : Formatage du code
- **Conventional Commits** : Messages de commit
- **Code Review** : Validation obligatoire

---

**KADAMONA** - Connecter les talents du Tchad 🌟
