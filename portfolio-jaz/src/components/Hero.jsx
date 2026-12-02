import Icon, { Sparkle } from './Icon';
import foto from '../assets/jazmin.jpeg';
import '../styles/sections/hero.css';

export default function Hero() {
  return (
    <section id="inicio" className="container hero">
      <div className="hero-text">
        <span className="pill mono">DESARROLLO · DISEÑO · CREATIVIDAD</span>
        <h1>
          Hola, soy
          <br />
          <em>Jazmín Vittar.</em>
        </h1>
        <p className="hero-lead">Creo, desarrollo y transformo ideas a través de la tecnología.</p>
        <p className="hero-intro">
          Soy desarrolladora Full Stack en formación. Me gusta crear proyectos que combinen
          funcionalidad y una identidad visual cuidada.
        </p>
                <p className="hero-status mono">
          <span className="dot" /> Buscando mi primera experiencia IT · Yerba Buena, Tucumán
        </p>
        <div className="hero-actions">
          <a href="#proyectos" className="btn btn-primary">
            Ver proyectos <Icon name="arrowUpRight" size={16} strokeWidth={2} />
          </a>
          <a href="#sobre" className="btn btn-outline">Conoceme</a>
        </div>
      </div>
      <div className="hero-visual">
        <div className="blob blob-1" />
        <div className="blob blob-2" />
        <div className="blob blob-3" />
        <div className="hero-photo">
          {foto ? (
            <img src={foto} alt="Jazmín sonriendo" />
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
