// src/pages/kine/Dashboard.jsx
import { useState } from 'react';
import { 
  LayoutDashboard, Calendar, Users, Clock, 
  CheckCircle, Eye, Bell, UserCheck
} from 'lucide-react';
import '../patient/Dashboard.css';
import './KineDashboard.css';

const KineDashboard = ({ user }) => {
  const [activeTab, setActiveTab] = useState('overview');

  const menuItems = [
    { id: 'overview', icon: <LayoutDashboard size={20} />, label: 'Tableau de bord' },
    { id: 'planning', icon: <Calendar size={20} />, label: 'Mon planning' },
    { id: 'patients', icon: <Users size={20} />, label: 'Mes patients' },
  ];

  const todayAppointments = [
    { id: 1, time: '09:00', patient: 'Karim Boudiaf', type: 'Rééducation', status: 'confirmé' },
    { id: 2, time: '10:30', patient: 'Amina Cherif', type: 'Massage', status: 'en attente' },
    { id: 3, time: '14:00', patient: 'Mohamed Ali', type: 'Thérapie', status: 'confirmé' },
  ];

  const patients = [
    { id: 1, nom: 'Boudiaf', prenom: 'Karim', tel: '0555 111 222', seances: 8 },
    { id: 2, nom: 'Cherif', prenom: 'Amina', tel: '0555 333 444', seances: 5 },
    { id: 3, nom: 'Ali', prenom: 'Mohamed', tel: '0555 555 666', seances: 12 },
  ];

  return (
    <div className="dashboard kine-dashboard">
      {/* Sidebar */}
      <aside className="sidebar sidebar-kine">
        <div className="sidebar-header">
          <div className="user-avatar kine-avatar">
            {user?.prenom?.charAt(0)}{user?.nom?.charAt(0)}
          </div>
          <div className="user-info">
            <h4>Dr. {user?.prenom} {user?.nom}</h4>
            <span className="badge badge-success">Kinésithérapeute</span>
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
            <h1>Bonjour, Dr. {user?.prenom} 👨‍⚕️</h1>
            <p>Voici votre planning du jour</p>
          </div>
          <div className="header-actions">
            <button className="btn-icon"><Bell size={20} /></button>
          </div>
        </header>

        {activeTab === 'overview' && (
          <div className="dashboard-content">
            {/* Stats */}
            <div className="stats-row">
              <div className="stat-card gradient-card kine-gradient">
                <div className="stat-icon"><Calendar size={24} /></div>
                <div className="stat-info">
                  <h3>3</h3>
                  <p>RDV aujourd'hui</p>
                </div>
              </div>
              <div className="stat-card">
                <div className="stat-icon green"><UserCheck size={24} /></div>
                <div className="stat-info">
                  <h3>15</h3>
                  <p>Patients actifs</p>
                </div>
              </div>
              <div className="stat-card">
                <div className="stat-icon blue"><Clock size={24} /></div>
                <div className="stat-info">
                  <h3>28</h3>
                  <p>Séances ce mois</p>
                </div>
              </div>
            </div>

            {/* Today's Planning */}
            <div className="content-card">
              <div className="card-header">
                <h2>📅 Planning d'aujourd'hui</h2>
              </div>
              <div className="planning-list">
                {todayAppointments.map(apt => (
                  <div key={apt.id} className="planning-item">
                    <div className="planning-time">{apt.time}</div>
                    <div className="planning-info">
                      <h4>{apt.patient}</h4>
                      <p>{apt.type}</p>
                    </div>
                    <span className={`badge badge-${apt.status === 'confirmé' ? 'success' : 'warning'}`}>
                      {apt.status}
                    </span>
                    <div className="planning-actions">
                      <button className="btn btn-outline btn-sm"><Eye size={16} /> Dossier</button>
                      <button className="btn btn-primary btn-sm"><CheckCircle size={16} /> Terminer</button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {activeTab === 'planning' && (
          <div className="dashboard-content">
            <div className="content-card">
              <div className="card-header">
                <h2>Mon planning complet</h2>
              </div>
              <table className="data-table">
                <thead>
                  <tr>
                    <th>Heure</th>
                    <th>Patient</th>
                    <th>Type</th>
                    <th>Statut</th>
                    <th>Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {todayAppointments.map(apt => (
                    <tr key={apt.id}>
                      <td><strong>{apt.time}</strong></td>
                      <td>{apt.patient}</td>
                      <td>{apt.type}</td>
                      <td>
                        <span className={`badge badge-${apt.status === 'confirmé' ? 'success' : 'warning'}`}>
                          {apt.status}
                        </span>
                      </td>
                      <td>
                        <button className="btn btn-outline btn-sm">Voir</button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {activeTab === 'patients' && (
          <div className="dashboard-content">
            <div className="content-card">
              <div className="card-header">
                <h2>Mes patients</h2>
                <span className="badge badge-primary">{patients.length} patients</span>
              </div>
              <table className="data-table">
                <thead>
                  <tr>
                    <th>Patient</th>
                    <th>Téléphone</th>
                    <th>Séances</th>
                    <th>Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {patients.map(p => (
                    <tr key={p.id}>
                      <td>
                        <div className="patient-cell">
                          <div className="mini-avatar">{p.prenom.charAt(0)}{p.nom.charAt(0)}</div>
                          <span>{p.prenom} {p.nom}</span>
                        </div>
                      </td>
                      <td>{p.tel}</td>
                      <td><span className="badge badge-primary">{p.seances}</span></td>
                      <td>
                        <button className="btn btn-outline btn-sm"><Eye size={16} /> Dossier</button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}
      </main>
    </div>
  );
};

export default KineDashboard;