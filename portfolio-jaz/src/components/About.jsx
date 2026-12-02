import { aboutCards } from '../data/portfolio';
import SectionTitle from './SectionTitle';
import Icon from './Icon';

export default function About() {
  return (
    <section id="sobre" className="section">
      <div className="container section-split">
        <div className="about-text">
          <SectionTitle number="02" title="Sobre mí" />
          <div className="about-body">
            <p>
              Me interesa el mundo de la tecnología y el diseño. Disfruto aprender, crear y
              encontrar la manera de combinar funcionalidad con estética.
            </p>
            <p>
              Soy una persona curiosa, creativa y en constante evolución, siempre buscando
              nuevos desafíos.
            </p>
            <a href="#contacto" className="link">Conocer más →</a>
          </div>
        </div>

        <div className="about-cards">
          {aboutCards.map((card) => (
            <div key={card.title} className="card about-card">
              <Icon name={card.icon} size={40} strokeWidth={1.3} />
              <h3>{card.title}</h3>
              <p>{card.text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
