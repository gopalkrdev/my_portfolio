import { useState } from 'react';
import { motion } from 'framer-motion';
import { GitCompare } from 'lucide-react';
import { PORTFOLIO_DATA, type ProjectCaseStudy, type ProjectCategory } from '../data/portfolioData';
import { ProjectCard } from './ProjectCard';
import { ProjectDetails } from './ProjectDetails';
import { ProjectCompareModal } from './ProjectCompareModal';

type FilterTab = 'All Projects' | ProjectCategory;

const FILTERS: FilterTab[] = [
  'All Projects',
  'Web Development',
  'Cybersecurity',
  'AI & Automation',
];

interface FeaturedProjectsProps {
  selectedProject: ProjectCaseStudy | null;
  onSelectProject: (project: ProjectCaseStudy | null) => void;
  dynamicProjects?: ProjectCaseStudy[];
}

export function FeaturedProjects({
  selectedProject,
  onSelectProject,
  dynamicProjects = [],
}: FeaturedProjectsProps) {
  const projects = [...dynamicProjects, ...PORTFOLIO_DATA.projects];
  const [activeFilter, setActiveFilter] = useState<FilterTab>('All Projects');
  const [compareOpen, setCompareOpen] = useState(false);

  const visibleProjects =
    activeFilter === 'All Projects'
      ? projects
      : projects.filter((p) => p.category === activeFilter);

  return (
    <section id="projects" className="section-container" style={{ padding: '5.5rem 1.5rem' }}>
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.55 }}
        style={{ marginBottom: '2rem' }}
      >
        <span
          className="font-mono"
          style={{ fontSize: '0.76rem', color: 'var(--accent-cyan)', letterSpacing: '0.09em' }}
        >
          FEATURED PROJECTS
        </span>
        <h2
          className="font-display"
          style={{
            fontSize: 'clamp(1.85rem, 3.2vw, 2.65rem)',
            fontWeight: 800,
            marginTop: '0.4rem',
            letterSpacing: '-0.025em',
          }}
        >
          Things I&apos;ve Built.
        </h2>
        <p style={{ color: 'var(--text-muted)', marginTop: '0.45rem', maxWidth: 620 }}>
          Practical projects, technical experiments, and ideas brought to life.
        </p>
      </motion.div>

      <div
        style={{
          display: 'flex',
          flexWrap: 'wrap',
          justifyContent: 'space-between',
          alignItems: 'center',
          gap: '0.75rem',
          marginBottom: '2rem',
        }}
      >
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.6rem' }}>
          {FILTERS.map((tab) => {
            const active = activeFilter === tab;
            return (
              <button
                key={tab}
                type="button"
                onClick={() => setActiveFilter(tab)}
                style={{
                  padding: '0.5rem 1rem',
                  borderRadius: '10px',
                  fontSize: '0.84rem',
                  fontWeight: 600,
                  cursor: 'pointer',
                  border: active
                    ? '1px solid var(--border-accent)'
                    : '1px solid var(--border-glass)',
                  background: active ? 'rgba(59, 130, 246, 0.16)' : 'transparent',
                  color: active ? 'var(--accent-blue)' : 'var(--text-muted)',
                  transition: 'all 0.2s ease',
                }}
              >
                {tab}
              </button>
            );
          })}
        </div>

        <button
          type="button"
          onClick={() => setCompareOpen(true)}
          className="btn-ghost"
          style={{ padding: '0.48rem 0.95rem', fontSize: '0.82rem' }}
        >
          <GitCompare size={15} /> Compare Projects
        </button>
      </div>

      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(305px, 1fr))',
          gap: '1.25rem',
        }}
      >
        {visibleProjects.map((project, idx) => (
          <motion.div
            key={project.id}
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4, delay: idx * 0.05 }}
          >
            <ProjectCard project={project} onSelect={onSelectProject} />
          </motion.div>
        ))}
      </div>

      <ProjectDetails project={selectedProject} onClose={() => onSelectProject(null)} />
      <ProjectCompareModal
        open={compareOpen}
        onClose={() => setCompareOpen(false)}
        projects={projects}
      />
    </section>
  );
}
