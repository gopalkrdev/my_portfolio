import { useState, useRef, useEffect } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Bot, Send, X, Mic, MicOff, Volume2, VolumeX, Sparkles } from 'lucide-react';
import { PORTFOLIO_DATA } from '../data/portfolioData';

interface Message {
  id: string;
  role: 'user' | 'assistant';
  text: string;
}

interface AIAssistantProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  speechSupported: boolean;
  micSupported: boolean;
  isSpeaking: boolean;
  isListening: boolean;
  onSpeak: (text: string) => void;
  onStopSpeaking: () => void;
  onStartListening: (cb: (transcript: string) => void) => void;
  onStopListening: () => void;
}

const QUICK_PROMPTS = [
  'Tell me about PassiveShield',
  'What is his tech stack?',
  'Education & ISRO certification?',
  'Why hire Gopal for an internship?',
];

function generateGroundedReply(question: string): string {
  const q = question.toLowerCase();
  const { profile, skillCategories, projects, achievements, education } = PORTFOLIO_DATA;

  // Match specific project
  const matchedProject = projects.find(
    (p) =>
      q.includes(p.title.toLowerCase()) ||
      q.includes(p.id.replace(/-/g, ' '))
  );
  if (matchedProject) {
    return `${matchedProject.title} (${matchedProject.category} • ${matchedProject.status}): ${matchedProject.overview} Key stack: ${matchedProject.stack.join(', ')}.`;
  }

  if (q.includes('cyberkavach') || q.includes('zero trace')) {
    const ck = projects.find((p) => p.id === 'cyberkavach');
    const zt = projects.find((p) => p.id === 'zero-trace');
    return `CyberKavach (${ck?.status}) focuses on cyber-threat awareness and structured incident reporting. Zero Trace (${zt?.status}) explores file metadata inspection and digital privacy hygiene.`;
  }

  if (q.includes('stack') || q.includes('skill') || q.includes('tech') || q.includes('know')) {
    const summary = skillCategories
      .map((c) => `${c.title}: ${c.items.slice(0, 4).join(', ')}`)
      .join(' | ');
    return `Gopal works across ${summary}.`;
  }

  if (q.includes('educat') || q.includes('college') || q.includes('mimit') || q.includes('degree')) {
    return `Gopal Kumar is pursuing a ${education.degree} at ${education.institution} (${education.status}).`;
  }

  if (q.includes('hackathon') || q.includes('achiev') || q.includes('program') || q.includes('google') || q.includes('nasa')) {
    const list = achievements.map((a) => `${a.event} (${a.year} — ${a.projectOrFocus})`).join('; ');
    return `Verified programs and hackathons: ${list}.`;
  }

  if (q.includes('contact') || q.includes('email') || q.includes('reach') || q.includes('hire') || q.includes('intern')) {
    return `${profile.name} is ${profile.availability}. As a Second-Year B.Tech CSE student at MIMIT Malout, he actively builds full-stack and cybersecurity projects (including CyberKavach, Zero Trace, SARvatra, and AutoPatch-AI) and participates in national/global hackathons. Reach him at ${profile.email}.`;
  }

  return `${profile.name} is a Second-Year B.Tech CSE student at MIMIT Malout, Punjab (${profile.positioning}). Ask about his 7 projects (CyberKavach, Zero Trace, SARvatra, AutoPatch-AI, Skill Development Portal, ShopNest, TechPath), technical skills, hackathons, or contact details!`;
}

async function queryBackendAI(question: string): Promise<string | null> {
  try {
    const res = await fetch('/api/ai/chat', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ question }),
    });
    if (!res.ok) return null;
    const data = await res.json();
    return typeof data?.reply === 'string' ? data.reply : null;
  } catch {
    return null;
  }
}

