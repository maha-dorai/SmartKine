// src/pages/patient/Dashboard.jsx
import { useState } from 'react';
import { 
  LayoutDashboard, Calendar, FileText, Clock, 
  Plus, Star, Bell, ChevronRight, X, Check,
  User, Phone, Mail, MapPin, Edit, AlertCircle
} from 'lucide-react';
import './Dashboard.css';

const PatientDashboard = ({ user }) => {
  const [activeTab, setActiveTab] = useState('overview');
  const [showNewRdvModal, setShowNewRdvModal] = useState(false);
  const [showRdvDetailModal, setShowRdvDetailModal] = useState(false);
  const [selectedRdv, setSelectedRdv] = useState(null);
  const [notifications, setNotifications] = useState([
    { id: 1, message: 'Rappel: RDV demain à 09:00', read: false },
    { id: 2, message: 'Votre séance a été confirmée', read: true }
  ]);
  const [showNotifications, setShowNotifications] = useState(false);

  // Form state for new RDV
  const [rdvForm, setRdvForm] = useState({
    service: '',
    kine: '',
    date: '',
    time: '',
    notes: ''
  });

  const menuItems = [
    { id: 'overview', icon: <LayoutDashboard size={20} />, label: 'Tableau de bord' },
    { id: 'appointments', icon: <Calendar size={20} />, label: 'Mes rendez-vous' },
    { id: 'dossier', icon: <FileText size={20} />, label: 'Mon dossier' },
  ];

  // Mock data - will come from API
  const appointments = [
    { 
      id: 1, 
      date: '2025-11-25', 
      time: '09:00', 
      type: 'Rééducation Fonctionnelle', 
      kine: { id: 1, nom: 'Benali', prenom: 'Ahmed' },
      status: 'confirmé',
      notes: 'Séance de suivi'
    },
    { 
      id: 2, 
      date: '2025-11-28', 
      time: '14:30', 
      type: 'Massage Thérapeutique', 
      kine: { id: 2, nom: 'Mansouri', prenom: 'Fatima' },
      status: 'en_attente',
      notes: ''
    },
    { 
      id: 3, 
      date: '2025-11-20', 
      time: '10:00', 
      type: 'Kinésithérapie Sportive', 
      kine: { id: 1, nom: 'Benali', prenom: 'Ahmed' },
      status: 'termine',
      notes: 'Bonne progression'
    },
  ];

  const services = [
    { id: 1, name: 'Rééducation Fonctionnelle', duration: 45, price: 45 },
    { id: 2, name: 'Kinésithérapie Sportive', duration: 45, price: 50 },
    { id: 3, name: 'Massage Thérapeutique', duration: 30, price: 35 },
    { id: 4, name: 'Rééducation Respiratoire', duration: 45, price: 45 },
  ];

  const kines = [
    { id: 1, nom: 'Benali', prenom: 'Ahmed', specialite: 'Sport' },
    { id: 2, nom: 'Mansouri', prenom: 'Fatima', specialite: 'Respiratoire' },
  ];

  const timeSlots = ['08:00', '09:00', '10:00', '11:00', '14:00', '15:00', '16:00', '17:00'];

  // Status badge helper
  const getStatusBadge = (status) => {
    const config = {
      'confirmé': { class: 'success', label: 'Confirmé' },
      'en_attente': { class: 'warning', label: 'En attente' },
      'termine': { class: 'default', label: 'Terminé' },
      'annule': { class: 'danger', label: 'Annulé' }
    };
    const { class: cls, label } = config[status] || config['en_attente'];
    return <span className={`badge badge-${cls}`}>{label}</span>;
  };

  // Format date helper
  const formatDate = (dateStr) => {
    const date = new Date(dateStr);
    return date.toLocaleDateString('fr-TN', { 
      weekday: 'long', 
      day: 'numeric', 
      month: 'long' 
    });
  };

  // Handle new RDV form
  const handleRdvFormChange = (e) => {
    const { name, value } = e.target;
    setRdvForm(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmitRdv = (e) => {
    e.preventDefault();
    
    // TODO: API CALL - Create new appointment
    // POST /api/appointments
    // Body: { patientId: user.id, ...rdvForm }
    // Expected response: { success: true, appointment: {...} }
    
    console.log('📤 API Call: POST /api/appointments');
    console.log('📦 Payload:', { patientId: user?.id, ...rdvForm });
    
    // Close modal and reset form
    setShowNewRdvModal(false);
    setRdvForm({ service: '', kine: '', date: '', time: '', notes: '' });
    
    alert('Rendez-vous demandé ! Vous recevrez une confirmation.');
  };

  // Handle cancel RDV
  const handleCancelRdv = (rdvId) => {
    if (!window.confirm('Voulez-vous vraiment annuler ce rendez-vous ?')) return;
    
    // TODO: API CALL - Cancel appointment
    // PUT /api/appointments/:id/cancel
    // Expected response: { success: true }
    
    console.log('📤 API Call: PUT /api/appointments/' + rdvId + '/cancel');
    alert('Rendez-vous annulé');
  };

  // Handle view RDV details
  const handleViewRdv = (rdv) => {
    setSelectedRdv(rdv);
    setShowRdvDetailModal(true);
  };

  // Mark notification as read
  const markAsRead = (notifId) => {
    setNotifications(prev => 
      prev.map(n => n.id === notifId ? { ...n, read: true } : n)
    );
  };

  const unreadCount = notifications.filter(n => !n.read).length;

  return (
    <div className="dashboard">
      {/* Sidebar */}
      <aside className="sidebar">
        <div className="sidebar-header">
          <div className="user-avatar">
            {user?.prenom?.charAt(0)}{user?.nom?.charAt(0)}
          </div>
          <div className="user-info">
            <h4>{user?.prenom} {user?.nom}</h4>
            <span className="badge badge-primary">Patient</span>
          </div>
        </div>

        <nav className="sidebar-nav">
          {menuItems.map(item => (
            <button
              key={item.id}
              className={`nav-item ${activeTab === item.id ? 'active' : ''}`}
              onClick={() => setActiveTab(item.id)}
            >
              {item.icon}
              <span>{item.label}</span>
            </button>
          ))}
        </nav>
      </aside>

      {/* Main Content */}
      <main className="main-content">
        <header className="content-header">
          <div>
            <h1>Bonjour, {user?.prenom} 👋</h1>
            <p>Bienvenue dans votre espace patient</p>
          </div>
          <div className="header-actions">
            {/* Notifications */}
            <div className="notifications-wrapper">
              <button 
                className="btn-icon"
                onClick={() => setShowNotifications(!showNotifications)}
              >
                <Bell size={20} />
                {unreadCount > 0 && <span className="notif-badge">{unreadCount}</span>}
              </button>
              
              {showNotifications && (
                <div className="notifications-dropdown">
                  <div className="dropdown-header">
                    <h4>Notifications</h4>
                    <button onClick={() => setShowNotifications(false)}><X size={16} /></button>
                  </div>
                  <div className="dropdown-body">
                    {notifications.length > 0 ? notifications.map(notif => (
                      <div 
                        key={notif.id} 
                        className={`notif-item ${!notif.read ? 'unread' : ''}`}
                        onClick={() => markAsRead(notif.id)}
                      >
                        <Bell size={16} />
                        <span>{notif.message}</span>
                      </div>
                    )) : (
                      <p className="empty-state">Aucune notification</p>
                    )}
                  </div>
                </div>
              )}
            </div>
            
            <button 
              className="btn btn-primary"
              onClick={() => setShowNewRdvModal(true)}
            >
              <Plus size={18} /> Nouveau RDV
            </button>
          </div>
        </header>

        {/* Overview Tab */}
        {activeTab === 'overview' && (
          <div className="dashboard-content fade-in">
            {/* Stats Cards */}
            <div className="stats-row">
              <div className="stat-card gradient-card">
                <div className="stat-icon"><Calendar size={24} /></div>
                <div className="stat-info">
                  <h3>{appointments.filter(a => a.status !== 'termine' && a.status !== 'annule').length}</h3>
                  <p>RDV à venir</p>
                </div>
              </div>
              <div className="stat-card">
                <div className="stat-icon blue"><Clock size={24} /></div>
                <div className="stat-info">
                  <h3>{appointments.length}</h3>
                  <p>Total séances</p>
                </div>
              </div>
              <div className="stat-card">
                <div className="stat-icon green"><Star size={24} /></div>
                <div className="stat-info">
                  <h3>{appointments.filter(a => a.status === 'termine').length}</h3>
                  <p>Séances terminées</p>
                </div>
              </div>
            </div>

            {/* Upcoming Appointments */}
            <div className="content-card">
              <div className="card-header">
                <h2>Prochains rendez-vous</h2>
                <button 
                  className="btn-link"
                  onClick={() => setActiveTab('appointments')}
                >
                  Voir tout <ChevronRight size={16} />
                </button>
              </div>
              
              <div className="appointments-list">
                {appointments
                  .filter(a => a.status !== 'termine' && a.status !== 'annule')
                  .slice(0, 3)
                  .map(apt => (
                    <div key={apt.id} className="appointment-item">
                      <div className="apt-date">
                        <span className="day">{new Date(apt.date).getDate()}</span>
                        <span className="month">{new Date(apt.date).toLocaleString('fr', { month: 'short' })}</span>
                      </div>
                      <div className="apt-info">
                        <h4>{apt.type}</h4>
                        <p>Dr. {apt.kine.prenom} {apt.kine.nom} • {apt.time}</p>
                      </div>
                      {getStatusBadge(apt.status)}
                      <button 
                        className="btn btn-outline btn-sm"
                        onClick={() => handleViewRdv(apt)}
                      >
                        Détails
                      </button>
                    </div>
                  ))}
                  
                {appointments.filter(a => a.status !== 'termine' && a.status !== 'annule').length === 0 && (
                  <div className="empty-state">
                    <Calendar size={48} />
                    <p>Aucun rendez-vous à venir</p>
                    <button 
                      className="btn btn-primary btn-sm"
                      onClick={() => setShowNewRdvModal(true)}
                    >
                      Prendre un RDV
                    </button>
                  </div>
                )}
              </div>
            </div>

            {/* Quick Actions */}
            <div className="quick-actions">
              <h2>Actions rapides</h2>
              <div className="actions-grid">
                <button 
                  className="action-card"
                  onClick={() => setShowNewRdvModal(true)}
                >
                  <Calendar size={24} />
                  <span>Prendre RDV</span>
                </button>
                <button 
                  className="action-card"
                  onClick={() => setActiveTab('dossier')}
                >
                  <FileText size={24} />
                  <span>Mon dossier</span>
                </button>
                <button 
                  className="action-card"
                  onClick={() => setActiveTab('appointments')}
                >
                  <Clock size={24} />
                  <span>Historique</span>
                </button>
              </div>
            </div>
          </div>
        )}

        {/* Appointments Tab */}
        {activeTab === 'appointments' && (
          <div className="dashboard-content fade-in">
            <div className="content-card">
              <div className="card-header">
                <h2>Tous mes rendez-vous</h2>
                <button 
                  className="btn btn-primary"
                  onClick={() => setShowNewRdvModal(true)}
                >
                  <Plus size={18} /> Nouveau RDV
                </button>
              </div>
              
              <div className="table-container">
                <table className="data-table">
                  <thead>
                    <tr>
                      <th>Date</th>
                      <th>Heure</th>
                      <th>Service</th>
                      <th>Kinésithérapeute</th>
                      <th>Statut</th>
                      <th>Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {appointments.map(apt => (
                      <tr key={apt.id}>
                        <td>{formatDate(apt.date)}</td>
                        <td><strong>{apt.time}</strong></td>
                        <td>{apt.type}</td>
                        <td>Dr. {apt.kine.prenom} {apt.kine.nom}</td>
                        <td>{getStatusBadge(apt.status)}</td>
                        <td>
                          <div className="table-actions">
                            <button 
                              className="btn btn-outline btn-sm"
                              onClick={() => handleViewRdv(apt)}
                            >
                              Voir
                            </button>
                            {apt.status === 'en_attente' || apt.status === 'confirmé' ? (
                              <button 
                                className="btn btn-danger btn-sm"
                                onClick={() => handleCancelRdv(apt.id)}
                              >
                                Annuler
                              </button>
                            ) : null}
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        )}

        {/* Dossier Tab */}
        {activeTab === 'dossier' && (
          <div className="dashboard-content fade-in">
            <div className="content-card">
              <div className="card-header">
                <h2>Mon dossier médical</h2>
                <button className="btn btn-outline">
                  <Edit size={16} /> Modifier
                </button>
              </div>
              
              <div className="dossier-grid">
                <div className="dossier-section">
                  <h3>Informations personnelles</h3>
                  <div className="info-list">
                    <div className="info-item">
                      <User size={18} />
                      <div>
                        <span className="label">Nom complet</span>
                        <span className="value">{user?.prenom} {user?.nom}</span>
                      </div>
                    </div>
                    <div className="info-item">
                      <Mail size={18} />
                      <div>
                        <span className="label">Email</span>
                        <span className="value">{user?.email || 'patient@smartkine.tn'}</span>
                      </div>
                    </div>
                    <div className="info-item">
                      <Phone size={18} />
                      <div>
                        <span className="label">Téléphone</span>
                        <span className="value">+216 XX XXX XXX</span>
                      </div>
                    </div>
                    <div className="info-item">
                      <MapPin size={18} />
                      <div>
                        <span className="label">Adresse</span>
                        <span className="value">Tunis, Tunisie</span>
                      </div>
                    </div>
                  </div>
                </div>
                
                <div className="dossier-section">
                  <h3>Statistiques</h3>
                  <div className="stats-mini">
                    <div className="stat-mini">
                      <span className="number">{appointments.length}</span>
                      <span className="label">Total séances</span>
                    </div>
                    <div className="stat-mini">
                      <span className="number">{appointments.filter(a => a.status === 'termine').length}</span>
                      <span className="label">Terminées</span>
                    </div>
                    <div className="stat-mini">
                      <span className="number">2</span>
                      <span className="label">Kinés consultés</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}
      </main>

      {/* New RDV Modal */}
      {showNewRdvModal && (
        <div className="modal-overlay" onClick={() => setShowNewRdvModal(false)}>
          <div className="modal" onClick={e => e.stopPropagation()}>
            <div className="modal-header">
              <h2>Nouveau rendez-vous</h2>
              <button className="modal-close" onClick={() => setShowNewRdvModal(false)}>
                <X size={20} />
              </button>
            </div>
            
            <form onSubmit={handleSubmitRdv} className="modal-body">
              <div className="input-group">
                <label>Type de séance *</label>
                <select 
                  name="service" 
                  value={rdvForm.service}
                  onChange={handleRdvFormChange}
                  required
                >
                  <option value="">Sélectionner un service</option>
                  {services.map(s => (
                    <option key={s.id} value={s.id}>
                      {s.name} - {s.price} DT ({s.duration} min)
                    </option>
                  ))}
                </select>
              </div>
              
              <div className="input-group">
                <label>Kinésithérapeute (optionnel)</label>
                <select 
                  name="kine" 
                  value={rdvForm.kine}
                  onChange={handleRdvFormChange}
                >
                  <option value="">Aucune préférence</option>
                  {kines.map(k => (
                    <option key={k.id} value={k.id}>
                      Dr. {k.prenom} {k.nom} - {k.specialite}
                    </option>
                  ))}
                </select>
              </div>
              
              <div className="form-row">
                <div className="input-group">
                  <label>Date souhaitée *</label>
                  <input 
                    type="date" 
                    name="date"
                    value={rdvForm.date}
                    onChange={handleRdvFormChange}
                    min={new Date().toISOString().split('T')[0]}
                    required
                  />
                </div>
                <div className="input-group">
                  <label>Heure *</label>
                  <select 
                    name="time"
                    value={rdvForm.time}
                    onChange={handleRdvFormChange}
                    required
                  >
                    <option value="">Sélectionner</option>
                    {timeSlots.map(t => (
                      <option key={t} value={t}>{t}</option>
                    ))}
                  </select>
                </div>
              </div>
              
              <div className="input-group">
                <label>Notes (optionnel)</label>
                <textarea 
                  name="notes"
                  value={rdvForm.notes}
                  onChange={handleRdvFormChange}
                  placeholder="Informations supplémentaires..."
                  rows={3}
                />
              </div>
              
              <div className="modal-footer">
                <button 
                  type="button" 
                  className="btn btn-outline"
                  onClick={() => setShowNewRdvModal(false)}
                >
                  Annuler
                </button>
                <button type="submit" className="btn btn-primary">
                  <Check size={18} /> Confirmer
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* RDV Detail Modal */}
      {showRdvDetailModal && selectedRdv && (
        <div className="modal-overlay" onClick={() => setShowRdvDetailModal(false)}>
          <div className="modal modal-sm" onClick={e => e.stopPropagation()}>
            <div className="modal-header">
              <h2>Détails du rendez-vous</h2>
              <button className="modal-close" onClick={() => setShowRdvDetailModal(false)}>
                <X size={20} />
              </button>
            </div>
            
            <div className="modal-body">
              <div className="rdv-detail">
                <div className="detail-row">
                  <span className="label">Service</span>
                  <span className="value">{selectedRdv.type}</span>
                </div>
                <div className="detail-row">
                  <span className="label">Date</span>
                  <span className="value">{formatDate(selectedRdv.date)}</span>
                </div>
                <div className="detail-row">
                  <span className="label">Heure</span>
                  <span className="value">{selectedRdv.time}</span>
                </div>
                <div className="detail-row">
                  <span className="label">Kinésithérapeute</span>
                  <span className="value">Dr. {selectedRdv.kine.prenom} {selectedRdv.kine.nom}</span>
                </div>
                <div className="detail-row">
                  <span className="label">Statut</span>
                  {getStatusBadge(selectedRdv.status)}
                </div>
                {selectedRdv.notes && (
                  <div className="detail-row">
                    <span className="label">Notes</span>
                    <span className="value">{selectedRdv.notes}</span>
                  </div>
                )}
              </div>
              
              {(selectedRdv.status === 'en_attente' || selectedRdv.status === 'confirmé') && (
                <div className="modal-footer">
                  <button 
                    className="btn btn-danger"
                    onClick={() => {
                      handleCancelRdv(selectedRdv.id);
                      setShowRdvDetailModal(false);
                    }}
                  >
                    Annuler ce RDV
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default PatientDashboard;