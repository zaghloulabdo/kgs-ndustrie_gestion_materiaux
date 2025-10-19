# Dictionnaire de Données - Plateforme KGS Industrie

## Tableau 3 : Dictionnaire de données

| Nom de la colonne | Type de données | Taille | Obligatoire (Oui/Non) | Valeur par défaut | Valeurs autorisées | Clé | Nom de la Table |
|-------------------|-----------------|--------|----------------------|-------------------|-------------------|-----|-----------------|
| **Table PROJET** |
| id | UUID | 36 | Oui | gen_random_uuid() | Format UUID v4 | Primaire | PROJET |
| nom | VARCHAR | 255 | Oui | - | - | - | PROJET |
| description | TEXT | - | Non | NULL | - | - | PROJET |
| created_at | TIMESTAMP | - | Oui | NOW() | - | - | PROJET |
| updated_at | TIMESTAMP | - | Oui | NOW() | - | - | PROJET |
| **Table MATERIEL** |
| id | UUID | 36 | Oui | gen_random_uuid() | Format UUID v4 | Primaire | MATERIEL |
| nom | VARCHAR | 255 | Oui | - | - | - | MATERIEL |
| quantite | DECIMAL | 10,2 | Oui | - | > 0 | - | MATERIEL |
| unite | VARCHAR | 50 | Oui | 'unité' | 'unité', 'kg', 'm²', 'm³', 'sac', 'tonne' | - | MATERIEL |
| projet_id | UUID | 36 | Oui | - | Format UUID v4 | Étrangère | MATERIEL |
| created_at | TIMESTAMP | - | Oui | NOW() | - | - | MATERIEL |
| updated_at | TIMESTAMP | - | Oui | NOW() | - | - | MATERIEL |
| **Table RECHERCHE_PRIX** |
| id | UUID | 36 | Oui | gen_random_uuid() | Format UUID v4 | Primaire | RECHERCHE_PRIX |
| id_projet | UUID | 36 | Oui | - | Format UUID v4 | Étrangère | RECHERCHE_PRIX |
| cout_total | DECIMAL | 12,2 | Oui | 0.00 | >= 0 | - | RECHERCHE_PRIX |
| devise | VARCHAR | 10 | Oui | 'MAD' | 'MAD', 'EUR', 'USD' | - | RECHERCHE_PRIX |
| statut | VARCHAR | 50 | Oui | 'en_cours' | 'en_cours', 'terminee', 'echec' | - | RECHERCHE_PRIX |
| date_debut | TIMESTAMP | - | Oui | NOW() | - | - | RECHERCHE_PRIX |
| date_fin | TIMESTAMP | - | Non | NULL | - | - | RECHERCHE_PRIX |
| created_at | TIMESTAMP | - | Oui | NOW() | - | - | RECHERCHE_PRIX |
| **Table RESULTAT_RECHERCHE** |
| id | UUID | 36 | Oui | gen_random_uuid() | Format UUID v4 | Primaire | RESULTAT_RECHERCHE |
| recherche_prix_id | UUID | 36 | Oui | - | Format UUID v4 | Étrangère | RESULTAT_RECHERCHE |
| nom_materiel | VARCHAR | 255 | Oui | - | - | - | RESULTAT_RECHERCHE |
| nom_fournisseur | VARCHAR | 255 | Oui | - | - | - | RESULTAT_RECHERCHE |
| prix_unitaire | DECIMAL | 10,2 | Oui | - | > 0 | - | RESULTAT_RECHERCHE |
| prix_total | DECIMAL | 12,2 | Oui | - | > 0 | - | RESULTAT_RECHERCHE |
| devise | VARCHAR | 10 | Oui | 'MAD' | 'MAD', 'EUR', 'USD' | - | RESULTAT_RECHERCHE |
| est_meilleur_prix | BOOLEAN | 1 | Oui | false | true, false | - | RESULTAT_RECHERCHE |
| delai_livraison | INTEGER | 4 | Non | NULL | >= 0 | - | RESULTAT_RECHERCHE |
| stock_disponible | INTEGER | 4 | Non | NULL | >= 0 | - | RESULTAT_RECHERCHE |
| created_at | TIMESTAMP | - | Oui | NOW() | - | - | RESULTAT_RECHERCHE |
| **Table FOURNISSEUR_LOCAL** |
| id | UUID | 36 | Oui | gen_random_uuid() | Format UUID v4 | Primaire | FOURNISSEUR_LOCAL |
| nom | VARCHAR | 255 | Oui | - | - | - | FOURNISSEUR_LOCAL |
| email | VARCHAR | 255 | Oui | - | Format email valide | - | FOURNISSEUR_LOCAL |
| localisation | VARCHAR | 255 | Oui | - | - | - | FOURNISSEUR_LOCAL |
| note | DECIMAL | 3,2 | Oui | 0.00 | 0.00 - 5.00 | - | FOURNISSEUR_LOCAL |
| devise | VARCHAR | 10 | Oui | 'MAD' | 'MAD', 'EUR' | - | FOURNISSEUR_LOCAL |
| telephone | VARCHAR | 20 | Non | NULL | - | - | FOURNISSEUR_LOCAL |
| adresse | TEXT | - | Non | NULL | - | - | FOURNISSEUR_LOCAL |
| site_web | VARCHAR | 255 | Non | NULL | URL valide | - | FOURNISSEUR_LOCAL |
| is_active | BOOLEAN | 1 | Oui | true | true, false | - | FOURNISSEUR_LOCAL |
| created_at | TIMESTAMP | - | Oui | NOW() | - | - | FOURNISSEUR_LOCAL |
| updated_at | TIMESTAMP | - | Oui | NOW() | - | - | FOURNISSEUR_LOCAL |
| **Table FOURNISSEUR_INTERNATIONAL** |
| id | UUID | 36 | Oui | gen_random_uuid() | Format UUID v4 | Primaire | FOURNISSEUR_INTERNATIONAL |
| nom | VARCHAR | 255 | Oui | - | - | - | FOURNISSEUR_INTERNATIONAL |
| email | VARCHAR | 255 | Oui | - | Format email valide | - | FOURNISSEUR_INTERNATIONAL |
| localisation | VARCHAR | 255 | Oui | - | - | - | FOURNISSEUR_INTERNATIONAL |
| note | DECIMAL | 3,2 | Oui | 0.00 | 0.00 - 5.00 | - | FOURNISSEUR_INTERNATIONAL |
| devise | VARCHAR | 10 | Oui | 'USD' | 'USD', 'EUR', 'MAD' | - | FOURNISSEUR_INTERNATIONAL |
| frais_livraison | DECIMAL | 10,2 | Oui | 0.00 | >= 0 | - | FOURNISSEUR_INTERNATIONAL |
| taxes_importation | DECIMAL | 5,2 | Oui | 0.00 | 0.00 - 100.00 | - | FOURNISSEUR_INTERNATIONAL |
| telephone | VARCHAR | 20 | Non | NULL | - | - | FOURNISSEUR_INTERNATIONAL |
| adresse | TEXT | - | Non | NULL | - | - | FOURNISSEUR_INTERNATIONAL |
| site_web | VARCHAR | 255 | Non | NULL | URL valide | - | FOURNISSEUR_INTERNATIONAL |
| pays | VARCHAR | 100 | Oui | - | - | - | FOURNISSEUR_INTERNATIONAL |
| is_active | BOOLEAN | 1 | Oui | true | true, false | - | FOURNISSEUR_INTERNATIONAL |
| created_at | TIMESTAMP | - | Oui | NOW() | - | - | FOURNISSEUR_INTERNATIONAL |
| updated_at | TIMESTAMP | - | Oui | NOW() | - | - | FOURNISSEUR_INTERNATIONAL |
| **Table PRIX_FOURNISSEUR_LOCAL** |
| id | UUID | 36 | Oui | gen_random_uuid() | Format UUID v4 | Primaire | PRIX_FOURNISSEUR_LOCAL |
| fournisseur_id | UUID | 36 | Oui | - | Format UUID v4 | Étrangère | PRIX_FOURNISSEUR_LOCAL |
| nom_materiel | VARCHAR | 255 | Oui | - | - | - | PRIX_FOURNISSEUR_LOCAL |
| prix_unitaire | DECIMAL | 10,2 | Oui | - | > 0 | - | PRIX_FOURNISSEUR_LOCAL |
| devise | VARCHAR | 10 | Oui | 'MAD' | 'MAD', 'EUR' | - | PRIX_FOURNISSEUR_LOCAL |
| unite | VARCHAR | 50 | Oui | 'unité' | 'unité', 'kg', 'm²', 'm³', 'sac' | - | PRIX_FOURNISSEUR_LOCAL |
| stock_disponible | INTEGER | 4 | Oui | 0 | >= 0 | - | PRIX_FOURNISSEUR_LOCAL |
| is_available | BOOLEAN | 1 | Oui | true | true, false | - | PRIX_FOURNISSEUR_LOCAL |
| last_updated | TIMESTAMP | - | Oui | NOW() | - | - | PRIX_FOURNISSEUR_LOCAL |
| created_at | TIMESTAMP | - | Oui | NOW() | - | - | PRIX_FOURNISSEUR_LOCAL |
| **Table PRIX_FOURNISSEUR_INTERNATIONAL** |
| id | UUID | 36 | Oui | gen_random_uuid() | Format UUID v4 | Primaire | PRIX_FOURNISSEUR_INTERNATIONAL |
| fournisseur_id | UUID | 36 | Oui | - | Format UUID v4 | Étrangère | PRIX_FOURNISSEUR_INTERNATIONAL |
| nom_materiel | VARCHAR | 255 | Oui | - | - | - | PRIX_FOURNISSEUR_INTERNATIONAL |
| prix_unitaire | DECIMAL | 10,2 | Oui | - | > 0 | - | PRIX_FOURNISSEUR_INTERNATIONAL |
| devise | VARCHAR | 10 | Oui | 'USD' | 'USD', 'EUR', 'MAD' | - | PRIX_FOURNISSEUR_INTERNATIONAL |
| unite | VARCHAR | 50 | Oui | 'unité' | 'unité', 'kg', 'm²', 'm³', 'sac' | - | PRIX_FOURNISSEUR_INTERNATIONAL |
| stock_disponible | INTEGER | 4 | Oui | 0 | >= 0 | - | PRIX_FOURNISSEUR_INTERNATIONAL |
| frais_livraison | DECIMAL | 10,2 | Oui | 0.00 | >= 0 | - | PRIX_FOURNISSEUR_INTERNATIONAL |
| taxes_importation | DECIMAL | 5,2 | Oui | 0.00 | 0.00 - 100.00 | - | PRIX_FOURNISSEUR_INTERNATIONAL |
| delai_livraison | INTEGER | 4 | Oui | 7 | >= 1 | - | PRIX_FOURNISSEUR_INTERNATIONAL |
| is_available | BOOLEAN | 1 | Oui | true | true, false | - | PRIX_FOURNISSEUR_INTERNATIONAL |
| last_updated | TIMESTAMP | - | Oui | NOW() | - | - | PRIX_FOURNISSEUR_INTERNATIONAL |
| created_at | TIMESTAMP | - | Oui | NOW() | - | - | PRIX_FOURNISSEUR_INTERNATIONAL |
| **Table LOG_RECHERCHE_PRIX** |
| id | UUID | 36 | Oui | gen_random_uuid() | Format UUID v4 | Primaire | LOG_RECHERCHE_PRIX |
| recherche_prix_id | UUID | 36 | Oui | - | Format UUID v4 | Étrangère | LOG_RECHERCHE_PRIX |
| action | VARCHAR | 100 | Oui | - | 'debut', 'fin', 'erreur', 'materiel_trouve' | - | LOG_RECHERCHE_PRIX |
| message | TEXT | - | Non | NULL | - | - | LOG_RECHERCHE_PRIX |
| timestamp | TIMESTAMP | - | Oui | NOW() | - | - | LOG_RECHERCHE_PRIX |
| **Table CONFIGURATION_SYSTEME** |
| id | UUID | 36 | Oui | gen_random_uuid() | Format UUID v4 | Primaire | CONFIGURATION_SYSTEME |
| cle | VARCHAR | 100 | Oui | - | - | - | CONFIGURATION_SYSTEME |
| valeur | TEXT | - | Oui | - | - | - | CONFIGURATION_SYSTEME |
| description | TEXT | - | Non | NULL | - | - | CONFIGURATION_SYSTEME |
| is_active | BOOLEAN | 1 | Oui | true | true, false | - | CONFIGURATION_SYSTEME |
| created_at | TIMESTAMP | - | Oui | NOW() | - | - | CONFIGURATION_SYSTEME |
| updated_at | TIMESTAMP | - | Oui | NOW() | - | - | CONFIGURATION_SYSTEME |

