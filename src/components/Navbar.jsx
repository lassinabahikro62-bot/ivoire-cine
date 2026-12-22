
import { Link, NavLink } from 'react-router-dom';
import { Search, User, Clapperboard } from 'lucide-react';

export default function Navbar() {
  return (
    <header className="navbar">
      <Link to="/" className="logo">
        <Clapperboard size={28} />
        IVOIRE <span>CINÉ</span>
      </Link>

      <nav>
        <NavLink to="/">Accueil</NavLink>
        <NavLink to="/films">Films</NavLink>
        <NavLink to="/series">Séries</NavLink>
        <NavLink to="/catalogue">Catalogue</NavLink>
        <NavLink to="/abonnements">Abonnements</NavLink>
      </nav>

      <div className="nav-actions">
        <button aria-label="Rechercher">
          <Search />
        </button>

        <Link to="/profil" aria-label="Mon compte">
          <User />
        </Link>
      </div>
    </header>
  );
}
