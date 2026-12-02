import { Sparkle } from './Icon';
import '../styles/sections/footer.css';

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container footer-inner">
        <span className="logo logo-light">JAZMÍN<span className="logo-star"><Sparkle color="currentColor" /></span></span>
        <em className="footer-quote">Technology meets creativity ♡</em>
        <span className="mono footer-copy">© {new Date().getFullYear()} · Hecho con código y creatividad</span>
      </div>
    </footer>
  );
}
