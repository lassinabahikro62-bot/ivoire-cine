
import { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { supabase } from '../supabase.js';
import { User, Mail, Crown, LogOut, Film } from 'lucide-react';

export default function Profile() {
  const navigate = useNavigate();
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function loadProfile() {
      const { data: { user }, error } =
        await supabase.auth.getUser();

      if (error || !user) {
        navigate('/login');
        return;
      }

      setUser(user);
      setLoading(false);
    }

    loadProfile();
  }, [navigate]);

  async function handleLogout() {
    const { error } = await supabase.auth.signOut();

    if (error) {
      alert(error.message);
      return;
    }

    navigate('/login');
  }

  if (loading) {
    return <main className="auth-page">Chargement...</main>;
  }

  return (
    <main className="auth-page">
      <section className="auth-card">
        <Link to="/" className="logo">
          IVOIRE <span>CINÉ</span>
        </Link>

        <h1>Mon espace personnel</h1>

        <p><User size={18} /> {user.user_metadata?.full_name || 'Utilisateur'}</p>

        <p><Mail size={18} /> {user.email}</p>

        <p><Crown size={18} /> Forfait actuel : Gratuit</p>

        <Link to="/films">
          <Film size={18} /> Découvrir les films
        </Link>

        <button onClick={handleLogout}>
          <LogOut size={18} /> Se déconnecter
        </button>
      </section>
    </main>
  );
}
