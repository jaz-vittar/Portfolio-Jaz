import { useEffect, useState } from 'react';
import { navItems, links } from '../data/portfolio';
import Icon, { Sparkle } from './Icon';
import useLang from '../i18n/useLang';
import '../styles/sections/navbar.css';

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState('inicio');
  const { lang, toggle, t, tr } = useLang();

  // Marca en el menú la sección que se está viendo
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && setActive(e.target.id)),
      { rootMargin: '-45% 0px -50% 0px' }
    );
    navItems.forEach(({ id }) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });
    return () => observer.disconnect();
  }, []);

  return (
    <header className="navbar">
      <nav className="container navbar-inner" aria-label={t('Principal', 'Main')}>
        <a href="#inicio" className="logo">
          JAZMÍN<span className="logo-star"><Sparkle color="currentColor" /></span>
        </a>

        <button
          className="navbar-toggle"
          onClick={() => setOpen(!open)}
          aria-expanded={open}
          aria-label={open ? t('Cerrar menú', 'Close menu') : t('Abrir menú', 'Open menu')}
        >
          <Icon name={open ? 'close' : 'menu'} size={24} />
        </button>

        <div className={`navbar-links ${open ? 'is-open' : ''}`}>
          {navItems.map(({ id, label }) => (
            <a
              key={id}
              href={`#${id}`}
              className={active === id ? 'is-active' : ''}
              onClick={() => setOpen(false)}
            >
              {tr(label)}
            </a>
          ))}
          <div className="navbar-actions">
            <a href={tr(links.cv)} className="btn btn-outline btn-small" download>
              <Icon name="download" size={16} /> {t('Descargar CV', 'Download CV')}
            </a>
            {/* Botón de idioma: el activo se resalta */}
            <button
              type="button"
              className="lang-toggle mono"
              onClick={toggle}
              aria-label={t('Ver la página en inglés', 'View the page in Spanish')}
              title={t('Ver en inglés', 'View in Spanish')}
            >
              <Icon name="globe" size={16} />
              <span className={lang === 'es' ? 'is-active' : ''}>ES</span>
              <span className="lang-sep">/</span>
              <span className={lang === 'en' ? 'is-active' : ''}>EN</span>
            </button>
          </div>
        </div>
      </nav>
    </header>
  );
}
