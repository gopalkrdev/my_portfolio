import { useEffect, useState } from 'react';
import { ArrowUp } from 'lucide-react';

export function BackToTop() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > 420);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  if (!visible) return null;

  return (
    <button
      type="button"
      aria-label="Back to top"
      onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
      className="glass-panel"
      style={{
        position: 'fixed',
        right: 22,
        bottom: 22,
        zIndex: 45,
        width: 42,
        height: 42,
        borderRadius: '12px',
        display: 'grid',
        placeItems: 'center',
        color: 'var(--text-primary)',
        cursor: 'pointer',
        borderColor: 'rgba(59, 130, 246, 0.35)',
      }}
    >
      <ArrowUp size={18} />
    </button>
  );
}
