import { useEffect, useState } from 'react';
import { navItems, links } from '../data/portfolio';
import Icon, { Sparkle } from './Icon';
import '../styles/sections/navbar.css';

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState('inicio');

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
      <nav className="container navbar-inner" aria-label="Principal">
        <a href="#inicio" className="logo">
          JAZMÍN<span className="logo-star"><Sparkle color="currentColor" /></span>
        </a>

        <button
          className="navbar-toggle"
          onClick={() => setOpen(!open)}
          aria-expanded={open}
          aria-label={open ? 'Cerrar menú' : 'Abrir menú'}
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
              {label}
            </a>
          ))}
          <a href={links.cv} className="btn btn-outline btn-small" download>
            <Icon name="download" size={16} /> Descargar CV
          </a>
        </div>
      </nav>
    </header>
  );
}
