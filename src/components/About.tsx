import { motion } from 'framer-motion';
import { PORTFOLIO_DATA } from '../data/portfolioData';

export function About() {
  const { about } = PORTFOLIO_DATA;

  return (
    <section id="about" className="section-container" style={{ padding: '5.5rem 1.5rem' }}>
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.55 }}
      >
        <span
          className="font-mono"
          style={{ fontSize: '0.76rem', color: 'var(--accent-cyan)', letterSpacing: '0.09em' }}
        >
          ABOUT ME
        </span>
        <h2
          className="font-display"
          style={{
            fontSize: 'clamp(1.85rem, 3.2vw, 2.65rem)',
            fontWeight: 800,
            marginTop: '0.4rem',
            marginBottom: '1.75rem',
            letterSpacing: '-0.025em',
          }}
        >
          {about.heading}
        </h2>
      </motion.div>

      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(290px, 1fr))',
          gap: '2.25rem',
          alignItems: 'start',
        }}
      >
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="glass-panel"
          style={{
            borderRadius: '18px',
            padding: '1.75rem',
            display: 'flex',
            flexDirection: 'column',
            gap: '1rem',
          }}
        >
          {about.paragraphs.map((text) => (
            <p key={text} style={{ color: 'var(--text-secondary)', fontSize: '0.98rem' }}>
              {text}
            </p>
          ))}
        </motion.div>

        <div style={{ display: 'grid', gap: '1rem' }}>
          {about.pillars.map((pillar, idx) => (
            <motion.div
              key={pillar.number}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.45, delay: idx * 0.08 }}
              className="glass-panel"
              style={{
                borderRadius: '16px',
                padding: '1.25rem 1.4rem',
                display: 'flex',
                gap: '1rem',
                alignItems: 'flex-start',
              }}
            >
              <span
                className="font-mono"
                style={{
                  fontSize: '0.82rem',
                  fontWeight: 700,
                  color: '#60a5fa',
                  padding: '4px 10px',
                  borderRadius: '8px',
                  background: 'rgba(59, 130, 246, 0.12)',
                  border: '1px solid rgba(59, 130, 246, 0.25)',
                  flexShrink: 0,
                }}
              >
                {pillar.number}
              </span>
              <div>
                <h3
                  className="font-display"
                  style={{ fontSize: '1.05rem', fontWeight: 700, marginBottom: '0.25rem' }}
                >
                  {pillar.title}
                </h3>
                <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem' }}>
                  {pillar.description}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
