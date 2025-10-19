import React from 'react';

const Home = () => {
  return (
    <div style={{ display: 'grid', gap: 10 }}>
      <h1 style={{ margin: 0 }}>Bienvenue sur la plateforme de gestion de matériaux</h1>
      <p style={{ color: '#6c757d', margin: 0 }}>
        Centralisez vos projets, estimez les budgets et trouvez les meilleurs prix en quelques clics.
      </p>
      <div style={{ display: 'flex', gap: 10, marginTop: 10, flexWrap: 'wrap' }}>
        <a href="#project-form" style={{ background: '#0d6efd', color: 'white', textDecoration: 'none', padding: '10px 16px', borderRadius: 8 }}>Créer un projet</a>
        <a href="#projects" style={{ background: '#17a2b8', color: 'white', textDecoration: 'none', padding: '10px 16px', borderRadius: 8 }}>Voir les projets</a>
      </div>
      <div style={{ marginTop: 12, display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(160px, 1fr))', gap: 10 }}>
        {[{l:'Projets'}, {l:'Matériaux'}, {l:'Fournisseurs'}].map((b,i)=> (
          <div key={i} style={{ background:'linear-gradient(135deg, rgba(13,110,253,.08), transparent)', border:'1px solid rgba(0,0,0,.06)', borderRadius:12, padding:12 }}>
            <div style={{ fontSize:12, color:'var(--muted)' }}>{b.l}</div>
            <div style={{ height:6, background:'rgba(0,0,0,.06)', borderRadius:6, overflow:'hidden', marginTop:6 }}>
              <div style={{ width: `${60 + i*15}%`, height:'100%', background:'var(--primary)' }} />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Home; 