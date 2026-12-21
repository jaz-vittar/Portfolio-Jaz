# Jazmín Vittar · Portfolio

Portfolio personal de **Jazmín Vittar**, desarrolladora Full Stack en formación con interés en el diseño.
Reúne mis proyectos, las tecnologías con las que trabajo, mi formación y las formas de contactarme.

🔗 **Ver el sitio:** [jazmin-vittar-portfolio.netlify.app](https://jazmin-vittar-portfolio.netlify.app/)

---

## ✦ Qué tiene

- **Español / inglés:** un botón cambia todo el sitio de idioma al instante. Recuerda la elección de cada visitante y la primera vez usa el idioma del navegador.
- **CV descargable** en el idioma en el que se está viendo la página.
- **Proyectos con filtros** (Desarrollo / Diseño), capturas, tecnologías, links a las demos y un apartado **"Mi parte"** que detalla qué hice en cada trabajo en equipo.
- **Formulario de contacto** que envía los mensajes directo a mi correo, con protección anti-spam.
- **Contacto rápido** por WhatsApp, LinkedIn, GitHub e Instagram.
- **Diseño propio** con paleta y tipografías elegidas a mano, adaptado a celular, tablet y escritorio.
- **Accesible:** textos alternativos, navegación por teclado y respeto por la preferencia de reducir animaciones.

## ✦ Proyectos destacados

| Proyecto | Qué es | Tecnologías |
|---|---|---|
| **Giorgini Panetteria** | Sistema de gestión de stock para una panadería real | JavaScript · Node.js · Express · MySQL |
| **Hibia** | Tienda online de ropa de mujer, con identidad de marca propia · [demo](https://tienda-de-ropa-hibia.vercel.app/) | React · Vite · Node.js · Express · PostgreSQL |
| **de turno** | Farmacias de turno en Tucumán, con mapa e instalable como app | React · Vite · React Router · Leaflet |
| **Listengram** | Red social para amantes de la música · [demo](https://demo-listengram.netlify.app/) | HTML · CSS · JavaScript · Bootstrap |

## ✦ Tecnologías del portfolio

- [React 19](https://react.dev/) con React Compiler
- [Vite](https://vite.dev/)
- CSS propio, sin frameworks (un archivo general + uno por sección)
- [FormSubmit](https://formsubmit.co/) para el formulario de contacto
- Publicado en [Netlify](https://www.netlify.com/)

## ✦ Cómo correrlo en tu compu

Necesitás [Node.js](https://nodejs.org/) instalado.

```bash
cd portfolio-jaz
npm install
npm run dev
```

Se abre en `http://localhost:5173`. Para generar la versión final: `npm run build`.

## ✦ Estructura

```
portfolio-jaz/
├── public/                  # Archivos que se publican tal cual: capturas, CV, favicon
├── capturas-originales/     # Capturas en alta calidad + script para optimizarlas (no se publica)
├── cv-fuente/               # Fuente del CV en inglés + script que genera el PDF (no se publica)
└── src/
    ├── data/portfolio.js    # ⭐ Todo el contenido: proyectos, habilidades, formación y links
    ├── components/          # Una sección del sitio por archivo (Hero, Projects, Contact…)
    ├── i18n/                # Cambio de idioma español / inglés
    └── styles/
        ├── global.css       # Colores, tipografías y estilos compartidos
        └── sections/        # Un CSS por sección
```

## ✦ Cómo actualizar el contenido

Casi todo se cambia desde **`src/data/portfolio.js`**, sin tocar los componentes.

- Los textos que cambian con el idioma se escriben así: `{ es: 'Hola', en: 'Hi' }`.
- Los que son iguales en los dos idiomas (nombres de tecnologías, links) van como texto simple.

**Para sumar un proyecto:**
1. Guardá la captura en `capturas-originales/` y ejecutá `optimizar.ps1`: crea una versión liviana en `public/`.
2. Agregá el proyecto a la lista `projects` en `portfolio.js` con `image: '/nombre.jpg'`.
3. Los campos `myRole` (Mi parte), `demo` y `demoNote` son opcionales: si no están, no se muestran.

**Para actualizar el CV en inglés:** editá `cv-fuente/cv-en.html` y ejecutá `cv-fuente/generar-pdf.ps1`.

## ✦ Contacto

- **LinkedIn:** [linkedin.com/in/jazmin-vittar](https://www.linkedin.com/in/jazmin-vittar)
- **GitHub:** [github.com/jaz-vittar](https://github.com/jaz-vittar)
- **Email:** jazminvittar0805@gmail.com

---

Hecho con código y creatividad ♡ · Licencia [MIT](LICENSE)
