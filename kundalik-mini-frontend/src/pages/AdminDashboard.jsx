import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

function AdminDashboard({ user, setUser }) {
  const navigate = useNavigate();
  const [usersList, setUsersList] = useState([
    { id: 1, fullName: 'Asqarov Sardor (Admin)', username: 'admin', role: 'ADMIN' },
    { id: 2, fullName: 'Anvarova Malika (O\'qituvchi)', username: 'teacher', role: 'TEACHER' },
    { id: 3, fullName: 'Eshmatov Toshmat (O\'quvchi)', username: 'student', role: 'STUDENT' }
  ]);
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [fullName, setFullName] = useState('');
  const [role, setRole] = useState('STUDENT');

  const handleCreateUser = (e) => {
    e.preventDefault();
    const newUser = {
      id: usersList.length + 1,
      fullName,
      username,
      role
    };
    setUsersList([...usersList, newUser]);
    alert("Yangi foydalanuvchi vaqtincha ro'yxatga qo'shildi!");
    setUsername(''); setPassword(''); setFullName('');
  };

  return (
    <div className="dashboard-layout">
      <div className="sidebar">
        <div className="sidebar-menu">
          <h3>{user.fullName}</h3>
          <p>Roli: {user.role}</p>
        </div>
        <button className="logout-btn" onClick={() => { localStorage.clear(); setUser(null); navigate('/login'); }}>Chiqish</button>
      </div>
      <div className="main-content">
        <h2>Administrator Boshqaruv Paneli (Offline)</h2>
        <form onSubmit={handleCreateUser} className="grade-form">
          <h3>Yangi foydalanuvchi qo'shish</h3>
          <div className="form-group"><label>FIO:</label><input type="text" value={fullName} onChange={e => setFullName(e.target.value)} required /></div>
          <div className="form-group"><label>Login:</label><input type="text" value={username} onChange={e => setUsername(e.target.value)} required /></div>
          <div className="form-group"><label>Parol:</label><input type="password" value={password} onChange={e => setPassword(e.target.value)} required /></div>
          <div className="form-group">
            <label>Rol:</label>
            <select value={role} onChange={e => setRole(e.target.value)}>
              <option value="STUDENT">O'quvchi</option>
              <option value="TEACHER">O'qituvchi</option>
            </select>
          </div>
          <button type="submit" className="submit-btn">Tizimga saqlash</button>
        </form>
        <table className="classic-table">
          <thead><tr><th>ID</th><th>Foydalanuvchi nomi</th><th>Login</th><th>Roli</th></tr></thead>
          <tbody>
            {usersList.map(u => <tr key={u.id}><td>{u.id}</td><td>{u.fullName}</td><td>{u.username}</td><td>{u.role}</td></tr>)}
          </tbody>
        </table>
      </div>
    </div>
  );
}
export default AdminDashboard;


