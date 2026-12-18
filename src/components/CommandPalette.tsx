import { useEffect, useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  Search,
  ArrowRight,
  FolderGit2,
  Volume2,
  Bot,
  Copy,
  Compass,
  Briefcase,
  Terminal,
  FileText,
  Cpu,
  Award,
  X,
} from 'lucide-react';
import { PORTFOLIO_DATA, type ProjectCaseStudy } from '../data/portfolioData';

interface CommandPaletteProps {
  open: boolean;
  onClose: () => void;
  onSelectProject: (project: ProjectCaseStudy) => void;
  onOpenAI: () => void;
  onToggleVoiceIntro: () => void;
  onOpenRecruiterBrief: () => void;
  onOpenAdmin: () => void;
  onOpenTerminal: () => void;
  onOpenResume: () => void;
}

interface CommandItem {
  id: string;
  label: string;
  hint: string;
  group: 'Actions' | 'Navigation' | 'Projects' | 'Skills & Experience';
  icon: typeof Compass;
  run: () => void;
}

export function CommandPalette({
  open,
  onClose,
  onSelectProject,
  onOpenAI,
  onToggleVoiceIntro,
  onOpenRecruiterBrief,
  onOpenAdmin,
  onOpenTerminal,
  onOpenResume,
}: CommandPaletteProps) {
  const [query, setQuery] = useState('');
  const [selectedIndex, setSelectedIndex] = useState(0);

  const items = useMemo<CommandItem[]>(() => {
    const actions: CommandItem[] = [
      {
        id: 'act-resume',
        label: 'Preview & Download Resume (PDF)',
        hint: 'Gopal-Kumar-Resume.pdf',
        group: 'Actions',
        icon: FileText,
        run: () => {
          onClose();
          onOpenResume();
        },
      },
      {
        id: 'act-terminal',
        label: 'Open Developer Terminal (CLI)',
        hint: 'Interactive shell with live GitHub lookup',
        group: 'Actions',
        icon: Terminal,
        run: () => {
          onClose();
          onOpenTerminal();
        },
      },
      {
        id: 'act-admin',
        label: 'Open Portfolio Admin Studio',
        hint: 'Add projects, publish articles & view inbox',
        group: 'Actions',
        icon: Briefcase,
        run: () => {
          onClose();
          onOpenAdmin();
        },
      },
      {
        id: 'act-brief',
        label: 'Open 30-Second Recruiter Brief',
        hint: 'Role-fit lens, printable PDF & team summary',
        group: 'Actions',
        icon: Briefcase,
        run: () => {
          onClose();
          onOpenRecruiterBrief();
        },
      },
      {
        id: 'act-ai',
        label: 'Ask Gopal’s AI Assistant',
        hint: 'Interactive Q&A for recruiters & visitors',
        group: 'Actions',
        icon: Bot,
        run: () => {
          onClose();
          onOpenAI();
        },
      },
      {
        id: 'act-voice',
        label: 'Play / Stop Voice Intro',
        hint: 'Listen to Gopal’s spoken introduction',
        group: 'Actions',
        icon: Volume2,
        run: () => {
          onClose();
          onToggleVoiceIntro();
        },
      },
      {
        id: 'act-email',
        label: `Copy Email (${PORTFOLIO_DATA.profile.email})`,
        hint: 'Copy contact email to clipboard',
        group: 'Actions',
        icon: Copy,
        run: () => {
          navigator.clipboard.writeText(PORTFOLIO_DATA.profile.email);
          onClose();
        },
      },
    ];

    const nav: CommandItem[] = [
      { id: 'nav-home', label: 'Go to Home', hint: '#home', group: 'Navigation', icon: Compass, run: () => jump('#home') },
      { id: 'nav-about', label: 'Go to About Me', hint: '#about', group: 'Navigation', icon: Compass, run: () => jump('#about') },
      { id: 'nav-skills', label: 'Go to Technical Skills', hint: '#skills', group: 'Navigation', icon: Compass, run: () => jump('#skills') },
      { id: 'nav-projects', label: 'Go to Featured Projects', hint: '#projects', group: 'Navigation', icon: Compass, run: () => jump('#projects') },
      { id: 'nav-journey', label: 'Go to Journey & Education', hint: '#journey', group: 'Navigation', icon: Compass, run: () => jump('#journey') },
      { id: 'nav-contact', label: 'Go to Contact', hint: '#contact', group: 'Navigation', icon: Compass, run: () => jump('#contact') },
    ];

    const proj: CommandItem[] = PORTFOLIO_DATA.projects.map((p) => ({
      id: `proj-${p.id}`,
      label: p.title,
      hint: `${p.category} • ${p.status}`,
      group: 'Projects',
      icon: FolderGit2,
      run: () => {
        onClose();
        onSelectProject(p);
      },
    }));

    const skillsAndExp: CommandItem[] = [
      ...PORTFOLIO_DATA.skillCategories.map((c) => ({
        id: `skill-${c.id}`,
        label: `Skill: ${c.title}`,
        hint: c.items.join(', '),
        group: 'Skills & Experience' as const,
        icon: Cpu,
        run: () => jump('#skills'),
      })),
      ...PORTFOLIO_DATA.achievements.map((a, idx) => ({
        id: `ach-${idx}`,
        label: a.event,
        hint: `${a.role} • ${a.year}`,
        group: 'Skills & Experience' as const,
        icon: Award,
        run: () => jump('#achievements'),
      })),
    ];

    function jump(hash: string) {
      onClose();
      document.querySelector(hash)?.scrollIntoView({ behavior: 'smooth' });
    }

    return [...actions, ...nav, ...proj, ...skillsAndExp];
  }, [
    onClose,
    onOpenAI,
    onSelectProject,
    onToggleVoiceIntro,
    onOpenRecruiterBrief,
    onOpenAdmin,
    onOpenTerminal,
    onOpenResume,
  ]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return items;
    return items.filter(
      (i) => i.label.toLowerCase().includes(q) || i.hint.toLowerCase().includes(q)
    );
  }, [items, query]);

  useEffect(() => {
    setSelectedIndex(0);
  }, [query, open]);

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      } else if (e.key === 'ArrowDown') {
        e.preventDefault();
        setSelectedIndex((prev) => (filtered.length ? (prev + 1) % filtered.length : 0));
      } else if (e.key === 'ArrowUp') {
        e.preventDefault();
        setSelectedIndex((prev) =>
          filtered.length ? (prev - 1 + filtered.length) % filtered.length : 0
        );
      } else if (e.key === 'Enter' && filtered[selectedIndex]) {
        e.preventDefault();
        filtered[selectedIndex].run();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [open, filtered, selectedIndex, onClose]);

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-label="Command Palette"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          style={{
            position: 'fixed',
            inset: 0,
            zIndex: 110,
            background: 'rgba(6, 9, 19, 0.78)',
            backdropFilter: 'blur(8px)',
            display: 'flex',
            alignItems: 'flex-start',
            justifyContent: 'center',
            padding: '12vh 1rem 1rem',
          }}
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: -10 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.97, y: -8 }}
            transition={{ duration: 0.18 }}
            onClick={(e) => e.stopPropagation()}
            className="glass-panel"
            style={{
              width: '100%',
              maxWidth: 580,
              borderRadius: '18px',
              overflow: 'hidden',
              borderColor: 'rgba(59, 130, 246, 0.35)',
              boxShadow: '0 25px 70px rgba(0, 0, 0, 0.7)',
            }}
          >
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '10px',
                padding: '0.95rem 1.1rem',
                borderBottom: '1px solid rgba(255, 255, 255, 0.08)',
              }}
            >
              <Search size={18} color="#60a5fa" />
              <input
                autoFocus
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search projects, sections, or actions..."
                style={{
                  flex: 1,
                  background: 'transparent',
                  border: 'none',
                  outline: 'none',
                  color: '#f8fafc',
                  fontSize: '0.96rem',
                }}
              />
              <button
                type="button"
                aria-label="Close command palette"
                onClick={onClose}
                style={{
                  background: 'transparent',
                  border: 'none',
                  color: 'var(--text-muted)',
                  cursor: 'pointer',
                  display: 'grid',
                  placeItems: 'center',
                }}
              >
                <X size={16} />
              </button>
            </div>

            <div style={{ maxHeight: 360, overflowY: 'auto', padding: '0.55rem' }}>
              {filtered.length === 0 ? (
                <div style={{ padding: '1.5rem', textAlign: 'center', color: 'var(--text-muted)', fontSize: '0.9rem' }}>
                  No matching commands found.
                </div>
              ) : (
                filtered.map((item, idx) => {
                  const Icon = item.icon;
                  const active = idx === selectedIndex;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onClick={item.run}
                      onMouseEnter={() => setSelectedIndex(idx)}
                      style={{
                        width: '100%',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'space-between',
                        gap: '10px',
                        padding: '0.7rem 0.85rem',
                        borderRadius: '10px',
                        border: 'none',
                        background: active ? 'rgba(59, 130, 246, 0.16)' : 'transparent',
                        color: active ? '#f8fafc' : 'var(--text-secondary)',
                        cursor: 'pointer',
                        textAlign: 'left',
                      }}
                    >
                      <div style={{ display: 'flex', alignItems: 'center', gap: '10px', minWidth: 0 }}>
                        <Icon size={16} color={active ? '#60a5fa' : '#94a3b8'} />
                        <div style={{ overflow: 'hidden' }}>
                          <div style={{ fontSize: '0.9rem', fontWeight: 600, whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
                            {item.label}
                          </div>
                          <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>
                            {item.hint}
                          </div>
                        </div>
                      </div>
                      <ArrowRight size={14} color={active ? '#60a5fa' : 'transparent'} />
                    </button>
                  );
                })
              )}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
