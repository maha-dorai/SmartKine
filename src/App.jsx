// src/App.jsx
import { useState } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import './styles/global.css';

// Components
import Navbar from './components/Navbar';

// Pages
import Home from './pages/Home';
import Login from './pages/Login';
import Register from './pages/Register';

// Dashboards
import PatientDashboard from './pages/patient/Dashboard';
import KineDashboard from './pages/kine/Dashboard';
import GerantDashboard from './pages/gerant/Dashboard';

// Protected Route
const ProtectedRoute = ({ children, user, allowedRoles }) => {
  if (!user) return <Navigate to="/login" replace />;
  if (allowedRoles && !allowedRoles.includes(user.role)) {
    return <Navigate to="/" replace />;
  }
  return children;
};

function App() {
  const [user, setUser] = useState(null);

  return (
    <Router>
      <Navbar user={user} setUser={setUser} />
      
      <Routes>
        {/* Public Routes */}
        <Route path="/" element={<Home />} />
        <Route path="/login" element={<Login setUser={setUser} />} />
        <Route path="/register" element={<Register />} />

        {/* Patient Routes */}
        <Route 
          path="/patient/*" 
          element={
            <ProtectedRoute user={user} allowedRoles={['patient']}>
              <PatientDashboard user={user} />
            </ProtectedRoute>
          } 
        />

        {/* Kiné Routes */}
        <Route 
          path="/kine/*" 
          element={
            <ProtectedRoute user={user} allowedRoles={['kine']}>
              <KineDashboard user={user} />
            </ProtectedRoute>
          } 
        />

        {/* Gérant Routes */}
        <Route 
          path="/gerant/*" 
          element={
            <ProtectedRoute user={user} allowedRoles={['gerant']}>
              <GerantDashboard user={user} />
            </ProtectedRoute>
          } 
        />

        {/* Catch all */}
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </Router>
  );
}

export default App;