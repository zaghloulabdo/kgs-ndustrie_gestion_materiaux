-- =====================================================
-- NOUVEAU SCHÉMA SUPABASE - GESTION MATÉRIAUX
-- Tables pour fournisseurs locaux et internationaux
-- =====================================================

-- Supprimer les anciennes tables si elles existent
DROP TABLE IF EXISTS search_results CASCADE;
DROP TABLE IF EXISTS price_searches CASCADE;
DROP TABLE IF EXISTS supplier_prices CASCADE;
DROP TABLE IF EXISTS suppliers CASCADE;
DROP TABLE IF EXISTS web_sources CASCADE;

-- =====================================================
-- TABLE: FOURNISSEURS LOCAUX (Maroc)
-- =====================================================
CREATE TABLE IF NOT EXISTS local_suppliers (
  id SERIAL PRIMARY KEY,
  name VARCHAR(255) NOT NULL,
  type VARCHAR(100) NOT NULL, -- 'grossiste', 'détaillant', 'fabricant', 'distributeur'
  location VARCHAR(255) NOT NULL, -- Ville, région
  address TEXT,
  phone VARCHAR(50),
  email VARCHAR(255),
  website VARCHAR(255),
  rating DECIMAL(3,2) DEFAULT 3.5,
  delivery_time_min INTEGER DEFAULT 1, -- jours
  delivery_time_max INTEGER DEFAULT 7, -- jours
  currency VARCHAR(10) DEFAULT 'MAD',
  is_active BOOLEAN DEFAULT true,
  specializations TEXT[], -- Matériaux spécialisés
  payment_methods TEXT[], -- Méthodes de paiement acceptées
  minimum_order DECIMAL(10,2) DEFAULT 0,
  created_at TIMESTAMP DEFAULT NOW(),
  updated_at TIMESTAMP DEFAULT NOW()
);

-- =====================================================
-- TABLE: FOURNISSEURS INTERNATIONAUX
-- =====================================================
CREATE TABLE IF NOT EXISTS international_suppliers (
  id SERIAL PRIMARY KEY,
  name VARCHAR(255) NOT NULL,
  country VARCHAR(100) NOT NULL,
  type VARCHAR(100) NOT NULL, -- 'manufacturer', 'wholesaler', 'distributor', 'exporter'
  location VARCHAR(255) NOT NULL, -- Ville, pays
  address TEXT,
  phone VARCHAR(50),
  email VARCHAR(255),
  website VARCHAR(255),
  rating DECIMAL(3,2) DEFAULT 3.5,
  delivery_time_min INTEGER DEFAULT 7, -- jours
  delivery_time_max INTEGER DEFAULT 30, -- jours
  currency VARCHAR(10) DEFAULT 'USD',
  is_active BOOLEAN DEFAULT true,
  specializations TEXT[], -- Matériaux spécialisés
  payment_methods TEXT[], -- Méthodes de paiement acceptées
  minimum_order DECIMAL(10,2) DEFAULT 0,
  shipping_cost DECIMAL(10,2) DEFAULT 0,
  import_taxes DECIMAL(5,2) DEFAULT 0, -- Pourcentage
  certifications TEXT[], -- Certifications internationales
  created_at TIMESTAMP DEFAULT NOW(),
  updated_at TIMESTAMP DEFAULT NOW()
);

-- =====================================================
-- TABLE: PRIX FOURNISSEURS LOCAUX
-- =====================================================
CREATE TABLE IF NOT EXISTS local_supplier_prices (
  id SERIAL PRIMARY KEY,
  supplier_id INTEGER REFERENCES local_suppliers(id) ON DELETE CASCADE,
  material_name VARCHAR(255) NOT NULL,
  price_per_unit DECIMAL(10,2) NOT NULL,
  currency VARCHAR(10) DEFAULT 'MAD',
  unit_type VARCHAR(50) DEFAULT 'unité', -- 'kg', 'm²', 'm³', 'unité', 'tonne'
  minimum_quantity INTEGER DEFAULT 1,
  bulk_discount BOOLEAN DEFAULT false,
  bulk_threshold INTEGER DEFAULT 100,
  bulk_discount_percent DECIMAL(5,2) DEFAULT 0,
  is_available BOOLEAN DEFAULT true,
  stock_quantity INTEGER DEFAULT 0,
  last_updated TIMESTAMP DEFAULT NOW(),
  created_at TIMESTAMP DEFAULT NOW()
);