## Contraintes d'Intégrité Référentielle

### Clés Étrangères

1. **MATERIEL.projet_id** → **PROJET.id**
   - Contrainte : ON DELETE CASCADE
   - Description : Un matériel appartient à un projet

2. **RECHERCHE_PRIX.id_projet** → **PROJET.id**
   - Contrainte : ON DELETE CASCADE
   - Description : Une recherche de prix est liée à un projet

3. **RESULTAT_RECHERCHE.recherche_prix_id** → **RECHERCHE_PRIX.id**
   - Contrainte : ON DELETE CASCADE
   - Description : Un résultat appartient à une recherche de prix

4. **PRIX_FOURNISSEUR_LOCAL.fournisseur_id** → **FOURNISSEUR_LOCAL.id**
   - Contrainte : ON DELETE CASCADE
   - Description : Un prix local appartient à un fournisseur local

5. **PRIX_FOURNISSEUR_INTERNATIONAL.fournisseur_id** → **FOURNISSEUR_INTERNATIONAL.id**
   - Contrainte : ON DELETE CASCADE
   - Description : Un prix international appartient à un fournisseur international

6. **LOG_RECHERCHE_PRIX.recherche_prix_id** → **RECHERCHE_PRIX.id**
   - Contrainte : ON DELETE CASCADE
   - Description : Un log appartient à une recherche de prix

