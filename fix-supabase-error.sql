-- Script pour corriger l'erreur Supabase "Could not find the 'total_cost' column"
-- Exécutez ce script dans l'éditeur SQL de Supabase

-- Ajouter la colonne total_cost manquante
ALTER TABLE price_searches ADD COLUMN IF NOT EXISTS total_cost DECIMAL(10,2);

-- Vérifier que la colonne a été ajoutée
SELECT column_name, data_type 
FROM information_schema.columns 
WHERE table_name = 'price_searches' 
AND column_name = 'total_cost';

-- Message de confirmation
SELECT '✅ Colonne total_cost ajoutée avec succès !' as status;




