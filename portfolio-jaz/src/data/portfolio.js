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

export const links = {
    github: 'https://github.com/jaz-vittar',
    linkedin: 'https://www.linkedin.com/in/jazm%C3%ADn-vittar-b61697453/',
    email: 'jazminvittar0805@gmail.com',
    instagram: 'https://www.instagram.com/jaz_vittar/',
    cv: '/cv-jazmin.pdf', // poné el PDF en la carpeta /public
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
    {
        title: 'Desarrollo',
        items: [
            { name: 'React', logo: reactLogo },
            { name: 'Node.js', logo: nodeLogo },
            { name: 'JavaScript', logo: jsLogo },
            { name: 'HTML', logo: htmlLogo },
            { name: 'CSS', logo: cssLogo },
            { name: 'C#', logo: csharpLogo },
        ],
    },
    {
        title: 'Herramientas',
        items: [
            { name: 'Git', logo: gitLogo },
            { name: 'GitHub', logo: githubLogo },
            { name: 'VS Code', logo: vscodeLogo },
            { name: 'Figma', logo: figmaLogo },
            { name: 'Canva', logo: canvaLogo },
        ],
    },
    {
        title: 'En exploración',
        items: [
            { name: 'Diseño UX/UI', icon: 'layout' },
            { name: 'Diseño Gráfico', icon: 'pen' },
        ],
    },
];

// image: importá la captura o poné la ruta desde /public (ej: '/proyectos/taskflow.png')
export const projects = [
    {
        title: 'TaskFlow',
        kind: 'WEB APP',
        category: 'Desarrollo',
        description: 'Aplicación para organizar tareas de forma simple y visual.',
        tags: ['React', 'Tailwind', 'SQLite'],
        image: null,
        github: '#',
        demo: '#',
    },
    {
        title: 'Galería Creativa',
        kind: 'WEB',
        category: 'Diseño',
        description: 'Proyecto visual donde combino diseño y código.',
        tags: ['React', 'CSS', 'Diseño'],
        image: null,
        github: '#',
        demo: '#',
    },
    {
        title: 'Proyecto 3',
        kind: 'UX/UI',
        category: 'Diseño',
        description: 'Breve descripción: qué problema resuelve y cuál fue tu rol.',
        tags: ['Figma', 'UX/UI'],
        image: null,
        github: '#',
        demo: '#',
    },
    {
        title: 'Proyecto 4',
        kind: 'API',
        category: 'Desarrollo',
        description: 'Breve descripción: qué problema resuelve y cuál fue tu rol.',
        tags: ['Node.js', 'JavaScript'],
        image: null,
        github: '#',
        demo: '#',
    },
];

export const education = [
    {
        period: '2024 — Actualidad',
        title: 'Universidad Tecnológica de Tucumán',
        text: 'Estudiante de Ingeniería en Sistemas de Información.',
    },
    {
        period: '2024 — 2025',
        title: 'Cursos y capacitaciones',
        text: 'React, Diseño UX/UI, Diseño Gráfico.',
    },
];