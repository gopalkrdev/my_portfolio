import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Briefcase, Check, Copy, Printer, X, ArrowUpRight, Download } from 'lucide-react';
import { PORTFOLIO_DATA, type ProjectCaseStudy } from '../data/portfolioData';

type RoleLens = 'fullstack' | 'cybersecurity' | 'ai';

interface RecruiterSnapshotProps {
  open: boolean;
  onClose: () => void;
  onOpenProject: (project: ProjectCaseStudy) => void;
}

const LENS_CONFIG: Record<
  RoleLens,
  {
    label: string;
    summary: string;
    projectIds: string[];
    skillCategories: string[];
  }
> = {
  fullstack: {
    label: 'Full-Stack / Backend',
    summary:
      'Builds React, Next.js, Node.js, and FastAPI applications backed by PostgreSQL, Prisma ORM, Supabase, and Docker Compose.',
    projectIds: ['techpath-btech', 'papervault', 'cpp-dsa'],
    skillCategories: ['Web & Backend', 'Databases & ORM', 'Languages'],
  },
  cybersecurity: {
    label: 'Cybersecurity',
    summary:
      'Built PassiveShield (hybrid rule-based + Isolation Forest network threat detection at ~6,584 flows/sec with SHA-256 hash-chained logs) plus CyberKavach & Zero Trace.',
    projectIds: ['passiveshield', 'cyberkavach', 'zero-trace'],
    skillCategories: ['AI/ML & Security', 'Web & Backend', 'Tools & Infrastructure'],
  },
  ai: {
    label: 'AI / ML & Problem Solving',
    summary:
      'Applies Python, NumPy, Isolation Forest, and geospatial tooling (h5py, rasterio) alongside strong C++ DSA fundamentals.',
    projectIds: ['passiveshield', 'sarvatra', 'papervault'],
    skillCategories: ['AI/ML & Security', 'Languages', 'Core CS Concepts'],
  },
};

