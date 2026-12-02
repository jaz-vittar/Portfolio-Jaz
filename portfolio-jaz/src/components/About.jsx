import { aboutCards } from '../data/portfolio';
import SectionTitle from './SectionTitle';
import Icon from './Icon';
import '../styles/sections/about.css';

export default function About() {
  return (
    <section id="sobre" className="section">
      <div className="container section-stack">
        <div className="about-text">
          <SectionTitle number="02" title="Sobre mí" />
          <div className="about-body">
            <p>
              Me interesa la tecnología por lo que permite hacer: transformar ideas en proyectos reales.
              Disfruto aprender, experimentar y descubrir nuevas formas de crear soluciones digitales.
            </p>
            <p>
              Hoy me estoy formando en desarrollo de software en la UTN y en RollingCode, donde trabajo
              tanto en frontend como en backend. A través de proyectos académicos y en equipo, llevo a la
              práctica lo que voy aprendiendo.
            </p>
            <p>
              También me apasiona el diseño: los detalles, las composiciones y cómo la estética influye en
              la experiencia de una persona. Creo que una buena solución digital no solo tiene que
              funcionar, también tiene que comunicar. Por eso, en 2027 voy a sumar la Licenciatura en
              Diseño Gráfico, para seguir encontrando mi propia manera de combinar tecnología y creatividad.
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
    </section >
  );
}
