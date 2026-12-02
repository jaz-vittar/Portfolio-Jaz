import { Fragment } from 'react';
import { skillGroups, softSkills, languages, skillLogos, skillIcons } from '../data/portfolio';
import SectionTitle from './SectionTitle';
import Icon from './Icon';
import useLang from '../i18n/useLang';
import '../styles/sections/skills.css';

// Nombre en español de un ítem (sirve para buscar su logo o ícono)
const esName = (item) => (typeof item === 'string' ? item : item.es);

export default function Skills() {
  const { t, tr } = useLang();

  return (
    <section id="habilidades" className="section section-alt">
      <div className="container skills">
        <SectionTitle number="03" title={t('Mis herramientas', 'My toolkit')}>
          {t('Tecnologías y herramientas con las que trabajo.', 'Technologies and tools I work with.')}
        </SectionTitle>

        <div className="skills-grid">
          {skillGroups.map((group, i) => (
            <div key={esName(group.title)} className={`skill-group ${group.upcoming ? 'is-upcoming' : ''}`}>
              <span className="skill-label mono">
                {String(i + 1).padStart(2, '0')} / {tr(group.title).toUpperCase()}
              </span>
              {group.note && <p className="skill-note">{tr(group.note)}</p>}
              <ul className="tag-list">
                {group.items.map((item) => {
                  const key = esName(item);
                  const logo = skillLogos[key];
                  const icon = skillIcons[key];
                  return (
                    <li key={key} className={`tag mono${logo || icon ? ' tag-logo' : ''}`}>
                      {logo && <img src={logo} alt="" width="18" height="18" />}
                      {!logo && icon && <Icon name={icon} size={18} />}
                      {tr(item)}
                    </li>
                  );
                })}
              </ul>
            </div>
          ))}
        </div>

        <div className="skills-extra">
          <div>
            <h3>{t('Habilidades blandas', 'Soft skills')}</h3>
            <ul className="tag-list">
              {softSkills.map((s) => (
                <Fragment key={s.es}>
                  {/* Salto de línea: este ítem arranca la fila de abajo */}
                  {s.es === 'Resolución de problemas' && <li className="tag-break" aria-hidden="true" />}
                  <li className="tag tag-outline">{tr(s)}</li>
                </Fragment>
              ))}
            </ul>
          </div>
          <div>
            <h3>{t('Idiomas', 'Languages')}</h3>
            <ul className="tag-list">
              {languages.map((l) => <li key={l.es} className="tag tag-outline">{tr(l)}</li>)}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
