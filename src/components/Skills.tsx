import { motion } from 'framer-motion';
import { Code2, Layout, Server, Database, ShieldCheck, Wrench } from 'lucide-react';
import { PORTFOLIO_DATA } from '../data/portfolioData';

const CATEGORY_ICONS = {
  programming: Code2,
  frontend: Layout,
  backend: Server,
  database: Database,
  cybersecurity: ShieldCheck,
  tools: Wrench,
} as const;

export function Skills() {
  const { skillCategories } = PORTFOLIO_DATA;

  return (
    <section id="skills" className="section-container" style={{ padding: '5.5rem 1.5rem' }}>
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.55 }}
        style={{ marginBottom: '2.25rem' }}
      >
        <span
          className="font-mono"
          style={{ fontSize: '0.76rem', color: 'var(--accent-cyan)', letterSpacing: '0.09em' }}
        >
          TECHNICAL SKILLS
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
          Tools &amp; Technologies I Work With
        </h2>
      </motion.div>

      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(295px, 1fr))',
          gap: '1.2rem',
        }}
      >
        {skillCategories.map((cat, idx) => {
          const Icon = CATEGORY_ICONS[cat.id as keyof typeof CATEGORY_ICONS] || Code2;
          return (
            <motion.div
              key={cat.id}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.45, delay: idx * 0.05 }}
              className="glass-panel"
              style={{
                borderRadius: '18px',
                padding: '1.45rem',
                transition: 'border-color 0.2s ease, transform 0.2s ease',
              }}
            >
              <div
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '0.8rem',
                  marginBottom: '1.1rem',
                }}
              >
                <div
                  style={{
                    width: 38,
                    height: 38,
                    borderRadius: '10px',
                    display: 'grid',
                    placeItems: 'center',
                    background: 'rgba(59, 130, 246, 0.12)',
                    border: '1px solid rgba(59, 130, 246, 0.25)',
                    color: '#60a5fa',
                  }}
                >
                  <Icon size={18} />
                </div>
                <div>
                  <h3 className="font-display" style={{ fontSize: '1.05rem', fontWeight: 700 }}>
                    {cat.title}
                  </h3>
                  <div style={{ fontSize: '0.78rem', color: 'var(--text-muted)' }}>
                    {cat.subtitle}
                  </div>
                </div>
              </div>

              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
                {cat.items.map((skill) => (
                  <span
                    key={skill}
                    style={{
                      fontSize: '0.82rem',
                      fontWeight: 500,
                      padding: '6px 11px',
                      borderRadius: '8px',
                      background: 'rgba(255, 255, 255, 0.04)',
                      border: '1px solid rgba(255, 255, 255, 0.09)',
                      color: 'var(--text-secondary)',
                    }}
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </motion.div>
          );
        })}
      </div>
    </section>
  );
}