export function AIAssistant({
  open,
  onOpenChange,
  speechSupported,
  micSupported,
  isSpeaking,
  isListening,
  onSpeak,
  onStopSpeaking,
  onStartListening,
  onStopListening,
}: AIAssistantProps) {
  const [messages, setMessages] = useState<Message[]>([
    {
      id: 'welcome',
      role: 'assistant',
      text: 'Hi! I’m Gopal’s AI Portfolio Assistant. Ask me about his projects, cybersecurity work, tech stack, or internship availability.',
    },
  ]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const [autoSpeak, setAutoSpeak] = useState(true);
  const listRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    listRef.current?.scrollTo({ top: listRef.current.scrollHeight, behavior: 'smooth' });
  }, [messages, open]);

  const sendQuestion = async (raw: string) => {
    const text = raw.trim();
    if (!text || loading) return;

    const userMsg: Message = { id: `u-${Date.now()}`, role: 'user', text };
    setMessages((prev) => [...prev, userMsg]);
    setInput('');
    setLoading(true);

    const liveAnswer = await queryBackendAI(text);
    const replyText = liveAnswer || generateGroundedReply(text);

    const aiMsg: Message = { id: `a-${Date.now()}`, role: 'assistant', text: replyText };
    setMessages((prev) => [...prev, aiMsg]);
    setLoading(false);

    if (autoSpeak && speechSupported) {
      onSpeak(replyText);
    }
  };

  return (
    <>
      {/* Floating Trigger */}
      {!open && (
        <button
          type="button"
          onClick={() => onOpenChange(true)}
          className="btn-primary"
          aria-label="Open AI Portfolio Assistant"
          style={{
            position: 'fixed',
            left: 22,
            bottom: 22,
            zIndex: 45,
            borderRadius: '999px',
            padding: '0.72rem 1.15rem',
            fontSize: '0.86rem',
          }}
        >
          <Bot size={17} />
          Ask AI • Voice
        </button>
      )}

      <AnimatePresence>
        {open && (
          <motion.aside
            aria-label="AI Portfolio Assistant"
            initial={{ opacity: 0, y: 20, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 16, scale: 0.96 }}
            transition={{ duration: 0.2 }}
            className="glass-panel"
            style={{
              position: 'fixed',
              left: 16,
              bottom: 16,
              zIndex: 90,
              width: 'min(385px, calc(100vw - 32px))',
              borderRadius: '20px',
              overflow: 'hidden',
              borderColor: 'rgba(59, 130, 246, 0.38)',
              boxShadow: '0 24px 60px rgba(0, 0, 0, 0.65)',
              display: 'flex',
              flexDirection: 'column',
            }}
          >
            {/* Header */}
            <div
              style={{
                padding: '0.9rem 1rem',
                borderBottom: '1px solid rgba(255, 255, 255, 0.08)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                background: 'rgba(15, 23, 42, 0.85)',
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                <Sparkles size={16} color="#38bdf8" />
                <div>
                  <div className="font-display" style={{ fontSize: '0.92rem', fontWeight: 700 }}>
                    Gopal&apos;s AI Assistant
                  </div>
                  <div className="font-mono" style={{ fontSize: '0.68rem', color: '#5eead4' }}>
                    {isSpeaking ? 'Speaking...' : 'Grounded Portfolio Q&A'}
                  </div>
                </div>
              </div>

              <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                {speechSupported && (
                  <button
                    type="button"
                    aria-label={autoSpeak ? 'Mute voice replies' : 'Enable voice replies'}
                    title={autoSpeak ? 'Voice replies ON' : 'Voice replies OFF'}
                    onClick={() => {
                      if (isSpeaking) onStopSpeaking();
                      setAutoSpeak((v) => !v);
                    }}
                    style={iconBtnStyle}
                  >
                    {autoSpeak ? <Volume2 size={15} color="#38bdf8" /> : <VolumeX size={15} />}
                  </button>
                )}
                <button
                  type="button"
                  aria-label="Close AI Assistant"
                  onClick={() => {
                    onStopSpeaking();
                    onOpenChange(false);
                  }}
                  style={iconBtnStyle}
                >
                  <X size={16} />
                </button>
              </div>
            </div>

            {/* Messages */}
            <div
              ref={listRef}
              style={{
                padding: '0.9rem',
                maxHeight: 280,
                overflowY: 'auto',
                display: 'flex',
                flexDirection: 'column',
                gap: '0.7rem',
              }}
            >
              {messages.map((m) => (
                <div
                  key={m.id}
                  style={{
                    alignSelf: m.role === 'user' ? 'flex-end' : 'flex-start',
                    maxWidth: '86%',
                    padding: '0.65rem 0.85rem',
                    borderRadius: '12px',
                    fontSize: '0.86rem',
                    lineHeight: 1.5,
                    background:
                      m.role === 'user'
                        ? 'linear-gradient(135deg, #2563eb, #0891b2)'
                        : 'rgba(255, 255, 255, 0.06)',
                    color: '#f8fafc',
                    border:
                      m.role === 'assistant' ? '1px solid rgba(255,255,255,0.08)' : 'none',
                  }}
                >
                  {m.text}
                </div>
              ))}
              {loading && (
                <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>Thinking...</div>
              )}
            </div>

            {/* Quick Prompts */}
            <div
              style={{
                padding: '0 0.9rem 0.6rem',
                display: 'flex',
                flexWrap: 'wrap',
                gap: '6px',
              }}
            >
              {QUICK_PROMPTS.map((q) => (
                <button
                  key={q}
                  type="button"
                  onClick={() => sendQuestion(q)}
                  style={{
                    fontSize: '0.72rem',
                    padding: '4px 9px',
                    borderRadius: '999px',
                    border: '1px solid rgba(59, 130, 246, 0.3)',
                    background: 'rgba(59, 130, 246, 0.1)',
                    color: '#93c5fd',
                    cursor: 'pointer',
                  }}
                >
                  {q}
                </button>
              ))}
            </div>

            {/* Input */}
            <form
              onSubmit={(e) => {
                e.preventDefault();
                sendQuestion(input);
              }}
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '6px',
                padding: '0.75rem 0.9rem',
                borderTop: '1px solid rgba(255, 255, 255, 0.08)',
              }}
            >
              <input
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder="Ask about projects, skills..."
                style={{
                  flex: 1,
                  background: 'rgba(255, 255, 255, 0.05)',
                  border: '1px solid rgba(255, 255, 255, 0.1)',
                  borderRadius: '10px',
                  padding: '0.55rem 0.75rem',
                  color: '#f8fafc',
                  fontSize: '0.85rem',
                  outline: 'none',
                }}
              />
              {micSupported && (
                <button
                  type="button"
                  aria-label={isListening ? 'Stop voice input' : 'Start voice input'}
                  onClick={() =>
                    isListening
                      ? onStopListening()
                      : onStartListening((t) => sendQuestion(t))
                  }
                  style={{
                    ...iconBtnStyle,
                    background: isListening ? 'rgba(239, 68, 68, 0.25)' : iconBtnStyle.background,
                  }}
                >
                  {isListening ? <MicOff size={15} color="#fca5a5" /> : <Mic size={15} />}
                </button>
              )}
              <button
                type="submit"
                aria-label="Send question"
                style={{
                  ...iconBtnStyle,
                  background: '#2563eb',
                  color: '#fff',
                }}
              >
                <Send size={15} />
              </button>
            </form>
          </motion.aside>
        )}
      </AnimatePresence>
    </>
  );
}

const iconBtnStyle: React.CSSProperties = {
  width: 32,
  height: 32,
  borderRadius: '8px',
  border: '1px solid rgba(255, 255, 255, 0.1)',
  background: 'rgba(255, 255, 255, 0.05)',
  color: '#cbd5e1',
  display: 'grid',
  placeItems: 'center',
  cursor: 'pointer',
  flexShrink: 0,
};
