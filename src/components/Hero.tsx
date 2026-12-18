import { motion } from 'framer-motion';
import {
  ArrowRight,
  FileText,
  Mail,
  GraduationCap,
  Code2,
  Shield,
  Rocket,
  Volume2,
  Square,
} from 'lucide-react';
import { PORTFOLIO_DATA } from '../data/portfolioData';
import { DottedPortraitCanvas } from './DottedPortraitCanvas';

const HERO_ICONS = [GraduationCap, Code2, Shield, Rocket];

interface HeroProps {
  speechSupported: boolean;
  isSpeaking: boolean;
  onToggleVoiceIntro: () => void;
  onOpenResume: () => void;
}

export function Hero({
  speechSupported,
  isSpeaking,
  onToggleVoiceIntro,
  onOpenResume,
}: HeroProps) {
  const { profile } = PORTFOLIO_DATA;

  return (
    <section
      id="home"
      className="section-container"
      style={{
        minHeight: '100vh',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'center',
        paddingTop: '7.5rem',
        paddingBottom: '4rem',
      }}
    >
      <div
        style={{
          width: '100%',
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(310px, 1fr))',
          gap: '2.5rem',
          alignItems: 'center',
        }}
      >
        {/* Left Column */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
        >
          <div
            className="glass-panel"
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '8px',
              padding: '6px 14px',
              borderRadius: '999px',
              marginBottom: '1.25rem',
              fontSize: '0.8rem',
              fontWeight: 500,
              color: '#5eead4',
              borderColor: 'rgba(20, 184, 166, 0.3)',
            }}
          >
            <span
              style={{
                width: 7,
                height: 7,
                borderRadius: '50%',
                background: '#14b8a6',
                boxShadow: '0 0 8px #14b8a6',
              }}
            />
            <span>{profile.availability}</span>
          </div>

          <h1
            className="font-display"
            style={{
              fontSize: 'clamp(2.3rem, 4.2vw, 3.6rem)',
              fontWeight: 800,
              lineHeight: 1.12,
              letterSpacing: '-0.03em',
              marginBottom: '0.85rem',
              color: 'var(--text-primary)',
            }}
          >
            {profile.headline}
          </h1>

          <p
            className="font-display"
            style={{
              fontSize: 'clamp(1.15rem, 2vw, 1.45rem)',
              fontWeight: 600,
              lineHeight: 1.38,
              marginBottom: '1.15rem',
              color: 'var(--text-secondary)',
            }}
          >
            Building <span className="text-gradient">Digital Experiences</span>. Exploring{' '}
            <span className="text-gradient">Cybersecurity</span>. Solving Real-World Problems.
          </p>

          <p
            style={{
              color: 'var(--text-muted)',
              fontSize: '1rem',
              maxWidth: 560,
              marginBottom: '1.85rem',
            }}
          >
            {profile.intro}
          </p>

          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.85rem', marginBottom: '1rem' }}>
            <a href="#projects" className="btn-primary">
              Explore My Projects
              <ArrowRight size={16} />
            </a>

            {profile.resumeUrl && (
              <button type="button" onClick={onOpenResume} className="btn-ghost">
                <FileText size={16} />
                View Resume
              </button>
            )}

            <a href="#contact" className="btn-ghost">
              <Mail size={16} />
              Let&apos;s Connect
            </a>

            {speechSupported && (
              <button
                type="button"
                onClick={onToggleVoiceIntro}
                className="btn-ghost"
                style={{
                  borderColor: isSpeaking ? 'rgba(6, 182, 212, 0.55)' : undefined,
                  color: isSpeaking ? '#22d3ee' : undefined,
                }}
              >
                {isSpeaking ? <Square size={14} /> : <Volume2 size={16} />}
                {isSpeaking ? 'Stop Voice' : 'Voice Intro'}
              </button>
            )}
          </div>
        </motion.div>

        {/* Right Column — Preserved Signature Dotted Portrait */}
        <motion.div
          initial={{ opacity: 0, scale: 0.97 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.7, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
          style={{ position: 'relative' }}
        >
          <DottedPortraitCanvas imageSrc={profile.avatar} name={profile.name} />
        </motion.div>
      </div>

      {/* Professional Info Cards Below Hero */}
      <motion.div
        initial={{ opacity: 0, y: 18 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.22 }}
        style={{
          marginTop: '3rem',
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))',
          gap: '1rem',
        }}
      >
        {profile.heroCards.map((card, idx) => {
          const Icon = HERO_ICONS[idx % HERO_ICONS.length];
          return (
            <div
              key={card.title}
              className="glass-panel"
              style={{
                borderRadius: '14px',
                padding: '1rem 1.15rem',
                display: 'flex',
                alignItems: 'center',
                gap: '0.9rem',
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
                  flexShrink: 0,
                }}
              >
                <Icon size={18} />
              </div>
              <div>
                <div style={{ fontWeight: 600, fontSize: '0.94rem', color: 'var(--text-primary)' }}>
                  {card.title}
                </div>
                <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>{card.detail}</div>
              </div>
            </div>
          );
        })}
      </motion.div>
    </section>
  );
}
