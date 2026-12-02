import { education } from '../data/portfolio';
import SectionTitle from './SectionTitle';
import useLang from '../i18n/useLang';
import '../styles/sections/education.css';

// (en pantallas chicas siempre se ve vertical)
const LAYOUT = 'vertical';

export default function Education() {
  const horizontal = LAYOUT === 'horizontal';
  const { t, tr } = useLang();

  return (
    <section id="formacion" className="section section-alt">
      <div className={`container ${horizontal ? 'section-stack' : 'section-split'}`}>
        <SectionTitle number="05" title={t('Formación', 'Education')}>
          {t('Mi recorrido académico y formación complementaria.', 'My academic path and complementary training.')}
        </SectionTitle>

        <ol
          className={`timeline ${horizontal ? 'timeline-horizontal' : ''}`}
          style={horizontal ? { '--cols': education.length + 1 } : undefined}
        >
          {education.map((item, i) => (
            <li
              key={tr(item.place)}
              className={`timeline-item ${item.upcoming ? 'is-upcoming' : ''} ${i % 2 === 0 ? 'is-top' : 'is-bottom'}`}
              // Cada tarjeta ocupa 2 columnas y se pisa a medias con la siguiente: arriba, abajo, arriba…
              style={horizontal ? { gridColumn: `${i + 1} / span 2` } : undefined}
            >
              <div className="timeline-tags">
                <span className="tag tag-small mono">{tr(item.period)}</span>
                {item.status && <span className="tag tag-small tag-outline mono">{tr(item.status)}</span>}
              </div>
              <h3>{tr(item.title)}</h3>
              <p className="timeline-place">{tr(item.place)}</p>
              <p>{tr(item.text)}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