export function RecruiterSnapshot({
  open,
  onClose,
  onOpenProject,
}: RecruiterSnapshotProps) {
  const { profile, education, projects, skillCategories, achievements } = PORTFOLIO_DATA;
  const [lens, setLens] = useState<RoleLens>('fullstack');
  const [copiedSummary, setCopiedSummary] = useState(false);

  const activeConfig = LENS_CONFIG[lens];
  const matchedProjects = projects.filter((p) => activeConfig.projectIds.includes(p.id));
  const matchedSkills = skillCategories.filter((c) =>
    activeConfig.skillCategories.includes(c.title)
  );

  const copyCandidateBrief = () => {
    const brief = [
      `${profile.name} — ${profile.positioning}`,
      `Education: ${education.degree}, ${education.institution} (${education.status})`,
      `Availability: ${profile.availability}`,
      `Focus (${activeConfig.label}): ${activeConfig.summary}`,
      `Key Projects: ${matchedProjects.map((p) => `${p.title} (${p.status})`).join(', ')}`,
      `Programs & Hackathons: ${achievements.map((a) => `${a.event} (${a.year})`).join(', ')}`,
      `Contact: ${profile.email}`,
    ].join('\n');

    navigator.clipboard.writeText(brief);
    setCopiedSummary(true);
    setTimeout(() => setCopiedSummary(false), 2200);
  };

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-labelledby="recruiter-brief-title"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          style={{
            position: 'fixed',
            inset: 0,
            zIndex: 105,
            background: 'rgba(6, 9, 19, 0.84)',
            backdropFilter: 'blur(10px)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            padding: '1.25rem',
          }}
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 14 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 10 }}
            transition={{ duration: 0.22 }}
            onClick={(e) => e.stopPropagation()}
            className="glass-panel printable-brief"
            style={{
              width: '100%',
              maxWidth: 720,
              maxHeight: '88vh',
              overflowY: 'auto',
              borderRadius: '20px',
              padding: '2rem',
              borderColor: 'rgba(59, 130, 246, 0.35)',
              position: 'relative',
            }}
          >
            <button
              type="button"
              aria-label="Close Recruiter Brief"
              onClick={onClose}
              className="no-print"
              style={{
                position: 'sticky',
                top: 0,
                float: 'right',
                width: 34,
                height: 34,
                borderRadius: '50%',
                border: '1px solid rgba(255,255,255,0.14)',
                background: 'rgba(15, 23, 42, 0.9)',
                color: '#fff',
                display: 'grid',
                placeItems: 'center',
                cursor: 'pointer',
              }}
            >
              <X size={17} />
            </button>

            <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '0.4rem' }}>
              <Briefcase size={16} color="#38bdf8" />
              <span className="font-mono" style={{ fontSize: '0.74rem', color: '#38bdf8', letterSpacing: '0.08em' }}>
                30-SECOND RECRUITER BRIEF
              </span>
            </div>

            <h2 id="recruiter-brief-title" className="font-display" style={{ fontSize: '1.65rem', fontWeight: 800 }}>
              {profile.name}
            </h2>
            <p style={{ color: 'var(--text-secondary)', fontSize: '0.92rem', marginTop: '0.2rem' }}>
              {education.degree} • {education.institution} ({education.status})
            </p>

            {/* Role-Fit Lens Switcher */}
            <div className="no-print" style={{ marginTop: '1.35rem', marginBottom: '1.35rem' }}>
              <div className="font-mono" style={{ fontSize: '0.72rem', color: 'var(--text-muted)', marginBottom: '0.5rem' }}>
                VIEW ROLE FIT LENS
              </div>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
                {(['fullstack', 'cybersecurity', 'ai'] as const).map((key) => {
                  const active = lens === key;
                  return (
                    <button
                      key={key}
                      type="button"
                      onClick={() => setLens(key)}
                      style={{
                        padding: '6px 12px',
                        borderRadius: '8px',
                        fontSize: '0.82rem',
                        fontWeight: 600,
                        cursor: 'pointer',
                        border: active
                          ? '1px solid rgba(59, 130, 246, 0.65)'
                          : '1px solid rgba(255, 255, 255, 0.1)',
                        background: active ? 'rgba(59, 130, 246, 0.18)' : 'rgba(255, 255, 255, 0.03)',
                        color: active ? '#93c5fd' : 'var(--text-muted)',
                      }}
                    >
                      {LENS_CONFIG[key].label}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Summary Box */}
            <div
              style={{
                padding: '1rem 1.15rem',
                borderRadius: '12px',
                background: 'rgba(59, 130, 246, 0.08)',
                border: '1px solid rgba(59, 130, 246, 0.22)',
                marginBottom: '1.35rem',
              }}
            >
              <div style={{ fontWeight: 600, fontSize: '0.92rem', marginBottom: '0.25rem', color: '#f8fafc' }}>
                {activeConfig.label} Fit
              </div>
              <p style={{ fontSize: '0.9rem', color: 'var(--text-secondary)' }}>
                {activeConfig.summary}
              </p>
            </div>

            {/* Relevant Projects */}
            <div style={{ marginBottom: '1.35rem' }}>
              <div className="font-mono" style={{ fontSize: '0.72rem', color: 'var(--text-muted)', marginBottom: '0.55rem' }}>
                MOST RELEVANT PROJECTS FOR THIS ROLE
              </div>
              <div style={{ display: 'grid', gap: '0.65rem' }}>
                {matchedProjects.map((p) => (
                  <div
                    key={p.id}
                    style={{
                      padding: '0.85rem 1rem',
                      borderRadius: '12px',
                      background: 'rgba(255,255,255,0.03)',
                      border: '1px solid rgba(255,255,255,0.08)',
                      display: 'flex',
                      justifyContent: 'space-between',
                      alignItems: 'center',
                      gap: '10px',
                    }}
                  >
                    <div>
                      <div style={{ fontWeight: 600, fontSize: '0.94rem' }}>{p.title}</div>
                      <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>{p.tagline}</div>
                    </div>
                    <button
                      type="button"
                      className="no-print"
                      onClick={() => {
                        onClose();
                        onOpenProject(p);
                      }}
                      style={{
                        display: 'inline-flex',
                        alignItems: 'center',
                        gap: '4px',
                        background: 'transparent',
                        border: 'none',
                        color: '#60a5fa',
                        fontSize: '0.8rem',
                        fontWeight: 600,
                        cursor: 'pointer',
                        flexShrink: 0,
                      }}
                    >
                      Case Study <ArrowUpRight size={14} />
                    </button>
                  </div>
                ))}
              </div>
            </div>

            {/* Relevant Skills */}
            <div style={{ marginBottom: '1.5rem' }}>
              <div className="font-mono" style={{ fontSize: '0.72rem', color: 'var(--text-muted)', marginBottom: '0.55rem' }}>
                CORE STACK HIGHLIGHTS
              </div>
              <div style={{ display: 'grid', gap: '0.5rem' }}>
                {matchedSkills.map((cat) => (
                  <div key={cat.id} style={{ fontSize: '0.88rem', color: 'var(--text-secondary)' }}>
                    <strong style={{ color: '#f8fafc' }}>{cat.title}:</strong> {cat.items.join(', ')}
                  </div>
                ))}
              </div>
            </div>

            {/* Actions */}
            <div
              className="no-print"
              style={{
                display: 'flex',
                flexWrap: 'wrap',
                gap: '10px',
                paddingTop: '1rem',
                borderTop: '1px solid rgba(255,255,255,0.08)',
              }}
            >
              <button type="button" onClick={copyCandidateBrief} className="btn-primary">
                {copiedSummary ? <Check size={16} /> : <Copy size={16} />}
                {copiedSummary ? 'Copied Summary!' : 'Copy Summary for Team'}
              </button>
              {profile.resumeUrl && (
                <a href={profile.resumeUrl} download="Gopal_Kumar_Resume.pdf" className="btn-ghost">
                  <Download size={16} />
                  Download Resume PDF
                </a>
              )}
              <button type="button" onClick={() => window.print()} className="btn-ghost">
                <Printer size={16} />
                Print / Save PDF Brief
              </button>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
