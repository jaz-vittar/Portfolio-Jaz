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

export const links = {
    github: 'https://github.com/jaz-vittar',
    linkedin: 'https://www.linkedin.com/in/jazm%C3%ADn-vittar-b61697453/',
    email: 'jazminvittar0805@gmail.com',
    instagram: 'https://www.instagram.com/jaz_vittar/',
    cv: '/CV-Jazmin-Vittar.pdf',
};

export const navItems = [
    { id: 'inicio', label: 'Inicio' },
    { id: 'sobre', label: 'Sobre mí' },
    { id: 'habilidades', label: 'Habilidades' },
    { id: 'proyectos', label: 'Proyectos' },
    { id: 'formacion', label: 'Formación' },
    { id: 'contacto', label: 'Contacto' },
];

export const aboutCards = [
    { icon: 'laptop', title: 'Creatividad', text: 'Ideas que inspiran.' },
    { icon: 'heart', title: 'Aprendizaje', text: 'Siempre en proceso.' },
    { icon: 'star', title: 'Desarrollo', text: 'Construyo soluciones.' },
];

export const skillGroups = [
    { title: 'Frontend', items: ['HTML', 'CSS', 'JavaScript', 'React'] },
    { title: 'Backend', items: ['Node.js', 'Express.js'] },
    { title: 'Bases de datos', items: ['MySQL Workbench', 'MongoDB'] },
    { title: 'Herramientas', items: ['Git', 'GitHub', 'VS Code', 'Canva'] },
    {
        title: 'En exploración',
        note: 'Lo que voy a estudiar en 2027 en la Lic. en Diseño Gráfico.',
        upcoming: true,
        items: ['Tipografía', 'Morfología', 'Comunicación visual', 'Medios digitales', 'Proyectual', 'Historia del arte y diseño'],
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

// Ítems sin logo de marca: usan un ícono de Icon.jsx
export const skillIcons = {
    'Tipografía': 'type',
    'Morfología': 'shapes',
    'Comunicación visual': 'eye',
    'Medios digitales': 'laptop',
    'Proyectual': 'compass',
    'Historia del arte y diseño': 'landmark',
};

export const softSkills = ['Comunicación', 'Trabajo en equipo', 'Organización', 'Aprendizaje rápido', 'Resolución de problemas', 'Manejo del estrés'];

export const languages = ['Español · nativo', 'Inglés · intermedio'];

export const projects = [
    {
        title: 'Gestión de stock: Giorgini Panetteria',
        kind: 'SISTEMA DE GESTIÓN',
        category: 'Desarrollo',
        description: 'Aplicación web responsive que desarrollé junto a una compañera para el depósito de una panadería real, en reemplazo del registro en papel. Controla el stock por lote con salida automática por FEFO, permite la carga masiva desde Excel o CSV, emite alertas de stock bajo y de vencimientos, y genera reportes en PDF y Excel.',
        tags: ['MySQL', 'JavaScript', 'HTML', 'CSS'],
        image: '/giorgini.png', // archivos de /public se usan con "/" al principio
    },
    {
        title: 'Listengram',
        kind: 'RED SOCIAL',
        category: 'Desarrollo',
        description: 'Red social para amantes de la música que desarrollé en equipo durante el curso de Rolling Code. Permite puntuar canciones y álbumes, escribir reseñas, crear playlists, descubrir artistas y conectar con personas de gustos musicales similares.',
        tags: ['HTML', 'CSS', 'Bootstrap'],
        // "Mi parte": aparece en la tarjeta solo si el proyecto lo tiene
        myRole: [
            'Propuse y desarrollé la idea.',
            'Aporté ideas para el diseño del mockup.',
            'Desarrollé completas las páginas de perfil de usuario, configuración y error 404.',
        ],
        image: '/listengram.png',
        demo: '#',
    },
];

export const education = [
    {
        period: '2024 — Dic. 2026',
        status: 'En curso',
        title: 'Tecnicatura Universitaria en Programación',
        place: 'UTN — Facultad Regional Tucumán',
        text: 'Fundamentos de programación, bases de datos y desarrollo de software.',
    },
    {
        period: '2026 — Ene. 2027',
        status: 'En curso',
        title: 'Curso Fullstack',
        place: 'RollingCode School',
        text: 'Desarrollo web con HTML, CSS, JavaScript, React, Node.js, Express y bases de datos.',
    },
    {
        period: '2027',
        status: 'Próximamente',
        upcoming: true,
        title: 'Licenciatura en Diseño Gráfico',
        place: 'UNSTA — Universidad del Norte Santo Tomás de Aquino',
        text: 'Para sumar diseño, tipografía y comunicación visual a lo que ya hago con código.',
    },
];