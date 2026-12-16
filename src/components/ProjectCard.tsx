import { ArrowUpRight, Code2, ExternalLink } from 'lucide-react';
import type { ProjectCaseStudy } from '../data/portfolioData';

interface ProjectCardProps {
  project: ProjectCaseStudy;
  onSelect: (project: ProjectCaseStudy) => void;
}

export function ProjectCard({ project, onSelect }: ProjectCardProps) {
  return (
    <article
      className="glass-panel"
      style={{
        borderRadius: '18px',
        padding: '1.5rem',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'space-between',
        height: '100%',
        transition: 'transform 0.22s ease, border-color 0.22s ease',
      }}
      onMouseEnter={(e) => {
        e.currentTarget.style.transform = 'translateY(-4px)';
        e.currentTarget.style.borderColor = `${project.accent}66`;
      }}
      onMouseLeave={(e) => {
        e.currentTarget.style.transform = 'translateY(0)';
        e.currentTarget.style.borderColor = 'var(--border-glass)';
      }}
    >
      <div>
        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            gap: '8px',
            marginBottom: '0.9rem',
            flexWrap: 'wrap',
          }}
        >
          <span
            className="font-mono"
            style={{
              fontSize: '0.72rem',
              padding: '4px 10px',
              borderRadius: '999px',
              background: `${project.accent}18`,
              border: `1px solid ${project.accent}44`,
              color: project.accent,
            }}
          >
            {project.category}
          </span>
          <span
            className="font-mono"
            style={{ fontSize: '0.72rem', color: 'var(--text-muted)' }}
          >
            {project.status}
          </span>
        </div>

        <h3
          className="font-display"
          style={{
            fontSize: '1.3rem',
            fontWeight: 700,
            marginBottom: '0.45rem',
            color: 'var(--text-primary)',
          }}
        >
          {project.title}
        </h3>

        <p style={{ color: 'var(--text-secondary)', fontSize: '0.92rem', marginBottom: '1.15rem' }}>
          {project.tagline}
        </p>

        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '6px', marginBottom: '1.4rem' }}>
          {project.stack.map((tech) => (
            <span
              key={tech}
              className="font-mono"
              style={{
                fontSize: '0.72rem',
                padding: '4px 9px',
                borderRadius: '7px',
                background: 'rgba(255, 255, 255, 0.04)',
                border: '1px solid rgba(255, 255, 255, 0.08)',
                color: 'var(--text-muted)',
              }}
            >
              {tech}
            </span>
          ))}
        </div>
      </div>

      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          gap: '10px',
          paddingTop: '0.9rem',
          borderTop: '1px solid rgba(255, 255, 255, 0.07)',
        }}
      >
        <button
          type="button"
          onClick={() => onSelect(project)}
          style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: '6px',
            background: 'transparent',
            border: 'none',
            color: '#60a5fa',
            fontWeight: 600,
            fontSize: '0.88rem',
            cursor: 'pointer',
            padding: 0,
          }}
        >
          Read Case Study
          <ArrowUpRight size={15} />
        </button>

        <div style={{ display: 'inline-flex', gap: '10px', alignItems: 'center' }}>
          {project.githubUrl && (
            <a
              href={project.githubUrl}
              target="_blank"
              rel="noreferrer"
              aria-label={`${project.title} GitHub repository`}
              style={{ color: 'var(--text-muted)' }}
            >
              <Code2 size={16} />
            </a>
          )}
          {project.liveUrl && (
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noreferrer"
              aria-label={`${project.title} live demonstration`}
              style={{ color: 'var(--text-muted)' }}
            >
              <ExternalLink size={16} />
            </a>
          )}
        </div>
      </div>
    </article>
  );
}
