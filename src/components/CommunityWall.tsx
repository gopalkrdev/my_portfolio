import { useState } from 'react';
import { motion } from 'framer-motion';
import { Users, Send, Check, AlertCircle } from 'lucide-react';

export interface GuestbookEntry {
  id: string;
  name: string;
  roleOrCompany: string;
  intent: string;
  message: string;
  createdAt: string;
}

interface CommunityWallProps {
  entries: GuestbookEntry[];
  cloudConnected: boolean;
  onAddEntry: (entry: GuestbookEntry) => void;
}

const INTENTS = ['Hiring / Internship', 'Collaboration', 'Hackathon Team', 'Feedback'];

export function CommunityWall({ entries, cloudConnected, onAddEntry }: CommunityWallProps) {
  const [name, setName] = useState('');
  const [roleOrCompany, setRoleOrCompany] = useState('');
  const [intent, setIntent] = useState(INTENTS[0]);
  const [message, setMessage] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [feedback, setFeedback] = useState<{ type: 'ok' | 'err'; text: string } | null>(null);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setFeedback(null);

    if (name.trim().length < 2 || roleOrCompany.trim().length < 2 || message.trim().length < 4) {
      setFeedback({ type: 'err', text: 'Please fill your name, role/company, and a short message.' });
      return;
    }

    try {
      setSubmitting(true);
      const res = await fetch('/api/guestbook', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: name.trim(),
          roleOrCompany: roleOrCompany.trim(),
          intent,
          message: message.trim(),
        }),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) {
        setFeedback({ type: 'err', text: data?.error || 'Could not post entry.' });
        return;
      }

      if (data?.entry) {
        onAddEntry(data.entry);
      }
      setName('');
      setRoleOrCompany('');
      setMessage('');
      setFeedback({
        type: 'ok',
        text: data?.cloud
          ? 'Posted to the live Community Wall!'
          : 'Added to wall! (Connect Supabase in Vercel Env Vars for permanent cloud persistence.)',
      });
    } catch {
      setFeedback({ type: 'err', text: 'Network error while posting.' });
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section id="community" className="section-container" style={{ padding: '5.5rem 1.5rem' }}>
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
          COMMUNITY &amp; COLLABORATORS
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
          Collaborator &amp; Recruiter Wall
        </h2>
        <p style={{ color: 'var(--text-muted)', marginTop: '0.45rem', maxWidth: 640 }}>
          Recruiters, founders, and developers can leave feedback, project ideas, or collaboration invites here.
        </p>
      </motion.div>

      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
          gap: '1.5rem',
          alignItems: 'start',
        }}
      >
        {/* Post Form */}
        <form
          onSubmit={handleSubmit}
          className="glass-panel"
          style={{ borderRadius: '18px', padding: '1.5rem', display: 'grid', gap: '0.85rem' }}
        >
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px', fontWeight: 700 }}>
              <Users size={17} color="#38bdf8" />
              <span>Join / Leave a Note</span>
            </div>
            <span className="font-mono" style={{ fontSize: '0.68rem', color: cloudConnected ? '#5eead4' : 'var(--text-muted)' }}>
              {cloudConnected ? 'CLOUD SYNC ON' : 'LOCAL SESSION'}
            </span>
          </div>

          <input
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Your Name *"
            style={inputStyle}
          />
          <input
            type="text"
            value={roleOrCompany}
            onChange={(e) => setRoleOrCompany(e.target.value)}
            placeholder="Role or Company (e.g. Tech Recruiter, Student Dev) *"
            style={inputStyle}
          />
          <select
            value={intent}
            onChange={(e) => setIntent(e.target.value)}
            style={{ ...inputStyle, background: 'var(--bg-surface-strong)' }}
          >
            {INTENTS.map((item) => (
              <option key={item} value={item}>
                {item}
              </option>
            ))}
          </select>
          <textarea
            rows={3}
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            placeholder="Share feedback or a collaboration idea..."
            style={{ ...inputStyle, resize: 'vertical' }}
          />
          <button type="submit" disabled={submitting} className="btn-primary" style={{ justifyContent: 'center' }}>
            <Send size={15} />
            {submitting ? 'Posting...' : 'Post to Wall'}
          </button>

          {feedback && (
            <div
              style={{
                fontSize: '0.82rem',
                color: feedback.type === 'ok' ? '#5eead4' : '#fca5a5',
                display: 'flex',
                gap: 6,
                alignItems: 'center',
              }}
            >
              {feedback.type === 'ok' ? <Check size={14} /> : <AlertCircle size={14} />}
              <span>{feedback.text}</span>
            </div>
          )}
        </form>

        {/* Entries List */}
        <div style={{ display: 'grid', gap: '0.9rem' }}>
          {entries.length === 0 ? (
            <div
              className="glass-panel"
              style={{
                borderRadius: '18px',
                padding: '2rem',
                textAlign: 'center',
                color: 'var(--text-muted)',
                fontSize: '0.92rem',
              }}
            >
              No community notes yet — be the first recruiter or collaborator to leave a note!
            </div>
          ) : (
            entries.map((entry) => (
              <div
                key={entry.id}
                className="glass-panel"
                style={{ borderRadius: '16px', padding: '1.15rem 1.3rem' }}
              >
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '8px', marginBottom: '0.45rem', flexWrap: 'wrap' }}>
                  <div>
                    <strong style={{ fontSize: '0.96rem', color: 'var(--text-primary)' }}>{entry.name}</strong>
                    <span style={{ fontSize: '0.82rem', color: 'var(--text-muted)', marginLeft: '8px' }}>
                      {entry.roleOrCompany}
                    </span>
                  </div>
                  <span
                    className="font-mono"
                    style={{
                      fontSize: '0.7rem',
                      padding: '3px 9px',
                      borderRadius: '999px',
                      background: 'rgba(59, 130, 246, 0.14)',
                      border: '1px solid rgba(59, 130, 246, 0.3)',
                      color: '#93c5fd',
                    }}
                  >
                    {entry.intent}
                  </span>
                </div>
                <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem' }}>{entry.message}</p>
              </div>
            ))
          )}
        </div>
      </div>
    </section>
  );
}

const inputStyle: React.CSSProperties = {
  width: '100%',
  padding: '0.75rem 0.95rem',
  borderRadius: '10px',
  background: 'rgba(148, 163, 184, 0.08)',
  border: '1px solid var(--border-glass)',
  color: 'var(--text-primary)',
  fontSize: '0.9rem',
};
