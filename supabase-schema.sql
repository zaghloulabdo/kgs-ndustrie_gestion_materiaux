-- Schéma de base de données pour la gestion de matériaux
-- À exécuter dans l'éditeur SQL de Supabase

-- Table des projets
CREATE TABLE IF NOT EXISTS projects (
  id SERIAL PRIMARY KEY,
  name VARCHAR(255) NOT NULL,
  description TEXT,
  budget DECIMAL(10,2),
  status VARCHAR(50) DEFAULT 'active',
  created_at TIMESTAMP DEFAULT NOW(),
  updated_at TIMESTAMP DEFAULT NOW()
);

-- Table des matériaux
CREATE TABLE IF NOT EXISTS materials (
  id SERIAL PRIMARY KEY,
  name VARCHAR(255) NOT NULL,
  quantity INTEGER NOT NULL,
  unit VARCHAR(50) DEFAULT 'unité',
  project_id INTEGER REFERENCES projects(id) ON DELETE CASCADE,
  created_at TIMESTAMP DEFAULT NOW(),
  updated_at TIMESTAMP DEFAULT NOW()
);

-- Table des fournisseurs
CREATE TABLE IF NOT EXISTS suppliers (
  id SERIAL PRIMARY KEY,
  name VARCHAR(255) NOT NULL,
  type VARCHAR(50) NOT NULL, -- 'local', 'international', 'ecommerce'
  location VARCHAR(255),
  website VARCHAR(255),
  phone VARCHAR(50),
  email VARCHAR(255),
  rating DECIMAL(3,2) DEFAULT 0,
  delivery_time_min INTEGER DEFAULT 1,
  delivery_time_max INTEGER DEFAULT 7,
  minimum_order DECIMAL(10,2) DEFAULT 0,
  currency VARCHAR(10) DEFAULT 'MAD',
  is_active BOOLEAN DEFAULT true,
  created_at TIMESTAMP DEFAULT NOW(),
  updated_at TIMESTAMP DEFAULT NOW()
);

-- Table des prix des fournisseurs
CREATE TABLE IF NOT EXISTS supplier_prices (
  id SERIAL PRIMARY KEY,
  supplier_id INTEGER REFERENCES suppliers(id) ON DELETE CASCADE,
  material_name VARCHAR(255) NOT NULL,
  price_per_unit DECIMAL(10,2) NOT NULL,
  currency VARCHAR(10) DEFAULT 'MAD',
  stock_quantity INTEGER DEFAULT 0,
  is_available BOOLEAN DEFAULT true,
  last_updated TIMESTAMP DEFAULT NOW(),
  created_at TIMESTAMP DEFAULT NOW()
);

-- Table des recherches de prix
CREATE TABLE IF NOT EXISTS price_searches (
  id SERIAL PRIMARY KEY,
  project_id INTEGER REFERENCES projects(id) ON DELETE CASCADE,
  search_date TIMESTAMP DEFAULT NOW(),
  total_materials INTEGER NOT NULL,
  total_cost DECIMAL(10,2),
  currency VARCHAR(10) DEFAULT 'MAD',
  status VARCHAR(50) DEFAULT 'completed', -- 'pending', 'completed', 'failed'
  search_duration INTEGER, -- en secondes
  created_at TIMESTAMP DEFAULT NOW()
);

-- Table des résultats de recherche
CREATE TABLE IF NOT EXISTS search_results (
  id SERIAL PRIMARY KEY,
  price_search_id INTEGER REFERENCES price_searches(id) ON DELETE CASCADE,
  material_name VARCHAR(255) NOT NULL,
  quantity INTEGER NOT NULL,
  supplier_id INTEGER REFERENCES suppliers(id),
  supplier_name VARCHAR(255),
  price_per_unit DECIMAL(10,2) NOT NULL,
  total_price DECIMAL(10,2) NOT NULL,
  currency VARCHAR(10) DEFAULT 'MAD',
  delivery_time VARCHAR(100),
  rating DECIMAL(3,2),
  is_best_price BOOLEAN DEFAULT false,
  source_type VARCHAR(50), -- 'supplier', 'ecommerce', 'web_search'
  created_at TIMESTAMP DEFAULT NOW()
);

-- Table des sites web pour la recherche
CREATE TABLE IF NOT EXISTS web_sources (
  id SERIAL PRIMARY KEY,
  name VARCHAR(255) NOT NULL,
  url VARCHAR(500) NOT NULL,
  type VARCHAR(50) NOT NULL, -- 'ecommerce', 'supplier', 'marketplace'
  country VARCHAR(100),
  is_active BOOLEAN DEFAULT true,
  search_pattern VARCHAR(500), -- pattern pour extraire les prix
  created_at TIMESTAMP DEFAULT NOW()
);

-- Index pour améliorer les performances
CREATE INDEX IF NOT EXISTS idx_materials_project_id ON materials(project_id);
CREATE INDEX IF NOT EXISTS idx_supplier_prices_material ON supplier_prices(material_name);
CREATE INDEX IF NOT EXISTS idx_search_results_search_id ON search_results(price_search_id);
CREATE INDEX IF NOT EXISTS idx_search_results_material ON search_results(material_name);
CREATE INDEX IF NOT EXISTS idx_suppliers_type ON suppliers(type);
CREATE INDEX IF NOT EXISTS idx_suppliers_location ON suppliers(location);

