# 🔧 Configuration Supabase - Guide Complet

## 📋 Étapes de Configuration

### 1. Créer un projet Supabase

1. Allez sur [https://supabase.com](https://supabase.com)
2. Créez un compte ou connectez-vous
3. Cliquez sur "New Project"
4. Choisissez votre organisation
5. Donnez un nom à votre projet (ex: "gestion-materiaux")
6. Créez un mot de passe pour la base de données
7. Choisissez une région (Europe pour de meilleures performances)
8. Cliquez sur "Create new project"

### 2. Exécuter le Script SQL

1. Dans votre projet Supabase, allez dans "SQL Editor"
2. Cliquez sur "New Query"
3. Copiez tout le contenu du fichier `supabase-schema.sql`
4. Collez-le dans l'éditeur SQL
5. Cliquez sur "Run" pour exécuter le script

### 3. Récupérer les Clés API

1. Allez dans "Settings" > "API"
2. Copiez les informations suivantes :
   - **URL du projet** (ex: `https://vgjzntxyghfmibcleyno.supabase.co`)
   - **Clé anonyme** (anon key)

### 4. Mettre à Jour la Configuration

1. Ouvrez le fichier `src/services/supabaseClient.js`
2. Remplacez les valeurs par vos vraies clés :

```javascript
const supabaseUrl = 'VOTRE_URL_SUPABASE';
const supabaseAnonKey = 'VOTRE_CLE_ANONYME';
```

### 5. Configuration des Variables d'Environnement (Optionnel)

Pour plus de sécurité, créez un fichier `.env` à la racine du projet :

```env
REACT_APP_SUPABASE_URL=votre_url_supabase
REACT_APP_SUPABASE_ANON_KEY=votre_cle_anonyme
REACT_APP_GOOGLE_API_KEY=votre_cle_google_api
REACT_APP_BING_API_KEY=votre_cle_bing_api
```

Puis mettez à jour `supabaseClient.js` :

```javascript
const supabaseUrl = process.env.REACT_APP_SUPABASE_URL;
const supabaseAnonKey = process.env.REACT_APP_SUPABASE_ANON_KEY;
```

## 🔍 Configuration des APIs de Recherche (Optionnel)

### Google Custom Search API

1. Allez sur [Google Cloud Console](https://console.cloud.google.com/)
2. Créez un projet ou sélectionnez un existant
3. Activez l'API "Custom Search API"
4. Créez des identifiants (clé API)
5. Allez sur [Google Programmable Search Engine](https://programmablesearchengine.google.com/)
6. Créez un moteur de recherche personnalisé
7. Notez l'ID du moteur de recherche

### Bing Search API

1. Allez sur [Microsoft Azure Portal](https://portal.azure.com/)
2. Créez une ressource "Bing Search v7"
3. Récupérez la clé d'abonnement

## 📊 Structure de la Base de Données

Après l'exécution du script, vous aurez les tables suivantes :

### Tables Principales
- **projects** : Projets de construction
- **materials** : Matériaux par projet
- **suppliers** : Fournisseurs et leurs informations
- **supplier_prices** : Prix des matériaux par fournisseur

### Tables de Recherche
- **price_searches** : Historique des recherches de prix
- **search_results** : Résultats détaillés des recherches
- **web_sources** : Sources web pour la recherche

## 🧪 Test de la Configuration

1. Démarrez l'application : `npm start`
2. Créez un nouveau projet
3. Ajoutez quelques matériaux
4. Lancez une recherche de prix
5. Vérifiez que les résultats s'affichent correctement

## 🔒 Sécurité

### RLS (Row Level Security)

Le script SQL configure automatiquement les politiques RLS :

```sql
-- Exemple de politique pour les projets
ALTER TABLE projects ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Users can view their own projects" ON projects
  FOR SELECT USING (auth.uid() = user_id);
```

### Permissions

- **Anon** : Lecture seule sur les fournisseurs et prix
- **Authenticated** : Lecture/écriture sur les projets et matériaux

## 🚨 Dépannage

### Erreur de Connexion
- Vérifiez l'URL et la clé dans `supabaseClient.js`
- Assurez-vous que le projet Supabase est actif

### Erreur de Tables
- Vérifiez que le script SQL a été exécuté complètement
- Regardez les logs dans la console Supabase

### Erreur de Recherche
- Vérifiez que les tables contiennent des données
- Consultez la console du navigateur pour les erreurs

## 📈 Optimisation

### Index
Le script crée automatiquement des index pour optimiser les performances :

```sql
CREATE INDEX idx_materials_project_id ON materials(project_id);
CREATE INDEX idx_supplier_prices_material ON supplier_prices(material_name);
```

### Monitoring
- Utilisez le dashboard Supabase pour surveiller les performances
- Activez les logs pour déboguer les requêtes

## 🔄 Mise à Jour

Pour ajouter de nouveaux fournisseurs ou matériaux :

```sql
-- Ajouter un nouveau fournisseur
INSERT INTO suppliers (name, type, location, rating) 
VALUES ('Nouveau Fournisseur', 'local', 'Casablanca', 4.5);

-- Ajouter des prix
INSERT INTO supplier_prices (supplier_id, material_name, price_per_unit) 
VALUES (1, 'Ciment', 45.00);
```

## 📞 Support

En cas de problème :
1. Vérifiez les logs dans la console Supabase
2. Consultez la documentation Supabase
3. Vérifiez la console du navigateur pour les erreurs JavaScript




