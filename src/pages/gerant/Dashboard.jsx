// src/pages/gerant/Dashboard.jsx
import { useState } from 'react';
import { 
  LayoutDashboard, Users, UserCheck, Calendar, 
  DollarSign, BarChart3, Trash2, Check, X, Bell, Settings
} from 'lucide-react';
import '../patient/Dashboard.css';
import './GerantDashboard.css';

const GerantDashboard = ({ user }) => {
  const [activeTab, setActiveTab] = useState('overview');

  const menuItems = [
    { id: 'overview', icon: <LayoutDashboard size={20} />, label: 'Tableau de bord' },
    { id: 'patients', icon: <Users size={20} />, label: 'Patients' },
    { id: 'kines', icon: <UserCheck size={20} />, label: 'Kinésithérapeutes' },
    { id: 'planning', icon: <Calendar size={20} />, label: 'Planning global' },
    { id: 'facturation', icon: <DollarSign size={20} />, label: 'Facturation' },
  ];

  const stats = [
    { label: 'Total Patients', value: '156', icon: <Users size={24} />, color: 'primary' },
    { label: 'Kinésithérapeutes', value: '8', icon: <UserCheck size={24} />, color: 'green' },
    { label: 'RDV ce mois', value: '342', icon: <Calendar size={24} />, color: 'blue' },
    { label: 'Revenus', value: '850K DA', icon: <DollarSign size={24} />, color: 'warning' },
  ];

  const recentPatients = [
    { id: 1, nom: 'Boudiaf', prenom: 'Karim', email: 'karim@gmail.com', status: 'actif' },
    { id: 2, nom: 'Cherif', prenom: 'Amina', email: 'amina@gmail.com', status: 'en attente' },
    { id: 3, nom: 'Ali', prenom: 'Mohamed', email: 'mohamed@gmail.com', status: 'actif' },
  ];

  const kines = [
    { id: 1, nom: 'Benali', prenom: 'Ahmed', specialite: 'Sport', patients: 25 },
    { id: 2, nom: 'Mansouri', prenom: 'Fatima', specialite: 'Respiratoire', patients: 18 },
  ];

  return (
    <div className="dashboard gerant-dashboard">
      {/* Sidebar */}
      <aside className="sidebar sidebar-gerant">
        <div className="sidebar-header">
          <div className="user-avatar gerant-avatar">
            {user?.prenom?.charAt(0)}{user?.nom?.charAt(0)}
          </div>
          <div className="user-info">
            <h4>{user?.prenom} {user?.nom}</h4>
            <span className="badge badge-warning">Gérant</span>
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
            <h1>Administration 👔</h1>
            <p>Gérez votre cabinet en toute simplicité</p>
          </div>
          <div className="header-actions">
            <button className="btn-icon"><Bell size={20} /></button>
            <button className="btn-icon"><Settings size={20} /></button>
          </div>
        </header>

        {activeTab === 'overview' && (
          <div className="dashboard-content">
            {/* Stats */}
            <div className="stats-row stats-4">
              {stats.map((stat, i) => (
                <div key={i} className={`stat-card ${i === 0 ? 'gradient-card gerant-gradient' : ''}`}>
                  <div className={`stat-icon ${stat.color}`}>{stat.icon}</div>
                  <div className="stat-info">
                    <h3>{stat.value}</h3>
                    <p>{stat.label}</p>
                  </div>
                </div>
              ))}
            </div>

            {/* Quick Overview */}
            <div className="overview-grid">
              <div className="content-card">
                <div className="card-header">
                  <h2>Derniers patients</h2>
                </div>
                <div className="mini-table">
                  {recentPatients.map(p => (
                    <div key={p.id} className="mini-row">
                      <div className="mini-avatar">{p.prenom.charAt(0)}{p.nom.charAt(0)}</div>
                      <div className="mini-info">
                        <strong>{p.prenom} {p.nom}</strong>
                        <span>{p.email}</span>
                      </div>
                      <span className={`badge badge-${p.status === 'actif' ? 'success' : 'warning'}`}>
                        {p.status}
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="content-card">
                <div className="card-header">
                  <h2>Revenus mensuels</h2>
                </div>
                <div className="chart-placeholder">
                  <BarChart3 size={48} />
                  <p>Graphique des revenus</p>
                </div>
              </div>
            </div>
          </div>
        )}

        {activeTab === 'patients' && (
          <div className="dashboard-content">
            <div className="content-card">
              <div className="card-header">
                <h2>Gestion des patients</h2>
                <span className="badge badge-primary">{recentPatients.length} patients</span>
              </div>
              <table className="data-table">
                <thead>
                  <tr>
                    <th>Patient</th>
                    <th>Email</th>
                    <th>Statut</th>
                    <th>Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {recentPatients.map(p => (
                    <tr key={p.id}>
                      <td>
                        <div className="patient-cell">
                          <div className="mini-avatar">{p.prenom.charAt(0)}{p.nom.charAt(0)}</div>
                          <span>{p.prenom} {p.nom}</span>
                        </div>
                      </td>
                      <td>{p.email}</td>
                      <td>
                        <span className={`badge badge-${p.status === 'actif' ? 'success' : 'warning'}`}>
                          {p.status}
                        </span>
                      </td>
                      <td>
                        <div className="action-buttons">
                          <button className="btn-action success"><Check size={16} /></button>
                          <button className="btn-action danger"><Trash2 size={16} /></button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {activeTab === 'kines' && (
          <div className="dashboard-content">
            <div className="content-card">
              <div className="card-header">
                <h2>Kinésithérapeutes</h2>
                <span className="badge badge-success">{kines.length} kinés</span>
              </div>
              <table className="data-table">
                <thead>
                  <tr>
                    <th>Kiné</th>
                    <th>Spécialité</th>
                    <th>Patients</th>
                    <th>Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {kines.map(k => (
                    <tr key={k.id}>
                      <td>
                        <div className="patient-cell">
                          <div className="mini-avatar kine">{k.prenom.charAt(0)}{k.nom.charAt(0)}</div>
                          <span>Dr. {k.prenom} {k.nom}</span>
                        </div>
                      </td>
                      <td><span className="badge badge-primary">{k.specialite}</span></td>
                      <td>{k.patients} patients</td>
                      <td>
                        <div className="action-buttons">
                          <button className="btn-action success"><Check size={16} /></button>
                          <button className="btn-action danger"><Trash2 size={16} /></button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {activeTab === 'facturation' && (
          <div className="dashboard-content">
            <div className="stats-row">
              <div className="stat-card">
                <div className="stat-icon warning"><DollarSign size={24} /></div>
                <div className="stat-info">
                  <h3>850,000 DA</h3>
                  <p>Revenus ce mois</p>
                </div>
              </div>
              <div className="stat-card">
                <div className="stat-icon green"><DollarSign size={24} /></div>
                <div className="stat-info">
                  <h3>210,000 DA</h3>
                  <p>Cette semaine</p>
                </div>
              </div>
              <div className="stat-card">
                <div className="stat-icon blue"><Calendar size={24} /></div>
                <div className="stat-info">
                  <h3>285</h3>
                  <p>Séances facturées</p>
                </div>
              </div>
            </div>

            <div className="content-card">
              <div className="card-header">
                <h2>Générer une facture</h2>
              </div>
              <div className="facture-form">
                <div className="form-row">
                  <div className="input-group">
                    <label>Patient</label>
                    <select>
                      <option>Sélectionner un patient</option>
                      {recentPatients.map(p => (
                        <option key={p.id}>{p.prenom} {p.nom}</option>
                      ))}
                    </select>
                  </div>
                  <div className="input-group">
                    <label>Période</label>
                    <input type="month" />
                  </div>
                </div>
                <button className="btn btn-primary">Générer PDF</button>
              </div>
            </div>
          </div>
        )}
      </main>
    </div>
  );
};

export default GerantDashboard;