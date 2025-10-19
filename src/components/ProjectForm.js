import React, { useState } from 'react';

const ProjectForm = ({ onSubmit }) => {
  const [projectName, setProjectName] = useState('');
  const [materials, setMaterials] = useState([{ name: '', quantity: 1 }]);

  const handleMaterialChange = (index, field, value) => {
    const newMaterials = [...materials];
    newMaterials[index][field] = value;
    setMaterials(newMaterials);
  };

  const addMaterial = () => {
    setMaterials([...materials, { name: '', quantity: 1 }]);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    onSubmit({ projectName, materials });
  };

  return (
    <form onSubmit={handleSubmit} id="project-form">
      <h2 style={{ marginTop: 0 }}>Créer un projet</h2>
      <div style={{ display: 'grid', gap: 8, marginBottom: 12 }}>
        <label>Nom du projet</label>
        <input
          type="text"
          value={projectName}
          onChange={e => setProjectName(e.target.value)}
          required
          style={{ padding: '10px 12px', borderRadius: 8, border: '1px solid #dee2e6' }}
        />
      </div>
      <h3>Matériaux nécessaires</h3>
      <div style={{ display: 'grid', gap: 8 }}>
        {materials.map((mat, idx) => (
          <div key={idx} style={{ display: 'grid', gridTemplateColumns: '1fr 120px auto', gap: 8 }}>
            <input
              type="text"
              placeholder="Nom du matériau"
              value={mat.name}
              onChange={e => handleMaterialChange(idx, 'name', e.target.value)}
              required
              style={{ padding: '10px 12px', borderRadius: 8, border: '1px solid #dee2e6' }}
            />
            <input
              type="number"
              min="1"
              value={mat.quantity}
              onChange={e => handleMaterialChange(idx, 'quantity', e.target.value)}
              required
              style={{ padding: '10px 12px', borderRadius: 8, border: '1px solid #dee2e6' }}
            />
            <button type="button" onClick={addMaterial} style={{ border: '1px dashed #0d6efd', background: 'transparent', borderRadius: 8, padding: '10px 12px', color: '#0d6efd' }}>+ Ajouter</button>
          </div>
        ))}
      </div>
      <div style={{ display: 'flex', gap: 10, marginTop: 16 }}>
        <button type="submit" className="primary-btn">Créer le projet</button>
      </div>
    </form>
  );
};

export default ProjectForm; 