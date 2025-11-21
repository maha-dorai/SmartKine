// src/pages/Register.jsx
import { useState, useEffect } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { 
  Mail, Lock, User, Phone, ArrowRight, 
  Eye, EyeOff, CheckCircle, ArrowLeft, Calendar
} from 'lucide-react';
import './Auth.css';

const Register = () => {
  const navigate = useNavigate();
  const location = useLocation();
  
  // Get selected offre from navigation state
  const selectedOffre = location.state?.selectedOffre || null;

  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState({
    nom: '',
    prenom: '',
    email: '',
    telephone: '',
    sexe: '',
    dateNaissance: '',
    password: '',
    confirmPassword: '',
    offre: selectedOffre?.id || null
  });
  const [showPassword, setShowPassword] = useState(false);
  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);

  // Update offre in form when received from navigation
  useEffect(() => {
    if (selectedOffre) {
      setFormData(prev => ({ ...prev, offre: selectedOffre.id }));
    }
  }, [selectedOffre]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
    // Clear error on change
    if (errors[name]) {
      setErrors(prev => ({ ...prev, [name]: '' }));
    }
  };

  const validateStep1 = () => {
    const newErrors = {};
    if (!formData.prenom.trim()) newErrors.prenom = 'Prénom requis';
    if (!formData.nom.trim()) newErrors.nom = 'Nom requis';
    if (!formData.email.trim()) newErrors.email = 'Email requis';
    else if (!/\S+@\S+\.\S+/.test(formData.email)) newErrors.email = 'Email invalide';
    if (!formData.telephone.trim()) newErrors.telephone = 'Téléphone requis';
    
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const validateStep2 = () => {
    const newErrors = {};
    if (!formData.sexe) newErrors.sexe = 'Veuillez sélectionner';
    if (!formData.dateNaissance) newErrors.dateNaissance = 'Date requise';
    if (!formData.password) newErrors.password = 'Mot de passe requis';
    else if (formData.password.length < 6) newErrors.password = 'Minimum 6 caractères';
    if (formData.password !== formData.confirmPassword) {
      newErrors.confirmPassword = 'Les mots de passe ne correspondent pas';
    }
    
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleNextStep = () => {
    if (step === 1 && validateStep1()) {
      setStep(2);
    }
  };

  const handlePrevStep = () => {
    setStep(1);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!validateStep2()) return;
    
    setLoading(true);

    // TODO: API CALL - Register user
    // POST /api/auth/register
    // Body: formData
    // Expected response: { success: true, message: 'Inscription réussie', user: {...} }
    
    console.log('📤 API Call: POST /api/auth/register');
    console.log('📦 Payload:', formData);

    // Simulate API call
    setTimeout(() => {
      console.log('✅ Registration successful');
      setLoading(false);
      navigate('/login', { 
        state: { 
          message: 'Inscription réussie ! Vous pouvez maintenant vous connecter.',
          email: formData.email 
        } 
      });
    }, 1500);
  };

  return (
    <div className="auth-page">
      <div className="auth-container register-container">
        {/* Left Side */}
        <div className="auth-left">
          <div className="auth-left-content">
            <Link to="/" className="back-home">
              <ArrowLeft size={20} /> Retour
            </Link>
            
            <h2>Rejoignez <span className="text-white">SmartKiné</span></h2>
            <p>Créez votre compte et commencez à prendre soin de votre santé dès aujourd'hui.</p>
            
            {/* Selected Offre Display */}
            {selectedOffre && (
              <div className="selected-offre">
                <span className="offre-label">Offre sélectionnée</span>
                <div className="offre-card-mini">
                  <h4>{selectedOffre.name}</h4>
                  <p className="offre-price">{selectedOffre.price} DT</p>
                </div>
              </div>
            )}
            
            {/* Steps Progress */}
            <div className="steps-progress">
              <div className={`step ${step >= 1 ? 'active' : ''}`}>
                <div className="step-number">1</div>
                <span>Informations</span>
              </div>
              <div className="step-line"></div>
              <div className={`step ${step >= 2 ? 'active' : ''}`}>
                <div className="step-number">2</div>
                <span>Sécurité</span>
              </div>
            </div>
          </div>
        </div>

        {/* Right Side - Form */}
        <div className="auth-right">
          <div className="auth-form-container">
            <div className="auth-header">
              <Link to="/" className="auth-logo">⚕️ SmartKiné</Link>
              <h1>Créer un compte</h1>
              <p>Étape {step} sur 2 - {step === 1 ? 'Vos informations' : 'Sécurité'}</p>
            </div>

            <form onSubmit={handleSubmit} className="auth-form">
              {/* Step 1: Personal Info */}
              {step === 1 && (
                <div className="form-step">
                  <div className="form-row">
                    <div className="input-group">
                      <label>Prénom *</label>
                      <div className={`input-wrapper ${errors.prenom ? 'error' : ''}`}>
                        <User size={18} className="input-icon-left" />
                        <input
                          type="text"
                          name="prenom"
                          placeholder="Votre prénom"
                          value={formData.prenom}
                          onChange={handleChange}
                        />
                      </div>
                      {errors.prenom && <span className="error-text">{errors.prenom}</span>}
                    </div>
                    
                    <div className="input-group">
                      <label>Nom *</label>
                      <div className={`input-wrapper ${errors.nom ? 'error' : ''}`}>
                        <User size={18} className="input-icon-left" />
                        <input
                          type="text"
                          name="nom"
                          placeholder="Votre nom"
                          value={formData.nom}
                          onChange={handleChange}
                        />
                      </div>
                      {errors.nom && <span className="error-text">{errors.nom}</span>}
                    </div>
                  </div>

                  <div className="input-group">
                    <label>Email *</label>
                    <div className={`input-wrapper ${errors.email ? 'error' : ''}`}>
                      <Mail size={18} className="input-icon-left" />
                      <input
                        type="email"
                        name="email"
                        placeholder="votre@email.com"
                        value={formData.email}
                        onChange={handleChange}
                      />
                    </div>
                    {errors.email && <span className="error-text">{errors.email}</span>}
                  </div>

                  <div className="input-group">
                    <label>Téléphone *</label>
                    <div className={`input-wrapper ${errors.telephone ? 'error' : ''}`}>
                      <Phone size={18} className="input-icon-left" />
                      <input
                        type="tel"
                        name="telephone"
                        placeholder="+216 XX XXX XXX"
                        value={formData.telephone}
                        onChange={handleChange}
                      />
                    </div>
                    {errors.telephone && <span className="error-text">{errors.telephone}</span>}
                  </div>

                  <button 
                    type="button" 
                    className="btn btn-primary btn-block"
                    onClick={handleNextStep}
                  >
                    Continuer <ArrowRight size={18} />
                  </button>
                </div>
              )}

              {/* Step 2: Security */}
              {step === 2 && (
                <div className="form-step">
                  <div className="form-row">
                    <div className="input-group">
                      <label>Sexe *</label>
                      <div className={`input-wrapper ${errors.sexe ? 'error' : ''}`}>
                        <select
                          name="sexe"
                          value={formData.sexe}
                          onChange={handleChange}
                        >
                          <option value="">Sélectionner</option>
                          <option value="homme">Homme</option>
                          <option value="femme">Femme</option>
                        </select>
                      </div>
                      {errors.sexe && <span className="error-text">{errors.sexe}</span>}
                    </div>
                    
                    <div className="input-group">
                      <label>Date de naissance *</label>
                      <div className={`input-wrapper ${errors.dateNaissance ? 'error' : ''}`}>
                        <Calendar size={18} className="input-icon-left" />
                        <input
                          type="date"
                          name="dateNaissance"
                          value={formData.dateNaissance}
                          onChange={handleChange}
                        />
                      </div>
                      {errors.dateNaissance && <span className="error-text">{errors.dateNaissance}</span>}
                    </div>
                  </div>

                  <div className="input-group">
                    <label>Mot de passe *</label>
                    <div className={`input-wrapper ${errors.password ? 'error' : ''}`}>
                      <Lock size={18} className="input-icon-left" />
                      <input
                        type={showPassword ? 'text' : 'password'}
                        name="password"
                        placeholder="Minimum 6 caractères"
                        value={formData.password}
                        onChange={handleChange}
                      />
                      <button
                        type="button"
                        className="toggle-password"
                        onClick={() => setShowPassword(!showPassword)}
                      >
                        {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                      </button>
                    </div>
                    {errors.password && <span className="error-text">{errors.password}</span>}
                  </div>

                  <div className="input-group">
                    <label>Confirmer le mot de passe *</label>
                    <div className={`input-wrapper ${errors.confirmPassword ? 'error' : ''}`}>
                      <Lock size={18} className="input-icon-left" />
                      <input
                        type={showPassword ? 'text' : 'password'}
                        name="confirmPassword"
                        placeholder="Confirmez votre mot de passe"
                        value={formData.confirmPassword}
                        onChange={handleChange}
                      />
                    </div>
                    {errors.confirmPassword && <span className="error-text">{errors.confirmPassword}</span>}
                  </div>

                  <label className="checkbox-label">
                    <input type="checkbox" required />
                    <span>J'accepte les <Link to="/terms">conditions d'utilisation</Link> et la <Link to="/privacy">politique de confidentialité</Link></span>
                  </label>

                  <div className="form-buttons">
                    <button 
                      type="button" 
                      className="btn btn-outline"
                      onClick={handlePrevStep}
                    >
                      <ArrowLeft size={18} /> Retour
                    </button>
                    <button 
                      type="submit" 
                      className="btn btn-primary"
                      disabled={loading}
                    >
                      {loading ? (
                        <>
                          <span className="spinner"></span>
                          Inscription...
                        </>
                      ) : (
                        <>
                          Créer mon compte <CheckCircle size={18} />
                        </>
                      )}
                    </button>
                  </div>
                </div>
              )}
            </form>

            <div className="auth-footer">
              <p>Déjà inscrit ? <Link to="/login">Se connecter</Link></p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Register;