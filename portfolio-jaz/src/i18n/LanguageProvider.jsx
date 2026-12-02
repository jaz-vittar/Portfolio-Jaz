import { useEffect, useState } from 'react';
import { LanguageContext } from './context';

// Idioma inicial: el que eligió la última vez; si nunca eligió, el de su navegador.
function getInitialLang() {
  const saved = localStorage.getItem('lang');
  if (saved === 'es' || saved === 'en') return saved;
  return navigator.language?.toLowerCase().startsWith('es') ? 'es' : 'en';
}

export default function LanguageProvider({ children }) {
  const [lang, setLang] = useState(getInitialLang);

  useEffect(() => {
    localStorage.setItem('lang', lang);
    document.documentElement.lang = lang; // ayuda a lectores de pantalla y buscadores
  }, [lang]);

  return (
    <LanguageContext.Provider value={{ lang, setLang }}>
      {children}
    </LanguageContext.Provider>
  );
}
