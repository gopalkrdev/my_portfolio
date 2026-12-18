import { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { motion } from 'framer-motion';
import { Cpu, ShieldCheck, Layers, Sparkles } from 'lucide-react';

type RoleKey = 'fullstack' | 'backend' | 'cyber' | 'aiml';

const ROLES: Record<
  RoleKey,
  {
    label: string;
    icon: typeof Layers;
    headline: string;
    skills: string[];
    proof: string;
  }
> = {
  fullstack: {
    label: 'Full-Stack SDE',
    icon: Layers,
    headline: 'End-to-end web apps from React/Next.js UI to PostgreSQL & Docker.',
    skills: ['React', 'Next.js', 'TypeScript', 'Node.js', 'Express.js', 'Prisma ORM', 'PostgreSQL', 'Docker'],
    proof: 'TechPath B.Tech & PaperVault (Supabase + Cloudinary)',
  },
  backend: {
    label: 'Backend & Python',
    icon: Cpu,
    headline: 'High-throughput REST/WebSocket APIs with FastAPI, Node.js, and SQL.',
    skills: ['Python', 'FastAPI', 'Node.js', 'WebSockets', 'REST APIs', 'PostgreSQL', 'SQLite', 'C++ DSA'],
    proof: 'PassiveShield (6,584 flows/sec) & C++ DSA Repository',
  },
  cyber: {
    label: 'Cybersecurity',
    icon: ShieldCheck,
    headline: 'Hybrid anomaly detection, FFT periodicity analysis & tamper-evident logging.',
    skills: ['Isolation Forest', 'SHA-256 Hash Chaining', 'Network Flow Analysis', 'Threat Detection', 'Privacy Hygiene'],
    proof: 'PassiveShield, CyberKavach & Zero Trace',
  },
  aiml: {
    label: 'AI / ML & Data',
    icon: Sparkles,
    headline: 'Applied ML models & geospatial raster pipelines for real-world problems.',
    skills: ['Python', 'NumPy', 'Pandas', 'Isolation Forest', 'h5py', 'rasterio'],
    proof: 'SARvatra (NASA Space Apps 2026) & PassiveShield',
  },
};

export function TechOrbit3D({ theme }: { theme: 'dark' | 'light' }) {
  const mountRef = useRef<HTMLDivElement | null>(null);
  const [activeRole, setActiveRole] = useState<RoleKey>('fullstack');

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    const width = container.clientWidth || 340;
    const height = container.clientHeight || 320;

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(45, width / height, 0.1, 50);
    camera.position.z = 5.4;

    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.setClearColor(0x000000, 0);
    container.appendChild(renderer.domElement);

    const isLight = theme === 'light';
    const primaryHex = isLight ? 0xea580c : 0x3b82f6;
    const secondaryHex = isLight ? 0xf97316 : 0x06b6d4;

    const group = new THREE.Group();
    scene.add(group);

    // Outer 3D Wireframe Icosahedron
    const icoGeo = new THREE.IcosahedronGeometry(1.65, 1);
    const icoMat = new THREE.MeshBasicMaterial({
      color: primaryHex,
      wireframe: true,
      transparent: true,
      opacity: isLight ? 0.45 : 0.35,
    });
    const ico = new THREE.Mesh(icoGeo, icoMat);
    group.add(ico);

    // Inner Glowing Core
    const coreGeo = new THREE.OctahedronGeometry(0.72, 0);
    const coreMat = new THREE.MeshBasicMaterial({
      color: secondaryHex,
      wireframe: true,
      transparent: true,
      opacity: isLight ? 0.7 : 0.65,
    });
    const core = new THREE.Mesh(coreGeo, coreMat);
    group.add(core);

    // Orbiting Nodes
    const ringGeo = new THREE.TorusGeometry(2.15, 0.018, 12, 80);
    const ringMat = new THREE.MeshBasicMaterial({
      color: secondaryHex,
      transparent: true,
      opacity: isLight ? 0.55 : 0.4,
    });
    const ring = new THREE.Mesh(ringGeo, ringMat);
    ring.rotation.x = Math.PI * 0.36;
    group.add(ring);

    // Orbiting Satellites
    const nodeGeo = new THREE.SphereGeometry(0.08, 16, 16);
    const nodeMat = new THREE.MeshBasicMaterial({ color: primaryHex });
    const nodes: THREE.Mesh[] = [];
    for (let i = 0; i < 6; i++) {
      const m = new THREE.Mesh(nodeGeo, nodeMat);
      const a = (i / 6) * Math.PI * 2;
      m.position.set(Math.cos(a) * 2.15, Math.sin(a) * 0.55, Math.sin(a) * 2.15);
      group.add(m);
      nodes.push(m);
    }

    let targetRx = 0;
    let targetRy = 0;

    const onPointerMove = (e: PointerEvent) => {
      const rect = container.getBoundingClientRect();
      const nx = ((e.clientX - rect.left) / rect.width) * 2 - 1;
      const ny = ((e.clientY - rect.top) / rect.height) * 2 - 1;
      targetRy = nx * 0.85;
      targetRx = ny * 0.6;
    };

    container.addEventListener('pointermove', onPointerMove);

    const onResize = () => {
      if (!container) return;
      const w = container.clientWidth || 340;
      const h = container.clientHeight || 320;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };
    window.addEventListener('resize', onResize);

    const clock = new THREE.Clock();
    let frameId = 0;

    const animate = () => {
      frameId = requestAnimationFrame(animate);
      const t = clock.getElapsedTime();

      group.rotation.y += (targetRy + t * 0.25 - group.rotation.y) * 0.05;
      group.rotation.x += (targetRx + Math.sin(t * 0.4) * 0.12 - group.rotation.x) * 0.05;
      core.rotation.y = -t * 0.55;
      core.rotation.x = t * 0.35;
      ring.rotation.z = t * 0.3;

      renderer.render(scene, camera);
    };

    animate();

    return () => {
      cancelAnimationFrame(frameId);
      container.removeEventListener('pointermove', onPointerMove);
      window.removeEventListener('resize', onResize);
      icoGeo.dispose();
      icoMat.dispose();
      coreGeo.dispose();
      coreMat.dispose();
      ringGeo.dispose();
      ringMat.dispose();
      nodeGeo.dispose();
      nodeMat.dispose();
      renderer.dispose();
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, [theme]);

  const role = ROLES[activeRole];

  return (
    <section id="ai-3d-lab" className="section-container" style={{ padding: '5rem 1.5rem' }}>
      <motion.div
        initial={{ opacity: 0, y: 18 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.5 }}
        className="glass-panel"
        style={{
          borderRadius: '22px',
          padding: 'clamp(1.5rem, 3.5vw, 2.5rem)',
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(290px, 1fr))',
          gap: '2rem',
          alignItems: 'center',
        }}
      >
        {/* Interactive 3D WebGL Sphere */}
        <div style={{ position: 'relative' }}>
          <div
            ref={mountRef}
            aria-label="Interactive 3D Tech Core"
            style={{
              width: '100%',
              height: 310,
              cursor: 'grab',
            }}
          />
          <div
            className="font-mono"
            style={{
              textAlign: 'center',
              fontSize: '0.72rem',
              color: 'var(--text-muted)',
              marginTop: '-10px',
            }}
          >
            INTERACTIVE 3D WEBGL CORE • MOVE CURSOR TO ROTATE
          </div>
        </div>

        {/* AI Role-Fit Explorer */}
        <div>
          <span
            className="font-mono"
            style={{ fontSize: '0.75rem', color: 'var(--accent-cyan)', letterSpacing: '0.09em' }}
          >
            3D &amp; AI ROLE EXPLORER
          </span>
          <h2
            className="font-display"
            style={{
              fontSize: 'clamp(1.65rem, 2.8vw, 2.25rem)',
              fontWeight: 800,
              marginTop: '0.35rem',
              marginBottom: '1rem',
            }}
          >
            Explore Role Fit in <span className="text-gradient">Real Time</span>
          </h2>

          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px', marginBottom: '1.25rem' }}>
            {(Object.keys(ROLES) as RoleKey[]).map((key) => {
              const Icon = ROLES[key].icon;
              const active = activeRole === key;
              return (
                <button
                  key={key}
                  type="button"
                  onClick={() => setActiveRole(key)}
                  style={{
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: '6px',
                    padding: '0.5rem 0.9rem',
                    borderRadius: '10px',
                    fontSize: '0.82rem',
                    fontWeight: 600,
                    cursor: 'pointer',
                    border: active
                      ? '1px solid var(--border-accent)'
                      : '1px solid var(--border-glass)',
                    background: active
                      ? theme === 'light'
                        ? 'rgba(249, 115, 22, 0.14)'
                        : 'rgba(59, 130, 246, 0.16)'
                      : 'transparent',
                    color: active ? 'var(--accent-blue)' : 'var(--text-muted)',
                  }}
                >
                  <Icon size={14} />
                  {ROLES[key].label}
                </button>
              );
            })}
          </div>

          <p style={{ color: 'var(--text-secondary)', fontSize: '0.95rem', marginBottom: '1rem' }}>
            {role.headline}
          </p>

          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '7px', marginBottom: '1.1rem' }}>
            {role.skills.map((s) => (
              <span
                key={s}
                className="font-mono"
                style={{
                  fontSize: '0.75rem',
                  padding: '5px 10px',
                  borderRadius: '8px',
                  background: theme === 'light' ? '#fff7ed' : 'rgba(255,255,255,0.05)',
                  border: '1px solid var(--border-glass)',
                  color: 'var(--text-primary)',
                }}
              >
                {s}
              </span>
            ))}
          </div>

          <div className="font-mono" style={{ fontSize: '0.78rem', color: 'var(--accent-blue)' }}>
            Verified Proof: {role.proof}
          </div>
        </div>
      </motion.div>
    </section>
  );
}
