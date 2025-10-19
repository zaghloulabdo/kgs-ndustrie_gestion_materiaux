# Diagrammes de Composant et de Déploiement - Plateforme KGS Industrie

## 1. Diagramme de Composants (Architecture Logicielle)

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

## 2. Diagramme de Déploiement (Architecture Matérielle)

```mermaid
graph TB
    subgraph "Client - Navigateur Web"
        Browser[Navigateur Web<br/>Chrome, Firefox, Safari, Edge]
    end

    subgraph "CDN - Cloudflare"
        CDN[CDN Cloudflare<br/>Distribution mondiale<br/>Cache statique]
    end

    subgraph "Load Balancer - AWS"
        LB[Load Balancer AWS<br/>Application Load Balancer<br/>SSL Termination]
    end

    subgraph "Frontend - Vercel/Netlify"
        Frontend[Application React<br/>Build statique<br/>Edge Functions]
    end

    subgraph "Backend - Supabase Cloud"
        subgraph "API Gateway"
            APIGateway[API Gateway<br/>Authentification<br/>Rate Limiting]
        end
        
        subgraph "Services Supabase"
            AuthService[Auth Service<br/>JWT Tokens<br/>OAuth Providers]
            DatabaseService[Database Service<br/>PostgreSQL<br/>Real-time subscriptions]
            StorageService[Storage Service<br/>File uploads<br/>CDN integration]
            EdgeFunctions[Edge Functions<br/>Serverless functions<br/>Global deployment]
        end
    end

    subgraph "Base de Données - AWS RDS"
        subgraph "PostgreSQL Cluster"
            PrimaryDB[(PostgreSQL Primary<br/>Read/Write operations<br/>High Availability)]
            ReplicaDB[(PostgreSQL Replica<br/>Read-only operations<br/>Backup & Recovery)]
        end
    end

    subgraph "Services Externes"
        subgraph "Web Scraping - Proxy Servers"
            Proxy1[Proxy Server 1<br/>Rotating IPs<br/>Anti-detection]
            Proxy2[Proxy Server 2<br/>Geographic distribution<br/>Rate limiting]
        end
        
        subgraph "Email Service - SendGrid"
            EmailService[SendGrid API<br/>Transactional emails<br/>Template management]
        end
        
        subgraph "Payment Gateway - Stripe"
            PaymentGateway[Stripe API<br/>Payment processing<br/>Webhook handling]
        end
        
        subgraph "Maps API - Google Maps"
            MapsAPI[Google Maps API<br/>Geocoding<br/>Distance calculation]
        end
    end

    subgraph "Monitoring & Logging"
        subgraph "Observability Stack"
            Monitoring[Prometheus + Grafana<br/>Metrics collection<br/>Alerting]
            Logging[ELK Stack<br/>Log aggregation<br/>Search & analysis]
            Tracing[Jaeger<br/>Distributed tracing<br/>Performance monitoring]
        end
    end

    subgraph "Security & Backup"
        subgraph "Security Services"
            WAF[Web Application Firewall<br/>DDoS protection<br/>SQL injection prevention]
            Backup[Automated Backups<br/>Point-in-time recovery<br/>Cross-region replication]
        end
    end

    %% Connexions principales
    Browser --> CDN
    CDN --> LB
    LB --> Frontend
    Frontend --> APIGateway
    APIGateway --> AuthService
    APIGateway --> DatabaseService
    APIGateway --> StorageService
    APIGateway --> EdgeFunctions

    %% Connexions base de données
    DatabaseService --> PrimaryDB
    DatabaseService --> ReplicaDB
    PrimaryDB --> ReplicaDB

    %% Connexions services externes
    EdgeFunctions --> Proxy1
    EdgeFunctions --> Proxy2
    EdgeFunctions --> EmailService
    EdgeFunctions --> PaymentGateway
    EdgeFunctions --> MapsAPI

    %% Connexions monitoring
    Frontend --> Monitoring
    APIGateway --> Logging
    DatabaseService --> Tracing
    EdgeFunctions --> Monitoring

    %% Connexions sécurité
    LB --> WAF
    PrimaryDB --> Backup
    ReplicaDB --> Backup

    %% Styles
    classDef clientNode fill:#e1f5fe
    classDef cdnNode fill:#f3e5f5
    classDef frontendNode fill:#e8f5e8
    classDef backendNode fill:#fff3e0
    classDef databaseNode fill:#fce4ec
    classDef externalNode fill:#f1f8e9
    classDef monitoringNode fill:#e0f2f1
    classDef securityNode fill:#ffebee

    class Browser clientNode
    class CDN cdnNode
    class Frontend frontendNode
    class APIGateway,AuthService,DatabaseService,StorageService,EdgeFunctions backendNode
    class PrimaryDB,ReplicaDB databaseNode
    class Proxy1,Proxy2,EmailService,PaymentGateway,MapsAPI externalNode
    class Monitoring,Logging,Tracing monitoringNode
    class WAF,Backup securityNode
```

## Instructions d'Utilisation

### Pour utiliser ces codes :

1. **Copiez le code Mermaid** du diagramme souhaité
2. **Allez sur** [Mermaid Live Editor](https://mermaid.live/)
3. **Collez le code** dans l'éditeur
4. **Générez le diagramme** automatiquement
5. **Exportez** en PNG, SVG ou PDF selon vos besoins

### Description des Diagrammes

#### Diagramme de Composants
- **Frontend** : Interface utilisateur React avec ses composants
- **Services Frontend** : Logique métier côté client
- **Backend** : APIs Supabase pour l'authentification et les données
- **Base de Données** : Tables PostgreSQL pour le stockage
- **Services Externes** : Intégrations tierces (web scraping, email, paiement)
- **Infrastructure** : CDN, load balancer, proxy

#### Diagramme de Déploiement
- **Client** : Navigateur web de l'utilisateur
- **CDN** : Distribution de contenu statique
- **Load Balancer** : Répartition de charge
- **Frontend** : Application React déployée
- **Backend** : Services Supabase cloud
- **Base de Données** : Cluster PostgreSQL avec réplication
- **Services Externes** : APIs et services tiers
- **Monitoring** : Observabilité et logs
- **Sécurité** : WAF et sauvegarde


