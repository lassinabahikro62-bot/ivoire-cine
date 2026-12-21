
import { Play, Star } from 'lucide-react';

export default function MovieCard({ movie }) {
  return (
    <article className="movie-card">
      <div className="movie-poster">
        <img
          src={movie.image}
          alt={movie.title}
          loading="lazy"
        />

        <div className="movie-overlay">
          <button
            aria-label={`Voir ${movie.title}`}
            onClick={() => movie.onSelect?.(movie)}
          >
            <Play fill="white" size={24} />
          </button>
        </div>
      </div>

      <div className="movie-info">
        <h3>{movie.title}</h3>
        <div className="movie-meta">
          <span>{movie.year}</span>
          <span><Star size={14} fill="#f5c518" color="#f5c518" /> {movie.rating}</span>
        </div>
      </div>
    </article>
  );
}
