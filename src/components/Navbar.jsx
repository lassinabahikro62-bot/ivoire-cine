
import { Link, NavLink } from 'react-router-dom';
import { Search, User, Clapperboard } from 'lucide-react';
import { useLanguage } from '../LanguageContext.jsx';

export default function Navbar() {
  const { language, changeLanguage, t } = useLanguage();

  return (
    <header className="navbar">
      <Link to="/" className="logo">
        <Clapperboard size={28} />
        IVOIRE <span>CINÉ</span>
      </Link>

      <nav>
        <NavLink to="/">{t.home}</NavLink>
        <NavLink to="/films">{t.movies}</NavLink>
        <NavLink to="/series">{t.series}</NavLink>
        <NavLink to="/catalogue">{t.catalog}</NavLink>
        <NavLink to="/abonnements">{t.subscriptions}</NavLink>
      </nav>

      <div className="nav-actions">
        <select
          value={language}
          onChange={(e) => changeLanguage(e.target.value)}
          aria-label="Choisir la langue"
        >
          <option value="fr">🇫🇷 Français</option>
          <option value="en">🇬🇧 English</option>
        </select>

        <button aria-label="Rechercher">
          <Search />
        </button>

        <Link to="/profil" aria-label={t.profile}>
          <User />
        </Link>
      </div>
    </header>
  );
}
