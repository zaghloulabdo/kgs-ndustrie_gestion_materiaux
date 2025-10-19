import React, { useState } from 'react';
import jsPDF from 'jspdf';
import autoTable from 'jspdf-autotable';

const PriceSearchResults = ({ searchResults, onClose }) => {
  const [showAllResults, setShowAllResults] = useState(true); // Par défaut, montrer tous les résultats

  if (!searchResults || !searchResults.projectMaterials) {
    return (
      <div style={styles.container}>
        <div style={styles.error}>
          <h3>❌ Erreur</h3>
          <p>Aucun résultat de recherche disponible</p>
          <button onClick={onClose} style={styles.closeButton}>
            Fermer
          </button>
        </div>
      </div>
    );
  }

  // Calculer le coût total avec vérification
  const totalCost = searchResults.projectMaterials.reduce((sum, material) => {
    if (material.bestPrice && material.bestPrice.totalPrice) {
      return sum + material.bestPrice.totalPrice;
    }
    return sum;
  }, 0);

  // Formater la devise
  const formatCurrency = (amount, currency) => {
    const safeAmount = typeof amount === 'number' && !isNaN(amount) ? amount : 0;
    const safeCurrency = currency || 'MAD';
    return `${safeAmount.toFixed(2)} ${safeCurrency}`;
  };

  // Générer les étoiles pour le rating
  const getRatingStars = (rating) => {
    const stars = '★'.repeat(Math.floor(rating)) + '☆'.repeat(5 - Math.floor(rating));
    return `${stars} (${rating.toFixed(1)})`;
  };

  // Exporter en PDF
  const exportToPDF = () => {
    const doc = new jsPDF();
    
    // Titre
    doc.setFontSize(20);
    doc.text('Rapport de Recherche de Prix', 14, 20);
    
    // Résumé global
    doc.setFontSize(12);
    doc.text(`Date: ${new Date(searchResults.searchDate).toLocaleDateString()}`, 14, 35);
    doc.text(`Matériaux recherchés: ${searchResults.totalMaterials}`, 14, 45);
    doc.text(`Coût total: ${formatCurrency(totalCost, 'MAD')}`, 14, 55);
    
    // Tableau des meilleurs prix
    const tableData = searchResults.projectMaterials.map(material => {
      if (material.bestPrice) {
        const unit = material.bestPrice.price || material.bestPrice.pricePerUnit;
        const total = material.bestPrice.totalPrice;
        return [
          material.materialName,
          material.quantity,
          material.bestPrice.name || material.bestPrice.source || 'Fournisseur',
          formatCurrency(total, material.bestPrice.currency),
          material.bestPrice.deliveryTime || 'N/A'
        ];
      }
      return [material.materialName, material.quantity, 'Aucun prix trouvé', 'N/A', 'N/A'];
    });

    autoTable(doc, {
      head: [['Matériau', 'Quantité', 'Fournisseur', 'Prix Total', 'Délai Livraison']],
      body: tableData,
      startY: 70
    });
    
    doc.save('rapport_recherche_prix.pdf');
  };

  // Construire le lien vers le site source (listing direct si dispo, sinon recherche par domaine)
  const buildSourceLink = (price, materialName) => {
    if (price && price.link) {
      return price.link;
    }
    const source = (price.source || price.type || '').toLowerCase();
    const q = encodeURIComponent(materialName || '');
    if (source.includes('jumia') || source.includes('jumia.ma')) return `https://www.jumia.ma/catalog/?q=${q}`;
    if (source.includes('avito') || source.includes('avito.ma')) return `https://www.avito.ma/fr/maroc/recherche?q=${q}`;
    if (source.includes('marocannonces')) return `https://www.marocannonces.com/recherche/?q=${q}`;
    if (source.includes('leroymerlin')) return `https://www.leroymerlin.ma/recherche?q=${q}`;
    if (source.includes('google')) return `https://www.google.com/search?q=${q}`;
    return '';
  };

  return (
    <div style={styles.container}>
      <div style={styles.header}>
        <h2>📊 Résultats de la Recherche de Prix</h2>
        <button onClick={onClose} style={styles.closeButton}>✕</button>
      </div>

      {/* Résumé global */}
      <div style={styles.summary}>
        <div style={styles.summaryCard}>
          <h3>💰 Coût Total</h3>
          <p style={styles.totalCost}>{formatCurrency(totalCost, 'MAD')}</p>
        </div>
        <div style={styles.summaryCard}>
          <h3>📦 Matériaux</h3>
          <p>{searchResults.totalMaterials} matériaux recherchés</p>
        </div>
        <div style={styles.summaryCard}>
          <h3>⏱️ Durée</h3>
          <p>{searchResults.projectMaterials[0]?.searchDuration || 0} secondes</p>
        </div>
      </div>

      {/* Bouton de basculement */}
      <div style={styles.toggleSection}>
        <button 
          onClick={() => setShowAllResults(!showAllResults)} 
          style={styles.toggleButton}
        >
          {showAllResults ? '🏆 Voir Seulement Meilleurs Prix' : '🔍 Voir Tous les Prix'}
        </button>
      </div>

      {/* Affichage conditionnel */}
      {showAllResults ? (
        <div style={styles.allPrices}>
          <h3>🔍 Tous les Prix Trouvés</h3>
          {searchResults.projectMaterials.map((material, index) => (
          <div key={index} style={styles.materialCard}>
            <div style={styles.materialHeader}>
              <h4>{material.materialName}</h4>
              <span style={styles.quantity}>Quantité: {material.quantity}</span>
              <span style={styles.totalResults}>📊 {material.totalResults || 0} résultats trouvés</span>
            </div>
            
            {material.results && material.results.length > 0 ? (
              <div style={styles.allResults}>
                {material.results.map((price, priceIndex) => (
                  <div key={priceIndex} style={styles.priceCard}>
                    <div style={styles.supplierInfo}>
                      <strong style={styles.supplierName}>
                        {price.name || price.source || 'Fournisseur'}
                      </strong>
                      <span style={styles.location}>{price.location || 'N/A'}</span>
                      <span style={styles.sourceType}>{price.type || price.source}</span>
                      <span style={styles.rating}>
                        {price.rating ? getRatingStars(price.rating) : 'N/A'}
                      </span>
                    </div>
                    <div style={styles.priceDetails}> 
                      <div style={styles.price}>
                        <span style={styles.priceLabel}>Prix unitaire:</span>
                        <span style={styles.priceValue}>
                          {formatCurrency(price.price || price.pricePerUnit, price.currency)}
                        </span>
                      </div>
                      <div style={styles.price}>
                        <span style={styles.priceLabel}>Prix total:</span>
                        <span style={styles.priceValue}>
                          {formatCurrency(price.totalPrice, price.currency)}
                        </span>
                      </div>
                      <div style={styles.delivery}>
                        <span>🚚 {price.deliveryTime || 'N/A'}</span>
                      </div>
                      {buildSourceLink(price, material.materialName) && (
                        <a
                          href={buildSourceLink(price, material.materialName)}
                          target="_blank"
                          rel="noopener noreferrer"
                          style={styles.visitButton}
                        >
                          🔗 Voir sur le site
                        </a>
                      )}
                    </div>
                    {priceIndex === 0 && (
                      <div style={styles.bestPriceBadge}>🏆 Meilleur Prix</div>
                    )}
                  </div>
                ))}
              </div>
            ) : (
              <div style={styles.noPrice}>
                <p>❌ Aucun prix trouvé pour ce matériau</p>
              </div>
            )}
          </div>
        ))}
      </div>
      ) : (
        <div style={styles.bestPrices}>
          <h3>🏆 Meilleurs Prix par Matériau</h3>
          {searchResults.projectMaterials.map((material, index) => (
            <div key={index} style={styles.materialCard}>
              <div style={styles.materialHeader}>
                <h4>{material.materialName}</h4>
                <span style={styles.quantity}>Quantité: {material.quantity}</span>
              </div>
              
              {material.bestPrice ? (
                <div style={styles.priceInfo}>
                  <div style={styles.supplierInfo}>
                    <strong>{material.bestPrice.name || material.bestPrice.source || 'Fournisseur'}</strong>
                    <span style={styles.location}>{material.bestPrice.location || 'N/A'}</span>
                    <span style={styles.rating}>
                      {material.bestPrice.rating ? getRatingStars(material.bestPrice.rating) : 'N/A'}
                    </span>
                  </div>
                  <div style={styles.priceDetails}>
                    <div style={styles.price}>
                      <span style={styles.priceLabel}>Prix unitaire:</span>
                      <span style={styles.priceValue}>
                        {formatCurrency(material.bestPrice.price || material.bestPrice.pricePerUnit, material.bestPrice.currency)}
                      </span>
                    </div>
                    <div style={styles.price}>
                      <span style={styles.priceLabel}>Prix total:</span>
                      <span style={styles.priceValue}>
                        {formatCurrency(material.bestPrice.totalPrice, material.bestPrice.currency)}
                      </span>
                    </div>
                    <div style={styles.delivery}>
                      <span>🚚 {material.bestPrice.deliveryTime || 'N/A'}</span>
                    </div>
                    {buildSourceLink(material.bestPrice, material.materialName) && (
                      <a
                        href={buildSourceLink(material.bestPrice, material.materialName)}
                        target="_blank"
                        rel="noopener noreferrer"
                        style={styles.visitButton}
                      >
                        🔗 Voir sur le site
                      </a>
                    )}
                  </div>
                </div>
              ) : (
                <div style={styles.noPrice}>
                  <p>❌ Aucun prix trouvé pour ce matériau</p>
                </div>
              )}
            </div>
          ))}
        </div>
      )}

      {/* Boutons d'action */}
      <div style={styles.actions}>
        <button onClick={exportToPDF} style={styles.exportButton}>
          📄 Exporter en PDF
        </button>
        <button onClick={onClose} style={styles.closeButton}>
          Fermer
        </button>
      </div>
    </div>
  );
};

