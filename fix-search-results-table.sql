-- Script pour corriger la table search_results
-- Exécutez ce script dans l'éditeur SQL de Supabase

-- Vérifier la structure actuelle de la table
SELECT column_name, data_type, is_nullable, column_default
FROM information_schema.columns 
WHERE table_name = 'search_results'
ORDER BY ordinal_position;

-- Si la table n'existe pas ou a une mauvaise structure, la recréer
DROP TABLE IF EXISTS search_results CASCADE;

CREATE TABLE IF NOT EXISTS search_results (
  id SERIAL PRIMARY KEY,
  price_search_id INTEGER REFERENCES price_searches(id) ON DELETE CASCADE,
  material_name VARCHAR(255) NOT NULL,
  quantity INTEGER NOT NULL,
  supplier_type VARCHAR(20) NOT NULL, -- 'local', 'international', ou 'web'
  supplier_id INTEGER, -- Référence vers local_suppliers ou international_suppliers (peut être NULL)
  supplier_name VARCHAR(255) NOT NULL,
  price_per_unit DECIMAL(10,2) NOT NULL,
  total_price DECIMAL(10,2) NOT NULL,
  currency VARCHAR(10) NOT NULL,
  delivery_time VARCHAR(100),
  rating DECIMAL(3,2),
  is_best_price BOOLEAN DEFAULT false,
  source_type VARCHAR(50) DEFAULT 'supplier', -- 'supplier', 'web_search', 'ecommerce'
  created_at TIMESTAMP DEFAULT NOW()
);

-- Créer les index
CREATE INDEX IF NOT EXISTS idx_search_results_search ON search_results(price_search_id);
CREATE INDEX IF NOT EXISTS idx_search_results_material ON search_results(material_name);
CREATE INDEX IF NOT EXISTS idx_search_results_supplier_type ON search_results(supplier_type);

-- Vérifier que la table a été créée correctement
SELECT '✅ Table search_results créée avec succès !' as status;

-- Afficher la structure finale
SELECT column_name, data_type, is_nullable
FROM information_schema.columns 
WHERE table_name = 'search_results'
ORDER BY ordinal_position;




