import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import Login from './pages/Login';
import Dashboard from './pages/Dashboard';
import AddEvent from './pages/AddEvent';
import EventSearch from './pages/EventSearch';
import EventLogistics from './pages/EventLogistics';
import Schedule from './pages/Schedule';
import TeamManagement from './pages/TeamManagement';

function App() {
  const userRole = localStorage.getItem('userRole');
  const isAdmin = userRole === 'admin';

  return (
    <Router>
      <Routes>
        <Route path="/login" element={<Login />} />
        <Route path="/dashboard" element={<Dashboard />} />
        <Route 
          path="/team" 
          element={isAdmin ? <TeamManagement /> : <Navigate to="/dashboard" replace />} 
        />
        <Route 
          path="/add" 
          element={isAdmin ? <AddEvent /> : <Navigate to="/dashboard" replace />} 
        />
        <Route path="/search" element={<EventSearch />} />
        <Route path="/schedule" element={<Schedule />} />
        <Route path="/event/:id" element={<EventLogistics />} />
        <Route path="*" element={<Navigate to="/login" replace />} />
      </Routes>
    </Router>
  );
}


export default App;
