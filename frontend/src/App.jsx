import React, { useState } from 'react';
import './App.css';
import Ajout from './pages/Ajout';
import Liste from './pages/Liste';
import Bilan from './pages/Bilan';

function App() {
  const [menu, setMenu] = useState('ajout');
  const [employees, setEmployees] = useState([
    { numEmp: '1', nom: 'Dupond', salaire: 900 },
    { numEmp: '2', nom: 'Dupont', salaire: 2000 },
    { numEmp: '3', nom: 'John', salaire: 5001 }
  ]);

  return (
    <div className="app-container">
      <div className="sidebar">
        <div className={`menu-item ${menu === 'ajout' ? 'active' : ''}`} onClick={() => setMenu('ajout')}>Ajouter un Employé</div>
        <div className={`menu-item ${menu === 'liste' ? 'active' : ''}`} onClick={() => setMenu('liste')}>Lister les Employés</div>
        <div className={`menu-item ${menu === 'bilan' ? 'active' : ''}`} onClick={() => setMenu('bilan')}>Bilan</div>
        <div className="sidebar-footer"></div>
      </div>

      <div className="main-content">
        <h1 className="header-title">Gestion Employé</h1>
        <div className="content-body">
          {menu === 'ajout' && <Ajout setEmployees={setEmployees} />}
          {menu === 'liste' && <Liste employees={employees} setEmployees={setEmployees} />}
          {menu === 'bilan' && <Bilan employees={employees} />}
        </div>
      </div>
    </div>
  );
}

export default App;