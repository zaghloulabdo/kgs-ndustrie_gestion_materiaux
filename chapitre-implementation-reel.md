# Chapitre 4 : Implémentation et Environnement de Développement

## 1. Introduction

Dans ce chapitre, nous présentons l'environnement matériel et logiciel adopté pour le développement de la plateforme KGS Industrie, ainsi que les principales interfaces graphiques de l'application. Ce chapitre se compose de deux parties principales : la première détaille l'environnement de développement utilisé, et la seconde concerne la mise en œuvre concrète de la solution proposée avec la présentation des interfaces utilisateur les plus significatives.

## 2. Environnement de développement

### 2.1. Environnement matériel

L'environnement de développement de la plateforme KGS Industrie a été configuré sur un poste de travail standard avec les caractéristiques suivantes :

**Configuration Principale :**
- **Processeur** : Intel Core i5 ou équivalent (2.5+ GHz)
- **Mémoire RAM** : 8 Go DDR4 minimum
- **Stockage** : SSD 256 Go (lecture/écriture rapide)
- **Réseau** : Connexion internet stable (10+ Mbps)

**Infrastructure Réseau :**
- **Développement local** : Serveur de développement React sur port 3000
- **Proxy local** : Serveur Express.js sur port 5000
- **Base de données** : Supabase PostgreSQL (cloud)
- **Hébergement** : Vercel (déploiement automatique)

### 2.2. Environnement logiciel

**Système d'exploitation :**
- **OS principal** : Windows 10/11 ou macOS
- **Terminal** : PowerShell, Command Prompt ou Terminal
- **Gestionnaire de versions** : Git

**Développement Frontend :**
- **Framework** : React 19.1.0
- **Build tool** : Create React App (react-scripts 5.0.1)
- **Gestionnaire de paquets** : npm
- **Styling** : CSS3 personnalisé
- **État global** : React Context API + useState/useEffect

**Développement Backend :**
- **Runtime** : Node.js 18+
- **Framework** : Express.js 4.19.2
- **Base de données** : Supabase (PostgreSQL)
- **Client BDD** : @supabase/supabase-js
- **Authentification** : Supabase Auth

**Outils de développement :**
- **IDE** : Visual Studio Code
- **Extensions** : React snippets, Prettier, ESLint
- **Versioning** : Git + GitHub
- **API Testing** : Supabase Dashboard
- **Déploiement** : Vercel (intégration GitHub)

**Services externes utilisés :**
- **Base de données** : Supabase (PostgreSQL cloud)
- **Authentification** : Supabase Auth
- **Hébergement** : Vercel
- **Web Scraping** : Service personnalisé (simulation)
- **Export PDF** : jsPDF + jspdf-autotable
- **Envoi d'emails** : EmailJS (templates transactionnels)

## 3. Principales interfaces graphiques

### 3.1. Page d'accueil et authentification

L'interface de connexion propose une authentification moderne avec support des mots de passe traditionnels et des technologies biométriques (Face ID via caméra). L'interface utilise un design épuré avec un formulaire centré, des champs de saisie stylisés et des options d'authentification alternatives. La page intègre également la validation en temps réel des données saisies et des messages d'erreur contextuels, ainsi qu'une démonstration de reconnaissance faciale locale.

### 3.2. Tableau de bord principal

Le tableau de bord principal présente une vue d'ensemble des projets en cours avec un système de navigation intuitif dans la sidebar. L'interface utilise des cartes interactives, un sélecteur de thème (clair/sombre), un sélecteur de couleur d'accent personnalisable et un système de navigation fluide. Chaque section est cliquable et mène vers des vues détaillées, offrant une expérience utilisateur moderne et professionnelle.

### 3.3. Gestion des projets

L'interface de gestion des projets permet la création, modification et suppression de projets avec un formulaire dynamique. Chaque projet affiche ses matériaux associés avec possibilité d'ajout en temps réel. L'interface propose un formulaire de création de projet avec gestion dynamique des matériaux, validation des données et intégration directe avec la base de données Supabase pour la persistance des données.

### 3.4. Recherche de prix

L'interface de recherche de prix constitue le cœur de l'application avec un système de recherche automatique sophistiqué. L'interface affiche un indicateur de progression en temps réel, des informations détaillées sur les sources de recherche (fournisseurs locaux, internationaux, e-commerce), et un système de simulation de recherche avec barre de progression. Les fonctionnalités incluent la recherche sur 10+ sources, la comparaison de prix en temps réel, et l'envoi automatique d'emails aux fournisseurs avec la liste des matériaux recherchés via le service EmailJS.

### 3.5. Résultats et comparaison de prix

L'interface des résultats présente les prix trouvés sous forme de tableau comparatif avec deux modes d'affichage : tous les résultats ou seulement les meilleurs prix. Chaque résultat affiche le fournisseur, le prix unitaire, le prix total, la devise, le délai de livraison et les notes de satisfaction. L'interface propose des liens directs vers les sites sources et un système de badges pour identifier les meilleurs prix.

### 3.6. Export PDF des résultats

L'interface d'export PDF permet la génération de rapports détaillés des résultats de recherche de prix. L'interface utilise la bibliothèque jsPDF avec jspdf-autotable pour créer des documents PDF professionnels contenant un tableau complet des prix trouvés, un résumé global du projet, les informations des fournisseurs et les détails de livraison. Le système intègre la conversion automatique des devises et la mise en forme des données pour un rapport clair et structuré.

### 3.7. Gestion des matériaux

L'interface de gestion des matériaux permet l'affichage et la gestion des matériaux associés à un projet sélectionné. L'interface intègre un système de sélection de projet, l'affichage dynamique des matériaux avec leurs quantités, et la possibilité de lancer des recherches de prix directement depuis cette interface. Chaque matériau est affiché avec ses détails complets et des actions contextuelles.

## 4. Conclusion

Ce chapitre a présenté l'environnement de développement complet utilisé pour la réalisation de la plateforme KGS Industrie, allant de la configuration matérielle et logicielle jusqu'aux interfaces utilisateur finales. L'environnement de développement moderne, basé sur React et Supabase, a permis de créer une application web performante et évolutive.

Les interfaces graphiques développées offrent une expérience utilisateur intuitive et professionnelle, facilitant la gestion des projets, la recherche de prix et la comparaison des fournisseurs. L'architecture technique choisie garantit la scalabilité et la maintenabilité de l'application, tout en offrant des performances optimales pour les utilisateurs finaux.

Cette implémentation réussie démontre la faisabilité technique de la solution proposée et constitue une base solide pour les évolutions futures de la plateforme KGS Industrie dans le secteur de la gestion des matériaux industriels au Maroc.
