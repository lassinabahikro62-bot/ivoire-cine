
import { Link } from 'react-router-dom';

export default function Footer() {
  return (
    <footer className="footer">
      <div className="footer-brand">
        <h2>IVOIRE <span>CINÉ</span></h2>
        <p>Le cinéma à portée de main.</p>
      </div>

      <div className="footer-links">
        <Link to="/">Accueil</Link>
        <Link to="/films">Films</Link>
        <Link to="/series">Séries</Link>
        <Link to="/abonnements">Abonnements</Link>
      </div>

      <p className="copyright">
        © {new Date().getFullYear()} IVOIRE CINÉ. Tous droits réservés.
      </p>
    </footer>
  );
}

<div className="footer-contact">
  <h3>Contactez-nous</h3>
  <p>Une question ou besoin d'aide ?</p>
  <a href="mailto:ivoirecine.contact@gmail.com">
    ivoirecine.contact@gmail.com
  </a>
</div>
