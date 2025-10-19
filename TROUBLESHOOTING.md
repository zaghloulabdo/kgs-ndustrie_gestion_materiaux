# 🔧 Guide de Dépannage

## ❌ Erreur 400 (Bad Request) - Table search_results

### **Problème :**
```
POST https://vgjzntxyghfmibcleyno.supabase.co/rest/v1/search_results?columns=%22…2delivery_time%22%2C%22rating%22%2C%22is_best_price%22%2C%22source_type%22 400 (Bad Request)
```

### **Causes possibles :**
1. **Colonne `supplier_type` manquante** ou `null`
2. **Structure de table incorrecte**
3. **Contraintes non respectées**

### **Solutions :**

#### **Solution 1 : Vérifier la structure (Recommandé)**
1. **Ouvrir Supabase Dashboard**
2. **Aller dans l'éditeur SQL**
3. **Exécuter le script de test :**

```sql
-- Copier et exécuter le contenu de test-search-results-structure.sql
```

#### **Solution 2 : Recréer la table**
1. **Exécuter le script de correction :**

```sql
-- Copier et exécuter le contenu de fix-search-results-table.sql
```

#### **Solution 3 : Correction manuelle**
```sql
-- Vérifier la structure actuelle
SELECT column_name, data_type, is_nullable
FROM information_schema.columns 
WHERE table_name = 'search_results';

-- Recréer la table si nécessaire
DROP TABLE IF EXISTS search_results CASCADE;

CREATE TABLE IF NOT EXISTS search_results (
  id SERIAL PRIMARY KEY,
  price_search_id INTEGER REFERENCES price_searches(id) ON DELETE CASCADE,
  material_name VARCHAR(255) NOT NULL,
  quantity INTEGER NOT NULL,
  supplier_type VARCHAR(20) NOT NULL,
  supplier_id INTEGER,
  supplier_name VARCHAR(255) NOT NULL,
  price_per_unit DECIMAL(10,2) NOT NULL,
  total_price DECIMAL(10,2) NOT NULL,
  currency VARCHAR(10) NOT NULL,
  delivery_time VARCHAR(100),
  rating DECIMAL(3,2),
  is_best_price BOOLEAN DEFAULT false,
  source_type VARCHAR(50) DEFAULT 'supplier',
  created_at TIMESTAMP DEFAULT NOW()
);
```

## ❌ Erreur "Cannot read properties of null (reading 'totalPrice')"

### **Cause :**
Les résultats de recherche sont `null` ou `undefined`.

### **Solution :**
Redémarrer l'application et vérifier que le proxy fonctionne :

```bash
# Terminal 1
npm run proxy

# Terminal 2  
npm start
```

## ❌ Erreur "null value in column supplier_type violates not-null constraint"

### **Problème :**
```
{code: '23502', message: 'null value in column "supplier_type" of relation "search_results" violates not-null constraint'}
```

### **Cause :**
La colonne `supplier_type` est obligatoire mais reçoit une valeur `null`.

### **Solution :**
1. **Redémarrer l'application** (le code a été corrigé)
2. **Vérifier la console** pour les logs de débogage
3. **Exécuter le script de test** dans Supabase :

```sql
-- Copier et exécuter le contenu de test-search-results-structure.sql
```

## ❌ Erreur "Module not found"

### **Cause :**
Problème d'import ou fichier manquant.

### **Solution :**
Vérifier que tous les fichiers sont présents dans `src/` et redémarrer :

```bash
npm install
npm start
```

## ✅ **Vérifications à faire :**

1. **Proxy fonctionne** : `http://localhost:3001` accessible
2. **Application fonctionne** : `http://localhost:3000` accessible  
3. **Console navigateur** : Pas d'erreurs JavaScript
4. **Supabase** : Tables créées avec la bonne structure

## 🆘 **En cas de problème persistant :**

1. Vérifier les logs dans la console du navigateur
2. Vérifier les logs du proxy dans le terminal
3. Vérifier la structure des tables dans Supabase
4. Redémarrer l'application et le proxy
