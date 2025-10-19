-- Script de test pour vérifier la structure de search_results
-- Exécutez ce script dans l'éditeur SQL de Supabase

-- 1. Vérifier que la table existe
SELECT EXISTS (
  SELECT FROM information_schema.tables 
  WHERE table_schema = 'public' 
  AND table_name = 'search_results'
) as table_exists;

-- 2. Vérifier la structure de la table
SELECT 
  column_name,
  data_type,
  is_nullable,
  column_default,
  character_maximum_length
FROM information_schema.columns 
WHERE table_name = 'search_results'
ORDER BY ordinal_position;

-- 3. Vérifier les contraintes
SELECT 
  tc.constraint_name,
  tc.constraint_type,
  kcu.column_name,
  ccu.table_name AS foreign_table_name,
  ccu.column_name AS foreign_column_name
FROM information_schema.table_constraints AS tc
JOIN information_schema.key_column_usage AS kcu
  ON tc.constraint_name = kcu.constraint_name
LEFT JOIN information_schema.constraint_column_usage AS ccu
  ON ccu.constraint_name = tc.constraint_name
WHERE tc.table_name = 'search_results';

-- 4. Vérifier les index
SELECT 
  indexname,
  indexdef
FROM pg_indexes
WHERE tablename = 'search_results';

-- 5. Tester l'insertion d'un enregistrement de test
-- (D'abord créer un enregistrement dans price_searches si nécessaire)
INSERT INTO price_searches (project_id, total_materials, total_cost, search_duration)
VALUES ('00000000-0000-0000-0000-000000000000', 1, 100.00, 5)
ON CONFLICT DO NOTHING
RETURNING id;

-- 6. Insérer un enregistrement de test dans search_results
INSERT INTO search_results (
  price_search_id,
  material_name,
  quantity,
  supplier_type,
  supplier_id,
  supplier_name,
  price_per_unit,
  total_price,
  currency,
  delivery_time,
  rating,
  is_best_price,
  source_type
) VALUES (
  (SELECT id FROM price_searches ORDER BY created_at DESC LIMIT 1),
  'Test Material',
  1,
  'web',
  NULL,
  'Test Supplier',
  50.00,
  50.00,
  'MAD',
  '3-7 jours',
  4.0,
  true,
  'test'
) RETURNING *;

-- 7. Nettoyer les données de test
DELETE FROM search_results WHERE material_name = 'Test Material';
DELETE FROM price_searches WHERE project_id = '00000000-0000-0000-0000-000000000000';

-- 8. Message de confirmation
SELECT '✅ Structure de la table search_results vérifiée avec succès !' as status;




