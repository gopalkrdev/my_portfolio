import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { Terminal, Bot, Shield, Lock } from 'lucide-react';

interface BeyondTheCodeProps {
  onOpenTerminal: () => void;
  onOpenAI: () => void;
}

export function BeyondTheCode({ onOpenTerminal, onOpenAI }: BeyondTheCodeProps) {
  const [sampleText, setSampleText] = useState('flow:192.168.1.10->443|proto:TCP|status:BENIGN');
  const [hash, setHash] = useState('');

  useEffect(() => {
    let active = true;
    async function computeHash() {
      if (typeof window === 'undefined' || !window.crypto?.subtle) return;
      const data = new TextEncoder().encode(sampleText);
      const digest = await window.crypto.subtle.digest('SHA-256', data);
      const hex = Array.from(new Uint8Array(digest))
        .map((b) => b.toString(16).padStart(2, '0'))
        .join('');
      if (active) setHash(hex);
    }
    computeHash();
    return () => {
      active = false;
    };
  }, [sampleText]);

  return (
    <section id="beyond-the-code" className="section-container" style={{ padding: '5rem 1.5rem' }}>
      <motion.div
        initial={{ opacity: 0, y: 18 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.5 }}
        style={{ marginBottom: '2rem' }}
      >
        <span
          className="font-mono"
          style={{ fontSize: '0.76rem', color: 'var(--accent-cyan)', letterSpacing: '0.09em' }}
        >
          INTERACTIVE SANDBOX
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
          Beyond the Code
        </h2>
        <p style={{ color: 'var(--text-muted)', marginTop: '0.4rem', maxWidth: 620 }}>
          Hands-on interactive tools inspired by my cybersecurity and full-stack engineering work.
        </p>
      </motion.div>

      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(295px, 1fr))',
          gap: '1.25rem',
        }}
      >
        {/* Live SHA-256 Log Integrity Demo */}
        <div className="glass-panel" style={{ borderRadius: '18px', padding: '1.45rem' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '0.7rem' }}>
            <Lock size={17} color="var(--accent-cyan)" />
            <h3 className="font-display" style={{ fontSize: '1.08rem', fontWeight: 700 }}>
              SHA-256 Event Hasher (PassiveShield Concept)
            </h3>
          </div>
          <p style={{ fontSize: '0.86rem', color: 'var(--text-secondary)', marginBottom: '0.85rem' }}>
            Type any event payload to compute a live Web Crypto SHA-256 digest used for tamper-evident security logging:
          </p>
          <input
            type="text"
            aria-label="Event payload to hash"
            value={sampleText}
            onChange={(e) => setSampleText(e.target.value)}
            className="font-mono"
            style={{
              width: '100%',
              padding: '0.68rem 0.85rem',
              borderRadius: '10px',
              background: 'rgba(148, 163, 184, 0.08)',
              border: '1px solid var(--border-glass)',
              color: 'var(--text-primary)',
              fontSize: '0.78rem',
              marginBottom: '0.75rem',
            }}
          />
          <div
            className="font-mono"
            style={{
              padding: '0.7rem 0.85rem',
              borderRadius: '10px',
              background: 'rgba(59, 130, 246, 0.08)',
              border: '1px solid var(--border-accent)',
              fontSize: '0.72rem',
              wordBreak: 'break-all',
              color: 'var(--accent-blue)',
            }}
          >
            SHA-256: {hash || 'Computing...'}
          </div>
        </div>

        {/* Terminal & AI Launchers */}
        <div
          className="glass-panel"
          style={{
            borderRadius: '18px',
            padding: '1.45rem',
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'space-between',
            gap: '1rem',
          }}
        >
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '0.7rem' }}>
              <Shield size={17} color="var(--accent-blue)" />
              <h3 className="font-display" style={{ fontSize: '1.08rem', fontWeight: 700 }}>
                Interactive Shell &amp; AI Explorer
              </h3>
            </div>
            <p style={{ fontSize: '0.88rem', color: 'var(--text-secondary)' }}>
              Explore my projects, skills, and live GitHub stats through a safe command-line shell
              or ask the voice-enabled AI Portfolio Assistant.
            </p>
          </div>

          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '10px' }}>
            <button type="button" onClick={onOpenTerminal} className="btn-primary">
              <Terminal size={15} />
              Launch Terminal
            </button>
            <button type="button" onClick={onOpenAI} className="btn-ghost">
              <Bot size={15} />
              Ask AI Assistant
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
