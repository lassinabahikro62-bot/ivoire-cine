
import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Search, Play, Film, Tv, Sparkles } from 'lucide-react';

const contents = [
  { title: 'Blue Lock', type: 'Anime', category: 'Sport', year: '2022' },
  { title: 'Naruto', type: 'Anime', category: 'Aventure', year: '2002' },
  { title: 'One Piece', type: 'Anime', category: 'Aventure', year: '1999' },
  { title: 'Films africains', type: 'Film', category: 'Afrique', year: 'Catalogue' },
  { title: 'Séries populaires', type: 'Série', category: 'Drama', year: 'Catalogue' },
  { title: 'Documentaires', type: 'Film', category: 'Documentaire', year: 'Catalogue' }
];

export default function Catalog() {
  const [search, setSearch] = useState('');
  const [filter, setFilter] = useState('Tout');

  const filtered = contents.filter(item => {
    const matchesSearch = item.title.toLowerCase().includes(search.toLowerCase());
    const matchesFilter = filter === 'Tout' || item.type === filter;
    return matchesSearch && matchesFilter;
  });

  return (
    <main style={{
      minHeight: '100vh',
      background: '#090909',
      color: 'white',
      padding: '25px',
      fontFamily: 'Arial, sans-serif'
    }}>
      <Link to="/" style={{ color: '#e50914', textDecoration: 'none', fontWeight: 'bold' }}>
        ← IVOIRE CINÉ
      </Link>

      <h1 style={{ fontSize: '32px', marginTop: '35px' }}>
        Notre <span style={{ color: '#e50914' }}>Catalogue</span>
      </h1>

      <p style={{ color: '#aaa' }}>
        Films, séries, mangas et animés réunis au même endroit.
      </p>

      <div style={{
        display: 'flex',
        alignItems: 'center',
        gap: '10px',
        background: '#202020',
        padding: '13px',
        borderRadius: '10px',
        marginTop: '25px'
      }}>
        <Search size={20} />
        <input
          value={search}
          onChange={e => setSearch(e.target.value)}
          placeholder="Rechercher un film, une série, un manga..."
          style={{
            background: 'transparent',
            border: 'none',
            outline: 'none',
            color: 'white',
            width: '100%',
            fontSize: '15px'
          }}
        />
      </div>

      <div style={{
        display: 'flex',
        flexWrap: 'wrap',
        gap: '10px',
        margin: '25px 0'
      }}>
        {['Tout', 'Film', 'Série', 'Anime'].map(type => (
          <button
            key={type}
            onClick={() => setFilter(type)}
            style={{
              background: filter === type ? '#e50914' : '#252525',
              color: 'white',
              border: 'none',
              borderRadius: '20px',
              padding: '10px 18px',
              cursor: 'pointer'
            }}
          >
            {type}
          </button>
        ))}
      </div>

      <h2>Découvrir</h2>

      <div style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(145px, 1fr))',
        gap: '15px'
      }}>
        {filtered.map((item, index) => (
          <article key={index} style={{
            background: '#1b1b1b',
            borderRadius: '12px',
            overflow: 'hidden'
          }}>
            <div style={{
              height: '150px',
              background: 'linear-gradient(145deg, #391015, #151515)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center'
            }}>
              {item.type === 'Anime' ? <Sparkles size={42} /> :
               item.type === 'Série' ? <Tv size={42} /> : <Film size={42} />}
            </div>

            <div style={{ padding: '12px' }}>
              <h3 style={{ fontSize: '16px' }}>{item.title}</h3>
              <p style={{ color: '#aaa', fontSize: '13px' }}>
                {item.type} • {item.category}
              </p>
              <p style={{ color: '#888', fontSize: '12px' }}>{item.year}</p>
              <button
                onClick={() => alert('Cette fiche est un aperçu. La lecture sera disponible pour les contenus autorisés.')}
                style={{
                  width: '100%',
                  background: '#e50914',
                  color: 'white',
                  border: 'none',
                  padding: '10px',
                  borderRadius: '7px',
                  marginTop: '8px'
                }}
              >
                <Play size={14} /> Voir la fiche
              </button>
            </div>
          </article>
        ))}
      </div>

      {filtered.length === 0 && (
        <p style={{ color: '#aaa' }}>Aucun résultat trouvé.</p>
      )}
    </main>
  );
}
