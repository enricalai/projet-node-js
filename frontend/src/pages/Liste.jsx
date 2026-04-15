import React, { useState } from 'react';

const Liste = ({ employees, setEmployees }) => {
  const [editData, setEditData] = useState(null);

  const getObs = (s) => {
    if (s < 1000) return "Médiocre";
    if (s <= 5000) return "Moyen";
    return "Grand";
  };

  return (
    <div>
      <table className="emp-table">
        <thead>
          <tr><th>Nom</th><th>Salaire</th><th>Observation</th><th>Actions</th></tr>
        </thead>
        <tbody>
          {employees.map(e => (
            <tr key={e.numEmp}>
              <td>{e.nom}</td>
              <td>{e.salaire} Euro</td>
              <td>{getObs(e.salaire)}</td>
              <td>
                <button className="btn-edit" onClick={() => setEditData(e)}>Modifier</button>
                <button className="btn-delete" onClick={() => setEmployees(employees.filter(x => x.numEmp !== e.numEmp))}>Supprimer</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      {editData && (
        <div className="modal-overlay">
          <div className="modal-content">
            <h2>Modifier</h2>
            <input className="modal-input" value={editData.nom} onChange={e => setEditData({...editData, nom: e.target.value})} />
            <input className="modal-input" type="number" value={editData.salaire} onChange={e => setEditData({...editData, salaire: e.target.value})} />
            <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: '20px' }}>
              <button onClick={() => setEditData(null)} style={{ background: 'red', color: 'white', padding: '10px' }}>Annuler</button>
              <button onClick={() => {
                setEmployees(employees.map(x => x.numEmp === editData.numEmp ? editData : x));
                setEditData(null);
              }} style={{ background: 'lime', padding: '10px' }}>Valider</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Liste;