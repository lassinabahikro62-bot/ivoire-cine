
import { Play, Info } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function Hero() {
  return (
    <section className="hero">
      <div className="hero-content">
        <span className="hero-tag">IVOIRE CINÉ ORIGINAL</span>

        <h1>LE GRAND<br />CINÉMA COMMENCE ICI.</h1>

        <p>
          Découvrez des films et des séries exceptionnels.
          Vivez chaque histoire en HD, Full HD et 4K.
        </p>

        <div className="hero-buttons">
          <Link to="/films" className="btn-primary">
            <Play size={20} fill="currentColor" />
            Explorer les films
          </Link>

          <Link to="/abonnements" className="btn-secondary">
            <Info size={20} />
            Nos forfaits
          </Link>
        </div>
      </div>
    </section>
  );
}
