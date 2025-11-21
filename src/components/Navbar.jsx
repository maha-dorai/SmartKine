// src/components/Navbar.jsx
import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Menu, X, User, LogOut } from 'lucide-react';
import './Navbar.css';

const Navbar = ({ user, setUser }) => {
  const [isOpen, setIsOpen] = useState(false);
  const navigate = useNavigate();

  const handleLogout = () => {
    setUser(null);
    navigate('/');
  };

  const getDashboardLink = () => {
    if (!user) return '/';
    const routes = {
      gerant: '/gerant',
      kine: '/kine',
      patient: '/patient'
    };
    return routes[user.role] || '/';
  };

  return (
    <nav className="navbar">
      <div className="navbar-container">
        <Link to="/" className="navbar-logo">
          <span className="logo-icon">⚕️</span>
          <span className="logo-text">Smart<span className="gradient-text">Kiné</span></span>
        </Link>

        <div className={`navbar-menu ${isOpen ? 'active' : ''}`}>
          {!user ? (
            <>
              <a href="#services" className="nav-link">Services</a>
              <a href="#offres" className="nav-link">Offres</a>
              <a href="#about" className="nav-link">À propos</a>
              <a href="#contact" className="nav-link">Contact</a>
              <div className="nav-buttons">
                <Link to="/login" className="btn btn-outline">Connexion</Link>
                <Link to="/register" className="btn btn-primary">S'inscrire</Link>
              </div>
            </>
          ) : (
            <>
              <Link to={getDashboardLink()} className="nav-link">Dashboard</Link>
              <div className="nav-user">
                <div className="user-info">
                  <User size={18} />
                  <span>{user.prenom} {user.nom}</span>
                </div>
                <button className="btn-logout" onClick={handleLogout}>
                  <LogOut size={18} />
                </button>
              </div>
            </>
          )}
        </div>

        <button className="navbar-toggle" onClick={() => setIsOpen(!isOpen)}>
          {isOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>
    </nav>
  );
};

export default Navbar;