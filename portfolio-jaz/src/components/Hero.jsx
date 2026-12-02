import Icon, { Sparkle } from './Icon';
import foto from '../assets/jazmin.jpeg';
import useLang from '../i18n/useLang';
import '../styles/sections/hero.css';

export default function Hero() {
  const { t } = useLang();

  return (
    <section id="inicio" className="container hero">
      <div className="hero-text">
        <span className="pill mono">
          {t('DESARROLLO · DISEÑO · CREATIVIDAD', 'DEVELOPMENT · DESIGN · CREATIVITY')}
        </span>
        <h1>
          {t('Hola, soy', "Hi, I'm")}
          <br />
          <em>Jazmín Vittar</em>
        </h1>
        <p className="hero-lead">
          {t(
            'Creo, desarrollo y transformo ideas a través de la tecnología.',
            'I create, develop and transform ideas through technology.'
          )}
        </p>
        <p className="hero-intro">
          {t(
            'Soy desarrolladora Full Stack en formación. Me gusta crear proyectos que combinen funcionalidad y una identidad visual cuidada.',
            "I'm a Full Stack developer in training. I love building projects that combine functionality with a thoughtful visual identity."
          )}
        </p>
        <div className="hero-actions">
          <a href="#proyectos" className="btn btn-primary">
            {t('Ver proyectos', 'View projects')} <Icon name="arrowUpRight" size={16} strokeWidth={2} />
          </a>
          <a href="#sobre" className="btn btn-outline">{t('Conoceme', 'About me')}</a>
        </div>
      </div>
      <div className="hero-visual">
        <div className="blob blob-1" />
        <div className="blob blob-2" />
        <div className="blob blob-3" />
        <div className="hero-photo">
          {foto ? (
            <img src={foto} alt={t('Jazmín sonriendo', 'Jazmín smiling')} />
          ) : (
            <div className="hero-photo-placeholder">
              <Icon name="user" size={44} strokeWidth={1.4} />
              <span className="mono">[TU FOTO · recorte sin fondo]</span>
            </div>
          )}
        </div>
        <Sparkle size={54} className="sparkle sparkle-big" />
        <Sparkle size={22} color="var(--rosa-viejo)" className="sparkle sparkle-small" />
      </div>
    </section>
  );
}
