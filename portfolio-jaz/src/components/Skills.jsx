import { skillGroups } from '../data/portfolio';
import SectionTitle from './SectionTitle';
import Icon from './Icon';

export default function Skills() {
  return (
    <section id="habilidades" className="section section-alt">
      <div className="container section-split">
        <SectionTitle number="03" title="Habilidades">
          Tecnologías y herramientas con las que trabajo.
        </SectionTitle>

        <div className="skills-grid">
          {skillGroups.map((group) => (
            <div key={group.title} className="skill-group">
              <h3>{group.title}</h3>
              <ul className="tag-list">
                {group.items.map((item) => (
                  // Cada ítem es { name, logo } (imagen) o { name, icon } (ícono de Icon.jsx)
                  <li key={item.name} className="tag mono tag-logo">
                    {item.logo && <img src={item.logo} alt="" width="18" height="18" />}
                    {item.icon && <Icon name={item.icon} size={18} />}
                    {item.name}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
