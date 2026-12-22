
import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { supabase } from '../supabase.js';
import { Search, Play } from 'lucide-react';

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
    const matchesSearch =
      movie.title.toLowerCase().includes(search.toLowerCase());

    const matchesFilter =
      filter === 'all' ||
      (filter === 'movie' && movie.content_type === 'movie') ||
      (filter === 'series' && movie.content_type === 'series') ||
      (filter === 'anime' &&
        movie.category?.toLowerCase().includes('anime'));

    return matchesSearch && matchesFilter;
  });

  return (
    <main className="auth-page" style={{ padding: '25px' }}>
      <Link to="/" className="logo">
        IVOIRE <span>CINÉ</span>
      </Link>

      <h1>Notre catalogue</h1>
      <p>Films, séries et animés à découvrir.</p>

      <div style={{ margin: '20px 0' }}>
        <Search size={18} />
        <input
          value={search}
          onChange={e => setSearch(e.target.value)}
          placeholder="Rechercher un titre..."
          style={{ padding: '12px', width: '85%' }}
        />
      </div>

      <div style={{ display: 'flex', gap: '10px', flexWrap: 'wrap' }}>
        {[
          ['all', 'Tout'],
          ['movie', 'Films'],
          ['series', 'Séries'],
          ['anime', 'Animés']
        ].map(([value, label]) => (
          <button key={value} onClick={() => setFilter(value)}>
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
              <img
                src={movie.poster_url}
                alt={movie.title}
                style={{
                  width: '100%',
                  aspectRatio: '2/3',
                  objectFit: 'cover',
                  borderRadius: '10px'
                }}
              />

              <h3>{movie.title}</h3>
              <p>{movie.release_year} • {movie.category}</p>

              <button onClick={() => setSelected(movie)}>
                <Play size={16} /> Regarder
              </button>
            </article>
          ))}
        </div>
      )}

      {!loading && filteredMovies.length === 0 && (
        <p>Aucun contenu publié pour le moment.</p>
      )}

      {selected && (
        <div style={{ marginTop: '30px' }}>
          <h2>{selected.title}</h2>
          <video
            controls
            playsInline
            style={{ width: '100%', maxWidth: '800px' }}
            src={selected.video_url}
          >
            Votre navigateur ne prend pas en charge cette vidéo.
          </video>
          <p>{selected.description}</p>
          <button onClick={() => setSelected(null)}>Fermer</button>
        </div>
      )}
    </main>
  );
}
