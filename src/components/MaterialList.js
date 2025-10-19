import React, { useEffect, useState } from 'react';
import { supabase } from '../services/supabaseClient';
import PriceSearchButton from './PriceSearchButton';
import { priceSearchService } from '../services/priceSearchService';

const MaterialList = ({ projectId }) => {
  const [materials, setMaterials] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showPriceSearch, setShowPriceSearch] = useState(false);
  const [toast, setToast] = useState(null);

  useEffect(() => {
    if (!projectId) return;
    const fetchMaterials = async () => {
      setLoading(true);
      const { data, error } = await supabase
        .from('materials')
        .select('*')
        .eq('project_id', projectId);
      if (!error) setMaterials(data);
      setLoading(false);
      setShowPriceSearch(false);
    };
    fetchMaterials();
  }, [projectId]);

  if (!projectId) return null;
  if (loading) return (
    <div>
      <h3>Matériaux du projet</h3>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: 12 }}>
        {[...Array(4)].map((_,i) => (
          <div key={i} className="card" style={{ padding: 16 }}>
            <div style={{ display:'grid', gap:8 }}>
              <div style={{ height: 18, width: '60%', background: 'rgba(0,0,0,.06)', borderRadius: 6 }} />
              <div style={{ height: 14, width: '40%', background: 'rgba(0,0,0,.06)', borderRadius: 6 }} />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
  if (materials.length === 0) return (
    <div className="card" style={{ textAlign: 'center', padding: 40, color: 'var(--muted)' }}>
      <div style={{ fontSize: 36, marginBottom: 10 }}>📭</div>
      Aucun matériau pour ce projet. Ajoute ton premier matériau pour commencer.
    </div>
  );

  return (
    <div>
      <h3>Matériaux du projet</h3>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: 12 }}>
        {materials.map(mat => (
          <div key={mat.id} className="card" style={{ padding: 16 }}>
            <div style={{ fontWeight: 700 }}>{mat.name}</div>
            <div style={{ color: '#6c757d', marginTop: 6 }}>Quantité: {mat.quantity}</div>
          </div>
        ))}
      </div>
      
      <div style={{ marginTop: 20, display: 'flex', gap: 10, flexWrap: 'wrap' }}>
        <button 
          onClick={() => setShowPriceSearch(true)}
          className="primary-btn"
        >
          🔍 Recherche Automatique de Prix
        </button>
        
        <button
          onClick={async () => {
            try {
              await priceSearchService.sendEmailsToAllSuppliers(materials, projectId);
              setToast({ type: 'success', message: 'Emails envoyés à tous les fournisseurs.' });
            } catch (e) {
              setToast({ type: 'error', message: 'Échec envoi emails: ' + (e.message || 'inconnu') });
            } finally {
              setTimeout(() => setToast(null), 3000);
            }
          }}
          style={{
            backgroundColor: '#6f42c1',
            color: 'white',
            border: 'none',
            padding: '10px 20px',
            borderRadius: '8px',
            cursor: 'pointer',
            fontSize: '14px'
          }}
        >
          ✉️ Envoyer email à tous les fournisseurs
        </button>
      </div>

      {showPriceSearch && (
        <PriceSearchButton 
          materials={materials}
          projectId={projectId}
          onClose={() => setShowPriceSearch(false)}
        />
      )}


      {toast && (
        <div className={`toast ${toast.type === 'success' ? 'toast-success' : 'toast-error'}`}>
          {toast.message}
        </div>
      )}
    </div>
  );
};

export default MaterialList; 