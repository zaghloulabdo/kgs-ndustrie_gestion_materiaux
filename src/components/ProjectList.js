import React, { useEffect, useState } from 'react';
import { supabase } from '../services/supabaseClient';

const ProjectList = ({ onSelect }) => {
  const [projects, setProjects] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchProjects = async () => {
      setLoading(true);
      const { data, error } = await supabase.from('projects').select('*').order('name');
      if (!error) setProjects(data);
      setLoading(false);
    };
    fetchProjects();
  }, []);

  if (loading) return <p>Chargement des projets...</p>;
  if (projects.length === 0) return <p>Aucun projet trouvé.</p>;

  return (
    <div id="projects">
      <h2>Vos projets</h2>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: 12 }}>
        {projects.map(proj => (
          <div key={proj.id} className="card" style={{ padding: 16 }}>
            <div style={{ fontWeight: 700, marginBottom: 8 }}>{proj.name}</div>
            <div style={{ display: 'flex', gap: 8 }}>
              <button className="primary-btn" onClick={() => onSelect(proj)}>Ouvrir</button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default ProjectList; 