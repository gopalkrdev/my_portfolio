import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Lock, Plus, Trash2, X, Database, Mail, FolderPlus, FileText } from 'lucide-react';
import type { ProjectCaseStudy, ProjectCategory } from '../data/portfolioData';
import type { ArticleItem } from './ArticlesSection';

interface AdminMessage {
  id: string;
  name: string;
  email: string;
  phone?: string;
  subject: string;
  message: string;
  created_at: string;
}

interface AdminDashboardProps {
  open: boolean;
  onClose: () => void;
  dynamicProjects: ProjectCaseStudy[];
  dynamicArticles: ArticleItem[];
  onRefreshData: () => void;
}

export function AdminDashboard({
  open,
  onClose,
  dynamicProjects,
  dynamicArticles,
  onRefreshData,
}: AdminDashboardProps) {
  const [password, setPassword] = useState('');
  const [unlocked, setUnlocked] = useState(false);
  const [cloudConnected, setCloudConnected] = useState(false);
  const [authError, setAuthError] = useState('');
  const [tab, setTab] = useState<'projects' | 'articles' | 'messages'>('projects');
  const [messages, setMessages] = useState<AdminMessage[]>([]);
  const [statusMsg, setStatusMsg] = useState('');

  // Project form
  const [pTitle, setPTitle] = useState('');
  const [pCategory, setPCategory] = useState<ProjectCategory>('Web Development');
  const [pStatus, setPStatus] = useState('Live Project');
  const [pTagline, setPTagline] = useState('');
  const [pOverview, setPOverview] = useState('');
  const [pStack, setPStack] = useState('React, TypeScript, Node.js');
  const [pGithub, setPGithub] = useState('');
  const [pLive, setPLive] = useState('');

  // Article form
  const [aTitle, setATitle] = useState('');
  const [aCategory, setACategory] = useState('Engineering');
  const [aSummary, setASummary] = useState('');
  const [aContent, setAContent] = useState('');
  const [aTags, setATags] = useState('React, Architecture');

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setAuthError('');
    try {
      const res = await fetch('/api/admin/verify', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ password }),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) {
        setAuthError(data?.error || 'Login failed.');
        return;
      }
      setUnlocked(true);
      setCloudConnected(Boolean(data?.cloudConnected));
      fetchMessages(password);
    } catch {
      setAuthError('Unable to reach server.');
    }
  };

  const fetchMessages = async (pwd: string) => {
    try {
      const res = await fetch('/api/admin/messages', {
        headers: { 'x-admin-password': pwd },
      });
      const data = await res.json().catch(() => ({}));
      if (res.ok && Array.isArray(data?.messages)) {
        setMessages(data.messages);
      }
    } catch {
      // Ignore
    }
  };

  const createProject = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatusMsg('');
    const res = await fetch('/api/projects', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'x-admin-password': password,
      },
      body: JSON.stringify({
        title: pTitle,
        category: pCategory,
        status: pStatus,
        tagline: pTagline,
        overview: pOverview || pTagline,
        stack: pStack,
        githubUrl: pGithub,
        liveUrl: pLive,
      }),
    });
    const data = await res.json().catch(() => ({}));
    if (!res.ok) {
      setStatusMsg(data?.error || 'Failed to add project.');
      return;
    }
    setPTitle('');
    setPTagline('');
    setPOverview('');
    setPGithub('');
    setPLive('');
    setStatusMsg('Project added to cloud database!');
    onRefreshData();
  };

  const deleteProject = async (id: string) => {
    await fetch(`/api/projects?id=${encodeURIComponent(id)}`, {
      method: 'DELETE',
      headers: { 'x-admin-password': password },
    });
    onRefreshData();
  };

  const createArticle = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatusMsg('');
    const res = await fetch('/api/articles', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'x-admin-password': password,
      },
      body: JSON.stringify({
        title: aTitle,
        category: aCategory,
        summary: aSummary,
        content: aContent,
        tags: aTags,
      }),
    });
    const data = await res.json().catch(() => ({}));
    if (!res.ok) {
      setStatusMsg(data?.error || 'Failed to publish article.');
      return;
    }
    setATitle('');
    setASummary('');
    setAContent('');
    setStatusMsg('Article published!');
    onRefreshData();
  };

  const deleteArticle = async (id: string) => {
    await fetch(`/api/articles?id=${encodeURIComponent(id)}`, {
      method: 'DELETE',
      headers: { 'x-admin-password': password },
    });
    onRefreshData();
  };

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-label="Admin Studio"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          style={{
            position: 'fixed',
            inset: 0,
            zIndex: 115,
            background: 'rgba(6, 9, 19, 0.86)',
            backdropFilter: 'blur(10px)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            padding: '1.25rem',
          }}
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 14 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 10 }}
            onClick={(e) => e.stopPropagation()}
            className="glass-panel"
            style={{
              width: '100%',
              maxWidth: 760,
              maxHeight: '88vh',
              overflowY: 'auto',
              borderRadius: '20px',
              padding: '2rem',
            }}
          >
            <button
              type="button"
              aria-label="Close Admin Studio"
              onClick={onClose}
              style={{
                float: 'right',
                width: 34,
                height: 34,
                borderRadius: '50%',
                border: '1px solid rgba(255,255,255,0.14)',
                background: 'rgba(15, 23, 42, 0.9)',
                color: '#fff',
                display: 'grid',
                placeItems: 'center',
                cursor: 'pointer',
              }}
            >
              <X size={17} />
            </button>

            <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '0.35rem' }}>
              <Lock size={16} color="#38bdf8" />
              <span className="font-mono" style={{ fontSize: '0.74rem', color: '#38bdf8' }}>
                PORTFOLIO ADMIN STUDIO
              </span>
            </div>
            <h2 className="font-display" style={{ fontSize: '1.55rem', fontWeight: 800, marginBottom: '1.25rem' }}>
              Manage Projects, Articles &amp; Inquiries
            </h2>

            {!unlocked ? (
              <form onSubmit={handleLogin} style={{ display: 'grid', gap: '0.9rem', maxWidth: 420 }}>
                <p style={{ fontSize: '0.9rem', color: 'var(--text-secondary)' }}>
                  Enter your <code>ADMIN_PASSWORD</code> configured in Vercel Environment Variables.
                </p>
                <input
                  type="password"
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Admin Password"
                  style={inputStyle}
                />
                <button type="submit" className="btn-primary">
                  Unlock Admin Studio
                </button>
                {authError && <div style={{ color: '#fca5a5', fontSize: '0.85rem' }}>{authError}</div>}
              </form>
            ) : (
              <div>
                <div
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    flexWrap: 'wrap',
                    gap: '10px',
                    padding: '0.75rem 1rem',
                    borderRadius: '12px',
                    background: cloudConnected ? 'rgba(20, 184, 166, 0.1)' : 'rgba(245, 158, 11, 0.1)',
                    border: cloudConnected
                      ? '1px solid rgba(20, 184, 166, 0.3)'
                      : '1px solid rgba(245, 158, 11, 0.3)',
                    marginBottom: '1.25rem',
                    fontSize: '0.84rem',
                  }}
                >
                  <span style={{ display: 'inline-flex', alignItems: 'center', gap: '6px' }}>
                    <Database size={15} />
                    {cloudConnected
                      ? 'Supabase Cloud Database Connected'
                      : 'Supabase not connected yet — add SUPABASE_URL & SUPABASE_SERVICE_ROLE_KEY in Vercel.'}
                  </span>
                </div>

                {/* Tabs */}
                <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap', marginBottom: '1.25rem' }}>
                  {(
                    [
                      { id: 'projects', label: 'Projects', icon: FolderPlus },
                      { id: 'articles', label: 'Articles', icon: FileText },
                      { id: 'messages', label: `Messages (${messages.length})`, icon: Mail },
                    ] as const
                  ).map(({ id, label, icon: Icon }) => (
                    <button
                      key={id}
                      type="button"
                      onClick={() => {
                        setTab(id);
                        setStatusMsg('');
                      }}
                      style={{
                        display: 'inline-flex',
                        alignItems: 'center',
                        gap: '6px',
                        padding: '7px 14px',
                        borderRadius: '10px',
                        border:
                          tab === id
                            ? '1px solid rgba(59, 130, 246, 0.65)'
                            : '1px solid rgba(255,255,255,0.1)',
                        background: tab === id ? 'rgba(59, 130, 246, 0.18)' : 'rgba(255,255,255,0.03)',
                        color: tab === id ? '#93c5fd' : 'var(--text-secondary)',
                        fontSize: '0.84rem',
                        fontWeight: 600,
                        cursor: 'pointer',
                      }}
                    >
                      <Icon size={14} /> {label}
                    </button>
                  ))}
                </div>

                {statusMsg && (
                  <div style={{ marginBottom: '1rem', fontSize: '0.86rem', color: '#5eead4' }}>{statusMsg}</div>
                )}

                {tab === 'projects' && (
                  <div style={{ display: 'grid', gap: '1.5rem' }}>
                    <form onSubmit={createProject} style={{ display: 'grid', gap: '0.75rem' }}>
                      <input required value={pTitle} onChange={(e) => setPTitle(e.target.value)} placeholder="Project Title *" style={inputStyle} />
                      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0.75rem' }}>
                        <select value={pCategory} onChange={(e) => setPCategory(e.target.value as ProjectCategory)} style={{ ...inputStyle, background: '#0d1321' }}>
                          <option value="Web Development">Web Development</option>
                          <option value="Cybersecurity">Cybersecurity</option>
                          <option value="AI & Automation">AI &amp; Automation</option>
                        </select>
                        <input value={pStatus} onChange={(e) => setPStatus(e.target.value)} placeholder="Status / Metric" style={inputStyle} />
                      </div>
                      <input required value={pTagline} onChange={(e) => setPTagline(e.target.value)} placeholder="Short Tagline *" style={inputStyle} />
                      <textarea rows={2} value={pOverview} onChange={(e) => setPOverview(e.target.value)} placeholder="Project Overview" style={inputStyle} />
                      <input value={pStack} onChange={(e) => setPStack(e.target.value)} placeholder="Tech Stack (comma separated)" style={inputStyle} />
                      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0.75rem' }}>
                        <input value={pGithub} onChange={(e) => setPGithub(e.target.value)} placeholder="GitHub URL (optional)" style={inputStyle} />
                        <input value={pLive} onChange={(e) => setPLive(e.target.value)} placeholder="Live Demo URL (optional)" style={inputStyle} />
                      </div>
                      <button type="submit" className="btn-primary">
                        <Plus size={15} /> Add Project
                      </button>
                    </form>

                    {dynamicProjects.length > 0 && (
                      <div style={{ display: 'grid', gap: '0.6rem' }}>
                        {dynamicProjects.map((p) => (
                          <div key={p.id} style={listRowStyle}>
                            <span>
                              <strong>{p.title}</strong> <small style={{ color: 'var(--text-muted)' }}>({p.category})</small>
                            </span>
                            <button type="button" onClick={() => deleteProject(p.id)} style={delBtnStyle} aria-label="Delete project">
                              <Trash2 size={15} />
                            </button>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                )}

                {tab === 'articles' && (
                  <div style={{ display: 'grid', gap: '1.5rem' }}>
                    <form onSubmit={createArticle} style={{ display: 'grid', gap: '0.75rem' }}>
                      <input required value={aTitle} onChange={(e) => setATitle(e.target.value)} placeholder="Article Title *" style={inputStyle} />
                      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0.75rem' }}>
                        <input value={aCategory} onChange={(e) => setACategory(e.target.value)} placeholder="Category" style={inputStyle} />
                        <input value={aTags} onChange={(e) => setATags(e.target.value)} placeholder="Tags (comma separated)" style={inputStyle} />
                      </div>
                      <input required value={aSummary} onChange={(e) => setASummary(e.target.value)} placeholder="Short Summary *" style={inputStyle} />
                      <textarea required rows={4} value={aContent} onChange={(e) => setAContent(e.target.value)} placeholder="Full Article Content *" style={inputStyle} />
                      <button type="submit" className="btn-primary">
                        <Plus size={15} /> Publish Article
                      </button>
                    </form>

                    {dynamicArticles.length > 0 && (
                      <div style={{ display: 'grid', gap: '0.6rem' }}>
                        {dynamicArticles.map((a) => (
                          <div key={a.id} style={listRowStyle}>
                            <span>
                              <strong>{a.title}</strong>
                            </span>
                            <button type="button" onClick={() => deleteArticle(a.id)} style={delBtnStyle} aria-label="Delete article">
                              <Trash2 size={15} />
                            </button>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                )}

                {tab === 'messages' && (
                  <div style={{ display: 'grid', gap: '0.75rem' }}>
                    {messages.length === 0 ? (
                      <div style={{ color: 'var(--text-muted)', fontSize: '0.9rem' }}>
                        No stored messages in Supabase yet.
                      </div>
                    ) : (
                      messages.map((m) => (
                        <div key={m.id} style={{ ...listRowStyle, flexDirection: 'column', alignItems: 'flex-start', gap: '4px' }}>
                          <div style={{ fontWeight: 700 }}>{m.subject}</div>
                          <div style={{ fontSize: '0.82rem', color: '#93c5fd' }}>
                            {m.name} ({m.email}{m.phone ? ` • ${m.phone}` : ''})
                          </div>
                          <div style={{ fontSize: '0.88rem', color: 'var(--text-secondary)' }}>{m.message}</div>
                        </div>
                      ))
                    )}
                  </div>
                )}
              </div>
            )}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

const inputStyle: React.CSSProperties = {
  width: '100%',
  padding: '0.72rem 0.9rem',
  borderRadius: '10px',
  background: 'rgba(255, 255, 255, 0.04)',
  border: '1px solid rgba(255, 255, 255, 0.12)',
  color: '#f8fafc',
  fontSize: '0.88rem',
};

const listRowStyle: React.CSSProperties = {
  display: 'flex',
  justifyContent: 'space-between',
  alignItems: 'center',
  padding: '0.75rem 1rem',
  borderRadius: '10px',
  background: 'rgba(255,255,255,0.04)',
  border: '1px solid rgba(255,255,255,0.08)',
};

const delBtnStyle: React.CSSProperties = {
  background: 'transparent',
  border: 'none',
  color: '#fca5a5',
  cursor: 'pointer',
};
