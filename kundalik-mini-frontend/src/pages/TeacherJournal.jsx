import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

function TeacherJournal({ user, setUser }) {
  const navigate = useNavigate();
  const [subject, setSubject] = useState('Matematika');
  const [date, setDate] = useState('2026-07-06');
  const [value, setValue] = useState('5');

  const handleSaveGrade = () => {
    // Vaqtincha local hisobda saqlash simulyatsiyasi
    alert(`Baho offline saqlandi: Matematika foni, ${date} kuni uchun baho: ${value}`);
  };

  return (
    <div className="dashboard-layout">
      <div className="sidebar">
        <div className="sidebar-menu"><h3>{user.fullName}</h3><p>Roli: {user.role}</p></div>
        <button className="logout-btn" onClick={() => { localStorage.clear(); setUser(null); navigate('/login'); }}>Chiqish</button>
      </div>
      <div className="main-content">
        <h2>O'qituvchi Elektron Jurnali (Offline)</h2>
        <div className="grade-form">
          <div className="form-group">
            <label>Fan nomi:</label>
            <select value={subject} onChange={e => setSubject(e.target.value)}><option value="Matematika">Matematika</option></select>
          </div>
          <div className="form-group"><label>Sana:</label><input type="date" value={date} onChange={e => setDate(e.target.value)} /></div>
          <div className="form-group">
            <label>Baho:</label>
            <select value={value} onChange={e => setValue(e.target.value)}>
              <option value="5">5</option><option value="4">4</option><option value="NB">NB</option>
            </select>
          </div>
          <button onClick={handleSaveGrade} className="submit-btn">Bahoni kiritish</button>
        </div>
      </div>
    </div>
  );
}
export default TeacherJournal;
