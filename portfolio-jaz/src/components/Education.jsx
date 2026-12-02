import { education } from '../data/portfolio';
import SectionTitle from './SectionTitle';
import '../styles/sections/education.css';

// (en pantallas chicas siempre se ve vertical)
const LAYOUT = 'vertical';

export default function Education() {
  const horizontal = LAYOUT === 'horizontal';

  return (
    <section id="formacion" className="section section-alt">
      <div className={`container ${horizontal ? 'section-stack' : 'section-split'}`}>
        <SectionTitle number="05" title="Formación">
          Mi recorrido académico y formación complementaria.
        </SectionTitle>

        <ol
          className={`timeline ${horizontal ? 'timeline-horizontal' : ''}`}
          style={horizontal ? { '--cols': education.length + 1 } : undefined}
        >
          {education.map((item, i) => (
            <li
              key={item.title}
              className={`timeline-item ${item.upcoming ? 'is-upcoming' : ''} ${i % 2 === 0 ? 'is-top' : 'is-bottom'}`}
              // Cada tarjeta ocupa 2 columnas y se pisa a medias con la siguiente: arriba, abajo, arriba…
              style={horizontal ? { gridColumn: `${i + 1} / span 2` } : undefined}
            >
              <div className="timeline-tags">
                <span className="tag tag-small mono">{item.period}</span>
                {item.status && <span className="tag tag-small tag-outline mono">{item.status}</span>}
              </div>
              <h3>{item.title}</h3>
              <p className="timeline-place">{item.place}</p>
              <p>{item.text}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
