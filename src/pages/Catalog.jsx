
import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { supabase } from '../supabase.js';
import { Search, Play, X } from 'lucide-react';

function getYouTubeId(url) {
  if (!url) return null;

  const match = url.match(
    /(?:youtube\.com\/(?:watch\?v=|embed\/)|youtu\.be\/)([a-zA-Z0-9_-]{11})/
  );

  return match ? match[1] : null;
}

export default function Catalog() {
  const [movies, setMovies] = useState([]);
  const [search, setSearch] = useState('');
  const [filter, setFilter] = useState('all');
  const [loading, setLoading] = useState(true);
  const [selected, setSelected] = useState(null);

  useEffect(() => {
    async function loadMovies() {
      const { data, error } = await supabase
        .from('movies')
        .select('*')
        .eq('is_published', true)
        .order('release_year', { ascending: false });

      if (error) {
        console.error(error);
      } else {
        setMovies(data || []);
      }

      setLoading(false);
    }

    loadMovies();
  }, []);

  const filteredMovies = movies.filter(movie => {
    const matchesSearch = movie.title
      .toLowerCase()
      .includes(search.toLowerCase());

    const matchesFilter =
      filter === 'all' ||
      (filter === 'movie' && movie.content_type === 'movie') ||
      (filter === 'series' && movie.content_type === 'series') ||
      (filter === 'anime' &&
        movie.category?.toLowerCase().includes('anime'));

    return matchesSearch && matchesFilter;
  });

  const youtubeId = selected
    ? getYouTubeId(selected.video_url)
    : null;

  return (
    <main style={{
      minHeight: '100vh',
      background: '#090909',
      color: 'white',
      padding: '25px'
    }}>
      <Link to="/" style={{ color: '#e50914' }}>
        ← IVOIRE CINÉ
      </Link>

      <h1>Notre catalogue</h1>
      <p>Films, séries et animés à découvrir.</p>

      <div style={{ margin: '20px 0' }}>
        <Search size={18} />
        <input
          value={search}
          onChange={e => setSearch(e.target.value)}
          placeholder="Rechercher un film..."
          style={{ padding: '12px', width: '85%' }}
        />
      </div>

      <div style={{
        display: 'flex',
        gap: '10px',
        flexWrap: 'wrap'
      }}>
        {[
          ['all', 'Tout'],
          ['movie', 'Films'],
          ['series', 'Séries'],
          ['anime', 'Animés']
        ].map(([value, label]) => (
          <button
            key={value}
            onClick={() => setFilter(value)}
          >
            {label}
          </button>
        ))}
      </div>

      {loading ? (
        <p>Chargement du catalogue...</p>
      ) : (
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(145px, 1fr))',
          gap: '15px',
          marginTop: '25px'
        }}>
          {filteredMovies.map(movie => (
            <article key={movie.id}>
              {movie.poster_url ? (
                <img
                  src={movie.poster_url}
                  alt={movie.title}
                  onError={e => {
                    e.currentTarget.style.display = 'none';
                  }}
                  style={{
                    width: '100%',
                    aspectRatio: '2/3',
                    objectFit: 'cover',
                    borderRadius: '10px'
                  }}
                />
              ) : (
                <div style={{
                  aspectRatio: '2/3',
                  background: '#252525',
                  display: 'grid',
                  placeItems: 'center'
                }}>
                  <Play size={40} />
                </div>
              )}

              <h3>{movie.title}</h3>
              <p>{movie.release_year} • {movie.category}</p>

              <button onClick={() => setSelected(movie)}>
                <Play size={16} /> Regarder
              </button>
            </article>
          ))}
        </div>
      )}

      {selected && (
        <section style={{
          marginTop: '35px',
          background: '#181818',
          padding: '15px',
          borderRadius: '12px'
        }}>
          <button onClick={() => setSelected(null)}>
            <X size={18} /> Fermer
          </button>

          <h2>{selected.title}</h2>

          {youtubeId ? (
            <iframe
              src={`https://www.youtube-nocookie.com/embed/${youtubeId}`}
              title={selected.title}
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
              style={{
                width: '100%',
                aspectRatio: '16/9',
                border: 'none'
              }}
            />
          ) : selected.video_url ? (
            <video
              controls
              playsInline
              src={selected.video_url}
              style={{ width: '100%' }}
            />
          ) : (
            <p>Vidéo non disponible pour le moment.</p>
          )}

          <p>{selected.description}</p>
        </section>
      )}
    </main>
  );
}
