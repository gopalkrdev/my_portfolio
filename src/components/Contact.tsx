import { useState } from 'react';
import {
  Mail,
  MapPin,
  Phone,
  Copy,
  Check,
  Send,
  AlertCircle,
  Code2,
  Globe,
  MessageCircle,
} from 'lucide-react';
import { PORTFOLIO_DATA } from '../data/portfolioData';

type SubmitState = 'idle' | 'submitting' | 'sent' | 'mailto' | 'error';

export function Contact() {
  const { profile } = PORTFOLIO_DATA;
  const [copied, setCopied] = useState(false);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [subject, setSubject] = useState('');
  const [message, setMessage] = useState('');
  const [status, setStatus] = useState<SubmitState>('idle');
  const [errorMsg, setErrorMsg] = useState('');

  const copyEmail = () => {
    navigator.clipboard.writeText(profile.email);
    setCopied(true);
    setTimeout(() => setCopied(false), 2200);
  };

  const buildWhatsAppLink = () => {
    const text = `Hi Gopal, I am ${name || 'a visitor'} (${email || 'N/A'}, ${phone || 'N/A'}).\nSubject: ${subject || 'Inquiry'}\n\n${message}`;
    return `${profile.whatsappUrl}?text=${encodeURIComponent(text)}`;
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setErrorMsg('');

    const cleanName = name.trim();
    const cleanEmail = email.trim();
    const cleanPhone = phone.trim();
    const cleanSubject = subject.trim();
    const cleanMessage = message.trim();

    if (cleanName.length < 2) {
      setStatus('error');
      setErrorMsg('Please enter your full name.');
      return;
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(cleanEmail)) {
      setStatus('error');
      setErrorMsg('Please enter a valid email address.');
      return;
    }

    const phoneDigits = cleanPhone.replace(/\D/g, '');
    if (phoneDigits.length < 10 || phoneDigits.length > 15) {
      setStatus('error');
      setErrorMsg('Please enter a valid 10–15 digit phone number.');
      return;
    }

    if (!cleanSubject || !cleanMessage) {
      setStatus('error');
      setErrorMsg('Please enter both a subject and a message.');
      return;
    }

    try {
      setStatus('submitting');
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({
          name: cleanName,
          email: cleanEmail,
          phone: cleanPhone,
          subject: cleanSubject,
          message: cleanMessage,
        }),
      });

      const payload = await res.json().catch(() => ({}));

      if (res.ok && payload?.delivered === true) {
        setStatus('sent');
        setName('');
        setEmail('');
        setPhone('');
        setSubject('');
        setMessage('');
        return;
      }

      if (res.status >= 400 && payload?.error) {
        setStatus('error');
        setErrorMsg(payload.error);
        return;
      }
    } catch {
      // Backend unreachable; fall through to mailto fallback
    }

    const mailtoBody = `Name: ${cleanName}\nEmail: ${cleanEmail}\nPhone: ${cleanPhone}\n\n${cleanMessage}`;
    const mailtoUrl = `mailto:${encodeURIComponent(profile.email)}?subject=${encodeURIComponent(
      cleanSubject
    )}&body=${encodeURIComponent(mailtoBody)}`;
    window.location.href = mailtoUrl;
    setStatus('mailto');
  };

  return (
    <section id="contact" className="section-container" style={{ padding: '5.5rem 1.5rem 6rem' }}>
      <div
        className="glass-panel"
        style={{
          borderRadius: '22px',
          padding: 'clamp(1.75rem, 4vw, 3rem)',
          borderColor: 'rgba(59, 130, 246, 0.22)',
        }}
      >
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(290px, 1fr))',
            gap: '2.5rem',
            alignItems: 'start',
          }}
        >
          {/* Left Info */}
          <div>
            <span
              className="font-mono"
              style={{ fontSize: '0.76rem', color: 'var(--accent-cyan)', letterSpacing: '0.09em' }}
            >
              CONTACT
            </span>
            <h2
              className="font-display"
              style={{
                fontSize: 'clamp(1.85rem, 3.2vw, 2.55rem)',
                fontWeight: 800,
                margin: '0.45rem 0 0.9rem',
                letterSpacing: '-0.025em',
              }}
            >
              Have an Idea? Let&apos;s Build Something <span className="text-gradient">Meaningful.</span>
            </h2>
            <p style={{ color: 'var(--text-secondary)', marginBottom: '1.65rem', fontSize: '0.96rem' }}>
              I&apos;m always interested in connecting with recruiters, engineering managers, and
              collaborators. Reach out directly via email, phone, or WhatsApp.
            </p>

            <div style={{ display: 'grid', gap: '0.85rem', marginBottom: '1.6rem' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '10px', color: 'var(--text-secondary)' }}>
                <MapPin size={17} color="#3b82f6" />
                <span style={{ fontSize: '0.92rem' }}>{profile.location}</span>
              </div>

              <div style={{ display: 'flex', alignItems: 'center', gap: '10px', flexWrap: 'wrap' }}>
                <Phone size={17} color="#14b8a6" />
                <a
                  href={`tel:${profile.phone.replace(/\s+/g, '')}`}
                  className="font-mono"
                  style={{ fontSize: '0.9rem', color: 'var(--text-primary)', textDecoration: 'none' }}
                >
                  {profile.phone}
                </a>
              </div>

              <div style={{ display: 'flex', alignItems: 'center', gap: '10px', flexWrap: 'wrap' }}>
                <Mail size={17} color="#06b6d4" />
                <a
                  href={`mailto:${profile.email}`}
                  className="font-mono"
                  style={{ fontSize: '0.9rem', color: 'var(--text-primary)', textDecoration: 'none' }}
                >
                  {profile.email}
                </a>
                <button
                  type="button"
                  onClick={copyEmail}
                  style={{
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: '4px',
                    padding: '4px 10px',
                    borderRadius: '999px',
                    border: '1px solid rgba(255,255,255,0.14)',
                    background: 'rgba(255,255,255,0.05)',
                    color: copied ? '#5eead4' : 'var(--text-secondary)',
                    fontSize: '0.74rem',
                    cursor: 'pointer',
                  }}
                >
                  {copied ? <Check size={12} /> : <Copy size={12} />}
                  {copied ? 'Copied' : 'Copy'}
                </button>
              </div>
            </div>

            <div style={{ display: 'flex', gap: '10px', flexWrap: 'wrap' }}>
              <a
                href={profile.whatsappUrl}
                target="_blank"
                rel="noreferrer"
                className="btn-ghost"
                style={{
                  padding: '0.65rem 1.1rem',
                  fontSize: '0.86rem',
                  borderColor: 'rgba(20, 184, 166, 0.38)',
                  color: '#5eead4',
                }}
              >
                <MessageCircle size={16} />
                WhatsApp
              </a>
              <a
                href={profile.githubUrl}
                target="_blank"
                rel="noreferrer"
                className="btn-ghost"
                style={{ padding: '0.65rem 1.1rem', fontSize: '0.86rem' }}
              >
                <Code2 size={16} />
                GitHub
              </a>
              <a
                href={profile.linkedinUrl}
                target="_blank"
                rel="noreferrer"
                className="btn-ghost"
                style={{ padding: '0.65rem 1.1rem', fontSize: '0.86rem' }}
              >
                <Globe size={16} />
                LinkedIn
              </a>
            </div>
          </div>

          {/* Right Form */}
          <form onSubmit={handleSubmit} noValidate style={{ display: 'grid', gap: '0.9rem' }}>
            <div>
              <label htmlFor="contact-name" style={labelStyle}>
                Full Name *
              </label>
              <input
                id="contact-name"
                type="text"
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Your full name"
                style={inputStyle}
              />
            </div>

            <div
              style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))',
                gap: '0.85rem',
              }}
            >
              <div>
                <label htmlFor="contact-email" style={labelStyle}>
                  Valid Email *
                </label>
                <input
                  id="contact-email"
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="you@company.com"
                  style={inputStyle}
                />
              </div>

              <div>
                <label htmlFor="contact-phone" style={labelStyle}>
                  Phone Number *
                </label>
                <input
                  id="contact-phone"
                  type="tel"
                  required
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="+91 98765 43210"
                  style={inputStyle}
                />
              </div>
            </div>

            <div>
              <label htmlFor="contact-subject" style={labelStyle}>
                Subject *
              </label>
              <input
                id="contact-subject"
                type="text"
                required
                value={subject}
                onChange={(e) => setSubject(e.target.value)}
                placeholder="Internship, interview, or collaboration"
                style={inputStyle}
              />
            </div>

            <div>
              <label htmlFor="contact-message" style={labelStyle}>
                Message *
              </label>
              <textarea
                id="contact-message"
                rows={4}
                required
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder="Write your message..."
                style={{ ...inputStyle, resize: 'vertical' }}
              />
            </div>

            <button
              type="submit"
              disabled={status === 'submitting'}
              className="btn-primary"
              style={{ justifyContent: 'center' }}
            >
              <Send size={16} />
              {status === 'submitting' ? 'Sending...' : 'Send Message'}
            </button>

            {status === 'sent' && (
              <div style={{ fontSize: '0.85rem', color: '#5eead4', display: 'flex', gap: 6, alignItems: 'center' }}>
                <Check size={15} /> Your message has been sent to Gopal Kumar.
              </div>
            )}

            {status === 'mailto' && (
              <div
                style={{
                  fontSize: '0.82rem',
                  color: '#93c5fd',
                  display: 'flex',
                  flexDirection: 'column',
                  gap: 6,
                }}
              >
                <div style={{ display: 'flex', gap: 6, alignItems: 'flex-start' }}>
                  <AlertCircle size={15} style={{ flexShrink: 0, marginTop: 2 }} />
                  <span>
                    Opened your email app to send directly to <strong>{profile.email}</strong>. You can
                    also message directly on WhatsApp:
                  </span>
                </div>
                <a
                  href={buildWhatsAppLink()}
                  target="_blank"
                  rel="noreferrer"
                  style={{ color: '#5eead4', fontWeight: 600, textDecoration: 'underline' }}
                >
                  Send this message via WhatsApp →
                </a>
              </div>
            )}

            {status === 'error' && (
              <div style={{ fontSize: '0.85rem', color: '#fca5a5', display: 'flex', gap: 6, alignItems: 'center' }}>
                <AlertCircle size={15} /> {errorMsg}
              </div>
            )}
          </form>
        </div>
      </div>
    </section>
  );
}

const labelStyle: React.CSSProperties = {
  display: 'block',
  fontSize: '0.8rem',
  fontWeight: 500,
  color: 'var(--text-secondary)',
  marginBottom: '0.35rem',
};

const inputStyle: React.CSSProperties = {
  width: '100%',
  padding: '0.82rem 1rem',
  borderRadius: '10px',
  background: 'rgba(255, 255, 255, 0.04)',
  border: '1px solid rgba(255, 255, 255, 0.12)',
  color: '#f8fafc',
  fontSize: '0.92rem',
};
