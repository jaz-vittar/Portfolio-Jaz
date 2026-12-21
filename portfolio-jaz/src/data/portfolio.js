import reactLogo from '../assets/logos/react.svg';
import nodeLogo from '../assets/logos/nodejs.svg';
import jsLogo from '../assets/logos/javascript.svg';
import htmlLogo from '../assets/logos/html5.svg';
import cssLogo from '../assets/logos/css3.svg';
import csharpLogo from '../assets/logos/csharp.svg';
import gitLogo from '../assets/logos/git.svg';
import githubLogo from '../assets/logos/github.svg';
import vscodeLogo from '../assets/logos/vscode.svg';
import figmaLogo from '../assets/logos/figma.svg';
import canvaLogo from '../assets/logos/canva.svg';
import expressLogo from '../assets/logos/express.svg';
import mysqlLogo from '../assets/logos/mysql.svg';
import mongodbLogo from '../assets/logos/mongodb.svg';

/*
  TRADUCCIONES
  Los textos que cambian con el botón ES / EN se escriben así:
    { es: 'Texto en español', en: 'Text in English' }
  Los que son iguales en los dos idiomas (nombres de tecnologías, links) quedan como texto simple.
*/

export const links = {
    github: 'https://github.com/jaz-vittar',
    linkedin: 'https://www.linkedin.com/in/jazmin-vittar', // los links externos siempre con https://
    email: 'jazminvittar0805@gmail.com', // a este mail llegan los mensajes del formulario
    whatsapp: '5493815959009',
    instagram: 'https://www.instagram.com/jaz_vittar/',
    // El botón "Descargar CV" baja el del idioma en el que esté la página
    cv: { es: '/CV-Jazmin-Vittar.pdf', en: '/CV-Jazmin-Vittar-EN.pdf' },
};

export const navItems = [
    { id: 'inicio', label: { es: 'Inicio', en: 'Home' } },
    { id: 'sobre', label: { es: 'Sobre mí', en: 'About me' } },
    { id: 'habilidades', label: { es: 'Habilidades', en: 'Skills' } },
    { id: 'proyectos', label: { es: 'Proyectos', en: 'Projects' } },
    { id: 'formacion', label: { es: 'Formación', en: 'Education' } },
    { id: 'contacto', label: { es: 'Contacto', en: 'Contact' } },
];

export const aboutCards = [
    {
        icon: 'laptop',
        title: { es: 'Creatividad', en: 'Creativity' },
        text: { es: 'Ideas que inspiran.', en: 'Ideas that inspire.' },
    },
    {
        icon: 'heart',
        title: { es: 'Aprendizaje', en: 'Learning' },
        text: { es: 'Siempre en proceso.', en: 'Always in progress.' },
    },
    {
        icon: 'star',
        title: { es: 'Desarrollo', en: 'Development' },
        text: { es: 'Construyo soluciones.', en: 'I build solutions.' },
    },
];

export const skillGroups = [
    { title: 'Frontend', items: ['HTML', 'CSS', 'JavaScript', 'React'] },
    { title: 'Backend', items: ['Node.js', 'Express.js'] },
    { title: { es: 'Bases de datos', en: 'Databases' }, items: ['MySQL Workbench', 'MongoDB'] },
    { title: { es: 'Herramientas', en: 'Tools' }, items: ['Git', 'GitHub', 'VS Code', 'Canva'] },
    {
        title: { es: 'Próximo capítulo', en: 'Next chapter' },
        note: {
            es: 'Esto recién empieza: en 2027, el código se encuentra con el diseño gráfico.',
            en: 'This is just the beginning: in 2027, code meets graphic design.',
        },
        upcoming: true,
        items: [
            { es: 'Maquetación', en: 'Layout design' },
            { es: 'Tipografía', en: 'Typography' },
            { es: 'Historia del diseño', en: 'Design history' },
            { es: 'Branding', en: 'Branding' },
        ],
    },
];

// Logo de cada herramienta, según el nombre que usás en skillGroups.
// Para sumar una nueva: poné el .svg en src/assets/logos, importalo arriba y agregalo acá.
export const skillLogos = {
    'HTML': htmlLogo,
    'CSS': cssLogo,
    'JavaScript': jsLogo,
    'React': reactLogo,
    'Node.js': nodeLogo,
    'Express.js': expressLogo,
    'MySQL Workbench': mysqlLogo,
    'MongoDB': mongodbLogo,
    'C#': csharpLogo,
    'Git': gitLogo,
    'GitHub': githubLogo,
    'VS Code': vscodeLogo,
    'Figma': figmaLogo,
    'Canva': canvaLogo,
};

