import { Fragment } from 'react';
import { skillGroups, softSkills, languages, skillLogos, skillIcons } from '../data/portfolio';
import SectionTitle from './SectionTitle';
import Icon from './Icon';
import '../styles/sections/skills.css';

export default function Skills() {
  return (
    <section id="habilidades" className="section section-alt">
      <div className="container skills">
        <SectionTitle number="03" title="Mis herramientas">
          Tecnologías y herramientas con las que trabajo.
        </SectionTitle>

        <div className="skills-grid">
          {skillGroups.map((group, i) => (
            <div key={group.title} className={`skill-group ${group.upcoming ? 'is-upcoming' : ''}`}>
              <span className="skill-label mono">
                {String(i + 1).padStart(2, '0')} / {group.title.toUpperCase()}
              </span>
              {group.note && <p className="skill-note">{group.note}</p>}
              <ul className="tag-list">
                {group.items.map((item) => {
                  const logo = skillLogos[item];
                  const icon = skillIcons[item];
                  return (
                    <li key={item} className={`tag mono${logo || icon ? ' tag-logo' : ''}`}>
                      {logo && <img src={logo} alt="" width="18" height="18" />}
                      {!logo && icon && <Icon name={icon} size={18} />}
                      {item}
                    </li>
                  );
                })}
              </ul>
            </div>
          ))}
        </div>

        <div className="skills-extra">
          <div>
            <h3>Habilidades blandas</h3>
            <ul className="tag-list">
              {softSkills.map((s) => (
                <Fragment key={s}>
                  {/* Salto de línea: este ítem arranca la fila de abajo */}
                  {s === 'Resolución de problemas' && <li className="tag-break" aria-hidden="true" />}
                  <li className="tag tag-outline">{s}</li>
                </Fragment>
              ))}
            </ul>
          </div>
          <div>
            <h3>Idiomas</h3>
            <ul className="tag-list">
              {languages.map((l) => <li key={l} className="tag tag-outline">{l}</li>)}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}