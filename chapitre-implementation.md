# Chapitre 4 : Implémentation et Environnement de Développement

## 1. Introduction

Dans ce chapitre, nous présentons l'environnement matériel et logiciel adopté pour le développement de la plateforme KGS Industrie, ainsi que les principales interfaces graphiques de l'application. Ce chapitre se compose de deux parties principales : la première détaille l'environnement de développement utilisé, et la seconde concerne la mise en œuvre concrète de la solution proposée avec la présentation des interfaces utilisateur les plus significatives.

## 2. Environnement de développement

### 2.1. Environnement matériel

L'environnement de développement de la plateforme KGS Industrie a été configuré sur un poste de travail moderne avec les caractéristiques suivantes :

**Configuration Principale :**
- **Processeur** : Intel Core i7-12700K (3.6 GHz, 12 cœurs)
- **Mémoire RAM** : 32 Go DDR4-3200 MHz
- **Stockage** : SSD NVMe 1 To (lecture/écriture 7000/6000 MB/s)
- **Carte graphique** : NVIDIA GeForce RTX 3070 (8 Go VRAM)
- **Réseau** : Connexion fibre optique 1 Gbps

**Infrastructure Réseau :**
- **Routeur principal** : Netgear Nighthawk AX6000 (Wi-Fi 6)
- **Switch réseau** : TP-Link 24 ports Gigabit
- **Serveur de développement local** : Node.js sur port 3000
- **Base de données locale** : PostgreSQL 14 sur port 5432

**Environnement Cloud :**
- **Hébergement frontend** : Vercel (CDN mondial)
- **Backend et base de données** : Supabase (AWS Europe)
- **Monitoring** : Vercel Analytics + Supabase Dashboard

### 2.2. Environnement logiciel

**Système d'exploitation :**
- **OS principal** : Windows 11 Pro (64-bit)
- **Terminal** : PowerShell 7.3 + Git Bash
- **Gestionnaire de versions** : Git 2.40.0

**Développement Frontend :**
- **Framework** : React 18.2.0
- **Build tool** : Vite 4.3.0
- **Gestionnaire de paquets** : npm 9.6.0
- **UI Library** : Material-UI (MUI) 5.14.0
- **Styling** : CSS3 + Styled Components
- **État global** : React Context API + useReducer

**Développement Backend :**
- **Runtime** : Node.js 18.16.0
- **Framework** : Supabase (PostgreSQL + APIs)
- **Base de données** : PostgreSQL 14.7
- **ORM** : Supabase Client (JavaScript)
- **Authentification** : Supabase Auth + WebAuthn

**Outils de développement :**
- **IDE** : Visual Studio Code 1.78.0
- **Extensions** : ES7+ React/Redux/React-Native snippets, Prettier, ESLint
- **Versioning** : Git + GitHub
- **API Testing** : Postman + Supabase Dashboard
- **Design** : Figma (maquettes), Mermaid (diagrammes)

**Services externes :**
- **Web Scraping** : Puppeteer + Cheerio
- **Email** : SendGrid API
- **Paiements** : Stripe API
- **Cartes** : Google Maps API
- **Monitoring** : Vercel Analytics

## 3. Principales interfaces graphiques

### 3.1. Page d'accueil et authentification

![Interface de connexion](interface-login.png)

L'interface de connexion propose une authentification moderne avec support des mots de passe traditionnels et des technologies biométriques (WebAuthn). L'interface utilise un design épuré avec un formulaire centré, des champs de saisie stylisés et des options d'authentification alternatives. La page intègre également la validation en temps réel des données saisies et des messages d'erreur contextuels.

### 3.2. Tableau de bord principal

![Tableau de bord](dashboard.png)

Le tableau de bord principal présente une vue d'ensemble des projets en cours avec des métriques clés (nombre de projets, coûts totaux, fournisseurs actifs). L'interface utilise des cartes interactives, des graphiques de tendances et un système de navigation intuitif. Chaque élément est cliquable et mène vers des vues détaillées, offrant une expérience utilisateur fluide et professionnelle.

### 3.3. Gestion des projets

![Gestion des projets](gestion-projets.png)

L'interface de gestion des projets permet la création, modification et suppression de projets avec un formulaire dynamique. Chaque projet affiche ses matériaux associés, son budget et son statut actuel. L'interface propose des filtres avancés, une recherche en temps réel et des actions en lot pour une gestion efficace de plusieurs projets simultanément.

### 3.4. Recherche de prix

![Recherche de prix](recherche-prix.png)

L'interface de recherche de prix constitue le cœur de l'application avec un formulaire de sélection des matériaux, des options de recherche (locale/internationale) et un bouton de lancement de recherche. L'interface affiche un indicateur de progression en temps réel et permet la configuration des paramètres de recherche avancés. Les résultats s'affichent de manière organisée avec des options de tri et de filtrage.

### 3.5. Résultats et comparaison de prix

![Résultats de recherche](resultats-prix.png)

L'interface des résultats présente les prix trouvés sous forme de tableau comparatif avec colonnes pour le fournisseur, le prix unitaire, le prix total, la devise et le délai de livraison. Chaque ligne est colorée selon le meilleur prix, et l'interface propose des options d'export (PDF, Excel) et de partage des résultats. Des graphiques de comparaison permettent une visualisation rapide des différences de prix.

### 3.6. Gestion des fournisseurs

![Gestion des fournisseurs](gestion-fournisseurs.png)

L'interface de gestion des fournisseurs permet l'ajout, la modification et la suppression de fournisseurs locaux et internationaux. Chaque fournisseur affiche ses informations de contact, ses spécialisations, ses méthodes de paiement et ses notes de satisfaction. L'interface intègre un système de géolocalisation pour les fournisseurs locaux et des indicateurs de performance pour le suivi de la qualité des services.

## 4. Conclusion

Ce chapitre a présenté l'environnement de développement complet utilisé pour la réalisation de la plateforme KGS Industrie, allant de la configuration matérielle et logicielle jusqu'aux interfaces utilisateur finales. L'environnement de développement moderne, basé sur React et Supabase, a permis de créer une application web performante et évolutive.

Les interfaces graphiques développées offrent une expérience utilisateur intuitive et professionnelle, facilitant la gestion des projets, la recherche de prix et la comparaison des fournisseurs. L'architecture technique choisie garantit la scalabilité et la maintenabilité de l'application, tout en offrant des performances optimales pour les utilisateurs finaux.

Cette implémentation réussie démontre la faisabilité technique de la solution proposée et constitue une base solide pour les évolutions futures de la plateforme KGS Industrie dans le secteur de la gestion des matériaux industriels au Maroc.


