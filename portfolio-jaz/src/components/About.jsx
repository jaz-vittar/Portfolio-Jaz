import { aboutCards } from '../data/portfolio';
import SectionTitle from './SectionTitle';
import Icon from './Icon';
import useLang from '../i18n/useLang';
import '../styles/sections/about.css';

export default function About() {
  const { t, tr } = useLang();

  return (
    <section id="sobre" className="section">
      <div className="container section-stack">
        <div className="about-text">
          <SectionTitle number="02" title={t('Sobre mí', 'About me')} />
          <div className="about-body">
            <p>
              {t(
                'Me interesa la tecnología por lo que permite hacer: transformar ideas en proyectos reales. Disfruto aprender, experimentar y descubrir nuevas formas de crear soluciones digitales.',
                "I'm drawn to technology for what it makes possible: turning ideas into real projects. I enjoy learning, experimenting and discovering new ways to build digital solutions."
              )}
            </p>
            <p>
              {t(
                'Hoy me estoy formando en desarrollo de software en la UTN y en RollingCode, donde trabajo tanto en frontend como en backend. A través de proyectos académicos y en equipo, llevo a la práctica lo que voy aprendiendo.',
                "I'm currently studying software development at UTN and RollingCode, where I work on both frontend and backend. Through academic and team projects, I put what I learn into practice."
              )}
            </p>
            <p>
              {t(
                'También me apasiona el diseño: los detalles, las composiciones y cómo la estética influye en la experiencia de una persona. Creo que una buena solución digital no solo tiene que funcionar, también tiene que comunicar. Por eso, en 2027 voy a sumar la Licenciatura en Diseño Gráfico, para seguir encontrando mi propia manera de combinar tecnología y creatividad.',
                "I'm also passionate about design: the details, the compositions and how aesthetics shape a person's experience. I believe a good digital solution doesn't just have to work — it also has to communicate. That's why in 2027 I'll begin a Bachelor's degree in Graphic Design, to keep finding my own way of combining technology and creativity."
              )}
            </p>
          </div>
        </div>

        <div className="about-cards">
          {aboutCards.map((card) => (
            <div key={card.icon} className="card about-card">
              <Icon name={card.icon} size={40} strokeWidth={1.3} />
              <h3>{tr(card.title)}</h3>
              <p>{tr(card.text)}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
