import React, { useState } from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import Login from './pages/Login.jsx';
import AdminDashboard from './pages/AdminDashboard.jsx';
import TeacherJournal from './pages/TeacherJournal.jsx';
import StudentDiary from './pages/StudentDiary.jsx';


function App() {
  const [user, setUser] = useState(JSON.parse(localStorage.getItem('currentUser')) || null);

  return (
    <BrowserRouter>
      <Routes>
        <Route path="/login" element={<Login setUser={setUser} />} />
        
        <Route path="/admin" element={user?.role === 'ADMIN' ? <AdminDashboard user={user} setUser={setUser}/> : <Navigate to="/login" />} />
        <Route path="/teacher" element={user?.role === 'TEACHER' ? <TeacherJournal user={user} setUser={setUser}/> : <Navigate to="/login" />} />
        <Route path="/student" element={user?.role === 'STUDENT' ? <StudentDiary user={user} setUser={setUser}/> : <Navigate to="/login" />} />
        
        <Route path="*" element={<Navigate to="/login" />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
