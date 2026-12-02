import { useState } from 'react';
import { projects, links } from '../data/portfolio';
import SectionTitle from './SectionTitle';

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
            Algunos de mis trabajos y repositorios.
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

        <div className="projects-grid">
          {visible.map((p, i) => (
            <article key={p.title} className="card project-card">
              <div className="project-cover" style={{ background: tints[i % tints.length] }}>
                <span className="project-kind mono">{p.kind}</span>
                <div className="browser">
                  <div className="browser-bar"><span /><span /><span /></div>
                  {p.image ? (
                    <img src={p.image} alt={`Captura de ${p.title}`} />
                  ) : (
                    <div className="browser-empty mono">[captura]</div>
                  )}
                </div>
              </div>
              <div className="project-body">
                <h3>{p.title}</h3>
                <p>{p.description}</p>
                <ul className="tag-list">
                  {p.tags.map((t) => <li key={t} className="tag tag-small mono">{t}</li>)}
                </ul>
                <div className="project-links">
                  <a href={p.github} className="link" target="_blank" rel="noreferrer">GitHub ↗</a>
                  <a href={p.demo} className="link" target="_blank" rel="noreferrer">Ver demo ↗</a>
                </div>
              </div>
            </article>
          ))}
        </div>

        <a href={links.github} className="btn btn-outline projects-more" target="_blank" rel="noreferrer">
          Ver todos en GitHub ↗
        </a>
      </div>
    </section>
  );
}
