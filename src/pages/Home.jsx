// src/pages/Home.jsx
import { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { 
  Activity, Calendar, Clock, Shield, 
  Star, Users, Phone, Mail, MapPin,
  ArrowRight, CheckCircle, Play, ChevronDown
} from 'lucide-react';
import './Home.css';

const Home = () => {
  const navigate = useNavigate();
  const [isVisible, setIsVisible] = useState({});
  const [activeService, setActiveService] = useState(0);
  const [selectedOffre, setSelectedOffre] = useState(null);

  // Intersection Observer for scroll animations
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            setIsVisible(prev => ({ ...prev, [entry.target.id]: true }));
          }
        });
      },
      { threshold: 0.1 }
    );

    document.querySelectorAll('section[id]').forEach(section => {
      observer.observe(section);
    });

    return () => observer.disconnect();
  }, []);

  // Auto-rotate services
  useEffect(() => {
    const interval = setInterval(() => {
      setActiveService(prev => (prev + 1) % services.length);
    }, 3000);
    return () => clearInterval(interval);
  }, []);

  const services = [
    { 
      icon: <Activity size={32} />, 
      title: 'Rééducation Fonctionnelle', 
      desc: 'Récupération post-traumatique et post-opératoire avec un programme personnalisé',
      features: ['Bilan complet', 'Programme adapté', 'Suivi régulier']
    },
    { 
      icon: <Users size={32} />, 
      title: 'Kinésithérapie Sportive', 
      desc: 'Traitement spécialisé pour les athlètes et sportifs de tous niveaux',
      features: ['Prévention blessures', 'Récupération rapide', 'Performance']
    },
    { 
      icon: <Shield size={32} />, 
      title: 'Thérapie Manuelle', 
      desc: 'Techniques manuelles avancées pour soulager les douleurs chroniques',
      features: ['Massage profond', 'Mobilisation', 'Étirements']
    },
    { 
      icon: <Activity size={32} />, 
      title: 'Rééducation Respiratoire', 
      desc: 'Amélioration de la capacité pulmonaire et techniques de respiration',
      features: ['Drainage', 'Exercices', 'Autonomie']
    }
  ];

  const offres = [
    { 
      id: 1,
      name: 'Séance Unique', 
      price: '45', 
      features: ['1 séance de 45 min', 'Bilan initial inclus', 'Conseils personnalisés'],
      popular: false,
      description: 'Idéal pour découvrir nos services'
    },
    { 
      id: 2,
      name: 'Pack 5 Séances', 
      price: '200', 
      originalPrice: '225',
      features: ['5 séances de 45 min', 'Économisez 25 DT', 'Suivi personnalisé', 'Rappels SMS'],
      popular: true,
      description: 'Notre offre la plus populaire'
    },
    { 
      id: 3,
      name: 'Pack 10 Séances', 
      price: '380', 
      originalPrice: '450',
      features: ['10 séances de 45 min', 'Économisez 70 DT', 'Priorité de RDV', 'Bilan complet offert'],
      popular: false,
      description: 'Meilleur rapport qualité/prix'
    }
  ];

  const stats = [
    { number: 500, suffix: '+', label: 'Patients satisfaits' },
    { number: 15, suffix: '+', label: 'Kinés experts' },
    { number: 10, suffix: 'k+', label: 'Séances réalisées' },
    { number: 98, suffix: '%', label: 'Taux de satisfaction' }
  ];

  // Animated counter
  const AnimatedCounter = ({ target, suffix }) => {
    const [count, setCount] = useState(0);
    
    useEffect(() => {
      if (isVisible['stats']) {
        let start = 0;
        const duration = 2000;
        const increment = target / (duration / 16);
        
        const timer = setInterval(() => {
          start += increment;
          if (start >= target) {
            setCount(target);
            clearInterval(timer);
          } else {
            setCount(Math.floor(start));
          }
        }, 16);
        
        return () => clearInterval(timer);
      }
    }, [isVisible['stats'], target]);
    
    return <span>{count}{suffix}</span>;
  };

  // Handle offre selection
  const handleSelectOffre = (offre) => {
    setSelectedOffre(offre);
    // Navigate to register with selected offre
    navigate('/register', { state: { selectedOffre: offre } });
  };

  // Smooth scroll to section
  const scrollToSection = (sectionId) => {
    document.getElementById(sectionId)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div className="home">
      {/* Hero Section */}
      <section className="hero" id="hero">
        <div className="hero-bg">
          <div className="hero-blob blob-1"></div>
          <div className="hero-blob blob-2"></div>
          <div className="hero-blob blob-3"></div>
        </div>
        
        <div className="container hero-content">
          <div className={`hero-text ${isVisible['hero'] ? 'animate-in' : ''}`}>
            <span className="hero-badge">
              <Star size={14} className="star-icon" /> Plateforme N°1 en Tunisie
            </span>
            <h1>
              Votre santé entre de{' '}
              <span className="gradient-text typing-effect">bonnes mains</span>
            </h1>
            <p>
              Gérez vos séances de kinésithérapie en toute simplicité. 
              Réservation en ligne, suivi personnalisé et rappels automatiques.
            </p>
            <div className="hero-buttons">
              <Link to="/register" className="btn btn-primary btn-animated">
                <span>Commencer maintenant</span>
                <ArrowRight size={18} className="btn-icon-right" />
              </Link>
              <button 
                className="btn btn-outline btn-play"
                onClick={() => scrollToSection('services')}
              >
                <Play size={18} /> Découvrir
              </button>
            </div>
            
            {/* Trust badges */}
            <div className="trust-badges">
              <div className="trust-item">
                <CheckCircle size={16} /> Inscription gratuite
              </div>
              <div className="trust-item">
                <CheckCircle size={16} /> Sans engagement
              </div>
              <div className="trust-item">
                <CheckCircle size={16} /> Données sécurisées
              </div>
            </div>
          </div>
          
          <div className="hero-visual">
            {/* Floating cards with real animations */}
            <div className="floating-cards">
              <div className="float-card card-1">
                <div className="card-pulse"></div>
                <Calendar size={24} />
                <div>
                  <h4>Prochain RDV</h4>
                </div>
              </div>
              
              <div className="float-card card-2">
                <div className="avatar-stack">
                  <div className="avatar">AK</div>
                  <div className="avatar">FB</div>
                  <div className="avatar">+3</div>
                </div>
                <div>
                  <h4>Équipe disponible</h4>
                </div>
              </div>
              
              <div className="float-card card-3">
                <div className="progress-ring">
                  <svg viewBox="0 0 36 36">
                    <path
                      d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
                      fill="none"
                      stroke="#e2e8f0"
                      strokeWidth="3"
                    />
                    <path
                      d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
                      fill="none"
                      stroke="url(#gradient)"
                      strokeWidth="3"
                      strokeDasharray="75, 100"
                      className="progress-value"
                    />
                    <defs>
                      <linearGradient id="gradient">
                        <stop offset="0%" stopColor="#6366f1" />
                        <stop offset="100%" stopColor="#0ea5e9" />
                      </linearGradient>
                    </defs>
                  </svg>
                  <span>75%</span>
                </div>
                <div>
                  <h4>Progression</h4>
                  <p>Séance 6/8</p>
                </div>
              </div>
            </div>
          </div>
        </div>
        
        {/* Scroll indicator */}
        <button className="scroll-indicator" onClick={() => scrollToSection('stats')}>
          <ChevronDown size={24} />
        </button>
      </section>

      {/* Stats Section */}
      <section className="stats" id="stats">
        <div className="container stats-grid">
          {stats.map((stat, i) => (
            <div 
              key={i} 
              className={`stat-item ${isVisible['stats'] ? 'animate-in' : ''}`}
              style={{ animationDelay: `${i * 0.1}s` }}
            >
              <h3><AnimatedCounter target={stat.number} suffix={stat.suffix} /></h3>
              <p>{stat.label}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Services Section */}
      <section id="services" className={`services ${isVisible['services'] ? 'visible' : ''}`}>
        <div className="container">
          <div className="section-title">
            <span className="section-badge">Nos expertises</span>
            <h2>Services <span className="gradient-text">Professionnels</span></h2>
            <p>Des soins de qualité adaptés à vos besoins spécifiques</p>
          </div>
          
          <div className="services-showcase">
            {/* Service tabs */}
            <div className="service-tabs">
              {services.map((service, i) => (
                <button
                  key={i}
                  className={`service-tab ${activeService === i ? 'active' : ''}`}
                  onClick={() => setActiveService(i)}
                >
                  <span className="tab-icon">{service.icon}</span>
                  <span className="tab-title">{service.title}</span>
                </button>
              ))}
            </div>
            
            {/* Service detail */}
            <div className="service-detail">
              <div className="detail-content">
                <div className="detail-icon">{services[activeService].icon}</div>
                <h3>{services[activeService].title}</h3>
                <p>{services[activeService].desc}</p>
                <ul className="detail-features">
                  {services[activeService].features.map((f, i) => (
                    <li key={i}><CheckCircle size={16} /> {f}</li>
                  ))}
                </ul>
                <Link to="/register" className="btn btn-primary">
                  Prendre RDV <ArrowRight size={18} />
                </Link>
              </div>
              
              {/* Progress bar for auto-rotation */}
              <div className="service-progress">
                <div 
                  className="progress-bar" 
                  style={{ animationDuration: '3s' }}
                  key={activeService}
                ></div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Offres Section */}
      <section id="offres" className={`offres ${isVisible['offres'] ? 'visible' : ''}`}>
        <div className="container">
          <div className="section-title">
            <span className="section-badge">Tarifs transparents</span>
            <h2>Nos <span className="gradient-text">Offres</span></h2>
            <p>Choisissez le forfait adapté à vos besoins</p>
          </div>
          
          <div className="offres-grid">
            {offres.map((offre, i) => (
              <div 
                key={offre.id} 
                className={`offre-card ${offre.popular ? 'popular' : ''} ${isVisible['offres'] ? 'animate-in' : ''}`}
                style={{ animationDelay: `${i * 0.15}s` }}
              >
                {offre.popular && (
                  <span className="popular-badge">
                    <Star size={12} /> Plus populaire
                  </span>
                )}
                
                <div className="offre-header">
                  <h3>{offre.name}</h3>
                  <p className="offre-desc">{offre.description}</p>
                </div>
                
                <div className="price">
                  {offre.originalPrice && (
                    <span className="original-price">{offre.originalPrice} DT</span>
                  )}
                  <div className="current-price">
                    <span className="amount">{offre.price}</span>
                    <span className="currency">DT</span>
                  </div>
                </div>
                
                <ul className="features">
                  {offre.features.map((f, j) => (
                    <li key={j}>
                      <CheckCircle size={16} className="check-icon" /> 
                      <span>{f}</span>
                    </li>
                  ))}
                </ul>
                
                <button 
                  className={`btn btn-block ${offre.popular ? 'btn-primary' : 'btn-outline'}`}
                  onClick={() => handleSelectOffre(offre)}
                >
                  Choisir cette offre
                  <ArrowRight size={16} />
                </button>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* About / Why Us Section */}
      <section id="about" className={`about ${isVisible['about'] ? 'visible' : ''}`}>
        <div className="container about-content">
          <div className="about-text">
            <span className="section-badge">Pourquoi nous ?</span>
            <h2>La plateforme qui <span className="gradient-text">simplifie</span> votre parcours santé</h2>
            <p>
              SmartKiné révolutionne la gestion des soins de kinésithérapie 
              avec une approche moderne et centrée sur le patient.
            </p>
            
            <div className="about-features">
              {[
                { icon: <Calendar />, title: 'Réservation 24/7', desc: 'Prenez RDV à tout moment' },
                { icon: <Clock />, title: 'Rappels automatiques', desc: 'Ne manquez plus vos séances' },
                { icon: <Shield />, title: 'Données sécurisées', desc: 'Confidentialité garantie' },
                { icon: <Star />, title: 'Kinés certifiés', desc: 'Équipe expérimentée' }
              ].map((item, i) => (
                <div 
                  key={i} 
                  className={`about-feature ${isVisible['about'] ? 'animate-in' : ''}`}
                  style={{ animationDelay: `${i * 0.1}s` }}
                >
                  <div className="feature-icon">{item.icon}</div>
                  <div>
                    <h4>{item.title}</h4>
                    <p>{item.desc}</p>
                  </div>
                </div>
              ))}
            </div>
            
            <Link to="/register" className="btn btn-primary">
              Rejoindre SmartKiné <ArrowRight size={18} />
            </Link>
          </div>
          
          <div className="about-visual">
            <div className="visual-card main-card">
              <div className="card-header-visual">
                <div className="dots">
                  <span></span><span></span><span></span>
                </div>
                <span>smartkine.tn</span>
              </div>
              <div className="card-body-visual">
                <div className="mini-calendar">
                  <div className="cal-header">Novembre 2025</div>
                  <div className="cal-grid">
                    {['L','M','M','J','V','S','D'].map((d,i) => (
                      <span key={i} className="cal-day-name">{d}</span>
                    ))}
                    {Array.from({length: 30}, (_, i) => (
                      <span 
                        key={i} 
                        className={`cal-day ${i === 24 ? 'selected' : ''} ${[5,12,19,26].includes(i) ? 'has-rdv' : ''}`}
                      >
                        {i + 1}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className={`contact ${isVisible['contact'] ? 'visible' : ''}`}>
        <div className="container">
          <div className="section-title light">
            <span className="section-badge light">Besoin d'aide ?</span>
            <h2>Contactez-<span className="gradient-text-light">nous</span></h2>
            <p>Notre équipe est à votre écoute du lundi au samedi</p>
          </div>
          
          <div className="contact-grid">
            {[
              { icon: <Phone />, title: 'Téléphone', value: '+216 71 123 456', action: 'tel:+21671123456' },
              { icon: <Mail />, title: 'Email', value: 'contact@smartkine.tn', action: 'mailto:contact@smartkine.tn' },
              { icon: <MapPin />, title: 'Adresse', value: '123 Avenue Habib Bourguiba, Tunis', action: '#' }
            ].map((item, i) => (
              <a 
                key={i} 
                href={item.action}
                className={`contact-item ${isVisible['contact'] ? 'animate-in' : ''}`}
                style={{ animationDelay: `${i * 0.1}s` }}
              >
                <div className="contact-icon">{item.icon}</div>
                <h4>{item.title}</h4>
                <p>{item.value}</p>
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="footer">
        <div className="container footer-content">
          <div className="footer-brand">
            <span className="logo">⚕️ SmartKiné</span>
            <p>Votre santé, notre priorité</p>
          </div>
          <div className="footer-links">
            <button onClick={() => scrollToSection('services')}>Services</button>
            <button onClick={() => scrollToSection('offres')}>Offres</button>
            <button onClick={() => scrollToSection('about')}>À propos</button>
            <button onClick={() => scrollToSection('contact')}>Contact</button>
          </div>
          <div className="footer-copy">
            <p>© 2025 SmartKiné. Tous droits réservés.</p>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Home;