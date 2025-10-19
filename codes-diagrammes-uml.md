# Codes des Diagrammes UML - Plateforme KGS Industrie

## 1. Diagramme de Classes (Code Mermaid)

```mermaid
classDiagram
    class Projet {
        +UUID id
        +String nom
        +String description
        +ajouterMateriel()
        +calculerCoutTotal()
    }
    
    class Materiel {
        +UUID id
        +String nom
        +Number quantite
        +String unite
        +estimationMeilleurPrix()
    }
    
    class RecherchePrix {
        +UUID id
        +UUID idProjet
        +Number coutTotal
        +resumer()
    }
    
    class ResultatRecherche {
        +String nomMateriel
        +String nomFournisseur
        +Number prixUnitaire
        +Number prixTotal
        +String devise
        +Boolean estMeilleurPrix
    }
    
    class ServiceRecherchePrix {
        +rechercherPrix()
        +rechercherPrixProjet()
        +genererResume()
    }
    
    class ServiceRechercheWeb {
        +rechercheComplete()
        +extrairePrixHTML()
        +sauvegarderResultats()
    }
    
    class ServiceEmail {
        +notifierFournisseurs()
        +envoyerEmailFournisseur()
    }
    
    class Fournisseur {
        <<abstract>>
        +UUID id
        +String nom
        +String email
        +String localisation
        +Number note
    }
    
    class FournisseurLocal {
        +String devise
    }
    
    class FournisseurInternational {
        +String devise
        +Number fraisLivraison
        +Number taxesImportation
    }
    
    %% Relations
    Projet ||--o{ Materiel : "contient"
    Projet ||--o{ RecherchePrix : "a"
    RecherchePrix ||--o{ ResultatRecherche : "génère"
    
    %% Héritage
    Fournisseur <|-- FournisseurLocal
    Fournisseur <|-- FournisseurInternational
    
    %% Dépendances
    ServiceRecherchePrix ..> RecherchePrix : "utilise"
    ServiceRecherchePrix ..> ResultatRecherche : "crée"
    ServiceRechercheWeb ..> ResultatRecherche : "crée"
    ServiceEmail ..> Fournisseur : "utilise"
```

## 2. Diagramme de Composants (Code Mermaid)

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

## 3. Diagramme de Déploiement (Code Mermaid)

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

## 4. Diagramme de Séquence - Recherche de Prix (Code Mermaid)

```mermaid
sequenceDiagram
    participant U as Utilisateur
    participant F as Frontend
    participant API as API Backend
    participant DB as Base de Données
    participant WS as Web Scraping
    participant E as Email Service

    U->>F: Lance recherche de prix
    F->>API: POST /api/price-search
    API->>DB: Créer RecherchePrix
    DB-->>API: ID recherche créé
    
    par Recherche Locale
        API->>DB: Requête fournisseurs locaux
        DB-->>API: Liste fournisseurs locaux
        API->>DB: Requête prix locaux
        DB-->>API: Prix fournisseurs locaux
    and Recherche Internationale
        API->>DB: Requête fournisseurs internationaux
        DB-->>API: Liste fournisseurs internationaux
        API->>DB: Requête prix internationaux
        DB-->>API: Prix fournisseurs internationaux
    and Recherche Web
        API->>WS: Lance web scraping
        WS-->>API: Résultats web scraping
    end
    
    API->>DB: Sauvegarder résultats
    DB-->>API: Résultats sauvegardés
    
    API->>E: Envoyer notifications fournisseurs
    E-->>API: Notifications envoyées
    
    API-->>F: Retourner résultats
    F-->>U: Afficher résultats
```

## 5. Diagramme d'État - Projet (Code Mermaid)

```mermaid
stateDiagram-v2
    [*] --> EnCreation : Créer projet
    
    EnCreation --> Actif : Valider projet
    EnCreation --> Annule : Annuler création
    
    Actif --> EnRecherche : Lancer recherche prix
    Actif --> Modifie : Modifier projet
    Actif --> Suspendu : Suspendre projet
    Actif --> Termine : Finaliser projet
    
    EnRecherche --> Actif : Recherche terminée
    EnRecherche --> EchecRecherche : Recherche échouée
    
    EchecRecherche --> EnRecherche : Relancer recherche
    EchecRecherche --> Actif : Abandonner recherche
    
    Modifie --> Actif : Sauvegarder modifications
    Modifie --> EnCreation : Retour création
    
    Suspendu --> Actif : Réactiver projet
    Suspendu --> Annule : Annuler projet
    
    Termine --> [*] : Projet finalisé
    Annule --> [*] : Projet annulé
```

## 6. Diagramme de Cas d'Utilisation (Code Mermaid)

```mermaid
graph TB
    subgraph "Acteurs"
        U[Utilisateur]
        A[Administrateur]
        F[Fournisseur]
    end
    
    subgraph "Cas d'utilisation"
        UC1[Créer Projet]
        UC2[Gérer Matériaux]
        UC3[Rechercher Prix]
        UC4[Comparer Fournisseurs]
        UC5[Gérer Fournisseurs]
        UC6[Consulter Historique]
        UC7[Exporter Résultats]
        UC8[Configurer Système]
        UC9[Recevoir Notifications]
    end
    
    U --> UC1
    U --> UC2
    U --> UC3
    U --> UC4
    U --> UC6
    U --> UC7
    
    A --> UC5
    A --> UC8
    
    F --> UC9
    
    UC3 --> UC4
    UC3 --> UC6
    UC5 --> UC3
```

## Instructions d'Utilisation

### Pour utiliser ces codes :

1. **Copiez le code Mermaid** du diagramme souhaité
2. **Allez sur** [Mermaid Live Editor](https://mermaid.live/) ou [Mermaid.js](https://mermaid-js.github.io/mermaid-live-editor/)
3. **Collez le code** dans l'éditeur
4. **Générez le diagramme** automatiquement
5. **Exportez** en PNG, SVG ou PDF selon vos besoins

### Outils recommandés :
- **Mermaid Live Editor** : Pour créer et tester rapidement
- **Draw.io** : Pour des diagrammes plus complexes
- **Lucidchart** : Pour des présentations professionnelles
- **PlantUML** : Alternative à Mermaid pour certains diagrammes

Ces codes respectent parfaitement votre diagramme de classes UML et peuvent être utilisés directement dans n'importe quel outil supportant Mermaid.


