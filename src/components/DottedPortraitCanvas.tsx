import { useEffect, useRef, useState } from 'react';
import { RotateCcw, Sparkles } from 'lucide-react';

interface DotParticle {
  tx: number;
  ty: number;
  x: number;
  y: number;
  vx: number;
  vy: number;
  radius: number;
  r: number;
  g: number;
  b: number;
  alpha: number;
  delay: number;
}

interface DottedPortraitCanvasProps {
  imageSrc: string;
  name: string;
}

export function DottedPortraitCanvas({ imageSrc, name }: DottedPortraitCanvasProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const particlesRef = useRef<DotParticle[]>([]);
  const startTimeRef = useRef<number>(performance.now());
  const hasEnteredViewRef = useRef<boolean>(false);
  const mouseRef = useRef<{ x: number; y: number; active: boolean }>({
    x: -9999,
    y: -9999,
    active: false,
  });
  const [monoMode, setMonoMode] = useState(false);
  const monoRef = useRef(monoMode);

  useEffect(() => {
    monoRef.current = monoMode;
  }, [monoMode]);

  const replayAnimation = () => {
    const particles = particlesRef.current;
    for (let i = 0; i < particles.length; i++) {
      const p = particles[i];
      const angle = Math.random() * Math.PI * 2;
      const dist = 40 + Math.random() * 220;
      p.x = p.tx + Math.cos(angle) * dist;
      p.y = p.ty + Math.sin(angle) * dist;
      p.vx = 0;
      p.vy = 0;
    }
    startTimeRef.current = performance.now();
    hasEnteredViewRef.current = true;
  };

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const width = 460;
    const height = 520;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);

    canvas.width = width * dpr;
    canvas.height = height * dpr;
    ctx.scale(dpr, dpr);

    let frameId = 0;
    let isMounted = true;

    const img = new Image();
    img.crossOrigin = 'anonymous';
    img.src = imageSrc;

    img.onload = () => {
      if (!isMounted) return;

      // Sample image onto a clean grid for crisp dot-matrix look
      const cols = 92;
      const rows = 104;
      const off = document.createElement('canvas');
      off.width = cols;
      off.height = rows;
      const octx = off.getContext('2d');
      if (!octx) return;

      // Cover-fit image into sampling grid
      const imgAspect = img.width / img.height;
      const gridAspect = cols / rows;
      let sx = 0;
      let sy = 0;
      let sw = img.width;
      let sh = img.height;

      if (imgAspect > gridAspect) {
        sw = img.height * gridAspect;
        sx = (img.width - sw) / 2;
      } else {
        sh = img.width / gridAspect;
        sy = (img.height - sh) / 2;
      }

      octx.drawImage(img, sx, sy, sw, sh, 0, 0, cols, rows);
      const data = octx.getImageData(0, 0, cols, rows).data;

      // Estimate studio background color from top corners
      const tl = [data[0], data[1], data[2]];
      const trIdx = (cols - 1) * 4;
      const tr = [data[trIdx], data[trIdx + 1], data[trIdx + 2]];
      const bgR = (tl[0] + tr[0]) * 0.5;
      const bgG = (tl[1] + tr[1]) * 0.5;
      const bgB = (tl[2] + tr[2]) * 0.5;

      const cellW = width / cols;
      const cellH = height / rows;
      const particles: DotParticle[] = [];

      for (let y = 0; y < rows; y++) {
        for (let x = 0; x < cols; x++) {
          const i = (y * cols + x) * 4;
          const r = data[i];
          const g = data[i + 1];
          const b = data[i + 2];

          const luma = (0.299 * r + 0.587 * g + 0.114 * b) / 255;

          // Distance from studio background color
          const bgDist = Math.sqrt(
            (r - bgR) * (r - bgR) + (g - bgG) * (g - bgG) + (b - bgB) * (b - bgB)
          );

          // Normalized coordinates from center of person (face & torso)
          const nx = (x / cols - 0.5) * 2;
          const ny = (y / rows - 0.52) * 2;
          const radial = Math.sqrt(nx * nx * 1.15 + ny * ny * 0.78);

          // Fade out outer edges & flat studio background so only Gopal appears in dots
          const edgeMask = 1 - Math.min(1, Math.max(0, (radial - 0.55) / 0.45));
          const bgMask = Math.min(1, Math.max(0, (bgDist - 22) / 38));

          // Keep dark hair/suit even if near edge, remove bright background outside subject
          const isSubject = y > rows * 0.62 ? Math.max(bgMask, 0.35) : bgMask;
          const finalAlpha = Math.min(1, edgeMask * (0.15 + 0.85 * isSubject));

          if (finalAlpha < 0.12) continue;

          const tx = (x + 0.5) * cellW;
          const ty = (y + 0.5) * cellH;

          // Halftone dot radius: crisp & balanced
          const radius = 0.85 + luma * 1.35;

          const angle = Math.random() * Math.PI * 2;
          const scatterDist = 50 + Math.random() * 240;

          particles.push({
            tx,
            ty,
            x: tx + Math.cos(angle) * scatterDist,
            y: ty + Math.sin(angle) * scatterDist,
            vx: 0,
            vy: 0,
            radius,
            r,
            g,
            b,
            alpha: finalAlpha,
            delay: (y / rows) * 1450 + Math.random() * 450,
          });
        }
      }

      particlesRef.current = particles;
      startTimeRef.current = performance.now();

      const observer = new IntersectionObserver(
        (entries) => {
          for (const entry of entries) {
            if (entry.isIntersecting && !hasEnteredViewRef.current) {
              hasEnteredViewRef.current = true;
              startTimeRef.current = performance.now();
              observer.disconnect();
              break;
            }
          }
        },
        { threshold: 0.25 }
      );
      observer.observe(canvas);

      const render = (now: number) => {
        if (!isMounted) return;
        frameId = requestAnimationFrame(render);

        ctx.clearRect(0, 0, width, height);

        if (!hasEnteredViewRef.current) return;

        const elapsed = now - startTimeRef.current;
        const mouse = mouseRef.current;
        const isMono = monoRef.current;

        for (let i = 0; i < particles.length; i++) {
          const p = particles[i];
          const t = Math.min(1, Math.max(0, (elapsed - p.delay) / 1650));
          if (t <= 0) continue;

          // Medium-slow graceful spring toward target position
          const spring = 0.04 + t * 0.045;
          p.vx += (p.tx - p.x) * spring;
          p.vy += (p.ty - p.y) * spring;

          // Interactive cursor repel
          if (mouse.active) {
            const dx = p.x - mouse.x;
            const dy = p.y - mouse.y;
            const distSq = dx * dx + dy * dy;
            const maxR = 68;
            if (distSq < maxR * maxR && distSq > 0.1) {
              const dist = Math.sqrt(distSq);
              const force = ((maxR - dist) / maxR) * 3.8;
              p.vx += (dx / dist) * force;
              p.vy += (dy / dist) * force;
            }
          }

          p.vx *= 0.82;
          p.vy *= 0.82;
          p.x += p.vx;
          p.y += p.vy;

          const drawAlpha = p.alpha * Math.min(1, t * 1.25);
          const isLightTheme = document.documentElement.dataset.theme === 'light';
          if (isMono) {
            const lum = Math.round(0.299 * p.r + 0.587 * p.g + 0.114 * p.b);
            if (isLightTheme) {
              const shade = Math.max(15, 210 - lum);
              ctx.fillStyle = `rgba(${Math.min(255, shade + 40)}, ${Math.round(shade * 0.6)}, 20, ${drawAlpha})`;
            } else {
              const cR = Math.min(255, Math.round(lum * 0.85 + 20));
              const cG = Math.min(255, Math.round(lum * 1.02 + 35));
              const cB = Math.min(255, Math.round(lum * 1.08 + 45));
              ctx.fillStyle = `rgba(${cR}, ${cG}, ${cB}, ${drawAlpha})`;
            }
          } else if (isLightTheme) {
            // Keep crisp contrast against white background by darkening very bright pixels slightly
            const darken = p.r > 210 && p.g > 210 && p.b > 210 ? 0.52 : 0.88;
            ctx.fillStyle = `rgba(${Math.round(p.r * darken)}, ${Math.round(p.g * darken)}, ${Math.round(p.b * darken)}, ${drawAlpha})`;
          } else {
            ctx.fillStyle = `rgba(${p.r}, ${p.g}, ${p.b}, ${drawAlpha})`;
          }

          ctx.beginPath();
          ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
          ctx.fill();
        }
      };

      frameId = requestAnimationFrame(render);
    };

    return () => {
      isMounted = false;
      cancelAnimationFrame(frameId);
    };
  }, [imageSrc]);

  const handlePointerMove = (e: React.PointerEvent<HTMLCanvasElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const scaleX = 460 / rect.width;
    const scaleY = 520 / rect.height;
    mouseRef.current = {
      x: (e.clientX - rect.left) * scaleX,
      y: (e.clientY - rect.top) * scaleY,
      active: true,
    };
  };

  const handlePointerLeave = () => {
    mouseRef.current.active = false;
  };

  return (
    <div
      style={{
        position: 'relative',
        width: '100%',
        maxWidth: 460,
        margin: '0 auto',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
      }}
    >
      {/* Subtle Ambient Glow Behind Dotted Silhouette */}
      <div
        aria-hidden="true"
        style={{
          position: 'absolute',
          inset: '12% 14%',
          borderRadius: '50%',
          background:
            'radial-gradient(circle, rgba(0, 245, 212, 0.18) 0%, rgba(58, 134, 255, 0.1) 45%, transparent 72%)',
          filter: 'blur(36px)',
          pointerEvents: 'none',
        }}
      />

      <canvas
        ref={canvasRef}
        aria-label={`${name} dotted portrait`}
        onPointerMove={handlePointerMove}
        onPointerLeave={handlePointerLeave}
        style={{
          width: '100%',
          maxWidth: 460,
          height: 'auto',
          aspectRatio: '460 / 520',
          position: 'relative',
          zIndex: 1,
          cursor: 'crosshair',
        }}
      />

      {/* Minimal Floating Controls */}
      <div
        className="glass-panel"
        style={{
          position: 'relative',
          zIndex: 2,
          marginTop: '-12px',
          display: 'inline-flex',
          alignItems: 'center',
          gap: '8px',
          padding: '6px 10px',
          borderRadius: '999px',
        }}
      >
        <button
          type="button"
          onClick={replayAnimation}
          className="font-mono"
          style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: '5px',
            fontSize: '0.73rem',
            padding: '5px 11px',
            borderRadius: '999px',
            border: '1px solid rgba(0, 245, 212, 0.35)',
            background: 'rgba(0, 245, 212, 0.1)',
            color: '#00f5d4',
            cursor: 'pointer',
          }}
        >
          <RotateCcw size={12} />
          Replay Dots
        </button>

        <button
          type="button"
          onClick={() => setMonoMode((v) => !v)}
          className="font-mono"
          style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: '5px',
            fontSize: '0.73rem',
            padding: '5px 11px',
            borderRadius: '999px',
            border: '1px solid rgba(255, 255, 255, 0.12)',
            background: monoMode ? 'rgba(58, 134, 255, 0.22)' : 'rgba(255, 255, 255, 0.04)',
            color: monoMode ? '#a9c8ff' : 'var(--text-secondary)',
            cursor: 'pointer',
          }}
        >
          <Sparkles size={12} />
          {monoMode ? 'Cyan Mono' : 'True Color'}
        </button>
      </div>
    </div>
  );
}
