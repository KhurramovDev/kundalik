import React from 'react';
import { useNavigate } from 'react-router-dom';

function StudentDiary({ user, setUser }) {
  const navigate = useNavigate();
  const staticGrades = [
    { id: 1, date: '2026-07-06', subject: 'Matematika', value: '5' },
    { id: 2, date: '2026-07-05', subject: 'Fizika', value: 'NB' }
  ];

  return (
    <div className="dashboard-layout">
      <div className="sidebar">
        <div className="sidebar-menu"><h3>{user.fullName}</h3><p>Roli: {user.role}</p></div>
        <button className="logout-btn" onClick={() => { localStorage.clear(); setUser(null); navigate('/login'); }}>Chiqish</button>
      </div>
      <div className="main-content">
        <h2>Mening Elektron Kundaligim (Offline)</h2>
        <table className="classic-table">
          <thead><tr><th>Dars Sanasi</th><th>Fan Nomi</th><th>Olingan Baho / Davomat</th></tr></thead>
          <tbody>
            {staticGrades.map(g => (
              <tr key={g.id}><td>{g.date}</td><td>{g.subject}</td><td className={g.value === 'NB' ? 'text-red' : 'text-green'}>{g.value}</td></tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
export default StudentDiary;
