import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Terminal, X } from 'lucide-react';
import { PORTFOLIO_DATA, type ProjectCaseStudy } from '../data/portfolioData';

interface TerminalLine {
  id: string;
  type: 'cmd' | 'out' | 'err' | 'accent';
  text: string;
}

interface DeveloperTerminalProps {
  open: boolean;
  onClose: () => void;
  onSelectProject: (project: ProjectCaseStudy) => void;
}

const COMMANDS = [
  'help',
  'about',
  'whoami',
  'skills',
  'projects',
  'open passiveshield',
  'open papervault',
  'open techpath',
  'open sarvatra',
  'github',
  'education',
  'resume',
  'contact',
  'clear',
];

export function DeveloperTerminal({
  open,
  onClose,
  onSelectProject,
}: DeveloperTerminalProps) {
  const { profile, skillCategories, projects, education } = PORTFOLIO_DATA;
  const [input, setInput] = useState('');
  const [history, setHistory] = useState<string[]>([]);
  const [historyIdx, setHistoryIdx] = useState(-1);
  const [lines, setLines] = useState<TerminalLine[]>([
    {
      id: 'init-1',
      type: 'accent',
      text: `Gopal Kumar Interactive Shell v1.0 — Type "help" to see available commands.`,
    },
  ]);

  const scrollRef = useRef<HTMLDivElement | null>(null);
  const inputRef = useRef<HTMLInputElement | null>(null);

  useEffect(() => {
    if (open) {
      setTimeout(() => inputRef.current?.focus(), 60);
    }
  }, [open]);

  useEffect(() => {
    scrollRef.current?.scrollTo({ top: scrollRef.current.scrollHeight, behavior: 'smooth' });
  }, [lines]);

  const pushLines = (newLines: Omit<TerminalLine, 'id'>[]) => {
    setLines((prev) => [
      ...prev,
      ...newLines.map((l, idx) => ({ ...l, id: `${Date.now()}-${idx}-${Math.random()}` })),
    ]);
  };

  const runCommand = async (raw: string) => {
    const cmd = raw.trim();
    if (!cmd) return;

    setHistory((prev) => [cmd, ...prev.slice(0, 29)]);
    setHistoryIdx(-1);
    pushLines([{ type: 'cmd', text: `gopal@portfolio:~$ ${cmd}` }]);

    const lower = cmd.toLowerCase();

    if (lower === 'clear') {
      setLines([]);
      return;
    }

    if (lower === 'help') {
      pushLines([
        { type: 'accent', text: 'Available commands:' },
        { type: 'out', text: '  about / whoami      — Developer summary & current status' },
        { type: 'out', text: '  skills              — Technical stack by category' },
        { type: 'out', text: '  projects            — List all featured projects' },
        { type: 'out', text: '  open <project>      — Open project case study (e.g. open passiveshield)' },
        { type: 'out', text: '  github              — Fetch live GitHub profile stats (@gopalkrdev)' },
        { type: 'out', text: '  education           — Degree, college & ISRO certification' },
        { type: 'out', text: '  resume              — Open / download resume PDF' },
        { type: 'out', text: '  contact             — Jump to contact section' },
        { type: 'out', text: '  clear               — Clear terminal output' },
      ]);
      return;
    }

    if (lower === 'whoami' || lower === 'about') {
      pushLines([
        { type: 'accent', text: `${profile.name} — ${profile.positioning}` },
        { type: 'out', text: `Location: ${profile.location}` },
        { type: 'out', text: `Status:   ${profile.availability}` },
        { type: 'out', text: `Email:    ${profile.email}` },
      ]);
      return;
    }

    if (lower === 'skills') {
      pushLines(
        skillCategories.map((c) => ({
          type: 'out' as const,
          text: `[${c.title}] ${c.items.join(', ')}`,
        }))
      );
      return;
    }

    if (lower === 'projects') {
      pushLines([
        { type: 'accent', text: 'Featured Projects (type "open <name>" to inspect):' },
        ...projects.map((p) => ({
          type: 'out' as const,
          text: `• ${p.title} (${p.category}) — ${p.status}`,
        })),
      ]);
      return;
    }

    if (lower.startsWith('open ')) {
      const target = lower.replace('open ', '').trim();
      const found = projects.find(
        (p) => p.id.includes(target) || p.title.toLowerCase().includes(target)
      );
      if (!found) {
        pushLines([{ type: 'err', text: `Project "${target}" not found. Type "projects" to list.` }]);
        return;
      }
      pushLines([{ type: 'accent', text: `Opening case study: ${found.title}...` }]);
      onClose();
      onSelectProject(found);
      return;
    }

    if (lower === 'education') {
      pushLines([
        { type: 'accent', text: education.degree },
        { type: 'out', text: `${education.institution} (${education.status})` },
        { type: 'out', text: education.university },
        ...education.certifications.map((c) => ({ type: 'out' as const, text: `Cert: ${c}` })),
      ]);
      return;
    }

    if (lower === 'resume') {
      if (profile.resumeUrl) {
        window.open(profile.resumeUrl, '_blank', 'noopener,noreferrer');
        pushLines([{ type: 'accent', text: 'Opened resume PDF in a new tab.' }]);
      } else {
        pushLines([{ type: 'err', text: 'No resume PDF configured.' }]);
      }
      return;
    }

    if (lower === 'contact') {
      onClose();
      document.querySelector('#contact')?.scrollIntoView({ behavior: 'smooth' });
      return;
    }

    if (lower === 'github') {
      pushLines([{ type: 'out', text: 'Fetching live data from api.github.com/users/gopalkrdev...' }]);
      try {
        const res = await fetch('https://api.github.com/users/gopalkrdev');
        if (!res.ok) throw new Error('GitHub API error');
        const data = await res.json();
        pushLines([
          { type: 'accent', text: `@${data.login} (${data.name || 'Gopal Kumar'})` },
          {
            type: 'out',
            text: `Public Repos: ${data.public_repos} | Followers: ${data.followers} | Following: ${data.following}`,
          },
          { type: 'out', text: `Profile: ${data.html_url}` },
        ]);
      } catch {
        pushLines([{ type: 'err', text: 'Could not fetch GitHub API right now.' }]);
      }
      return;
    }

    pushLines([{ type: 'err', text: `Command not found: ${cmd}. Type "help" for options.` }]);
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'ArrowUp') {
      e.preventDefault();
      if (history.length === 0) return;
      const next = Math.min(historyIdx + 1, history.length - 1);
      setHistoryIdx(next);
      setInput(history[next]);
    } else if (e.key === 'ArrowDown') {
      e.preventDefault();
      if (historyIdx <= 0) {
        setHistoryIdx(-1);
        setInput('');
      } else {
        const next = historyIdx - 1;
        setHistoryIdx(next);
        setInput(history[next]);
      }
    } else if (e.key === 'Tab') {
      e.preventDefault();
      const match = COMMANDS.find((c) => c.startsWith(input.toLowerCase()));
      if (match) setInput(match);
    }
  };

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-label="Interactive Developer Terminal"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          style={{
            position: 'fixed',
            inset: 0,
            zIndex: 112,
            background: 'rgba(6, 9, 19, 0.82)',
            backdropFilter: 'blur(8px)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            padding: '1rem',
          }}
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 10 }}
            onClick={(e) => e.stopPropagation()}
            style={{
              width: '100%',
              maxWidth: 740,
              borderRadius: '16px',
              overflow: 'hidden',
              background: '#050811',
              border: '1px solid rgba(59, 130, 246, 0.4)',
              boxShadow: '0 28px 80px rgba(0, 0, 0, 0.78)',
            }}
          >
            {/* Title Bar */}
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                padding: '0.7rem 1rem',
                background: 'rgba(15, 23, 42, 0.95)',
                borderBottom: '1px solid rgba(255,255,255,0.08)',
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                <Terminal size={15} color="#38bdf8" />
                <span className="font-mono" style={{ fontSize: '0.78rem', color: '#cbd5e1' }}>
                  gopal@portfolio: ~ (interactive shell)
                </span>
              </div>
              <button
                type="button"
                aria-label="Close terminal"
                onClick={onClose}
                style={{
                  background: 'transparent',
                  border: 'none',
                  color: '#94a3b8',
                  cursor: 'pointer',
                }}
              >
                <X size={16} />
              </button>
            </div>

            {/* Output */}
            <div
              ref={scrollRef}
              onClick={() => inputRef.current?.focus()}
              className="font-mono"
              style={{
                height: 360,
                overflowY: 'auto',
                padding: '1rem',
                fontSize: '0.84rem',
                lineHeight: 1.6,
                display: 'flex',
                flexDirection: 'column',
                gap: '4px',
              }}
            >
              {lines.map((line) => (
                <div
                  key={line.id}
                  style={{
                    color:
                      line.type === 'cmd'
                        ? '#f8fafc'
                        : line.type === 'accent'
                          ? '#38bdf8'
                          : line.type === 'err'
                            ? '#fca5a5'
                            : '#94a3b8',
                    whiteSpace: 'pre-wrap',
                    wordBreak: 'break-word',
                  }}
                >
                  {line.text}
                </div>
              ))}

              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  const val = input;
                  setInput('');
                  runCommand(val);
                }}
                style={{ display: 'flex', alignItems: 'center', gap: '8px', marginTop: '4px' }}
              >
                <span style={{ color: '#14b8a6', fontWeight: 600 }}>gopal@portfolio:~$</span>
                <input
                  ref={inputRef}
                  type="text"
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  onKeyDown={handleKeyDown}
                  placeholder="type 'help' or 'github'..."
                  style={{
                    flex: 1,
                    background: 'transparent',
                    border: 'none',
                    outline: 'none',
                    color: '#f8fafc',
                    fontFamily: 'inherit',
                    fontSize: 'inherit',
                  }}
                />
              </form>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
