
import { useState } from 'react';
import Navbar from '../components/Navbar.jsx';
import Footer from '../components/Footer.jsx';
import {
  Film,
  Users,
  CreditCard,
  LayoutDashboard
} from 'lucide-react';

export default function Admin() {
  const [section, setSection] = useState('dashboard');

  return (
    <>
      <Navbar />

      <main className="admin-page">
        <h1>Administration IVOIRE CINÉ</h1>
        <p>Gestion de votre plateforme de streaming.</p>

        <div className="admin-stats">
          <div className="stat-card">
            <LayoutDashboard />
            <h3>Tableau de bord</h3>
            <p>Vue générale</p>
          </div>

          <div className="stat-card">
            <Film />
            <h3>Films</h3>
            <p>Catalogue vidéo</p>
          </div>

          <div className="stat-card">
            <Users />
            <h3>Utilisateurs</h3>
            <p>Gestion des comptes</p>
          </div>

          <div className="stat-card">
            <CreditCard />
            <h3>Abonnements</h3>
            <p>Gestion des forfaits</p>
          </div>
        </div>

        <div className="admin-actions">
          <button onClick={() => setSection('dashboard')}>
            Tableau de bord
          </button>
          <button onClick={() => setSection('films')}>
            Gérer les films
          </button>
          <button onClick={() => setSection('users')}>
            Utilisateurs
          </button>
          <button onClick={() => setSection('payments')}>
            Abonnements
          </button>
        </div>

        <section className="admin-content">
          <h2>
            {section === 'dashboard' && 'Vue générale'}
            {section === 'films' && 'Gestion des films'}
            {section === 'users' && 'Gestion des utilisateurs'}
            {section === 'payments' && 'Gestion des abonnements'}
          </h2>

          <p>
            Connectez la base de données pour gérer ces informations.
          </p>
        </section>
      </main>

      <Footer />
    </>
  );
}
