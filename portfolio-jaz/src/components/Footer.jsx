import { Sparkle } from './Icon';
import useLang from '../i18n/useLang';
import '../styles/sections/footer.css';

export default function Footer() {
  const { t } = useLang();

  return (
    <footer className="footer">
      <div className="container footer-inner">
        <span className="logo logo-light">JAZMÍN<span className="logo-star"><Sparkle color="currentColor" /></span></span>
        <em className="footer-quote">Technology meets creativity ♡</em>
        <span className="mono footer-copy">
          © {new Date().getFullYear()} · {t('Hecho con código y creatividad', 'Made with code and creativity')}
        </span>
      </div>
    </footer>
  );
}
