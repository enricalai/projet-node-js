import React from 'react';
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip } from 'recharts';

const Bilan = ({ employees }) => {
  const salaires = employees.map(e => parseFloat(e.salaire));
  const total = salaires.reduce((a, b) => a + b, 0);
  const min = Math.min(...salaires) || 0;
  const max = Math.max(...salaires) || 0;

  const data = [
    { name: 'Total', value: total },
    { name: 'Minimale', value: min },
    { name: 'Maximale', value: max }
  ];
  const COLORS = ['#00C49F', '#FFBB28', '#FF8042'];

  return (
    <div>
      <div className="stats-row">
        <div className="stat-card">Salaire Total <br/> <strong>{total}</strong></div>
        <div className="stat-card">Salaire Minimale <br/> <strong>{min}</strong></div>
        <div className="stat-card">Salaire Maximal <br/> <strong>{max}</strong></div>
      </div>
      <h3>BILAN EN CAMEMBERT</h3>
      <div style={{ height: '300px', width: '100%' }}>
        <ResponsiveContainer>
          <PieChart>
            <Pie data={data} innerRadius={60} outerRadius={100} dataKey="value">
              {data.map((entry, index) => <Cell key={index} fill={COLORS[index % COLORS.length]} />)}
            </Pie>
            <Tooltip />
          </PieChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
};

export default Bilan;