import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { GitCompare, X } from 'lucide-react';
import type { ProjectCaseStudy } from '../data/portfolioData';

interface ProjectCompareModalProps {
  open: boolean;
  onClose: () => void;
  projects: ProjectCaseStudy[];
}

export function ProjectCompareModal({ open, onClose, projects }: ProjectCompareModalProps) {
  const [leftId, setLeftId] = useState(projects[0]?.id || '');
  const [rightId, setRightId] = useState(projects[1]?.id || projects[0]?.id || '');

  const left = projects.find((p) => p.id === leftId) || projects[0];
  const right = projects.find((p) => p.id === rightId) || projects[1] || projects[0];

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-label="Compare Projects"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          style={{
            position: 'fixed',
            inset: 0,
            zIndex: 112,
            background: 'rgba(6, 9, 19, 0.85)',
            backdropFilter: 'blur(10px)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            padding: '1rem',
          }}
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 10 }}
            onClick={(e) => e.stopPropagation()}
            className="glass-panel"
            style={{
              width: '100%',
              maxWidth: 880,
              maxHeight: '88vh',
              overflowY: 'auto',
              borderRadius: '20px',
              padding: '1.75rem',
            }}
          >
            <button
              type="button"
              aria-label="Close comparison"
              onClick={onClose}
              style={{
                float: 'right',
                width: 34,
                height: 34,
                borderRadius: '50%',
                border: '1px solid var(--border-glass)',
                background: 'transparent',
                color: 'var(--text-primary)',
                display: 'grid',
                placeItems: 'center',
                cursor: 'pointer',
              }}
            >
              <X size={17} />
            </button>

            <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '0.35rem' }}>
              <GitCompare size={17} color="var(--accent-cyan)" />
              <span className="font-mono" style={{ fontSize: '0.74rem', color: 'var(--accent-cyan)' }}>
                SIDE-BY-SIDE ARCHITECTURE COMPARISON
              </span>
            </div>
            <h3 className="font-display" style={{ fontSize: '1.5rem', fontWeight: 800, marginBottom: '1.25rem' }}>
              Compare Projects
            </h3>

            <div
              style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))',
                gap: '1.25rem',
              }}
            >
              {[
                { selected: left, setSelected: setLeftId, label: 'Project A' },
                { selected: right, setSelected: setRightId, label: 'Project B' },
              ].map(({ selected, setSelected, label }) => (
                <div
                  key={label}
                  style={{
                    padding: '1.2rem',
                    borderRadius: '14px',
                    border: '1px solid var(--border-glass)',
                    background: 'rgba(148, 163, 184, 0.05)',
                    display: 'grid',
                    gap: '0.85rem',
                    alignContent: 'start',
                  }}
                >
                  <select
                    aria-label={label}
                    value={selected?.id}
                    onChange={(e) => setSelected(e.target.value)}
                    style={{
                      width: '100%',
                      padding: '0.6rem 0.8rem',
                      borderRadius: '10px',
                      border: '1px solid var(--border-accent)',
                      background: 'var(--bg-surface-strong)',
                      color: 'var(--text-primary)',
                      fontWeight: 600,
                    }}
                  >
                    {projects.map((p) => (
                      <option key={p.id} value={p.id}>
                        {p.title}
                      </option>
                    ))}
                  </select>

                  {selected && (
                    <>
                      <div>
                        <div className="font-mono" style={metaLabel}>CATEGORY &amp; STATUS</div>
                        <div style={{ fontSize: '0.88rem', color: 'var(--text-primary)' }}>
                          {selected.category} • {selected.status}
                        </div>
                      </div>
                      <div>
                        <div className="font-mono" style={metaLabel}>PROBLEM SOLVED</div>
                        <div style={{ fontSize: '0.86rem', color: 'var(--text-secondary)' }}>
                          {selected.problemStatement}
                        </div>
                      </div>
                      <div>
                        <div className="font-mono" style={metaLabel}>ARCHITECTURE</div>
                        <div style={{ fontSize: '0.86rem', color: 'var(--text-secondary)' }}>
                          {selected.technicalArchitecture}
                        </div>
                      </div>
                      <div>
                        <div className="font-mono" style={metaLabel}>TECH STACK</div>
                        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '6px', marginTop: 4 }}>
                          {selected.stack.map((s) => (
                            <span
                              key={s}
                              className="font-mono"
                              style={{
                                fontSize: '0.72rem',
                                padding: '3px 8px',
                                borderRadius: '6px',
                                border: '1px solid var(--border-glass)',
                                color: 'var(--text-primary)',
                              }}
                            >
                              {s}
                            </span>
                          ))}
                        </div>
                      </div>
                    </>
                  )}
                </div>
              ))}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

const metaLabel: React.CSSProperties = {
  fontSize: '0.68rem',
  color: 'var(--accent-blue)',
  marginBottom: '2px',
};
