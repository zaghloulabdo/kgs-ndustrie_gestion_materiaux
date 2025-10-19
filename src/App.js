import './App.css';
import Home from './pages/Home';
import ProjectForm from './components/ProjectForm';
import ProjectList from './components/ProjectList';
import MaterialList from './components/MaterialList';
import { supabase } from './services/supabaseClient';
import { useState } from 'react';
import Login from './components/Login';
import { authService } from './services/authService';

function App() {
  const [selectedProject, setSelectedProject] = useState(null);
  const [theme, setTheme] = useState('light');
  const [accent, setAccent] = useState('#0d6efd');
  const [session, setSession] = useState(null);

  // Enregistrement du projet et des matériaux dans Supabase
  const handleProjectSubmit = async ({ projectName, materials }) => {
    // 1. Créer le projet
    const { data: project, error: projectError } = await supabase
      .from('projects')
      .insert([{ name: projectName }])
      .select()
      .single();
    if (projectError) {
      alert('Erreur lors de la création du projet : ' + projectError.message);
      return;
    }
    // 2. Ajouter les matériaux liés à ce projet
    const materialsToInsert = materials.map(mat => ({
      name: mat.name,
      quantity: parseInt(mat.quantity, 10),
      project_id: project.id
    }));
    const { error: materialsError } = await supabase
      .from('materials')
      .insert(materialsToInsert);
    if (materialsError) {
      alert('Erreur lors de l\'ajout des matériaux : ' + materialsError.message);
      return;
    }
    alert('Projet et matériaux enregistrés avec succès !');
    setSelectedProject(null); // Pour rafraîchir la liste
  };

  return (
    <div className="App" data-theme={theme}>
      <header className="app-header">
        <div className="app-header-inner">
          <div className="brand">
            <div className="brand-badge">GM</div>
            Gestion Matériaux
          </div>
          <div className="nav-actions">
            <button className="primary-btn" onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}>Accueil</button>
            <button className="ghost-btn" onClick={() => setTheme(t => t === 'light' ? 'dark' : 'light')}>
              {theme === 'light' ? '🌙 Sombre' : '☀️ Clair'}
            </button>
            {session && (
              <button className="ghost-btn" onClick={async () => { await authService.signOut(); setSession(null); }}>
                Se déconnecter
              </button>
            )}
          </div>
        </div>
      </header>

      <main className="container">
        {!session ? (
          <div className="card" style={{ marginBottom: 20 }}>
            <Login onSuccess={(s) => setSession(s)} />
          </div>
        ) : (
        <div className="layout">
          <aside className="sidebar">
            <div style={{ fontWeight: 800, marginBottom: 8 }}>Navigation</div>
            <a href="#project-form">Créer un projet</a>
            <a href="#projects">Vos projets</a>
            <a href="#materials">Matériaux</a>
            <div style={{ marginTop: 12, fontWeight: 800 }}>Couleur d’accent</div>
            <div className="accent-picker">
              {['#0d6efd','#28a745','#17a2b8','#6f42c1','#ff6b6b'].map(c => (
                <div key={c} className="accent-dot" style={{ background: c }} onClick={() => {
                  document.documentElement.style.setProperty('--primary', c);
                  setAccent(c);
                }} />
              ))}
            </div>
            <div style={{ marginTop: 12, fontSize: 12, color: 'var(--muted)' }}>Actuel: {accent}</div>
          </aside>
          <section>
            <div className="card" style={{ marginBottom: 20 }}>
              <Home />
            </div>
            <div className="card" style={{ marginBottom: 20 }} id="project-form">
              <ProjectForm onSubmit={handleProjectSubmit} />
            </div>
            <div className="card" style={{ marginBottom: 20 }} id="projects">
              <ProjectList onSelect={setSelectedProject} />
            </div>
            <div className="card" style={{ marginBottom: 20 }} id="materials">
              <MaterialList projectId={selectedProject?.id} />
            </div>
          </section>
        </div>
        )}
      </main>
    </div>
  );
}

export default App;
