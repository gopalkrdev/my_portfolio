import { motion } from 'framer-motion';
import { GraduationCap } from 'lucide-react';
import { PORTFOLIO_DATA } from '../data/portfolioData';

export function Education() {
  const { education } = PORTFOLIO_DATA;

  return (
    <section id="education" className="section-container" style={{ padding: '4rem 1.5rem 5.5rem' }}>
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.55 }}
        className="glass-panel"
        style={{
          borderRadius: '20px',
          padding: '2rem',
          borderColor: 'rgba(59, 130, 246, 0.25)',
        }}
      >
        <div
          style={{
            display: 'flex',
            flexWrap: 'wrap',
            justifyContent: 'space-between',
            alignItems: 'flex-start',
            gap: '1.25rem',
            marginBottom: '1.25rem',
          }}
        >
          <div style={{ display: 'flex', gap: '1rem', alignItems: 'flex-start' }}>
            <div
              style={{
                width: 44,
                height: 44,
                borderRadius: '12px',
                display: 'grid',
                placeItems: 'center',
                background: 'rgba(59, 130, 246, 0.14)',
                border: '1px solid rgba(59, 130, 246, 0.3)',
                color: '#60a5fa',
                flexShrink: 0,
              }}
            >
              <GraduationCap size={22} />
            </div>
            <div>
              <span
                className="font-mono"
                style={{ fontSize: '0.74rem', color: 'var(--accent-cyan)', letterSpacing: '0.08em' }}
              >
                EDUCATION
              </span>
              <h2 className="font-display" style={{ fontSize: '1.35rem', fontWeight: 800, marginTop: '0.2rem' }}>
                {education.degree}
              </h2>
              <p style={{ color: 'var(--text-secondary)', fontSize: '0.96rem', marginTop: '0.25rem' }}>
                {education.institution}
              </p>
              <p style={{ color: 'var(--text-muted)', fontSize: '0.86rem', marginTop: '0.15rem' }}>
                {education.university}
              </p>
            </div>
          </div>

          <span
            className="font-mono"
            style={{
              fontSize: '0.78rem',
              padding: '5px 12px',
              borderRadius: '999px',
              background: 'rgba(20, 184, 166, 0.12)',
              border: '1px solid rgba(20, 184, 166, 0.3)',
              color: '#5eead4',
            }}
          >
            {education.status}
          </span>
        </div>

        {education.certifications?.length > 0 && (
          <div style={{ marginBottom: '1.25rem' }}>
            <div className="font-mono" style={{ fontSize: '0.74rem', color: 'var(--text-muted)', marginBottom: '0.55rem' }}>
              CERTIFICATIONS
            </div>
            <div style={{ display: 'grid', gap: '0.5rem' }}>
              {education.certifications.map((cert) => (
                <div
                  key={cert}
                  style={{
                    fontSize: '0.9rem',
                    color: 'var(--text-secondary)',
                    padding: '0.7rem 0.95rem',
                    borderRadius: '10px',
                    background: 'rgba(59, 130, 246, 0.08)',
                    border: '1px solid rgba(59, 130, 246, 0.2)',
                  }}
                >
                  {cert}
                </div>
              ))}
            </div>
          </div>
        )}

        <div>
          <div className="font-mono" style={{ fontSize: '0.74rem', color: 'var(--text-muted)', marginBottom: '0.6rem' }}>
            TECHNICAL INTERESTS
          </div>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
            {education.interests.map((interest) => (
              <span
                key={interest}
                style={{
                  fontSize: '0.84rem',
                  padding: '6px 12px',
                  borderRadius: '8px',
                  background: 'rgba(255, 255, 255, 0.04)',
                  border: '1px solid rgba(255, 255, 255, 0.09)',
                  color: 'var(--text-secondary)',
                }}
              >
                {interest}
              </span>
            ))}
          </div>
        </div>
      </motion.div>
    </section>
  );
}
