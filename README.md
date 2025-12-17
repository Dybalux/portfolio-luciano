# 💼 Portfolio - Luciano EmanuelLagoria Villagrán

Portfolio personal desarrollado con React, Vite y Tailwind CSS, presentando mis proyectos y experiencia como Desarrollador Fullstack.

🌐 **[Ver Portfolio en Vivo](https://portfolio-luciano-3b1p9hijl-dybaluxs-projects.vercel.app/)**

![Portfolio Preview](https://img.shields.io/badge/React-19.2.0-61DAFB?style=for-the-badge&logo=react&logoColor=white)
![Vite](https://img.shields.io/badge/Vite-7.2.4-646CFF?style=for-the-badge&logo=vite&logoColor=white)
![TailwindCSS](https://img.shields.io/badge/Tailwind-4.1.18-38B2AC?style=for-the-badge&logo=tailwind-css&logoColor=white)

## 🎨 Diseño

El portfolio está inspirado en el diseño de **Claude AI**, utilizando una paleta de colores cálida y elegante:

- **Fondo**: Negro profundo (#0f0e0b)
- **Superficies**: Gris oscuro cálido (#1a1815)
- **Texto**: Beige claro (#e8e3d8)
- **Acento**: Terracota (#d97757) - Color característico de Claude

### Características del Diseño

✨ **Efectos interactivos suaves** con transiciones fluidas  
🎯 **Jerarquía visual clara** usando el color terracota estratégicamente  
📱 **Diseño responsive** optimizado para todos los dispositivos  
🎨 **Tipografía legible** con espaciado generoso y contraste óptimo  

## 🚀 Tecnologías

- **React 19.2** - Biblioteca de UI
- **Vite 7.2** - Build tool y dev server
- **Tailwind CSS 4.1** - Framework de CSS utility-first
- **Lucide React** - Iconos modernos
- **Bun** - Runtime y package manager

## 📦 Instalación

```bash
# Clonar el repositorio
git clone https://github.com/Dybalux/portfolio-luciano.git

# Entrar al directorio
cd portfolio-luciano

# Instalar dependencias (usando Bun)
bun install

# O con npm
npm install
```

## 🛠️ Desarrollo

```bash
# Iniciar servidor de desarrollo
bun run dev

# O con npm
npm run dev
```

El sitio estará disponible en `http://localhost:5173`

## 🏗️ Build

```bash
# Crear build de producción
bun run build

# O con npm
npm run build

# Preview del build
bun run preview
```

## 📂 Estructura del Proyecto

```
portfolio-luciano/
├── src/
│   ├── App.jsx          # Componente principal
│   ├── Data.jsx         # Datos del portfolio (proyectos, skills, etc.)
│   ├── index.css        # Estilos globales y variables CSS
│   └── main.jsx         # Punto de entrada
├── public/              # Archivos estáticos
├── index.html           # HTML base
└── vite.config.js       # Configuración de Vite
```

## 🎯 Secciones

- **Header**: Presentación personal con enlaces de contacto
- **Stack Tecnológico**: Habilidades organizadas por categoría (Backend, Frontend, Cloud & DevOps)
- **Proyectos Destacados**: Showcase de proyectos principales con enlaces a repositorios
- **Experiencia**: Historial profesional
- **Formación**: Educación académica

## 📝 Personalización

Para personalizar el contenido del portfolio, edita el archivo `src/Data.jsx`:

```javascript
export const PROFILE = {
    name: "Tu Nombre",
    role: "Tu Rol",
    // ... más configuraciones
};

export const PROJECTS = [
    {
        title: "Proyecto",
        subtitle: "Descripción corta",
        tags: ["Tech1", "Tech2"],
        // ... más detalles
    }
];
```

## 🌐 Deploy en Vercel

[![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new/clone?repository-url=https://github.com/Dybalux/portfolio-luciano)

O manualmente:

```bash
# Instalar Vercel CLI
npm i -g vercel

# Deploy
vercel
```

## 📄 Licencia

Este proyecto está bajo la Licencia MIT - consulta el archivo LICENSE para más detalles.

## 👤 Autor

**Luciano EmanuelLagoria Villagrán**

- GitHub: [@Dybalux](https://github.com/Dybalux)
- LinkedIn: [luciano-lagoria](https://www.linkedin.com/in/luciano-lagoria)
- Email: lagorialuciano@gmail.com

---

⭐ Si te gusta este proyecto, ¡dale una estrella en GitHub!
