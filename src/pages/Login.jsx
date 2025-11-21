// src/pages/Login.jsx
import { useState, useEffect } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { Mail, Lock, ArrowRight, Eye, EyeOff, CheckCircle, ArrowLeft } from 'lucide-react';
import './Auth.css';

const Login = ({ setUser }) => {
  const navigate = useNavigate();
  const location = useLocation();
  
  // Get message and email from registration
  const successMessage = location.state?.message || null;
  const prefilledEmail = location.state?.email || '';

  const [formData, setFormData] = useState({ 
    email: prefilledEmail, 
    password: '' 
  });
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const [rememberMe, setRememberMe] = useState(false);

  // Clear location state after showing message
  useEffect(() => {
    if (successMessage) {
      const timer = setTimeout(() => {
        window.history.replaceState({}, document.title);
      }, 5000);
      return () => clearTimeout(timer);
    }
  }, [successMessage]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
    setError('');
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    // Validation
    if (!formData.email || !formData.password) {
      setError('Veuillez remplir tous les champs');
      setLoading(false);
      return;
    }

    // TODO: API CALL - Login user
    // POST /api/auth/login
    // Body: { email, password }
    // Expected response: { success: true, user: {...}, token: '...' }
    
    console.log('📤 API Call: POST /api/auth/login');
    console.log('📦 Payload:', { email: formData.email, password: '***' });

    // Simulate API call
    setTimeout(() => {
      // Mock authentication - Replace with real API
      const mockUsers = [
        { 
          id: 1,
          email: 'admin@smartkine.tn', 
          password: 'admin123', 
          role: 'gerant', 
          nom: 'Admin', 
          prenom: 'SmartKiné' 
        },
        { 
          id: 2,
          email: 'kine@smartkine.tn', 
          password: 'kine123', 
          role: 'kine', 
          nom: 'Benali', 
          prenom: 'Ahmed',
          specialite: 'Rééducation sportive'
        },
        { 
          id: 3,
          email: 'patient@smartkine.tn', 
          password: 'patient123', 
          role: 'patient', 
          nom: 'Boudiaf', 
          prenom: 'Karim' 
        }
      ];

      const user = mockUsers.find(
        u => u.email === formData.email && u.password === formData.password
      );

      if (user) {
        console.log('✅ Login successful:', user.role);
        
        // Store user (in real app, also store JWT token)
        setUser(user);
        
        // Navigate based on role
        const routes = {
          gerant: '/gerant',
          kine: '/kine',
          patient: '/patient'
        };
        navigate(routes[user.role] || '/');
      } else {
        console.log('❌ Login failed: Invalid credentials');
        setError('Email ou mot de passe incorrect');
      }
      setLoading(false);
    }, 1000);
  };

  return (
    <div className="auth-page">
      <div className="auth-container">
        {/* Left Side */}
        <div className="auth-left">
          <div className="auth-left-content">
            <Link to="/" className="back-home">
              <ArrowLeft size={20} /> Retour à l'accueil
            </Link>
            
            <h2>Bienvenue sur <span className="text-white">SmartKiné</span></h2>
            <p>
              Connectez-vous pour accéder à votre espace personnel 
              et gérer vos rendez-vous en toute simplicité.
            </p>
            
            <div className="auth-features">
              <div className="auth-feature">
                <span className="feature-icon">📅</span>
                <div>
                  <strong>Gestion des RDV</strong>
                  <p>Prenez et gérez vos rendez-vous</p>
                </div>
              </div>
              <div className="auth-feature">
                <span className="feature-icon">📊</span>
                <div>
                  <strong>Suivi médical</strong>
                  <p>Consultez votre dossier</p>
                </div>
              </div>
              <div className="auth-feature">
                <span className="feature-icon">🔔</span>
                <div>
                  <strong>Rappels</strong>
                  <p>Ne manquez plus vos séances</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Right Side */}
        <div className="auth-right">
          <div className="auth-form-container">
            <div className="auth-header">
              <Link to="/" className="auth-logo">⚕️ SmartKiné</Link>
              <h1>Connexion</h1>
              <p>Entrez vos identifiants pour continuer</p>
            </div>

            {/* Success Message from Registration */}
            {successMessage && (
              <div className="alert alert-success">
                <CheckCircle size={18} />
                {successMessage}
              </div>
            )}

            {/* Error Message */}
            {error && (
              <div className="alert alert-error">
                {error}
              </div>
            )}

            <form onSubmit={handleSubmit} className="auth-form">
              <div className="input-group">
                <label>Email</label>
                <div className="input-wrapper">
                  <Mail size={18} className="input-icon-left" />
                  <input
                    type="email"
                    name="email"
                    placeholder="votre@email.com"
                    value={formData.email}
                    onChange={handleChange}
                    autoComplete="email"
                  />
                </div>
              </div>

              <div className="input-group">
                <label>Mot de passe</label>
                <div className="input-wrapper">
                  <Lock size={18} className="input-icon-left" />
                  <input
                    type={showPassword ? 'text' : 'password'}
                    name="password"
                    placeholder="••••••••"
                    value={formData.password}
                    onChange={handleChange}
                    autoComplete="current-password"
                  />
                  <button
                    type="button"
                    className="toggle-password"
                    onClick={() => setShowPassword(!showPassword)}
                  >
                    {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                  </button>
                </div>
              </div>

              <div className="form-options">
                <label className="checkbox-label">
                  <input 
                    type="checkbox" 
                    checked={rememberMe}
                    onChange={(e) => setRememberMe(e.target.checked)}
                  />
                  <span>Se souvenir de moi</span>
                </label>
                <Link to="/forgot-password" className="forgot-link">
                  Mot de passe oublié ?
                </Link>
              </div>

              <button 
                type="submit" 
                className="btn btn-primary btn-block"
                disabled={loading}
              >
                {loading ? (
                  <>
                    <span className="spinner"></span>
                    Connexion...
                  </>
                ) : (
                  <>
                    Se connecter <ArrowRight size={18} />
                  </>
                )}
              </button>
            </form>
            <div className="auth-footer">
              <p>Pas encore de compte ? <Link to="/register">S'inscrire</Link></p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Login;