
import { BrowserRouter, Routes, Route } from 'react-router-dom';

import { LanguageProvider } from './LanguageContext.jsx';

import Home from './pages/Home.jsx';
import Movies from './pages/Movies.jsx';
import Series from './pages/Series.jsx';
import Login from './pages/Login.jsx';
import Signup from './pages/Signup.jsx';
import Profile from './pages/Profile.jsx';
import Subscription from './pages/Subscription.jsx';
import Admin from './pages/Admin.jsx';
import Catalog from './pages/Catalog.jsx';

export default function App() {
  return (
    <LanguageProvider>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/films" element={<Movies />} />
          <Route path="/series" element={<Series />} />
          <Route path="/catalogue" element={<Catalog />} />
          <Route path="/login" element={<Login />} />
          <Route path="/inscription" element={<Signup />} />
          <Route path="/profil" element={<Profile />} />
          <Route path="/abonnements" element={<Subscription />} />
          <Route path="/admin" element={<Admin />} />
        </Routes>
      </BrowserRouter>
    </LanguageProvider>
  );
}
