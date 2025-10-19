# Diagrammes Simplifiés - Plateforme KGS Industrie

## 1. Diagramme de Composants (Version Simple)

```mermaid
graph TB
    subgraph "Interface Utilisateur"
        UI[Interface Web]
    end

    subgraph "Services Principaux"
        Auth[Service Authentification]
        Search[Service Recherche Prix]
        Email[Service Email]
    end

    subgraph "Base de Données"
        DB[(Base de Données<br/>PostgreSQL)]
    end

    subgraph "Services Externes"
        Web[Web Scraping]
        EmailExt[Fournisseur Email]
    end

    %% Connexions simples
    UI --> Auth
    UI --> Search
    UI --> Email
    
    Auth --> DB
    Search --> DB
    Search --> Web
    Email --> EmailExt
```

## 2. Diagramme de Déploiement (Version Simple)

```mermaid
graph TB
    subgraph "Client"
        Browser[Navigateur Web]
    end

    subgraph "Serveur Web"
        WebServer[Serveur Web<br/>React + Node.js]
    end

    subgraph "Base de Données"
        Database[(PostgreSQL<br/>Base de Données)]
    end

    subgraph "Services Externes"
        WebAPI[API Web Scraping]
        EmailAPI[API Email]
    end

    %% Connexions simples
    Browser --> WebServer
    WebServer --> Database
    WebServer --> WebAPI
    WebServer --> EmailAPI
```

## Instructions d'Utilisation

### Pour utiliser ces codes :

1. **Copiez le code Mermaid** du diagramme souhaité
2. **Allez sur** [Mermaid Live Editor](https://mermaid.live/)
3. **Collez le code** dans l'éditeur
4. **Générez le diagramme** automatiquement
5. **Exportez** en PNG, SVG ou PDF selon vos besoins

### Description des Diagrammes Simplifiés

#### Diagramme de Composants Simple
- **Interface Utilisateur** : Interface web principale
- **Services Principaux** : Authentification, recherche de prix, email
- **Base de Données** : Stockage des données
- **Services Externes** : Web scraping et fournisseur email

#### Diagramme de Déploiement Simple
- **Client** : Navigateur web de l'utilisateur
- **Serveur Web** : Application React + Node.js
- **Base de Données** : PostgreSQL
- **Services Externes** : APIs pour web scraping et email

Ces diagrammes sont beaucoup plus simples et faciles à comprendre, parfaits pour une présentation basique de l'architecture de votre plateforme KGS Industrie.