const styles = {
  container: {
    maxWidth: '1000px',
    margin: '20px auto',
    padding: '20px',
    backgroundColor: '#f8f9fa',
    borderRadius: '8px',
    boxShadow: '0 2px 10px rgba(0,0,0,0.1)'
  },
  header: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: '20px'
  },
  closeButton: {
    backgroundColor: '#6c757d',
    color: 'white',
    border: 'none',
    padding: '8px 16px',
    borderRadius: '5px',
    cursor: 'pointer'
  },
  summary: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
    gap: '15px',
    marginBottom: '30px'
  },
  summaryCard: {
    backgroundColor: 'white',
    padding: '20px',
    borderRadius: '8px',
    textAlign: 'center',
    boxShadow: '0 2px 5px rgba(0,0,0,0.1)'
  },
  totalCost: {
    fontSize: '24px',
    fontWeight: 'bold',
    color: '#28a745',
    margin: '10px 0'
  },
  allPrices: {
    marginBottom: '30px'
  },
  allResults: {
    display: 'flex',
    flexDirection: 'column',
    gap: '10px'
  },
  priceCard: {
    backgroundColor: 'white',
    padding: '15px',
    borderRadius: '8px',
    border: '1px solid #e9ecef',
    position: 'relative'
  },
  bestPriceBadge: {
    position: 'absolute',
    top: '10px',
    right: '10px',
    backgroundColor: '#ffc107',
    color: '#212529',
    padding: '4px 8px',
    borderRadius: '12px',
    fontSize: '12px',
    fontWeight: 'bold'
  },
  supplierName: {
    color: '#007bff',
    fontSize: '16px'
  },
  sourceType: {
    backgroundColor: '#6c757d',
    color: 'white',
    padding: '2px 8px',
    borderRadius: '12px',
    fontSize: '12px'
  },
  totalResults: {
    backgroundColor: '#17a2b8',
    color: 'white',
    padding: '4px 8px',
    borderRadius: '12px',
    fontSize: '12px'
  },
  toggleSection: {
    textAlign: 'center',
    marginBottom: '20px'
  },
  toggleButton: {
    backgroundColor: '#007bff',
    color: 'white',
    border: 'none',
    padding: '10px 20px',
    borderRadius: '25px',
    cursor: 'pointer',
    fontSize: '14px',
    fontWeight: 'bold'
  },
  bestPrices: {
    marginBottom: '30px'
  },
  materialCard: {
    backgroundColor: 'white',
    padding: '20px',
    borderRadius: '8px',
    marginBottom: '15px',
    boxShadow: '0 2px 5px rgba(0,0,0,0.1)'
  },
  materialHeader: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: '15px'
  },
  quantity: {
    backgroundColor: '#007bff',
    color: 'white',
    padding: '4px 8px',
    borderRadius: '4px',
    fontSize: '14px'
  },
  priceInfo: {
    display: 'grid',
    gridTemplateColumns: '1fr 1fr',
    gap: '20px'
  },
  supplierInfo: {
    display: 'flex',
    flexDirection: 'column',
    gap: '5px'
  },
  location: {
    color: '#6c757d',
    fontSize: '14px'
  },
  rating: {
    color: '#ffc107',
    fontSize: '14px'
  },
  priceDetails: {
    display: 'flex',
    flexDirection: 'column',
    gap: '10px'
  },
  price: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center'
  },
  priceLabel: {
    color: '#6c757d'
  },
  priceValue: {
    fontWeight: 'bold',
    color: '#28a745'
  },
  delivery: {
    color: '#6c757d',
    fontSize: '14px'
  },
  noPrice: {
    textAlign: 'center',
    color: '#dc3545',
    padding: '20px'
  },
  actions: {
    display: 'flex',
    gap: '10px',
    justifyContent: 'center'
  },
  visitButton: {
    display: 'inline-block',
    marginTop: '8px',
    backgroundColor: '#17a2b8',
    color: 'white',
    textDecoration: 'none',
    padding: '8px 12px',
    borderRadius: '5px',
    fontSize: '14px'
  },
  exportButton: {
    backgroundColor: '#28a745',
    color: 'white',
    border: 'none',
    padding: '10px 20px',
    borderRadius: '5px',
    cursor: 'pointer',
    fontSize: '16px'
  }
};

export default PriceSearchResults;
