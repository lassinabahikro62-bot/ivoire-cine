
import { useState } from 'react';
import { motion } from 'framer-motion';
import Navbar from '../components/Navbar.jsx';
import Hero from '../components/Hero.jsx';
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

export default function Home() {
  const [selectedMovie, setSelectedMovie] = useState(null);

  return (
    <>
      <Navbar />
      <main>
        <Hero />

        <section className="catalog-section">
          <div className="section-heading">
            <div>
              <span className="section-label">À DÉCOUVRIR</span>
              <h2>Films populaires</h2>
            </div>
            <a href="/films">Voir tout →</a>
          </div>

          <div className="movie-grid">
            {movies.map((movie) => (
              <motion.div
                key={movie.id}
                whileHover={{ y: -8 }}
                transition={{ duration: 0.2 }}
              >
                <MovieCard
                  movie={{
                    ...movie,
                    onSelect: setSelectedMovie
                  }}
                />
              </motion.div>
            ))}
          </div>

          {selectedMovie && (
            <div className="movie-message">
              <h3>{selectedMovie.title}</h3>
              <p>La fiche de ce film sera bientôt disponible.</p>
              <button onClick={() => setSelectedMovie(null)}>
                Fermer
              </button>
            </div>
          )}
        </section>
      </main>
      <Footer />
    </>
  );
}
