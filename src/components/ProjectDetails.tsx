import { AnimatePresence, motion } from 'framer-motion';
import { X, Code2, ExternalLink, CheckCircle2 } from 'lucide-react';
import type { ProjectCaseStudy } from '../data/portfolioData';

interface ProjectDetailsProps {
  project: ProjectCaseStudy | null;
  onClose: () => void;
}

export function ProjectDetails({ project, onClose }: ProjectDetailsProps) {
  return (
    <AnimatePresence>
      {project && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-labelledby="case-study-title"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          style={{
            position: 'fixed',
            inset: 0,
            zIndex: 100,
            background: 'rgba(6, 9, 19, 0.84)',
            backdropFilter: 'blur(10px)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            padding: '1.25rem',
          }}
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 16 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 12 }}
            transition={{ duration: 0.25 }}
            onClick={(e) => e.stopPropagation()}
            className="glass-panel"
            style={{
              width: '100%',
              maxWidth: 740,
              maxHeight: '88vh',
              overflowY: 'auto',
              borderRadius: '20px',
              padding: '2rem',
              borderColor: `${project.accent}55`,
              position: 'relative',
            }}
          >
            <button
              type="button"
              aria-label="Close case study"
              onClick={onClose}
              style={{
                position: 'sticky',
                top: 0,
                float: 'right',
                width: 36,
                height: 36,
                borderRadius: '50%',
                border: '1px solid rgba(255,255,255,0.14)',
                background: 'rgba(15, 23, 42, 0.9)',
                color: '#fff',
                display: 'grid',
                placeItems: 'center',
                cursor: 'pointer',
              }}
            >
              <X size={18} />
            </button>

            <div
              className="font-mono"
              style={{
                fontSize: '0.74rem',
                color: project.accent,
                marginBottom: '0.4rem',
              }}
            >
              {project.category} • {project.status}
            </div>

            <h3
              id="case-study-title"
              className="font-display"
              style={{ fontSize: '1.85rem', fontWeight: 800, marginBottom: '0.5rem' }}
            >
              {project.title}
            </h3>

            <p style={{ color: 'var(--text-secondary)', marginBottom: '1.5rem' }}>
              {project.tagline}
            </p>

            <div style={{ display: 'grid', gap: '1.15rem' }}>
              <SectionBlock title="1. Project Overview" body={project.overview} />
              <SectionBlock title="2. Problem Statement" body={project.problemStatement} />
              <SectionBlock title="3. My Approach" body={project.approach} />
              <SectionBlock title="4. Solution" body={project.solution} />

              <div>
                <h4 className="font-mono" style={labelStyle}>
                  5. KEY FEATURES
                </h4>
                <div style={{ display: 'grid', gap: '0.45rem' }}>
                  {project.keyFeatures.map((feat) => (
                    <div key={feat} style={{ display: 'flex', gap: '8px', alignItems: 'flex-start' }}>
                      <CheckCircle2 size={16} color={project.accent} style={{ flexShrink: 0, marginTop: 4 }} />
                      <span style={{ color: 'var(--text-secondary)', fontSize: '0.94rem' }}>{feat}</span>
                    </div>
                  ))}
                </div>
              </div>

              <SectionBlock title="6. Technical Architecture" body={project.technicalArchitecture} />

              {/* Visual System Flow */}
              <div
                style={{
                  display: 'grid',
                  gridTemplateColumns: 'repeat(auto-fit, minmax(150px, 1fr))',
                  gap: '0.65rem',
                  padding: '0.9rem',
                  borderRadius: '12px',
                  background: 'rgba(59, 130, 246, 0.06)',
                  border: '1px solid rgba(59, 130, 246, 0.2)',
                }}
              >
                {[
                  { stage: '01 • Client / Input', tech: project.stack[0] || 'UI Layer' },
                  { stage: '02 • Core Engine / API', tech: project.stack[1] || 'Logic Layer' },
                  { stage: '03 • Data / Output', tech: project.stack[2] || 'Persistence' },
                ].map((node) => (
                  <div
                    key={node.stage}
                    style={{
                      padding: '0.65rem 0.75rem',
                      borderRadius: '9px',
                      background: 'rgba(6, 9, 19, 0.7)',
                      border: '1px solid rgba(255,255,255,0.08)',
                    }}
                  >
                    <div className="font-mono" style={{ fontSize: '0.68rem', color: project.accent }}>
                      {node.stage}
                    </div>
                    <div style={{ fontSize: '0.86rem', fontWeight: 600, color: '#f8fafc', marginTop: 2 }}>
                      {node.tech}
                    </div>
                  </div>
                ))}
              </div>

              <div>
                <h4 className="font-mono" style={labelStyle}>
                  7. TECHNOLOGY STACK
                </h4>
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
                  {project.stack.map((tech) => (
                    <span
                      key={tech}
                      className="font-mono"
                      style={{
                        fontSize: '0.75rem',
                        padding: '5px 11px',
                        borderRadius: '8px',
                        background: 'rgba(255,255,255,0.05)',
                        border: '1px solid rgba(255,255,255,0.12)',
                        color: 'var(--text-primary)',
                      }}
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              <SectionBlock title="8. Challenges Faced" body={project.challengesFaced} />
              <SectionBlock title="9. What I Learned" body={project.whatILearned} />

              <div
                style={{
                  paddingTop: '1rem',
                  borderTop: '1px solid rgba(255,255,255,0.08)',
                  display: 'flex',
                  flexWrap: 'wrap',
                  gap: '12px',
                  alignItems: 'center',
                }}
              >
                {project.githubUrl ? (
                  <a href={project.githubUrl} target="_blank" rel="noreferrer" className="btn-primary">
                    <Code2 size={16} />
                    GitHub Repository
                  </a>
                ) : (
                  <span className="font-mono" style={{ fontSize: '0.78rem', color: 'var(--text-muted)' }}>
                    10. GitHub Repository: Available upon request / link pending in portfolioData.ts
                  </span>
                )}

                {project.liveUrl && (
                  <a href={project.liveUrl} target="_blank" rel="noreferrer" className="btn-ghost">
                    <ExternalLink size={16} />
                    Live Demonstration
                  </a>
                )}
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

const labelStyle: React.CSSProperties = {
  fontSize: '0.74rem',
  color: '#60a5fa',
  letterSpacing: '0.06em',
  marginBottom: '0.35rem',
  textTransform: 'uppercase',
};

function SectionBlock({ title, body }: { title: string; body: string }) {
  return (
    <div>
      <h4 className="font-mono" style={labelStyle}>
        {title}
      </h4>
      <p style={{ color: 'var(--text-secondary)', fontSize: '0.94rem' }}>{body}</p>
    </div>
  );
}
