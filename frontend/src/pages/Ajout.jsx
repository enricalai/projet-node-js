import React, { useState } from 'react';

const Ajout = ({ setEmployees }) => {
  const [form, setForm] = useState({ numEmp: '', nom: '', salaire: '' });
  const [status, setStatus] = useState('');

  const submit = () => {
    if (!form.numEmp || !form.nom || !form.salaire) {
      setStatus('Échouée : Veuillez remplir tous les champs');
      return;
    }
    setEmployees(prev => [...prev, { ...form, salaire: parseFloat(form.salaire) }]);
    setStatus('Insertion réussie');
    setForm({ numEmp: '', nom: '', salaire: '' });
  };

  return (
    <div className="form-group">
      <input className="input-field" placeholder="Entrez numéro de l'employé" value={form.numEmp} onChange={e => setForm({...form, numEmp: e.target.value})} />
      <input className="input-field" placeholder="Entrez nom de l'employé" value={form.nom} onChange={e => setForm({...form, nom: e.target.value})} />
      <input className="input-field" type="number" placeholder="Entrez salaire de l'employé" value={form.salaire} onChange={e => setForm({...form, salaire: e.target.value})} />
      <button className="btn-add" onClick={submit}>Ajouter</button>
      <p style={{ marginTop: '20px', color: status.includes('réussie') ? 'green' : 'red' }}>{status}</p>
    </div>
  );
};

export default Ajout;