# 🏗️ Gestion de Matériaux - Plateforme de Recherche de Prix

Une application React moderne pour la gestion de projets de construction avec recherche automatique de prix sur le web et chez les fournisseurs.

## ✨ Fonctionnalités Principales

### 📋 Gestion de Projets
- Création de nouveaux projets avec nom personnalisé
- Liste et sélection des projets existants
- Interface intuitive pour la gestion des matériaux

### 🔍 Recherche Automatique de Prix
- **Recherche multi-sources** : Interroge automatiquement 10+ sources de prix
- **Fournisseurs locaux** : Recherche chez les fournisseurs marocains
- **Fournisseurs internationaux** : Chine, Inde, etc.
- **Sites e-commerce** : Jumia, Avito, Amazon, AliExpress
- **Comparaison intelligente** : Trie automatiquement par prix et qualité

### 📊 Analyse et Rapports
- Résumé global des coûts par devise
- Meilleurs prix identifiés pour chaque matériau
- Délais de livraison estimés
- Évaluation de la qualité des fournisseurs
- Export PDF détaillé avec toutes les informations

### 💱 Gestion Multi-Devises
- Conversion automatique EUR → MAD
- Affichage des prix en différentes devises
- Calcul des coûts totaux par devise

## 🚀 Installation et Démarrage

### Prérequis
- Node.js (version 14 ou supérieure)
- npm ou yarn
- Compte Supabase (gratuit)

### Installation
```bash
# Cloner le projet
git clone [url-du-repo]
cd gestion-materiaux

# Installer les dépendances
npm install

# Configurer Supabase (voir SETUP-SUPABASE.md)
# 1. Créer un projet sur Supabase
# 2. Exécuter le script SQL (supabase-schema.sql)
# 3. Mettre à jour les clés dans src/services/supabaseClient.js

# Démarrer l'application
npm start
```

L'application sera accessible sur `http://localhost:3000`

### Configuration Rapide

1. **Créer un projet Supabase** : [https://supabase.com](https://supabase.com)
2. **Exécuter le script SQL** : Copier le contenu de `supabase-schema.sql` dans l'éditeur SQL de Supabase
3. **Mettre à jour les clés** : Remplacer les clés dans `src/services/supabaseClient.js`
4. **Démarrer l'application** : `npm start`

Pour une configuration détaillée, consultez [SETUP-SUPABASE.md](SETUP-SUPABASE.md)

## 🛠️ Technologies Utilisées

- **Frontend** : React 19.1.0
- **Base de données** : Supabase (PostgreSQL)
- **APIs externes** : 
  - Exchange Rate API (conversion de devises)
  - Simulation d'APIs fournisseurs
- **Libraries** :
  - `axios` : Requêtes HTTP
  - `jspdf` + `jspdf-autotable` : Export PDF
  - `react-scripts` : Build et développement

## 📁 Structure du Projet

```
src/
├── components/              # Composants React
│   ├── MaterialList.js         # Liste des matériaux
│   ├── PriceComparison.js      # Comparaison simple
│   ├── PriceSearchButton.js    # Bouton de recherche
│   ├── PriceSearchResults.js   # Résultats de recherche
│   ├── ProjectForm.js          # Formulaire de projet
│   └── ProjectList.js          # Liste des projets
├── pages/
│   └── Home.js                # Page d'accueil
├── services/
│   ├── supabaseClient.js      # Configuration Supabase
│   └── priceSearchService.js  # Service de recherche de prix
└── App.js                     # Composant principal
```

## 🔧 Configuration

### Base de Données Supabase
1. Créer un projet sur [Supabase](https://supabase.com)
2. Créer les tables suivantes :

```sql
-- Table des projets
CREATE TABLE projects (
  id SERIAL PRIMARY KEY,
  name VARCHAR(255) NOT NULL,
  created_at TIMESTAMP DEFAULT NOW()
);

-- Table des matériaux
CREATE TABLE materials (
  id SERIAL PRIMARY KEY,
  name VARCHAR(255) NOT NULL,
  quantity INTEGER NOT NULL,
  project_id INTEGER REFERENCES projects(id),
  created_at TIMESTAMP DEFAULT NOW()
);
```

3. Mettre à jour les clés dans `src/services/supabaseClient.js`

## 📖 Guide d'Utilisation

### 1. Créer un Projet
1. Remplir le formulaire "Nom du projet"
2. Ajouter les matériaux nécessaires avec leurs quantités
3. Cliquer sur "Créer le projet"

### 2. Rechercher les Prix
1. Sélectionner un projet dans la liste
2. Cliquer sur "🔍 Recherche Automatique de Prix"
3. Attendre la fin de la recherche (2-5 minutes)
4. Consulter les résultats détaillés

### 3. Analyser les Résultats
- **Résumé global** : Coût total et répartition par devise
- **Meilleurs prix** : Fournisseurs recommandés par matériau
- **Détails complets** : Tous les résultats trouvés
- **Export PDF** : Rapport complet téléchargeable

## 🎯 Sources de Recherche Simulées

### Fournisseurs Locaux (Maroc)
- Fournisseur Local A (Casablanca)
- Fournisseur Local B (Rabat)
- Marketplace Local

### Fournisseurs Internationaux
- Fournisseur International A (Chine)
- Fournisseur International B (Inde)

### Sites E-commerce
- Jumia
- Avito
- MarocAnnonces
- Amazon
- AliExpress

## 🔮 Améliorations Futures

- [ ] Intégration d'APIs réelles de fournisseurs
- [ ] Système de notifications par email
- [ ] Historique des prix et tendances
- [ ] Interface mobile optimisée
- [ ] Système d'authentification utilisateur
- [ ] Gestion des commandes et suivi
- [ ] Intégration avec des ERP

## 🤝 Contribution

Les contributions sont les bienvenues ! N'hésitez pas à :
1. Fork le projet
2. Créer une branche pour votre fonctionnalité
3. Commiter vos changements
4. Pousser vers la branche
5. Ouvrir une Pull Request

## 📄 Licence

Ce projet est sous licence MIT. Voir le fichier `LICENSE` pour plus de détails.

## 📞 Support

Pour toute question ou problème :
- Ouvrir une issue sur GitHub
- Contacter l'équipe de développement

---

**Développé avec ❤️ pour optimiser la gestion de matériaux de construction**
