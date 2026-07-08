import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

function Login({ setUser }) {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const navigate = useNavigate();

  // Backend ishlamagani uchun mahalliy foydalanuvchilar massivi (Mock Data)
  const localUsers = [
    { id: 1, username: 'admin', password: '123', fullName: 'Asqarov Sardor (Admin)', role: 'ADMIN' },
    { id: 2, username: 'teacher', password: '123', fullName: 'Anvarova Malika (O\'qituvchi)', role: 'TEACHER' },
    { id: 3, username: 'student', password: '123', fullName: 'Eshmatov Toshmat (O\'quvchi)', role: 'STUDENT' }
  ];

  const handleLogin = (e) => {
    e.preventDefault();
    
    // Kiritilgan login va parolni massivdan qidiramiz
    const foundUser = localUsers.find(
      u => u.username === username && u.password === password
    );

    if (foundUser) {
      // Foydalanuvchini tizimga kiritamiz
      localStorage.setItem('currentUser', JSON.stringify(foundUser));
      setUser(foundUser);
      
      // Roli bo'yicha tegishli sahifaga yo'naltiramiz
      if (foundUser.role === 'ADMIN') navigate('/admin');
      if (foundUser.role === 'TEACHER') navigate('/teacher');
      if (foundUser.role === 'STUDENT') navigate('/student');
    } else {
      alert("Login yoki parol xato! (Siz uchun parol: 123)");
    }
  };

  return (
    <div className="login-container">
      <div className="login-box">
        <h2>eMaktab v1 (Offline)</h2>
        <p style={{fontSize: '12px', color: '#666', marginBottom: '15px'}}>
          Parol hamma uchun: <b>123</b> <br/>
          Loginlar: admin, teacher, student
        </p>
        <form onSubmit={handleLogin}>
          <input 
            type="text" 
            placeholder="Foydalanuvchi nomi" 
            value={username} 
            onChange={e => setUsername(e.target.value)} 
            required 
          />
          <input 
            type="password" 
            placeholder="Parol" 
            value={password} 
            onChange={e => setPassword(e.target.value)} 
            required 
          />
          <button type="submit">Tizimga kirish</button>
        </form>
      </div>
    </div>
  );
}

export default Login;