## Index Recommandés

### Index de Performance
- `idx_materiel_projet_id` sur `MATERIEL(projet_id)`
- `idx_recherche_prix_projet` sur `RECHERCHE_PRIX(id_projet)`
- `idx_resultat_recherche_prix` sur `RESULTAT_RECHERCHE(recherche_prix_id)`
- `idx_prix_local_fournisseur` sur `PRIX_FOURNISSEUR_LOCAL(fournisseur_id)`
- `idx_prix_international_fournisseur` sur `PRIX_FOURNISSEUR_INTERNATIONAL(fournisseur_id)`
- `idx_prix_local_materiel` sur `PRIX_FOURNISSEUR_LOCAL(nom_materiel)`
- `idx_prix_international_materiel` sur `PRIX_FOURNISSEUR_INTERNATIONAL(nom_materiel)`

### Index de Recherche
- `idx_fournisseur_local_nom` sur `FOURNISSEUR_LOCAL(nom)`
- `idx_fournisseur_international_nom` sur `FOURNISSEUR_INTERNATIONAL(nom)`
- `idx_fournisseur_local_localisation` sur `FOURNISSEUR_LOCAL(localisation)`
- `idx_fournisseur_international_pays` sur `FOURNISSEUR_INTERNATIONAL(pays)`

## Règles de Validation Métier

### Règles Générales
1. Tous les prix doivent être positifs (> 0)
2. Les quantités doivent être positives (> 0)
3. Les notes doivent être entre 0.00 et 5.00
4. Les pourcentages de taxes doivent être entre 0.00 et 100.00
5. Les emails doivent respecter le format RFC 5322
6. Les URLs doivent être valides

### Règles Spécifiques
1. **PROJET** : Le nom ne peut pas être vide
2. **MATERIEL** : La quantité doit être supérieure à 0
3. **RECHERCHE_PRIX** : La date de fin doit être postérieure à la date de début
4. **FOURNISSEUR_LOCAL** : La devise doit être 'MAD' ou 'EUR'
5. **FOURNISSEUR_INTERNATIONAL** : La devise doit être 'USD', 'EUR' ou 'MAD'
6. **RESULTAT_RECHERCHE** : Un seul résultat par recherche peut avoir `est_meilleur_prix = true`