-- =====================================================
-- TABLE: PRIX FOURNISSEURS INTERNATIONAUX
-- =====================================================
CREATE TABLE IF NOT EXISTS international_supplier_prices (
  id SERIAL PRIMARY KEY,
  supplier_id INTEGER REFERENCES international_suppliers(id) ON DELETE CASCADE,
  material_name VARCHAR(255) NOT NULL,
  price_per_unit DECIMAL(10,2) NOT NULL,
  currency VARCHAR(10) DEFAULT 'USD',
  unit_type VARCHAR(50) DEFAULT 'unité',
  minimum_quantity INTEGER DEFAULT 1,
  bulk_discount BOOLEAN DEFAULT false,
  bulk_threshold INTEGER DEFAULT 1000,
  bulk_discount_percent DECIMAL(5,2) DEFAULT 0,
  is_available BOOLEAN DEFAULT true,
  stock_quantity INTEGER DEFAULT 0,
  shipping_cost DECIMAL(10,2) DEFAULT 0,
  import_taxes_percent DECIMAL(5,2) DEFAULT 0,
  lead_time_days INTEGER DEFAULT 14,
  last_updated TIMESTAMP DEFAULT NOW(),
  created_at TIMESTAMP DEFAULT NOW()
);

-- =====================================================
-- TABLE: RECHERCHES DE PRIX
-- =====================================================
CREATE TABLE IF NOT EXISTS price_searches (
  id SERIAL PRIMARY KEY,
  project_id UUID REFERENCES projects(id) ON DELETE CASCADE,
  search_date TIMESTAMP DEFAULT NOW(),
  total_materials INTEGER NOT NULL,
  total_cost_local DECIMAL(10,2) DEFAULT 0,
  total_cost_international DECIMAL(10,2) DEFAULT 0,
  currency_local VARCHAR(10) DEFAULT 'MAD',
  currency_international VARCHAR(10) DEFAULT 'USD',
  status VARCHAR(50) DEFAULT 'completed',
  search_duration INTEGER,
  search_type VARCHAR(50) DEFAULT 'both', -- 'local', 'international', 'both'
  created_at TIMESTAMP DEFAULT NOW()
);

