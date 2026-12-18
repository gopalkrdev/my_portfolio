import { useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { BookOpen, Clock, ArrowUpRight, X, Search, Share2, Check } from 'lucide-react';

export interface ArticleItem {
  id: string;
  title: string;
  category: string;
  readTime: string;
  summary: string;
  content: string;
  tags: string[];
  publishedAt?: string;
}

export const DEFAULT_ARTICLES: ArticleItem[] = [
  {
    id: 'art-passiveshield',
    title: 'Building PassiveShield: Hybrid Rule + Isolation Forest Threat Detection',
    category: 'Cybersecurity & ML',
    readTime: '5 min read',
    summary:
      'How I combined FFT periodicity analysis, Isolation Forest anomaly scoring, and SHA-256 hash-chained SQLite logs in FastAPI.',
    content:
      'Network threat detection often faces a trade-off between deterministic rules and statistical anomaly models. In PassiveShield, I generated benign and simulated malicious network-flow data across six categories—including DDoS, command-and-control beaconing, DNS tunneling, reconnaissance, and exfiltration.\n\nBy pairing fast rule-based checks with an Isolation Forest model and FFT periodicity analysis, the prototype achieved a local synthetic benchmark of 5,000 flows at ~6,584 flows/second with a 0.411 ms P95 detection time. Real-time alerts stream to the dashboard over WebSockets, while every logged event is SHA-256 hash-chained in SQLite to preserve audit integrity.',
    tags: ['Python', 'FastAPI', 'Isolation Forest', 'WebSockets'],
  },
  {
    id: 'art-sarvatra',
    title: 'Mapping Floods Through Cloud Cover with NISAR SAR Data',
    category: 'Geospatial & AI',
    readTime: '4 min read',
    summary:
      'Lessons from Team SARvatra Labs at NASA Space Apps Challenge 2026 building a flood-extent tool for Sivasagar, Assam.',
    content:
      'During severe monsoon flooding, optical satellites are frequently blocked by thick cloud cover. For NASA Space Apps Challenge 2026, our 6-member team explored Synthetic Aperture Radar (SAR) data from NISAR, which penetrates clouds.\n\nUsing Python geospatial libraries (h5py and rasterio) behind a FastAPI service and a React frontend, we built a prototype focused on Sivasagar, Assam—turning complex radar backscatter arrays into clear, actionable flood-extent visualizations.',
    tags: ['React', 'FastAPI', 'Python', 'rasterio'],
  },
  {
    id: 'art-techpath-docker',
    title: 'Structuring TechPath B.Tech with Next.js, Prisma, PostgreSQL & Docker',
    category: 'Full-Stack Architecture',
    readTime: '4 min read',
    summary:
      'Why separating web and API layers with Docker Compose and Prisma seed workflows keeps student platforms maintainable.',
    content:
      'When building a full-stack learning platform, keeping local development reproducible is half the battle. In TechPath B.Tech, I separated the Next.js frontend and Node.js API while running PostgreSQL inside Docker Compose.\n\nUsing Prisma ORM schemas and deterministic seed scripts allowed subject-wise and lesson-based content to stay synchronized across environments without manual SQL setup.',
    tags: ['Next.js', 'Node.js', 'Prisma', 'PostgreSQL', 'Docker'],
  },
];

interface ArticlesSectionProps {
  dynamicArticles: ArticleItem[];
}

export function ArticlesSection({ dynamicArticles }: ArticlesSectionProps) {
  const [activeArticle, setActiveArticle] = useState<ArticleItem | null>(null);
  const [search, setSearch] = useState('');
  const [selectedCat, setSelectedCat] = useState('All');
  const [copiedShare, setCopiedShare] = useState(false);

  const allArticles = useMemo(() => [...dynamicArticles, ...DEFAULT_ARTICLES], [dynamicArticles]);

  const categories = useMemo(
    () => ['All', ...Array.from(new Set(allArticles.map((a) => a.category)))],
    [allArticles]
  );

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    return allArticles.filter((a) => {
      const catMatch = selectedCat === 'All' || a.category === selectedCat;
      const qMatch =
        !q ||
        a.title.toLowerCase().includes(q) ||
        a.summary.toLowerCase().includes(q) ||
        a.tags.some((t) => t.toLowerCase().includes(q));
      return catMatch && qMatch;
    });
  }, [allArticles, search, selectedCat]);

  return (
    <section id="articles" className="section-container" style={{ padding: '5.5rem 1.5rem' }}>
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.55 }}
        style={{ marginBottom: '1.75rem' }}
      >
        <span
          className="font-mono"
          style={{ fontSize: '0.76rem', color: 'var(--accent-cyan)', letterSpacing: '0.09em' }}
        >
          THOUGHTS, BUILDS &amp; DISCOVERIES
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
          Technical Writeups &amp; Learnings
        </h2>
      </motion.div>

      <div
        style={{
          display: 'flex',
          flexWrap: 'wrap',
          justifyContent: 'space-between',
          gap: '0.85rem',
          marginBottom: '1.75rem',
          alignItems: 'center',
        }}
      >
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '6px' }}>
          {categories.map((cat) => {
            const active = selectedCat === cat;
            return (
              <button
                key={cat}
                type="button"
                onClick={() => setSelectedCat(cat)}
                style={{
                  padding: '0.42rem 0.9rem',
                  borderRadius: '9px',
                  fontSize: '0.8rem',
                  fontWeight: 600,
                  cursor: 'pointer',
                  border: active ? '1px solid var(--border-accent)' : '1px solid var(--border-glass)',
                  background: active ? 'rgba(59, 130, 246, 0.14)' : 'transparent',
                  color: active ? 'var(--accent-blue)' : 'var(--text-muted)',
                }}
              >
                {cat}
              </button>
            );
          })}
        </div>

        <div style={{ position: 'relative', minWidth: 230 }}>
          <Search
            size={14}
            color="var(--text-muted)"
            style={{ position: 'absolute', left: 11, top: '50%', transform: 'translateY(-50%)' }}
          />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search articles..."
            style={{
              width: '100%',
              padding: '0.48rem 0.85rem 0.48rem 2rem',
              borderRadius: '10px',
              border: '1px solid var(--border-glass)',
              background: 'rgba(148, 163, 184, 0.08)',
              color: 'var(--text-primary)',
              fontSize: '0.84rem',
            }}
          />
        </div>
      </div>

      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
          gap: '1.25rem',
        }}
      >
        {filtered.map((art, idx) => (
          <motion.article
            key={art.id}
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4, delay: idx * 0.05 }}
            className="glass-panel"
            style={{
              borderRadius: '18px',
              padding: '1.5rem',
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'space-between',
            }}
          >
            <div>
              <div
                style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  marginBottom: '0.85rem',
                  gap: '8px',
                }}
              >
                <span
                  className="font-mono"
                  style={{
                    fontSize: '0.72rem',
                    padding: '4px 10px',
                    borderRadius: '999px',
                    background: 'rgba(59, 130, 246, 0.14)',
                    border: '1px solid rgba(59, 130, 246, 0.3)',
                    color: '#93c5fd',
                  }}
                >
                  {art.category}
                </span>
                <span
                  className="font-mono"
                  style={{
                    fontSize: '0.72rem',
                    color: 'var(--text-muted)',
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: '4px',
                  }}
                >
                  <Clock size={12} /> {art.readTime}
                </span>
              </div>

              <h3 className="font-display" style={{ fontSize: '1.16rem', fontWeight: 700, marginBottom: '0.55rem' }}>
                {art.title}
              </h3>

              <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem', marginBottom: '1.15rem' }}>
                {art.summary}
              </p>
            </div>

            <div
              style={{
                paddingTop: '0.85rem',
                borderTop: '1px solid rgba(255,255,255,0.07)',
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
              }}
            >
              <button
                type="button"
                onClick={() => setActiveArticle(art)}
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '6px',
                  background: 'transparent',
                  border: 'none',
                  color: '#38bdf8',
                  fontWeight: 600,
                  fontSize: '0.86rem',
                  cursor: 'pointer',
                  padding: 0,
                }}
              >
                <BookOpen size={15} /> Read Article <ArrowUpRight size={14} />
              </button>
            </div>
          </motion.article>
        ))}
      </div>

      <AnimatePresence>
        {activeArticle && (
          <motion.div
            role="dialog"
            aria-modal="true"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setActiveArticle(null)}
            style={{
              position: 'fixed',
              inset: 0,
              zIndex: 105,
              background: 'rgba(6, 9, 19, 0.85)',
              backdropFilter: 'blur(10px)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              padding: '1.25rem',
            }}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.96, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 10 }}
              onClick={(e) => e.stopPropagation()}
              className="glass-panel"
              style={{
                width: '100%',
                maxWidth: 680,
                maxHeight: '85vh',
                overflowY: 'auto',
                borderRadius: '20px',
                padding: '2rem',
              }}
            >
              <button
                type="button"
                aria-label="Close article"
                onClick={() => setActiveArticle(null)}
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

              <span className="font-mono" style={{ fontSize: '0.74rem', color: '#38bdf8' }}>
                {activeArticle.category} • {activeArticle.readTime}
              </span>
              <h3 className="font-display" style={{ fontSize: '1.6rem', fontWeight: 800, margin: '0.45rem 0 1rem' }}>
                {activeArticle.title}
              </h3>

              <div style={{ display: 'grid', gap: '1rem', color: 'var(--text-secondary)', fontSize: '0.96rem', lineHeight: 1.75 }}>
                {activeArticle.content.split('\n\n').map((para, i) => (
                  <p key={i}>{para}</p>
                ))}
              </div>

              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px', marginTop: '1.5rem', alignItems: 'center', justifyContent: 'space-between' }}>
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
                  {activeArticle.tags.map((tag) => (
                    <span
                      key={tag}
                      className="font-mono"
                      style={{
                        fontSize: '0.74rem',
                        padding: '4px 10px',
                        borderRadius: '8px',
                        background: 'rgba(255,255,255,0.05)',
                        border: '1px solid var(--border-glass)',
                        color: 'var(--text-muted)',
                      }}
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                <button
                  type="button"
                  onClick={() => {
                    navigator.clipboard.writeText(window.location.href);
                    setCopiedShare(true);
                    setTimeout(() => setCopiedShare(false), 2000);
                  }}
                  className="btn-ghost"
                  style={{ padding: '0.42rem 0.85rem', fontSize: '0.78rem' }}
                >
                  {copiedShare ? <Check size={13} /> : <Share2 size={13} />}
                  {copiedShare ? 'Link Copied' : 'Share'}
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
