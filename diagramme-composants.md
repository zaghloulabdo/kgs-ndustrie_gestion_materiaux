# Diagramme de Composants - Architecture Logicielle

## 3.4.1. Architecture logicielle

```mermaid
graph TB
    subgraph "Frontend (React)"
        UI[Interface Utilisateur]
        Login[Composant Login]
        ProjectForm[Formulaire Projet]
        MaterialList[Liste Matériaux]
        PriceSearch[Recherche Prix]
        PriceResults[Résultats Prix]
        PriceComparison[Comparaison Prix]
    end

    subgraph "Services Frontend"
        AuthService[Service Authentification]
        PriceSearchService[Service Recherche Prix]
        WebSearchService[Service Recherche Web]
        EmailService[Service Email]
        CameraService[Service Caméra/Face ID]
        PasskeyService[Service Passkey]
        WebAuthnService[Service WebAuthn]
    end

    subgraph "Backend (Supabase)"
        AuthAPI[API Authentification]
        DatabaseAPI[API Base de Données]
        StorageAPI[API Stockage]
        FunctionsAPI[API Fonctions Edge]
    end

    subgraph "Base de Données PostgreSQL"
        ProjectsDB[(Table Projets)]
        MaterialsDB[(Table Matériaux)]
        SuppliersDB[(Table Fournisseurs)]
        PricesDB[(Table Prix)]
        SearchResultsDB[(Table Résultats)]
    end

    subgraph "Services Externes"
        WebScraping[Web Scraping]
        EmailProvider[Fournisseur Email]
        PaymentGateway[Passerelle Paiement]
        MapsAPI[API Cartes]
    end

    subgraph "Infrastructure"
        CDN[CDN]
        LoadBalancer[Load Balancer]
        Proxy[Proxy Server]
    end

    %% Connexions Frontend
    UI --> Login
    UI --> ProjectForm
    UI --> MaterialList
    UI --> PriceSearch
    UI --> PriceResults
    UI --> PriceComparison

    %% Connexions Services
    Login --> AuthService
    PriceSearch --> PriceSearchService
    PriceSearch --> WebSearchService
    PriceSearch --> EmailService
    Login --> CameraService
    Login --> PasskeyService
    Login --> WebAuthnService

    %% Connexions Backend
    AuthService --> AuthAPI
    PriceSearchService --> DatabaseAPI
    WebSearchService --> DatabaseAPI
    EmailService --> FunctionsAPI
    CameraService --> AuthAPI
    PasskeyService --> AuthAPI
    WebAuthnService --> AuthAPI

    %% Connexions Base de Données
    DatabaseAPI --> ProjectsDB
    DatabaseAPI --> MaterialsDB
    DatabaseAPI --> SuppliersDB
    DatabaseAPI --> PricesDB
    DatabaseAPI --> SearchResultsDB

    %% Connexions Services Externes
    WebSearchService --> WebScraping
    EmailService --> EmailProvider
    PriceSearchService --> PaymentGateway
    PriceSearchService --> MapsAPI

    %% Connexions Infrastructure
    UI --> CDN
    AuthAPI --> LoadBalancer
    DatabaseAPI --> LoadBalancer
    FunctionsAPI --> LoadBalancer
    LoadBalancer --> Proxy
    Proxy --> WebScraping
```

## Description des Composants

### Frontend (React)
- **Interface Utilisateur** : Composant principal orchestrant l'ensemble de l'application
- **Composant Login** : Gestion de l'authentification utilisateur
- **Formulaire Projet** : Création et modification des projets
- **Liste Matériaux** : Affichage et gestion des matériaux
- **Recherche Prix** : Interface de recherche de prix
- **Résultats Prix** : Affichage des résultats de recherche
- **Comparaison Prix** : Comparaison entre différents fournisseurs

### Services Frontend
- **Service Authentification** : Gestion des sessions et tokens
- **Service Recherche Prix** : Logique métier pour la recherche de prix
- **Service Recherche Web** : Intégration avec les moteurs de recherche
- **Service Email** : Envoi de notifications et emails
- **Service Caméra/Face ID** : Authentification biométrique
- **Service Passkey** : Authentification par clé d'accès
- **Service WebAuthn** : Standard d'authentification web

### Backend (Supabase)
- **API Authentification** : Gestion des utilisateurs et sessions
- **API Base de Données** : CRUD operations sur les données
- **API Stockage** : Gestion des fichiers et documents
- **API Fonctions Edge** : Fonctions serverless pour la logique métier

### Base de Données PostgreSQL
- **Table Projets** : Stockage des projets et leurs métadonnées
- **Table Matériaux** : Catalogue des matériaux disponibles
- **Table Fournisseurs** : Répertoire des fournisseurs locaux et internationaux
- **Table Prix** : Historique des prix par fournisseur
- **Table Résultats** : Résultats des recherches de prix

### Services Externes
- **Web Scraping** : Extraction de données depuis les sites web
- **Fournisseur Email** : Service d'envoi d'emails
- **Passerelle Paiement** : Traitement des paiements
- **API Cartes** : Services de géolocalisation

### Infrastructure
- **CDN** : Distribution de contenu statique
- **Load Balancer** : Répartition de charge
- **Proxy Server** : Gestion des requêtes et sécurité