-- =====================================================
-- TABLE: RÉSULTATS DE RECHERCHE
-- =====================================================
CREATE TABLE IF NOT EXISTS search_results (
  id SERIAL PRIMARY KEY,
  price_search_id INTEGER REFERENCES price_searches(id) ON DELETE CASCADE,
  material_name VARCHAR(255) NOT NULL,
  quantity INTEGER NOT NULL,
  supplier_type VARCHAR(20) NOT NULL, -- 'local' ou 'international'
  supplier_id INTEGER, -- Référence vers local_suppliers ou international_suppliers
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

-- =====================================================
-- TABLE: SOURCES WEB
-- =====================================================
CREATE TABLE IF NOT EXISTS web_sources (
  id SERIAL PRIMARY KEY,
  domain VARCHAR(255) NOT NULL,
  name VARCHAR(255) NOT NULL,
  type VARCHAR(50) NOT NULL, -- 'ecommerce', 'marketplace', 'directory'
  country VARCHAR(100),
  currency VARCHAR(10) DEFAULT 'MAD',
  is_active BOOLEAN DEFAULT true,
  last_scraped TIMESTAMP,
  created_at TIMESTAMP DEFAULT NOW()
);

-- =====================================================
-- TRIGGERS POUR updated_at
-- =====================================================

-- Fonction pour mettre à jour updated_at
CREATE OR REPLACE FUNCTION update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
    NEW.updated_at = NOW();
    RETURN NEW;
END;
$$ language 'plpgsql';

-- Triggers pour les tables principales
CREATE TRIGGER update_local_suppliers_updated_at 
    BEFORE UPDATE ON local_suppliers 
    FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER update_international_suppliers_updated_at 
    BEFORE UPDATE ON international_suppliers 
    FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

-- =====================================================
-- INDEXES POUR PERFORMANCE
-- =====================================================

-- Index pour local_suppliers
CREATE INDEX idx_local_suppliers_location ON local_suppliers(location);
CREATE INDEX idx_local_suppliers_type ON local_suppliers(type);
CREATE INDEX idx_local_suppliers_active ON local_suppliers(is_active);

-- Index pour international_suppliers
CREATE INDEX idx_international_suppliers_country ON international_suppliers(country);
CREATE INDEX idx_international_suppliers_type ON international_suppliers(type);
CREATE INDEX idx_international_suppliers_active ON international_suppliers(is_active);

-- Index pour les prix
CREATE INDEX idx_local_prices_material ON local_supplier_prices(material_name);
CREATE INDEX idx_local_prices_supplier ON local_supplier_prices(supplier_id);
CREATE INDEX idx_local_prices_available ON local_supplier_prices(is_available);

CREATE INDEX idx_international_prices_material ON international_supplier_prices(material_name);
CREATE INDEX idx_international_prices_supplier ON international_supplier_prices(supplier_id);
CREATE INDEX idx_international_prices_available ON international_supplier_prices(is_available);

-- Index pour les recherches
CREATE INDEX idx_price_searches_project ON price_searches(project_id);
CREATE INDEX idx_price_searches_date ON price_searches(search_date);

CREATE INDEX idx_search_results_search ON search_results(price_search_id);
CREATE INDEX idx_search_results_material ON search_results(material_name);
CREATE INDEX idx_search_results_supplier_type ON search_results(supplier_type);

-- =====================================================
-- DONNÉES DE TEST - FOURNISSEURS LOCAUX
-- =====================================================
INSERT INTO local_suppliers (name, type, location, address, phone, email, rating, specializations, payment_methods) VALUES
('Matériaux Plus Casablanca', 'grossiste', 'Casablanca', '123 Bd Mohammed V, Casablanca', '+212-522-123456', 'contact@materiauxplus.ma', 4.2, ARRAY['ciment', 'briques', 'acier'], ARRAY['espèces', 'chèque', 'virement']),
('BTP Maroc', 'détaillant', 'Rabat', '456 Ave Hassan II, Rabat', '+212-537-789012', 'info@btpmaroc.ma', 3.8, ARRAY['béton', 'sable', 'gravier'], ARRAY['espèces', 'carte bancaire']),
('Construction Express', 'fabricant', 'Fès', '789 Rue Sultan Moulay, Fès', '+212-535-345678', 'ventes@constructionexpress.ma', 4.5, ARRAY['parpaing', 'tuyaux', 'câbles'], ARRAY['virement', 'chèque']),
('Matériaux Premium', 'distributeur', 'Marrakech', '321 Bd Mohammed VI, Marrakech', '+212-524-901234', 'contact@materiauxpremium.ma', 4.0, ARRAY['bois', 'tôle', 'peinture'], ARRAY['espèces', 'chèque', 'virement', 'carte bancaire']),
('Bâtiment Pro', 'grossiste', 'Agadir', '654 Ave du Prince, Agadir', '+212-528-567890', 'info@batimentpro.ma', 3.9, ARRAY['carrelage', 'fer', 'aluminium'], ARRAY['virement', 'chèque']);

-- =====================================================
-- DONNÉES DE TEST - FOURNISSEURS INTERNATIONAUX
-- =====================================================
INSERT INTO international_suppliers (name, country, type, location, website, rating, specializations, payment_methods, shipping_cost, import_taxes) VALUES
('Global Materials Ltd', 'Chine', 'manufacturer', 'Shanghai, Chine', 'www.globalmaterials.cn', 4.1, ARRAY['acier', 'aluminium', 'fer'], ARRAY['T/T', 'L/C'], 500.00, 15.00),
('Euro Construction', 'Allemagne', 'wholesaler', 'Berlin, Allemagne', 'www.euroconstruction.de', 4.3, ARRAY['machines', 'outils', 'équipements'], ARRAY['virement', 'carte bancaire'], 800.00, 20.00),
('US Building Supplies', 'États-Unis', 'distributor', 'New York, USA', 'www.usbuildingsupplies.com', 4.0, ARRAY['bois', 'isolation', 'peinture'], ARRAY['carte bancaire', 'PayPal'], 1200.00, 25.00),
('Mediterranean Materials', 'Espagne', 'exporter', 'Barcelone, Espagne', 'www.medmaterials.es', 3.8, ARRAY['carrelage', 'ciment', 'briques'], ARRAY['virement', 'chèque'], 300.00, 10.00),
('Turkish Steel Co', 'Turquie', 'manufacturer', 'Istanbul, Turquie', 'www.turkishsteel.com.tr', 4.2, ARRAY['acier', 'fer', 'tôle'], ARRAY['T/T', 'L/C'], 400.00, 12.00);

-- =====================================================
-- DONNÉES DE TEST - PRIX LOCAUX
-- =====================================================
INSERT INTO local_supplier_prices (supplier_id, material_name, price_per_unit, unit_type, stock_quantity) VALUES
(1, 'ciment', 45.00, 'sac', 1000),
(1, 'briques', 2.50, 'unité', 50000),
(1, 'acier', 120.00, 'kg', 5000),
(2, 'béton', 350.00, 'm³', 100),
(2, 'sable', 15.00, 'm³', 200),
(2, 'gravier', 25.00, 'm³', 150),
(3, 'parpaing', 8.00, 'unité', 10000),
(3, 'tuyaux', 35.00, 'm', 2000),
(3, 'câbles', 12.00, 'm', 5000),
(4, 'bois', 80.00, 'm²', 500),
(4, 'tôle', 45.00, 'm²', 1000),
(4, 'peinture', 85.00, 'L', 200),
(5, 'carrelage', 65.00, 'm²', 800),
(5, 'fer', 95.00, 'kg', 3000),
(5, 'aluminium', 180.00, 'kg', 1000);

-- =====================================================
-- DONNÉES DE TEST - PRIX INTERNATIONAUX
-- =====================================================
INSERT INTO international_supplier_prices (supplier_id, material_name, price_per_unit, currency, unit_type, stock_quantity, shipping_cost, import_taxes_percent) VALUES
(1, 'acier', 0.80, 'USD', 'kg', 100000, 500.00, 15.00),
(1, 'aluminium', 2.20, 'USD', 'kg', 50000, 500.00, 15.00),
(1, 'fer', 0.65, 'USD', 'kg', 80000, 500.00, 15.00),
(2, 'machines', 2500.00, 'EUR', 'unité', 50, 800.00, 20.00),
(2, 'outils', 150.00, 'EUR', 'kit', 200, 800.00, 20.00),
(3, 'bois', 45.00, 'USD', 'm²', 1000, 1200.00, 25.00),
(3, 'isolation', 25.00, 'USD', 'm²', 2000, 1200.00, 25.00),
(4, 'carrelage', 35.00, 'EUR', 'm²', 5000, 300.00, 10.00),
(4, 'ciment', 25.00, 'EUR', 'sac', 2000, 300.00, 10.00),
(5, 'acier', 0.75, 'USD', 'kg', 75000, 400.00, 12.00);

-- =====================================================
-- DONNÉES DE TEST - SOURCES WEB
-- =====================================================
INSERT INTO web_sources (domain, name, type, country, currency) VALUES
('jumia.ma', 'Jumia Maroc', 'ecommerce', 'Maroc', 'MAD'),
('avito.ma', 'Avito Maroc', 'marketplace', 'Maroc', 'MAD'),
('marocannonces.com', 'Maroc Annonces', 'marketplace', 'Maroc', 'MAD'),
('leroymerlin.ma', 'Leroy Merlin Maroc', 'ecommerce', 'Maroc', 'MAD'),
('amazon.com', 'Amazon', 'ecommerce', 'États-Unis', 'USD'),
('aliexpress.com', 'AliExpress', 'ecommerce', 'Chine', 'USD'),
('ebay.com', 'eBay', 'marketplace', 'États-Unis', 'USD');

-- =====================================================
-- MESSAGE DE CONFIRMATION
-- =====================================================
SELECT '✅ Schéma créé avec succès !' as status;
SELECT '📊 Tables créées:' as info;
SELECT '   - local_suppliers' as table_name;
SELECT '   - international_suppliers' as table_name;
SELECT '   - local_supplier_prices' as table_name;
SELECT '   - international_supplier_prices' as table_name;
SELECT '   - price_searches' as table_name;
SELECT '   - search_results' as table_name;
SELECT '   - web_sources' as table_name;




