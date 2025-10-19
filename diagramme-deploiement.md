# Diagramme de Déploiement - Architecture Matérielle

## 3.4.2. Architecture matérielle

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

## Description des Nœuds et Connexions

### Nœuds Principaux

#### 1. **Client - Navigateur Web**
- **Rôle** : Interface utilisateur finale
- **Technologies** : HTML5, CSS3, JavaScript ES6+, React
- **Fonctionnalités** : Rendu de l'interface, gestion des interactions utilisateur

#### 2. **CDN - Cloudflare**
- **Rôle** : Distribution de contenu statique
- **Technologies** : Cloudflare CDN
- **Fonctionnalités** : Cache des assets statiques, distribution mondiale, optimisation des performances

#### 3. **Load Balancer - AWS**
- **Rôle** : Répartition de charge et terminaison SSL
- **Technologies** : AWS Application Load Balancer
- **Fonctionnalités** : Distribution des requêtes, gestion de la haute disponibilité

#### 4. **Frontend - Vercel/Netlify**
- **Rôle** : Application React déployée
- **Technologies** : React, Vercel/Netlify
- **Fonctionnalités** : Build statique, Edge Functions, déploiement automatique

#### 5. **Backend - Supabase Cloud**
- **Rôle** : Services backend et API
- **Technologies** : Supabase, PostgreSQL, Edge Functions
- **Fonctionnalités** : Authentification, base de données, stockage, fonctions serverless

#### 6. **Base de Données - AWS RDS**
- **Rôle** : Stockage persistant des données
- **Technologies** : PostgreSQL sur AWS RDS
- **Fonctionnalités** : Haute disponibilité, sauvegarde automatique, réplication

#### 7. **Services Externes**
- **Web Scraping** : Serveurs proxy pour l'extraction de données
- **Email Service** : SendGrid pour l'envoi d'emails
- **Payment Gateway** : Stripe pour le traitement des paiements
- **Maps API** : Google Maps pour la géolocalisation

#### 8. **Monitoring & Logging**
- **Rôle** : Observabilité et monitoring
- **Technologies** : Prometheus, Grafana, ELK Stack, Jaeger
- **Fonctionnalités** : Métriques, logs, tracing distribué

#### 9. **Security & Backup**
- **Rôle** : Sécurité et sauvegarde
- **Technologies** : WAF, sauvegarde automatisée
- **Fonctionnalités** : Protection DDoS, prévention des injections, récupération de données

### Supports de Communication

1. **HTTPS/TLS 1.3** : Communication sécurisée entre tous les nœuds
2. **WebSocket** : Communication temps réel pour les subscriptions
3. **REST API** : Communication asynchrone pour les opérations CRUD
4. **GraphQL** : Requêtes optimisées pour les données complexes
5. **Message Queue** : Communication asynchrone pour les tâches en arrière-plan

### Caractéristiques de l'Architecture

- **Scalabilité** : Architecture microservices avec auto-scaling
- **Haute Disponibilité** : Redondance et failover automatique
- **Sécurité** : Chiffrement end-to-end, authentification multi-facteurs
- **Performance** : CDN, cache, optimisation des requêtes
- **Monitoring** : Observabilité complète avec métriques, logs et tracing


