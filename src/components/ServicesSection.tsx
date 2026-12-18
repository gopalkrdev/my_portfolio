import { motion } from 'framer-motion';
import { Globe, ShieldCheck, Sparkles, Code2, Cpu } from 'lucide-react';

const FOCUS_AREAS = [
  {
    icon: Globe,
    title: 'Web Development',
    description:
      'Building responsive, accessible full-stack web applications with React, Next.js, Node.js, and PostgreSQL.',
  },
  {
    icon: ShieldCheck,
    title: 'Cybersecurity Projects',
    description:
      'Exploring network flow anomaly detection, threat analysis, and digital investigation workflows through practical prototypes.',
  },
  {
    icon: Sparkles,
    title: 'AI-Powered Applications',
    description:
      'Integrating machine learning models (Isolation Forest, NumPy) and generative AI into useful developer and student tools.',
  },
  {
    icon: Code2,
    title: 'Software Development',
    description:
      'Writing modular backend APIs, WebSocket streams, and containerized services with FastAPI, Express, and Docker.',
  },
  {
    icon: Cpu,
    title: 'Technical Problem Solving',
    description:
      'Practicing Data Structures & Algorithms in C++ and translating real-world constraints into clean engineering solutions.',
  },
];

export function ServicesSection() {
  return (
    <section id="focus" className="section-container" style={{ padding: '5rem 1.5rem' }}>
      <motion.div
        initial={{ opacity: 0, y: 18 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.5 }}
        style={{ marginBottom: '2.2rem' }}
      >
        <span
          className="font-mono"
          style={{ fontSize: '0.76rem', color: 'var(--accent-cyan)', letterSpacing: '0.09em' }}
        >
          WHAT I DO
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
          Areas I Explore &amp; Build In
        </h2>
      </motion.div>

      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))',
          gap: '1.15rem',
        }}
      >
        {FOCUS_AREAS.map((item, idx) => {
          const Icon = item.icon;
          return (
            <motion.div
              key={item.title}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: idx * 0.05 }}
              className="glass-panel"
              style={{
                borderRadius: '18px',
                padding: '1.4rem',
                transition: 'transform 0.2s ease, border-color 0.2s ease',
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.transform = 'translateY(-4px)';
                e.currentTarget.style.borderColor = 'var(--border-accent)';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.transform = 'translateY(0)';
                e.currentTarget.style.borderColor = 'var(--border-glass)';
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
                  border: '1px solid var(--border-accent)',
                  color: 'var(--accent-blue)',
                  marginBottom: '0.9rem',
                }}
              >
                <Icon size={18} />
              </div>
              <h3 className="font-display" style={{ fontSize: '1.08rem', fontWeight: 700, marginBottom: '0.4rem' }}>
                {item.title}
              </h3>
              <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem' }}>
                {item.description}
              </p>
            </motion.div>
          );
        })}
      </div>
    </section>
  );
}
