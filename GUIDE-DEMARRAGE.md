# 🚀 Guide de Démarrage - Recherche Web Réelle

## ✅ Configuration Terminée

Vos clés API Google sont maintenant configurées :
- **API Key**: `AIzaSyCDsS3Te9xbMPDVGC3_zEf-IHug3E1_SPM`
- **CX**: `e703a976340124053`

## 🔧 Étapes de Démarrage

### 1. Corriger l'erreur Supabase
Exécutez ce script SQL dans Supabase :
```sql
ALTER TABLE price_searches ADD COLUMN IF NOT EXISTS total_cost DECIMAL(10,2);
```

### 2. Démarrer le Proxy (Terminal 1)
```bash
npm run proxy
```
Vous devriez voir : `CORS proxy running on http://localhost:3001`

### 3. Démarrer l'Application (Terminal 2)
```bash
npm start
```
L'application s'ouvrira sur `http://localhost:3000`

### 4. Ou Démarrer les Deux en Même Temps
```bash
npm run dev
```

## 🔍 Recherche Web Réelle

Maintenant l'application utilise :

### ✅ Google Search API (Réel)
- Recherche officielle Google avec vos clés
- Résultats réels du web
- Plus de simulation !

### ✅ Proxy Local (Réel)
- Contourne les restrictions CORS
- Permet le scraping de sites e-commerce
- Jumia, Avito, etc.

### ✅ Fournisseurs Base de Données (Réel)
- Tables `local_suppliers` et `international_suppliers`
- Prix réels des fournisseurs marocains et internationaux

## 🧪 Test

1. **Créez un projet** avec des matériaux
2. **Cliquez sur "🔍 Recherche Automatique de Prix"**
3. **Vous devriez voir** :
   - Résultats Google réels
   - Prix de fournisseurs locaux/internationaux
   - Plus d'erreurs !

## 📊 Résultats Attendus

- ✅ **Google Search** : Résultats réels du web
- ✅ **Fournisseurs Locaux** : Prix marocains
- ✅ **Fournisseurs Internationaux** : Prix avec frais d'import
- ✅ **E-commerce** : Prix de sites marocains

## 🛠️ Dépannage

### Erreur "Proxy not running"
- Vérifiez que `npm run proxy` est lancé
- Le proxy doit être sur `http://localhost:3001`

### Erreur Supabase
- Exécutez le script SQL fourni
- Vérifiez vos clés Supabase dans `.env.local`

### Erreur Google API
- Vos clés sont configurées dans `config-api.js`
- L'API devrait fonctionner automatiquement

## 🎯 Résultat Final

Vous avez maintenant une **recherche de prix complètement réelle** qui combine :
- 🔍 **Recherche web Google** (réelle)
- 🏪 **Fournisseurs locaux** (base de données)
- 🌍 **Fournisseurs internationaux** (base de données)
- 🛒 **Sites e-commerce** (via proxy)

Plus de simulation, que du réel ! 🚀




