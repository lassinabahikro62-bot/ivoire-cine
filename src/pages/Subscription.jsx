
import { Link } from 'react-router-dom';
import Navbar from '../components/Navbar.jsx';
import Footer from '../components/Footer.jsx';
import { Check, Crown } from 'lucide-react';

const plans = [
  {
    name: 'Gratuit',
    price: '0',
    features: [
      'Films gratuits',
      'Qualité standard',
      'Publicités possibles'
    ]
  },
  {
    name: 'Basic',
    price: '1 000',
    features: [
      'Catalogue élargi',
      'Qualité HD',
      'Sans publicité'
    ]
  },
  {
    name: 'Premium',
    price: '2 000',
    features: [
      'Catalogue complet autorisé',
      'Qualité jusqu’en 4K',
      'Sans publicité',
      'Plusieurs profils'
    ],
    premium: true
  }
];

export default function Subscription() {
  return (
    <>
      <Navbar />

      <main className="plans-page">
        <h1>Choisissez votre forfait</h1>
        <p>Profitez du cinéma selon vos envies.</p>

        <div className="plans-grid">
          {plans.map((plan) => (
            <article className={`plan-card ${plan.premium ? 'featured' : ''}`} key={plan.name}>
              {plan.premium && <Crown size={28} />}

              <h2>{plan.name}</h2>

              <div className="plan-price">
                {plan.price}
                <span> FCFA / mois</span>
              </div>

              <ul>
                {plan.features.map((feature) => (
                  <li key={feature}>
                    <Check size={18} /> {feature}
                  </li>
                ))}
              </ul>

              <Link to="/login" className="plan-button">
                Choisir ce forfait
              </Link>
            </article>
          ))}
        </div>
      </main>

      <Footer />
    </>
  );
}