// Ítems sin logo de marca: usan un ícono de Icon.jsx (se buscan por el nombre en español)
export const skillIcons = {
    'Maquetación': 'layout',
    'Tipografía': 'type',
    'Historia del diseño': 'landmark',
    'Branding': 'brand',
};

export const softSkills = [
    { es: 'Comunicación', en: 'Communication' },
    { es: 'Trabajo en equipo', en: 'Teamwork' },
    { es: 'Organización', en: 'Organization' },
    { es: 'Aprendizaje rápido', en: 'Fast learner' },
    { es: 'Resolución de problemas', en: 'Problem solving' },
    { es: 'Manejo del estrés', en: 'Stress management' },
];

export const languages = [
    { es: 'Español · nativo', en: 'Spanish · native' },
    { es: 'Inglés · intermedio', en: 'English · intermediate' },
];

export const projects = [
    {
        title: {
            es: 'Gestión de stock: Giorgini Panetteria',
            en: 'Stock management: Giorgini Panetteria',
        },
        kind: { es: 'SISTEMA DE GESTIÓN', en: 'MANAGEMENT SYSTEM' },
        category: 'Desarrollo', // 'Desarrollo' o 'Diseño' (lo usan los filtros)
        description: {
            es: 'Sistema de stock a medida para el depósito de una panadería real, que desarrollé junto a mi compañera de carrera María José Andrada para reemplazar el registro en papel. Controla el stock por lote con vencimientos y salida automática por FEFO, registra entradas y salidas, permite actualizar el stock de forma masiva subiendo un Excel o CSV, gestiona proveedores, avisa cuando un producto tiene stock bajo o está por vencer y genera reportes en PDF y Excel. Tiene dos perfiles: el administrador ve todo el sistema y el operario solo registra movimientos.',
            en: "A custom stock system for the warehouse of a real bakery, which I built with my classmate María José Andrada to replace their paper records. It tracks stock by batch with expiration dates and automatic FEFO dispatch, logs stock in and out, supports bulk stock updates by uploading an Excel or CSV file, manages suppliers, alerts when a product is running low or about to expire, and generates PDF and Excel reports. It has two roles: the admin sees the whole system, and the operator only logs movements.",
        },
        tags: ['JavaScript', 'HTML', 'CSS', 'Node.js', 'Express', 'MySQL'],
        myRole: [
            {
                es: 'Desarrollé todo el front: el login y las pantallas de inicio con gráfico, materia prima, movimientos, proveedores, reportes y alertas, conectadas a la API que hizo mi compañera.',
                en: 'I developed the entire frontend: the login and the dashboard (with a chart), raw materials, movements, suppliers, reports and alerts screens, connected to the API my teammate built.',
            },
            {
                es: 'Lo adapté para usarlo desde el celular en el depósito: las tablas pasan a tarjetas y los formularios y ventanas se acomodan a la pantalla.',
                en: 'I made it work on phones for use in the warehouse: tables turn into cards, and forms and dialogs adapt to the screen.',
            },
            {
                es: 'Agregué rutas protegidas por rol, con avisos de "sin acceso" y "sesión vencida", una página 404 propia y el bloqueo de esas acciones también en el backend.',
                en: 'I added role-based protected routes with "no access" and "session expired" notices, a custom 404 page, and the same restrictions enforced on the backend.',
            },
            {
                es: 'Publiqué el sistema: el front en Netlify y la API con la base MySQL en Railway.',
                en: 'I deployed the system: the frontend on Netlify and the API with its MySQL database on Railway.',
            },
        ],
        image: '/giorgini.jpg', // archivos de /public se usan con "/" al principio
    },
    {
        title: 'Hibia',
        kind: { es: 'TIENDA ONLINE', en: 'ONLINE STORE' },
        category: 'Desarrollo',
        description: {
            es: 'Tienda online de ropa de mujer que desarrollé junto a María José Andrada. Se puede recorrer el catálogo por categorías y filtrarlo por talle y color, guardar favoritos y comprar con cupones y envío. Tiene cuentas de cliente con historial de pedidos y un panel de administración para gestionar productos, pedidos y categorías.',
            en: "An online women's clothing store I built with María José Andrada. Shoppers can browse the catalog by category, filter by size and color, save favorites and check out with coupons and shipping. It includes customer accounts with order history and an admin panel to manage products, orders and categories.",
        },
        tags: ['React', 'Vite', 'Bootstrap', 'Node.js', 'Express', 'PostgreSQL'],
        myRole: [
            {
                es: 'Diseñé la identidad visual de la marca (logo, paleta y tipografías) y el mockup de la tienda y del panel.',
                en: "I designed the brand's visual identity (logo, color palette and typefaces) and the mockups for the store and the admin panel.",
            },
            {
                es: 'Desarrollé el front de la tienda y del panel de administración.',
                en: 'I developed the frontend of the store and the admin panel.',
            },
            {
                es: 'Armé el catálogo, la bolsa, los favoritos, Mi cuenta y las páginas del panel, adaptadas a celular y escritorio.',
                en: 'I built the catalog, shopping bag, favorites, My account and the admin pages, responsive for mobile and desktop.',
            },
            {
                es: 'Conecté las pantallas a la API que hizo mi compañera y publiqué el sitio en Vercel.',
                en: 'I connected the screens to the API my teammate built and deployed the site on Vercel.',
            },
        ],
        image: '/hibia.jpg',
        demo: 'https://tienda-de-ropa-hibia.vercel.app/',
        demoNote: {
            es: 'Podés crearte una cuenta con cualquier correo y hacer una compra de prueba. No se cobra nada.',
            en: "You can sign up with any email and place a test order. You won't be charged.",
        },
    },
    {
        title: {
            es: 'de turno: Farmacias de turno en Tucumán',
            en: 'de turno: On-duty pharmacies in Tucumán',
        },
        kind: { es: 'SITIO WEB', en: 'WEBSITE' },
        category: 'Desarrollo',
        description: {
            es: 'Sitio para encontrar la farmacia de turno más cercana en San Miguel de Tucumán, Yerba Buena, Tafí Viejo y Banda del Río Salí. Muestra cuáles están abiertas ahora y las ordena por distancia. Tiene un mapa, un calendario de las próximas dos semanas con los feriados marcados y una consulta de medicamentos en prueba piloto. Se puede instalar como app en el celular y abre aunque no haya señal. Incluye un panel para que el equipo cargue turnos y farmacias, importe el cronograma oficial en PDF y administre quién tiene acceso.',
            en: 'A site to find the nearest on-duty pharmacy in San Miguel de Tucumán, Yerba Buena, Tafí Viejo and Banda del Río Salí. It shows which ones are open right now and sorts them by distance. It has a map, a two-week calendar with holidays marked, and a medicine lookup in pilot testing. It can be installed as an app on your phone and opens even without signal. It includes a panel where the team loads shifts and pharmacies, imports the official PDF schedule and manages who has access.',
        },
        tags: ['React', 'Vite', 'React Router', 'Leaflet', 'Google Maps', 'CSS'],
        myRole: [
            {
                es: 'Desarrollé todo el front a partir del mockup: el sitio público, con su vista de celular con pestañas, y el panel de administración con el ingreso y la recuperación de contraseña.',
                en: 'I developed the entire frontend from the mockup: the public site, with its tabbed mobile view, and the admin panel with login and password recovery.',
            },
            {
                es: 'Elegí la paleta, las tipografías y el logo, y agrandé los textos para que se lean cómodos en el celular.',
                en: 'I chose the color palette, typefaces and logo, and enlarged the text so it reads comfortably on phones.',
            },
            {
                es: 'Armé el mapa con Leaflet y la opción de Google Maps, la ubicación del usuario, los filtros por zona y el calendario desplazable.',
                en: "I built the map with Leaflet and a Google Maps option, the user's location, the area filters and the scrollable calendar.",
            },
            {
                es: 'Hice que funcione sin señal guardando el sitio y los últimos turnos en el celular, y que se pueda instalar como app.',
                en: 'I made it work offline by storing the site and the latest shifts on the phone, and made it installable as an app.',
            },
            {
                es: 'Revisé la accesibilidad (contraste, navegación con teclado, lectores de pantalla) y que se vea bien de 320 px a pantallas grandes.',
                en: 'I reviewed accessibility (contrast, keyboard navigation, screen readers) and made sure it looks right from 320 px to large screens.',
            },
            {
                es: 'Documenté la API que necesita el front y preparé datos de prueba para que se pueda desarrollar el backend.',
                en: 'I documented the API the frontend needs and prepared test data so the backend can be built.',
            },
        ],
        image: '/farmacia.jpg',
        // demo: 'https://...', // ← falta el link: al agregarlo aparecen "Ver demo" y la nota de abajo
        demoNote: {
            es: 'Usá equipo@ejemplo.com / turnos2026 para entrar al panel. Los datos son de prueba y se reinician al recargar.',
            en: 'Use equipo@ejemplo.com / turnos2026 to log in to the panel. The data is for testing and resets on reload.',
        },
    },
    {
        title: 'Listengram',
        kind: { es: 'RED SOCIAL', en: 'SOCIAL NETWORK' },
        category: 'Desarrollo',
        description: {
            es: 'Red social para amantes de la música que desarrollé en equipo durante el curso de Rolling Code. Permite puntuar canciones y álbumes, escribir reseñas, crear playlists, descubrir artistas y conectar con personas de gustos musicales similares.',
            en: 'A social network for music lovers that I built as part of a team during the Rolling Code course. Users can rate songs and albums, write reviews, create playlists, discover artists and connect with people who share their taste in music.',
        },
        tags: ['HTML', 'CSS', 'JavaScript', 'Bootstrap'],
        // "Mi parte": aparece en la tarjeta solo si el proyecto lo tiene
        myRole: [
            { es: 'Propuse y desarrollé la idea.', en: 'I proposed and developed the idea.' },
            { es: 'Aporté ideas para el diseño del mockup.', en: 'I contributed ideas for the mockup design.' },
            {
                es: 'Desarrollé completas las páginas de perfil de usuario, configuración y error 404.',
                en: 'I fully developed the user profile, settings and 404 error pages.',
            },
        ],
        image: '/listengram.jpg',
        demo: 'https://demo-listengram.netlify.app/',
        // Aclaración que aparece al lado de "Ver demo" (opcional)
        demoNote: {
            es: 'Versión demo, no el proyecto final. No necesitás iniciar sesión: tocás y entrás.',
            en: "Demo version, not the final project. No login needed: just click and you're in.",
        },
    },
];

