
import Navbar from '../components/Navbar.jsx';
import MovieCard from '../components/MovieCard.jsx';
import Footer from '../components/Footer.jsx';

const movies = [
  {
    id: 1,
    title: 'Aventure sans limites',
    year: 2026,
    rating: '8.9',
    image: 'https://images.unsplash.com/photo-1478720568477-152d9b164e26?w=600'
  },
  {
    id: 2,
    title: 'Le dernier voyage',
    year: 2026,
    rating: '8.5',
    image: 'https://images.unsplash.com/photo-1489599849927-2ee91cede3ba?w=600'
  },
  {
    id: 3,
    title: 'Mission secrète',
    year: 2025,
    rating: '9.1',
    image: 'https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?w=600'
  },
  {
    id: 4,
    title: 'Nuit mystérieuse',
    year: 2025,
    rating: '8.7',
    image: 'https://images.unsplash.com/photo-1519608487953-e999c86e7455?w=600'
  }
];

export default function Movies() {
  return (
    <>
      <Navbar />

      <main className="catalog-page">
        <h1>Tous les films</h1>
        <p>Explorez notre sélection de films.</p>

        <div className="movie-grid">
          {movies.map((movie) => (
            <MovieCard key={movie.id} movie={movie} />
          ))}
        </div>
      </main>

      <Footer />
    </>
  );
}