-- Fonction pour mettre à jour updated_at automatiquement
CREATE OR REPLACE FUNCTION update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
    NEW.updated_at = NOW();
    RETURN NEW;
END;
$$ language 'plpgsql';

-- Triggers pour updated_at
CREATE TRIGGER update_projects_updated_at BEFORE UPDATE ON projects FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();
CREATE TRIGGER update_materials_updated_at BEFORE UPDATE ON materials FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();
CREATE TRIGGER update_suppliers_updated_at BEFORE UPDATE ON suppliers FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();
CREATE TRIGGER update_supplier_prices_updated_at BEFORE UPDATE ON supplier_prices FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

-- Insertion de données de test pour les fournisseurs
INSERT INTO suppliers (name, type, location, website, rating, delivery_time_min, delivery_time_max, minimum_order, currency) VALUES
('Fournisseur Local A', 'local', 'Casablanca, Maroc', 'https://fournisseur-local-a.ma', 4.2, 2, 3, 100.00, 'MAD'),
('Fournisseur Local B', 'local', 'Rabat, Maroc', 'https://fournisseur-local-b.ma', 4.5, 1, 2, 50.00, 'MAD'),
('Fournisseur International A', 'international', 'Chine', 'https://fournisseur-chine.com', 4.0, 15, 20, 1000.00, 'USD'),
('Fournisseur International B', 'international', 'Inde', 'https://fournisseur-inde.com', 3.8, 20, 25, 500.00, 'USD'),
('Marketplace Local', 'ecommerce', 'Maroc', 'https://marketplace-local.ma', 4.3, 3, 5, 1.00, 'MAD'),
('Jumia Maroc', 'ecommerce', 'Maroc', 'https://www.jumia.ma', 4.1, 3, 7, 1.00, 'MAD'),
('Avito Maroc', 'ecommerce', 'Maroc', 'https://www.avito.ma', 3.9, 1, 5, 1.00, 'MAD'),
('Amazon France', 'ecommerce', 'France', 'https://www.amazon.fr', 4.4, 5, 10, 1.00, 'EUR'),
('AliExpress', 'ecommerce', 'Chine', 'https://www.aliexpress.com', 3.7, 15, 30, 1.00, 'USD');

-- Insertion de sites web pour la recherche
INSERT INTO web_sources (name, url, type, country, search_pattern) VALUES
('Jumia Maroc', 'https://www.jumia.ma', 'ecommerce', 'Maroc', 'data-price'),
('Avito Maroc', 'https://www.avito.ma', 'ecommerce', 'Maroc', '.price'),
('MarocAnnonces', 'https://www.marocannonces.com', 'ecommerce', 'Maroc', '.price-value'),
('Amazon France', 'https://www.amazon.fr', 'ecommerce', 'France', '.a-price-whole'),
('AliExpress', 'https://www.aliexpress.com', 'ecommerce', 'Chine', '.product-price'),
('Leroy Merlin Maroc', 'https://www.leroymerlin.ma', 'supplier', 'Maroc', '.price'),
('Brico Maroc', 'https://www.bricomaroc.ma', 'supplier', 'Maroc', '.product-price'),
('Castorama Maroc', 'https://www.castorama.ma', 'supplier', 'Maroc', '.price-value');

-- Insertion de quelques prix de test
INSERT INTO supplier_prices (supplier_id, material_name, price_per_unit, currency, stock_quantity) VALUES
(1, 'Ciment', 45.00, 'MAD', 1000),
(1, 'Briques', 2.50, 'MAD', 5000),
(1, 'Acier', 120.00, 'MAD', 500),
(2, 'Ciment', 42.00, 'MAD', 800),
(2, 'Briques', 2.30, 'MAD', 3000),
(2, 'Acier', 115.00, 'MAD', 300),
(3, 'Ciment', 8.00, 'USD', 10000),
(3, 'Briques', 0.40, 'USD', 50000),
(3, 'Acier', 25.00, 'USD', 2000),
(4, 'Ciment', 7.50, 'USD', 8000),
(4, 'Briques', 0.35, 'USD', 40000),
(4, 'Acier', 22.00, 'USD', 1500),
(5, 'Ciment', 48.00, 'MAD', 200),
(5, 'Briques', 2.80, 'MAD', 1000),
(5, 'Acier', 125.00, 'MAD', 100),
(6, 'Ciment', 50.00, 'MAD', 150),
(6, 'Briques', 3.00, 'MAD', 800),
(6, 'Acier', 130.00, 'MAD', 80),
(7, 'Ciment', 47.00, 'MAD', 100),
(7, 'Briques', 2.70, 'MAD', 600),
(7, 'Acier', 128.00, 'MAD', 60),
(8, 'Ciment', 12.00, 'EUR', 500),
(8, 'Briques', 0.80, 'EUR', 2000),
(8, 'Acier', 35.00, 'EUR', 200),
(9, 'Ciment', 6.00, 'USD', 5000),
(9, 'Briques', 0.30, 'USD', 25000),
(9, 'Acier', 18.00, 'USD', 1000);

