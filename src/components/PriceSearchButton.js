import React, { useState } from 'react';
import { priceSearchService } from '../services/priceSearchService';
import PriceSearchResults from './PriceSearchResults';

const PriceSearchButton = ({ materials, projectId, projectName }) => {
  const [isSearching, setIsSearching] = useState(false);
  const [searchResults, setSearchResults] = useState(null);
  const [error, setError] = useState(null);
  const [progress, setProgress] = useState(0);

  const handleSearch = async () => {
    if (!materials || materials.length === 0) {
      setError('Aucun matériau à rechercher');
      return;
    }

    setIsSearching(true);
    setError(null);
    setProgress(0);
    setSearchResults(null);

    try {
      // Simuler le progrès de recherche
      const progressInterval = setInterval(() => {
        setProgress(prev => {
          if (prev >= 90) {
            clearInterval(progressInterval);
            return 90;
          }
          return prev + 10;
        });
      }, 500);

      // Lancer la recherche
      const results = await priceSearchService.searchProjectPrices(materials, projectId);
      
      clearInterval(progressInterval);
      setProgress(100);
      
      // Petit délai pour montrer le 100%
      setTimeout(() => {
        setSearchResults(results);
        setIsSearching(false);
      }, 500);

    } catch (err) {
      setError(err.message);
      setIsSearching(false);
      setProgress(0);
    }
  };

  const closeResults = () => {
    setSearchResults(null);
    setProgress(0);
  };

  if (searchResults) {
    return (
      <PriceSearchResults 
        searchResults={searchResults} 
        onClose={closeResults}
      />
    );
  }

  return (
    <div style={styles.container}>
      <div style={styles.header}>
        <h3>🔍 Recherche Automatique de Prix</h3>
        <p>Recherchez les meilleurs prix pour tous les matériaux de votre projet</p>
      </div>

      {error && (
        <div style={styles.error}>
          <span>❌ {error}</span>
          <button 
            onClick={() => setError(null)}
            style={styles.errorClose}
          >
            ✕
          </button>
        </div>
      )}

      <div style={styles.searchInfo}>
        <div style={styles.infoCard}>
          <h4>📦 Matériaux à rechercher</h4>
          <p>{materials?.length || 0} matériaux</p>
        </div>
        <div style={styles.infoCard}>
          <h4>🎯 Sources de recherche</h4>
          <ul style={styles.sourcesList}>
            <li>Fournisseurs locaux (Maroc)</li>
            <li>Fournisseurs internationaux</li>
            <li>Sites e-commerce (Jumia, Avito, etc.)</li>
            <li>Marketplaces spécialisés</li>
          </ul>
        </div>
        <div style={styles.infoCard}>
          <h4>⚡ Temps estimé</h4>
          <p>2-5 minutes selon le nombre de matériaux</p>
        </div>
      </div>

      {isSearching ? (
        <div style={styles.searchingContainer}>
          <div style={styles.progressContainer}>
            <div style={styles.progressBar}>
              <div 
                style={{
                  ...styles.progressFill,
                  width: `${progress}%`
                }}
              />
            </div>
            <span style={styles.progressText}>{progress}%</span>
          </div>
          
          <div style={styles.searchingMessage}>
            <div style={styles.spinner}>🔍</div>
            <p>Recherche en cours...</p>
            <p style={styles.searchingDetails}>
              Interrogation des fournisseurs et sites e-commerce
            </p>
          </div>
        </div>
      ) : (
        <button 
          onClick={handleSearch}
          style={styles.searchButton}
          disabled={!materials || materials.length === 0}
        >
          🚀 Lancer la Recherche de Prix
        </button>
      )}

      <div style={styles.features}>
        <h4>✨ Fonctionnalités incluses :</h4>
        <ul style={styles.featuresList}>
          <li>Recherche automatique sur 10+ sources</li>
          <li>Comparaison de prix en temps réel</li>
          <li>Conversion automatique des devises</li>
          <li>Évaluation de la qualité des fournisseurs</li>
          <li>Export PDF détaillé</li>
          <li>Recommandations personnalisées</li>
        </ul>
      </div>
    </div>
  );
};

const styles = {
  container: {
    maxWidth: '800px',
    margin: '20px auto',
    padding: '20px',
    backgroundColor: '#f8f9fa',
    borderRadius: '8px',
    boxShadow: '0 2px 10px rgba(0,0,0,0.1)'
  },
  header: {
    textAlign: 'center',
    marginBottom: '20px'
  },
  error: {
    backgroundColor: '#f8d7da',
    color: '#721c24',
    padding: '10px 15px',
    borderRadius: '5px',
    marginBottom: '20px',
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center'
  },
  errorClose: {
    backgroundColor: 'transparent',
    border: 'none',
    color: '#721c24',
    cursor: 'pointer',
    fontSize: '16px'
  },
  searchInfo: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))',
    gap: '15px',
    marginBottom: '20px'
  },
  infoCard: {
    backgroundColor: 'white',
    padding: '15px',
    borderRadius: '8px',
    boxShadow: '0 2px 5px rgba(0,0,0,0.1)'
  },
  sourcesList: {
    margin: '10px 0',
    paddingLeft: '20px'
  },
  searchButton: {
    backgroundColor: '#007bff',
    color: 'white',
    border: 'none',
    padding: '15px 30px',
    borderRadius: '8px',
    fontSize: '16px',
    fontWeight: 'bold',
    cursor: 'pointer',
    width: '100%',
    marginBottom: '20px',
    transition: 'background-color 0.3s'
  },
  searchButtonDisabled: {
    backgroundColor: '#6c757d',
    cursor: 'not-allowed'
  },
  searchingContainer: {
    textAlign: 'center',
    padding: '20px'
  },
  progressContainer: {
    marginBottom: '20px'
  },
  progressBar: {
    width: '100%',
    height: '20px',
    backgroundColor: '#e9ecef',
    borderRadius: '10px',
    overflow: 'hidden',
    marginBottom: '10px'
  },
  progressFill: {
    height: '100%',
    backgroundColor: '#28a745',
    transition: 'width 0.3s ease'
  },
  progressText: {
    fontSize: '14px',
    fontWeight: 'bold',
    color: '#007bff'
  },
  searchingMessage: {
    marginTop: '20px'
  },
  spinner: {
    fontSize: '24px',
    animation: 'spin 1s linear infinite',
    marginBottom: '10px'
  },
  searchingDetails: {
    fontSize: '14px',
    color: '#6c757d',
    marginTop: '5px'
  },
  features: {
    backgroundColor: 'white',
    padding: '20px',
    borderRadius: '8px',
    boxShadow: '0 2px 5px rgba(0,0,0,0.1)'
  },
  featuresList: {
    margin: '10px 0',
    paddingLeft: '20px',
    lineHeight: '1.6'
  }
};

export default PriceSearchButton;
