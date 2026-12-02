import { education } from '../data/portfolio';
import SectionTitle from './SectionTitle';

export default function Education() {
  return (
    <section id="formacion" className="section section-alt">
      <div className="container section-split">
        <SectionTitle number="05" title="Formación">
          Mi recorrido académico y formación complementaria.
        </SectionTitle>

        <ol className="timeline">
          {education.map((item) => (
            <li key={item.title} className="timeline-item">
              <span className="tag tag-small mono">{item.period}</span>
              <h3>{item.title}</h3>
              <p>{item.text}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
