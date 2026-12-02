import { useState } from 'react';
import { projects } from '../data/portfolio';
import SectionTitle from './SectionTitle';
import { Sparkle } from './Icon';
import '../styles/sections/projects.css';

const filters = ['Todos', 'Desarrollo', 'Diseño'];
const tints = ['var(--beige-rosado)', 'var(--rosa-empolvado)', 'var(--rosa-viejo)'];

export default function Projects() {
  const [filter, setFilter] = useState('Todos');
  const visible = filter === 'Todos' ? projects : projects.filter((p) => p.category === filter);

  return (
    <section id="proyectos" className="section">
      <div className="container projects">
        <div className="projects-header">
          <SectionTitle number="04" title="Proyectos">
            Algunos de mis trabajos.
          </SectionTitle>
          <div className="filters" role="group" aria-label="Filtrar proyectos">
            {filters.map((f) => (
              <button
                key={f}
                type="button"
                className={`filter ${filter === f ? 'is-active' : ''}`}
                aria-pressed={filter === f}
                onClick={() => setFilter(f)}
              >
                {f}
              </button>
            ))}
          </div>
        </div>

        {visible.length === 0 && (
          // Se muestra cuando un filtro todavía no tiene proyectos (ej: Diseño)
          <div className="projects-empty">
            <span className="tag tag-small tag-outline mono">Próximamente</span>
            <h3>Trabajos de diseño gráfico en camino</h3>
            <p>Acá voy a sumar lo que haga en diseño gráfico. ¡Volvé pronto!</p>
          </div>
        )}

        <div className="projects-grid">
          {visible.map((p, i) => (
            <article key={p.title} className="card project-card">
              <div className="project-cover" style={{ background: tints[i % tints.length] }}>
                {p.image ? (
                  <img src={p.image} alt={`Captura de ${p.title}`} loading="lazy" />
                ) : (
                  <div className="project-cover-empty mono">[captura]</div>
                )}
                <span className="project-kind mono">{p.kind}</span>
              </div>
              <div className="project-body">
                <h3>{p.title}</h3>
                <p>{p.description}</p>
                {p.myRole && (
                  <div className="project-role">
                    <span className="project-role-title mono">Mi parte</span>
                    <ul>
                      {p.myRole.map((r) => (
                        <li key={r}>
                          <Sparkle size={12} color="var(--rosa-frambuesa)" />
                          {r}
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
                <ul className="tag-list">
                  {p.tags.map((t) => <li key={t} className="tag tag-small mono">{t}</li>)}
                </ul>
                {/* Los links solo aparecen si el proyecto los tiene en portfolio.js */}
                {(p.github || p.demo) && (
                  <div className="project-links">
                    {p.github && <a href={p.github} className="link" target="_blank" rel="noreferrer">GitHub ↗</a>}
                    {p.demo && <a href={p.demo} className="link" target="_blank" rel="noreferrer">Ver demo ↗</a>}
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
