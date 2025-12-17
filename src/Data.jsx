import { Code2, Database, Layout, Server, Terminal } from "lucide-react";

export const PROFILE = {
    name: "Luciano Emanuel Lagoria Villagrán",
    role: "Desarrollador Fullstack",
    tagline: "Especialista en Python (FastAPI) y React modernizando la web.",
    contact: {
        email: "lagorialuciano@gmail.com",
        // Teléfono eliminado por privacidad
        github: "https://github.com/Dybalux",
        linkedin: "www.linkedin.com/in/luciano-lagoria",
    },
    summary: "Estudiante avanzado de Ingeniería en Sistemas (UTN). Experiencia construyendo aplicaciones completas con React en frontend y FastAPI/Supabase en backend. Enfoque en buenas prácticas, despliegue en nube (Railway/Vercel) y bases de datos (SQL/NoSQL).",
};

export const SKILLS = [
    { category: "Backend", items: ["Python", "FastAPI", "Supabase", "MongoDB Atlas", "JWT"], icon: <Server size={20} /> },
    { category: "Frontend", items: ["React", "Vite", "Bun", "JavaScript", "HTML/CSS"], icon: <Layout size={20} /> },
    { category: "Cloud & DevOps", items: ["Railway", "Vercel", "Docker", "Linux", "Git"], icon: <Terminal size={20} /> },
];

export const PROJECTS = [
    {
        title: "EscabiApi",
        subtitle: "Sistema de Venta de Bebidas",
        description: "Plataforma fullstack. API RESTful robusta en Python gestionando inventario y usuarios, conectada a un frontend reactivo.",
        tags: ["FastAPI", "MongoDB", "Redis", "React", "Railway"],
        links: [
            { label: "Repo Backend", url: "https://github.com/Dybalux/webmarket" },
            { label: "Repo Frontend", url: "https://github.com/Dybalux/escabi-frontend" },
        ],
    },
    {
        title: "Sistema de Gestión de Eventos",
        subtitle: "Administración Integral",
        description: "Solución para gestión de reservas, presupuestos y saldos. Arquitectura serverless utilizando Supabase como backend as a service.",
        tags: ["React", "Supabase", "Gestión"],
        links: [
            { label: "Ver Demo", url: "https://dybalux.github.io/servicios" },
            { label: "Ver Código", url: "https://github.com/Dybalux/servicios" },
        ],
    },
];

export const EXPERIENCE = [
    {
        role: "Servicio Técnico Informático (Freelance)",
        period: "2017 - Actualidad",
        description: "Soporte técnico, diagnóstico de hardware/software y resolución de problemas críticos para clientes particulares.",
    },
];

export const EDUCATION = [
    {
        degree: "Ingeniería en Sistemas de Información",
        institution: "UTN - Universidad Tecnológica Nacional",
        status: "En curso (Avanzado)",
        details: "Cursos destacados: Backend Development, Gestión de Proyectos, Android.",
    },
];