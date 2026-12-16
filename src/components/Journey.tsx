import { motion } from 'framer-motion';
import { PORTFOLIO_DATA } from '../data/portfolioData';

export function Journey() {
  const { journey } = PORTFOLIO_DATA;

  return (
    <section id="journey" className="section-container" style={{ padding: '5.5rem 1.5rem' }}>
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
          MY JOURNEY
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
          Learning &amp; Building Progression
        </h2>
      </motion.div>

      <div
        style={{
          position: 'relative',
          paddingLeft: '1.75rem',
          borderLeft: '2px solid rgba(59, 130, 246, 0.28)',
          display: 'grid',
          gap: '1.25rem',
        }}
      >
        {journey.map((step, idx) => (
          <motion.div
            key={step.phase}
            initial={{ opacity: 0, x: -12 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4, delay: idx * 0.05 }}
            className="glass-panel"
            style={{
              position: 'relative',
              borderRadius: '16px',
              padding: '1.25rem 1.45rem',
            }}
          >
            <span
              aria-hidden="true"
              style={{
                position: 'absolute',
                left: '-2.22rem',
                top: '1.45rem',
                width: 12,
                height: 12,
                borderRadius: '50%',
                background: 'linear-gradient(135deg, #3b82f6, #06b6d4)',
                boxShadow: '0 0 10px rgba(59, 130, 246, 0.65)',
              }}
            />

            <div className="font-mono" style={{ fontSize: '0.74rem', color: '#60a5fa', marginBottom: '0.25rem' }}>
              {step.phase}
            </div>
            <h3 className="font-display" style={{ fontSize: '1.08rem', fontWeight: 700, marginBottom: '0.35rem' }}>
              {step.title}
            </h3>
            <p style={{ color: 'var(--text-secondary)', fontSize: '0.92rem' }}>
              {step.description}
            </p>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