export const education = [
    {
        period: { es: '2024 — Dic. 2026', en: '2024 — Dec. 2026' },
        status: { es: 'En curso', en: 'In progress' },
        title: {
            es: 'Tecnicatura Universitaria en Programación',
            en: 'University Technical Degree in Programming',
        },
        place: {
            es: 'UTN — Facultad Regional Tucumán',
            en: 'UTN — Facultad Regional Tucumán (National Technological University, Tucumán Regional Faculty)',
        },
        text: {
            es: 'Fundamentos de programación, bases de datos y desarrollo de software.',
            en: 'Programming fundamentals, databases and software development.',
        },
    },
    {
        period: { es: '2026 — Ene. 2027', en: '2026 — Jan. 2027' },
        status: { es: 'En curso', en: 'In progress' },
        title: { es: 'Curso Fullstack', en: 'Full Stack Course' },
        place: 'RollingCode School',
        text: {
            es: 'Desarrollo web con HTML, CSS, JavaScript, React, Node.js, Express y bases de datos.',
            en: 'Web development with HTML, CSS, JavaScript, React, Node.js, Express and databases.',
        },
    },
    {
        period: '2027',
        status: { es: 'Próximamente', en: 'Coming soon' },
        upcoming: true,
        title: { es: 'Licenciatura en Diseño Gráfico', en: "Bachelor's Degree in Graphic Design" },
        place: {
            es: 'UNSTA — Universidad del Norte Santo Tomás de Aquino',
            en: 'UNSTA — Universidad del Norte Santo Tomás de Aquino (Northern University Saint Thomas Aquinas)',
        },
        text: {
            es: 'Para sumar diseño, tipografía y comunicación visual a lo que ya hago con código.',
            en: 'To add design, typography and visual communication to what I already do with code.',
        },
    },
];
