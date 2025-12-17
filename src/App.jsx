import { Github, Mail, ExternalLink, Code } from "lucide-react";
import { PROFILE, SKILLS, PROJECTS, EXPERIENCE, EDUCATION } from "./Data";

function Section({ title, children }) {
  return (
    <section className="mb-16">
      <h2 className="text-2xl font-semibold mb-6 pb-3 border-b" style={{ color: 'var(--claude-accent)', borderColor: 'var(--claude-border)' }}>
        {title}
      </h2>
      {children}
    </section>
  );
}

function App() {
  return (
    <div className="min-h-screen max-w-4xl mx-auto px-6 py-12 md:py-20">
      {/* Header / Hero */}
      <header className="mb-20 text-center md:text-left">
        <h1 className="text-4xl md:text-6xl font-bold tracking-tight mb-4" style={{ color: 'var(--claude-text)' }}>
          {PROFILE.name}
        </h1>
        <p className="text-xl md:text-2xl mb-6" style={{ color: 'var(--claude-accent)' }}>
          {PROFILE.role}
        </p>
        <p className="text-lg max-w-2xl leading-relaxed mb-8" style={{ color: 'var(--claude-text-secondary)' }}>
          {PROFILE.summary}
        </p>

        <div className="flex flex-wrap gap-4 justify-center md:justify-start">
          <a
            href={`mailto:${PROFILE.contact.email}`}
            className="flex items-center gap-2 px-5 py-2.5 rounded-lg transition-all duration-200 font-medium"
            style={{
              backgroundColor: 'var(--claude-surface)',
              color: 'var(--claude-text)',
              border: '1px solid var(--claude-border)'
            }}
            onMouseEnter={(e) => e.currentTarget.style.backgroundColor = 'var(--claude-surface-hover)'}
            onMouseLeave={(e) => e.currentTarget.style.backgroundColor = 'var(--claude-surface)'}
          >
            <Mail size={18} /> {PROFILE.contact.email}
          </a>
          <a
            href={PROFILE.contact.github}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 px-5 py-2.5 rounded-lg transition-all duration-200 font-medium"
            style={{
              backgroundColor: 'var(--claude-accent)',
              color: 'var(--claude-bg)'
            }}
            onMouseEnter={(e) => e.currentTarget.style.backgroundColor = 'var(--claude-accent-hover)'}
            onMouseLeave={(e) => e.currentTarget.style.backgroundColor = 'var(--claude-accent)'}
          >
            <Github size={18} /> GitHub
          </a>
        </div>
      </header>

      <main>
        {/* Skills */}
        <Section title="Stack Tecnológico">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {SKILLS.map((skill) => (
              <div
                key={skill.category}
                className="p-6 rounded-xl transition-all duration-200"
                style={{
                  backgroundColor: 'var(--claude-surface)',
                  border: '1px solid var(--claude-border)'
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.backgroundColor = 'var(--claude-surface-hover)';
                  e.currentTarget.style.borderColor = 'var(--claude-accent)';
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.backgroundColor = 'var(--claude-surface)';
                  e.currentTarget.style.borderColor = 'var(--claude-border)';
                }}
              >
                <div className="flex items-center gap-3 mb-4" style={{ color: 'var(--claude-accent)' }}>
                  {skill.icon}
                  <h3 className="font-semibold">{skill.category}</h3>
                </div>
                <div className="flex flex-wrap gap-2">
                  {skill.items.map((item) => (
                    <span
                      key={item}
                      className="px-3 py-1.5 text-sm rounded-md"
                      style={{
                        backgroundColor: 'var(--claude-bg)',
                        color: 'var(--claude-text-secondary)',
                        border: '1px solid var(--claude-border)'
                      }}
                    >
                      {item}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </Section>

        {/* Proyectos */}
        <Section title="Proyectos Destacados">
          <div className="grid gap-8">
            {PROJECTS.map((project) => (
              <div
                key={project.title}
                className="group p-6 rounded-xl transition-all duration-200"
                style={{
                  backgroundColor: 'var(--claude-surface)',
                  border: '1px solid var(--claude-border)'
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.backgroundColor = 'var(--claude-surface-hover)';
                  e.currentTarget.style.borderColor = 'var(--claude-accent)';
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.backgroundColor = 'var(--claude-surface)';
                  e.currentTarget.style.borderColor = 'var(--claude-border)';
                }}
              >
                <div className="flex flex-col md:flex-row md:items-start justify-between gap-4 mb-4">
                  <div>
                    <h3 className="text-xl font-bold mb-1" style={{ color: 'var(--claude-text)' }}>
                      {project.title}
                    </h3>
                    <p className="text-sm mb-2" style={{ color: 'var(--claude-accent)' }}>{project.subtitle}</p>
                  </div>
                  <div className="flex gap-3">
                    {project.links.map((link) => (
                      <a
                        key={link.label}
                        href={link.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center gap-1 text-sm font-medium transition-colors"
                        style={{ color: 'var(--claude-text-secondary)' }}
                        onMouseEnter={(e) => e.currentTarget.style.color = 'var(--claude-accent)'}
                        onMouseLeave={(e) => e.currentTarget.style.color = 'var(--claude-text-secondary)'}
                      >
                        {link.label.includes("Code") || link.label.includes("Repo") ? <Code size={14} /> : <ExternalLink size={14} />}
                        {link.label}
                      </a>
                    ))}
                  </div>
                </div>

                <p className="mb-4 leading-relaxed" style={{ color: 'var(--claude-text-secondary)' }}>
                  {project.description}
                </p>

                <div className="flex flex-wrap gap-2 mt-auto">
                  {project.tags.map(tag => (
                    <span
                      key={tag}
                      className="text-xs font-mono px-3 py-1 rounded-md"
                      style={{
                        color: 'var(--claude-accent)',
                        backgroundColor: 'var(--claude-bg)',
                        border: '1px solid var(--claude-border)'
                      }}
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </Section>

        {/* Experiencia y Educación */}
        <div className="grid md:grid-cols-2 gap-12">
          <Section title="Experiencia">
            {EXPERIENCE.map((job) => (
              <div key={job.role} className="mb-6">
                <h3 className="text-lg font-semibold" style={{ color: 'var(--claude-text)' }}>{job.role}</h3>
                <span className="text-sm block mb-2" style={{ color: 'var(--claude-accent)' }}>{job.period}</span>
                <p className="text-sm leading-relaxed" style={{ color: 'var(--claude-text-secondary)' }}>{job.description}</p>
              </div>
            ))}
          </Section>

          <Section title="Formación">
            {EDUCATION.map((edu) => (
              <div key={edu.degree} className="mb-6">
                <h3 className="text-lg font-semibold" style={{ color: 'var(--claude-text)' }}>{edu.degree}</h3>
                <span className="text-sm block" style={{ color: 'var(--claude-text-secondary)' }}>{edu.institution}</span>
                <span className="text-xs block mt-1 mb-2" style={{ color: 'var(--claude-accent)' }}>{edu.status}</span>
                <p className="text-sm" style={{ color: 'var(--claude-text-secondary)' }}>{edu.details}</p>
              </div>
            ))}
          </Section>
        </div>
      </main>

      <footer className="text-center text-sm mt-20 pt-8" style={{ color: 'var(--claude-text-secondary)', borderTop: '1px solid var(--claude-border)' }}>
        <p>© {new Date().getFullYear()} Luciano Emanuel Lagoria Villagrán. Desarrollado con Bun, React & Vite.</p>
      </footer>
    </div>
  );
}

export default App;