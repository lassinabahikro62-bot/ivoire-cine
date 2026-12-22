
import { createContext, useContext, useState } from 'react';

const LanguageContext = createContext();

const translations = {
  fr: {
    home: 'Accueil',
    movies: 'Films',
    series: 'Séries',
    catalog: 'Catalogue',
    subscriptions: 'Abonnements',
    profile: 'Mon profil',
    search: 'Rechercher un film...',
    discover: 'Découvrir',
    watch: 'Regarder',
    contact: 'Contactez-nous',
    language: 'Langue'
  },
  en: {
    home: 'Home',
    movies: 'Movies',
    series: 'Series',
    catalog: 'Catalogue',
    subscriptions: 'Subscriptions',
    profile: 'My profile',
    search: 'Search for a movie...',
    discover: 'Discover',
    watch: 'Watch',
    contact: 'Contact us',
    language: 'Language'
  }
};

export function LanguageProvider({ children }) {
  const [language, setLanguage] = useState('fr');

  const changeLanguage = (lang) => {
    setLanguage(lang);
  };

  return (
    <LanguageContext.Provider
      value={{
        language,
        changeLanguage,
        t: translations[language]
      }}
    >
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  return useContext(LanguageContext);
}
