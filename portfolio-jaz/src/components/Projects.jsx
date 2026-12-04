import { useState } from 'react';
import { projects } from '../data/portfolio';
import SectionTitle from './SectionTitle';
import { Sparkle } from './Icon';
import useLang from '../i18n/useLang';
import '../styles/sections/projects.css';

// id: valor de "category" en portfolio.js · label: lo que se ve en el botón
const filters = [
  { id: 'Todos', label: { es: 'Todos', en: 'All' } },
  { id: 'Desarrollo', label: { es: 'Desarrollo', en: 'Development' } },
  { id: 'Diseño', label: { es: 'Diseño', en: 'Design' } },
];
const tints = ['var(--beige-rosado)', 'var(--rosa-empolvado)', 'var(--rosa-viejo)'];

export default function Projects() {
  const [filter, setFilter] = useState('Todos');
  const { t, tr } = useLang();
  const visible = filter === 'Todos' ? projects : projects.filter((p) => p.category === filter);

  return (
    <section id="proyectos" className="section">
      <div className="container projects">
        <div className="projects-header">
          <SectionTitle number="04" title={t('Proyectos', 'Projects')}>
            {t('Algunos de mis trabajos.', 'Some of my work.')}
          </SectionTitle>
          <div className="filters" role="group" aria-label={t('Filtrar proyectos', 'Filter projects')}>
            {filters.map((f) => (
              <button
                key={f.id}
                type="button"
                className={`filter ${filter === f.id ? 'is-active' : ''}`}
                aria-pressed={filter === f.id}
                onClick={() => setFilter(f.id)}
              >
                {tr(f.label)}
              </button>
            ))}
          </div>
        </div>

        {visible.length === 0 && (
          // Se muestra cuando un filtro todavía no tiene proyectos (ej: Diseño)
          <div className="projects-empty">
            <span className="tag tag-small tag-outline mono">{t('Próximamente', 'Coming soon')}</span>
            <h3>{t('Trabajos de diseño gráfico en camino', 'Graphic design work on the way')}</h3>
            <p>
              {t(
                'Acá voy a sumar lo que haga en diseño gráfico. ¡Volvé pronto!',
                "This is where I'll add my graphic design work. Check back soon!"
              )}
            </p>
          </div>
        )}

        <div className="projects-grid">
          {visible.map((p, i) => (
            <article key={p.image ?? tr(p.title)} className="card project-card">
              <div className="project-cover" style={{ background: tints[i % tints.length] }}>
                {p.image ? (
                  <img src={p.image} alt={`${t('Captura de', 'Screenshot of')} ${tr(p.title)}`} loading="lazy" />
                ) : (
                  <div className="project-cover-empty mono">[{t('captura', 'screenshot')}]</div>
                )}
                <span className="project-kind mono">{tr(p.kind)}</span>
              </div>
              <div className="project-body">
                <h3>{tr(p.title)}</h3>
                <p>{tr(p.description)}</p>
                {p.myRole && (
                  <div className="project-role">
                    <span className="project-role-title mono">{t('Mi parte', 'My role')}</span>
                    <ul>
                      {p.myRole.map((r) => (
                        <li key={tr(r)}>
                          <Sparkle size={12} color="var(--rosa-frambuesa)" />
                          {tr(r)}
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
                <ul className="tag-list">
                  {p.tags.map((tag) => <li key={tag} className="tag tag-small mono">{tag}</li>)}
                </ul>
                {/* Los links solo aparecen si el proyecto los tiene en portfolio.js */}
                {(p.github || p.demo) && (
                  <div className="project-links">
                    {p.github && <a href={p.github} className="link" target="_blank" rel="noreferrer">GitHub ↗</a>}
                    {p.demo && (
                      <a href={p.demo} className="link" target="_blank" rel="noreferrer">
                        {t('Ver demo', 'View demo')} ↗
                      </a>
                    )}
                    {p.demo && p.demoNote && <span className="project-demo-note">{tr(p.demoNote)}</span>}
                  </div>
                )}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
