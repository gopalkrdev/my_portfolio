import { useState, type ReactNode, type CSSProperties } from 'react';

interface TiltCard3DProps {
  children: ReactNode;
  accent?: string;
  className?: string;
  style?: CSSProperties;
  onClick?: () => void;
}

export function TiltCard3D({
  children,
  accent = '#00f5d4',
  className = '',
  style,
  onClick,
}: TiltCard3DProps) {
  const [transform, setTransform] = useState('rotateX(0deg) rotateY(0deg) scale3d(1,1,1)');
  const [spot, setSpot] = useState({ x: 50, y: 50, opacity: 0 });

  const handleMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width;
    const py = (e.clientY - rect.top) / rect.height;
    const rx = -(py - 0.5) * 12;
    const ry = (px - 0.5) * 12;

    setTransform(`rotateX(${rx}deg) rotateY(${ry}deg) scale3d(1.015, 1.015, 1.015)`);
    setSpot({ x: px * 100, y: py * 100, opacity: 1 });
  };

  const handleLeave = () => {
    setTransform('rotateX(0deg) rotateY(0deg) scale3d(1,1,1)');
    setSpot((prev) => ({ ...prev, opacity: 0 }));
  };

  return (
    <div style={{ perspective: '1100px' }}>
      <div
        onMouseMove={handleMove}
        onMouseLeave={handleLeave}
        onClick={onClick}
        className={`glass-panel ${className}`}
        style={{
          position: 'relative',
          overflow: 'hidden',
          borderRadius: '22px',
          transform,
          transformStyle: 'preserve-3d',
          transition: 'transform 0.2s cubic-bezier(0.22, 1, 0.36, 1), border-color 0.25s ease',
          cursor: onClick ? 'pointer' : 'default',
          ...style,
        }}
      >
        <div
          aria-hidden="true"
          style={{
            position: 'absolute',
            inset: 0,
            pointerEvents: 'none',
            opacity: spot.opacity,
            transition: 'opacity 0.25s ease',
            background: `radial-gradient(360px circle at ${spot.x}% ${spot.y}%, ${accent}26, transparent 65%)`,
          }}
        />
        <div style={{ position: 'relative', zIndex: 1 }}>{children}</div>
      </div>
    </div>
  );
}
