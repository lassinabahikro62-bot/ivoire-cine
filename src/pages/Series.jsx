
import Navbar from '../components/Navbar.jsx';
import MovieCard from '../components/MovieCard.jsx';
import Footer from '../components/Footer.jsx';

const series = [
  {
    id: 1,
    title: 'Les secrets du pouvoir',
    year: 2026,
    rating: '9.2',
    image: 'https://images.unsplash.com/photo-1485846234645-a62644f84728?w=600'
  },
  {
    id: 2,
    title: 'La dernière mission',
    year: 2025,
    rating: '8.8',
    image: 'https://images.unsplash.com/photo-1517604931442-7e0c8ed2963c?w=600'
  },
  {
    id: 3,
    title: 'Au-delà du temps',
    year: 2026,
    rating: '9.0',
    image: 'https://images.unsplash.com/photo-1440404653325-ab127d49abc1?w=600'
  },
  {
    id: 4,
    title: 'Destination inconnue',
    year: 2025,
    rating: '8.6',
    image: 'https://images.unsplash.com/photo-1500534623283-312aade485b7?w=600'
  }
];

export default function Series() {
  return (
    <>
      <Navbar />

      <main className="catalog-page">
        <h1>Nos séries</h1>
        <p>Retrouvez vos séries préférées sur IVOIRE CINÉ.</p>

        <div className="movie-grid">
          {series.map((serie) => (
            <MovieCard key={serie.id} movie={serie} />
          ))}
        </div>
      </main>

      <Footer />
    </>
  );
}
