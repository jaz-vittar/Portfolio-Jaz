import { useContext } from 'react';
import { LanguageContext } from './context';

/*
  Cómo se usa en un componente:

    const { t, tr } = useLang();

    t('Hola', 'Hi')          → texto escrito directo en el componente
    tr(project.description)  → texto de portfolio.js escrito como { es: '...', en: '...' }
                               (si es un texto simple, lo devuelve igual)
*/
export default function useLang() {
  const { lang, setLang } = useContext(LanguageContext);

  const t = (es, en) => (lang === 'en' ? en : es);
  const tr = (value) =>
    value && typeof value === 'object' && 'es' in value ? value[lang] ?? value.es : value;
  const toggle = () => setLang(lang === 'es' ? 'en' : 'es');

  return { lang, setLang, toggle, t, tr };
}
