import { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { motion } from 'framer-motion';
import { Shield, Satellite, Box, RotateCw, Eye } from 'lucide-react';

type ModelType = 'shield' | 'satellite' | 'neural';

const MODEL_META: Record<
  ModelType,
  {
    label: string;
    icon: typeof Shield;
    title: string;
    project: string;
    description: string;
  }
> = {
  shield: {
    label: 'Cyber Shield',
    icon: Shield,
    title: '3D Cyber Defense Shield Model',
    project: 'Inspired by PassiveShield & CyberKavach',
    description:
      'Multi-layered 3D geodesic defense core with counter-rotating orbital rings and active threat-detection nodes.',
  },
  satellite: {
    label: 'SAR Satellite',
    icon: Satellite,
    title: '3D Orbital Radar Satellite Model',
    project: 'Inspired by SARvatra (NASA Space Apps 2026)',
    description:
      'Procedural 3D satellite featuring dual solar array wings, central payload bus, parabolic SAR dish, and scan cone.',
  },
  neural: {
    label: 'Neural Cube',
    icon: Box,
    title: '3D Neural Lattice Matrix Model',
    project: 'Inspired by AI/ML & Isolation Forest Pipelines',
    description:
      '3×3×3 interconnected 3D synaptic node lattice with dynamic bounding frame and real-time pulse rotation.',
  },
};

export function Models3DLab({ theme }: { theme: 'dark' | 'light' }) {
  const mountRef = useRef<HTMLDivElement | null>(null);
  const [activeModel, setActiveModel] = useState<ModelType>('satellite');
  const [wireframe, setWireframe] = useState(false);
  const [autoSpin, setAutoSpin] = useState(true);

  const autoSpinRef = useRef(autoSpin);
  useEffect(() => {
    autoSpinRef.current = autoSpin;
  }, [autoSpin]);

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    const width = container.clientWidth || 440;
    const height = container.clientHeight || 360;

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(42, width / height, 0.1, 60);
    camera.position.set(0, 0.5, 6.2);

    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.setClearColor(0x000000, 0);
    container.appendChild(renderer.domElement);

    // Lighting for solid 3D models
    const ambient = new THREE.AmbientLight(0xffffff, 0.7);
    scene.add(ambient);

    const keyLight = new THREE.DirectionalLight(
      theme === 'light' ? 0xffedd5 : 0x60a5fa,
      1.8
    );
    keyLight.position.set(4, 6, 5);
    scene.add(keyLight);

    const rimLight = new THREE.DirectionalLight(
      theme === 'light' ? 0xf97316 : 0x06b6d4,
      1.4
    );
    rimLight.position.set(-5, -3, -4);
    scene.add(rimLight);

    const isLight = theme === 'light';
    const primaryColor = isLight ? 0xea580c : 0x3b82f6;
    const secondaryColor = isLight ? 0xf97316 : 0x06b6d4;
    const accentColor = isLight ? 0x0f172a : 0xe2e8f0;

    const rootGroup = new THREE.Group();
    scene.add(rootGroup);

    const disposables: Array<{ dispose: () => void }> = [];

    if (activeModel === 'shield') {
      const coreGeo = new THREE.DodecahedronGeometry(1.15, 0);
      const coreMat = new THREE.MeshStandardMaterial({
        color: primaryColor,
        metalness: 0.65,
        roughness: 0.25,
        wireframe,
      });
      const core = new THREE.Mesh(coreGeo, coreMat);
      rootGroup.add(core);
      disposables.push(coreGeo, coreMat);

      const shellGeo = new THREE.IcosahedronGeometry(1.65, 1);
      const shellMat = new THREE.MeshBasicMaterial({
        color: secondaryColor,
        wireframe: true,
        transparent: true,
        opacity: 0.45,
      });
      const shell = new THREE.Mesh(shellGeo, shellMat);
      rootGroup.add(shell);
      disposables.push(shellGeo, shellMat);

      const ringGeo = new THREE.TorusGeometry(2.1, 0.035, 16, 80);
      const ringMat = new THREE.MeshStandardMaterial({
        color: accentColor,
        metalness: 0.7,
        roughness: 0.2,
      });
      const ring1 = new THREE.Mesh(ringGeo, ringMat);
      ring1.rotation.x = Math.PI * 0.4;
      const ring2 = new THREE.Mesh(ringGeo, ringMat);
      ring2.rotation.y = Math.PI * 0.4;
      rootGroup.add(ring1, ring2);
      disposables.push(ringGeo, ringMat);
    } else if (activeModel === 'satellite') {
      // Central Payload Bus
      const busGeo = new THREE.BoxGeometry(0.9, 0.9, 1.3);
      const busMat = new THREE.MeshStandardMaterial({
        color: accentColor,
        metalness: 0.7,
        roughness: 0.25,
        wireframe,
      });
      const bus = new THREE.Mesh(busGeo, busMat);
      rootGroup.add(bus);
      disposables.push(busGeo, busMat);

      // Dual Solar Array Wings
      const wingGeo = new THREE.BoxGeometry(1.75, 0.05, 0.75);
      const wingMat = new THREE.MeshStandardMaterial({
        color: primaryColor,
        metalness: 0.55,
        roughness: 0.3,
        wireframe,
      });
      const leftWing = new THREE.Mesh(wingGeo, wingMat);
      leftWing.position.set(-1.55, 0, 0);
      const rightWing = new THREE.Mesh(wingGeo, wingMat);
      rightWing.position.set(1.55, 0, 0);
      rootGroup.add(leftWing, rightWing);
      disposables.push(wingGeo, wingMat);

      // Connector Struts
      const strutGeo = new THREE.CylinderGeometry(0.04, 0.04, 3.2, 12);
      const strutMat = new THREE.MeshStandardMaterial({ color: secondaryColor });
      const strut = new THREE.Mesh(strutGeo, strutMat);
      strut.rotation.z = Math.PI / 2;
      rootGroup.add(strut);
      disposables.push(strutGeo, strutMat);

      // SAR Radar Dish + Scan Cone
      const dishGeo = new THREE.ConeGeometry(0.55, 0.35, 24, 1, true);
      const dishMat = new THREE.MeshStandardMaterial({
        color: secondaryColor,
        side: THREE.DoubleSide,
        metalness: 0.6,
        roughness: 0.25,
        wireframe,
      });
      const dish = new THREE.Mesh(dishGeo, dishMat);
      dish.position.set(0, -0.68, 0.2);
      dish.rotation.x = Math.PI;
      rootGroup.add(dish);
      disposables.push(dishGeo, dishMat);

      const beamGeo = new THREE.ConeGeometry(1.2, 1.8, 24, 1, true);
      const beamMat = new THREE.MeshBasicMaterial({
        color: secondaryColor,
        wireframe: true,
        transparent: true,
        opacity: 0.22,
      });
      const beam = new THREE.Mesh(beamGeo, beamMat);
      beam.position.set(0, -1.6, 0.2);
      rootGroup.add(beam);
      disposables.push(beamGeo, beamMat);

      rootGroup.rotation.x = 0.25;
      rootGroup.rotation.z = -0.15;
    } else {
      // 3x3x3 Neural Lattice Cube
      const nodeGeo = new THREE.SphereGeometry(0.14, 16, 16);
      const nodeMat = new THREE.MeshStandardMaterial({
        color: primaryColor,
        metalness: 0.5,
        roughness: 0.25,
        wireframe,
      });
      disposables.push(nodeGeo, nodeMat);

      const spacing = 0.82;
      for (let x = -1; x <= 1; x++) {
        for (let y = -1; y <= 1; y++) {
          for (let z = -1; z <= 1; z++) {
            const node = new THREE.Mesh(nodeGeo, nodeMat);
            node.position.set(x * spacing, y * spacing, z * spacing);
            rootGroup.add(node);
          }
        }
      }

      const frameGeo = new THREE.BoxGeometry(2.15, 2.15, 2.15);
      const frameMat = new THREE.MeshBasicMaterial({
        color: secondaryColor,
        wireframe: true,
        transparent: true,
        opacity: 0.45,
      });
      const frame = new THREE.Mesh(frameGeo, frameMat);
      rootGroup.add(frame);
      disposables.push(frameGeo, frameMat);
    }

    // Drag to Orbit 360°
    let isDragging = false;
    let prevX = 0;
    let prevY = 0;
    let velX = 0;
    let velY = 0;

    const onDown = (e: PointerEvent) => {
      isDragging = true;
      prevX = e.clientX;
      prevY = e.clientY;
    };
    const onMove = (e: PointerEvent) => {
      if (!isDragging) return;
      const dx = e.clientX - prevX;
      const dy = e.clientY - prevY;
      prevX = e.clientX;
      prevY = e.clientY;
      velY = dx * 0.012;
      velX = dy * 0.012;
      rootGroup.rotation.y += velY;
      rootGroup.rotation.x += velX;
    };
    const onUp = () => {
      isDragging = false;
    };

    const dom = renderer.domElement;
    dom.addEventListener('pointerdown', onDown);
    window.addEventListener('pointermove', onMove);
    window.addEventListener('pointerup', onUp);

    const onResize = () => {
      if (!container) return;
      const w = container.clientWidth || 440;
      const h = container.clientHeight || 360;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };
    window.addEventListener('resize', onResize);

    let frameId = 0;
    const animate = () => {
      frameId = requestAnimationFrame(animate);

      if (!isDragging) {
        if (autoSpinRef.current) {
          rootGroup.rotation.y += 0.008;
        }
        rootGroup.rotation.y += velY;
        rootGroup.rotation.x += velX;
        velX *= 0.92;
        velY *= 0.92;
      }

      renderer.render(scene, camera);
    };

    animate();

    return () => {
      cancelAnimationFrame(frameId);
      dom.removeEventListener('pointerdown', onDown);
      window.removeEventListener('pointermove', onMove);
      window.removeEventListener('pointerup', onUp);
      window.removeEventListener('resize', onResize);
      disposables.forEach((d) => d.dispose());
      renderer.dispose();
      if (dom.parentNode === container) {
        container.removeChild(dom);
      }
    };
  }, [activeModel, wireframe, theme]);

  const meta = MODEL_META[activeModel];

  return (
    <section id="models-3d" className="section-container" style={{ padding: '5rem 1.5rem' }}>
      <motion.div
        initial={{ opacity: 0, y: 18 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.5 }}
        className="glass-panel"
        style={{
          borderRadius: '22px',
          padding: 'clamp(1.5rem, 3.5vw, 2.5rem)',
        }}
      >
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(290px, 1fr))',
            gap: '2rem',
            alignItems: 'center',
          }}
        >
          {/* Left Info & Model Selector */}
          <div>
            <span
              className="font-mono"
              style={{ fontSize: '0.75rem', color: 'var(--accent-cyan)', letterSpacing: '0.09em' }}
            >
              INTERACTIVE 3D MODEL STUDIO
            </span>
            <h2
              className="font-display"
              style={{
                fontSize: 'clamp(1.7rem, 3vw, 2.35rem)',
                fontWeight: 800,
                marginTop: '0.35rem',
                marginBottom: '0.6rem',
              }}
            >
              {meta.title}
            </h2>
            <div className="font-mono" style={{ fontSize: '0.78rem', color: 'var(--accent-blue)', marginBottom: '0.85rem' }}>
              {meta.project}
            </div>
            <p style={{ color: 'var(--text-secondary)', fontSize: '0.95rem', marginBottom: '1.35rem' }}>
              {meta.description}
            </p>

            {/* 3D Model Tabs */}
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px', marginBottom: '1rem' }}>
              {(Object.keys(MODEL_META) as ModelType[]).map((key) => {
                const Icon = MODEL_META[key].icon;
                const active = activeModel === key;
                return (
                  <button
                    key={key}
                    type="button"
                    onClick={() => setActiveModel(key)}
                    style={{
                      display: 'inline-flex',
                      alignItems: 'center',
                      gap: '6px',
                      padding: '0.52rem 0.95rem',
                      borderRadius: '10px',
                      fontSize: '0.82rem',
                      fontWeight: 600,
                      cursor: 'pointer',
                      border: active ? '1px solid var(--border-accent)' : '1px solid var(--border-glass)',
                      background: active
                        ? theme === 'light'
                          ? 'rgba(249, 115, 22, 0.14)'
                          : 'rgba(59, 130, 246, 0.18)'
                        : 'transparent',
                      color: active ? 'var(--accent-blue)' : 'var(--text-muted)',
                    }}
                  >
                    <Icon size={14} />
                    {MODEL_META[key].label}
                  </button>
                );
              })}
            </div>

            {/* Viewer Controls */}
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
              <button
                type="button"
                onClick={() => setWireframe((v) => !v)}
                className="btn-ghost"
                style={{ padding: '0.45rem 0.9rem', fontSize: '0.8rem' }}
              >
                <Eye size={14} />
                {wireframe ? 'Solid PBR' : 'Wireframe'}
              </button>
              <button
                type="button"
                onClick={() => setAutoSpin((v) => !v)}
                className="btn-ghost"
                style={{ padding: '0.45rem 0.9rem', fontSize: '0.8rem' }}
              >
                <RotateCw size={14} />
                {autoSpin ? 'Pause Spin' : 'Auto Spin'}
              </button>
            </div>
          </div>

          {/* Right 3D Canvas */}
          <div style={{ position: 'relative' }}>
            <div
              ref={mountRef}
              aria-label={meta.title}
              style={{
                width: '100%',
                height: 350,
                borderRadius: '18px',
                border: '1px solid var(--border-glass)',
                background:
                  theme === 'light'
                    ? 'radial-gradient(circle at 50% 40%, rgba(249, 115, 22, 0.1), rgba(255, 255, 255, 0.9))'
                    : 'radial-gradient(circle at 50% 40%, rgba(59, 130, 246, 0.14), rgba(6, 9, 19, 0.9))',
                cursor: 'grab',
                touchAction: 'none',
              }}
            />
            <div
              className="font-mono"
              style={{
                textAlign: 'center',
                fontSize: '0.72rem',
                color: 'var(--text-muted)',
                marginTop: '8px',
              }}
            >
              DRAG TO ORBIT 360° • REAL-TIME THREE.JS MODEL
            </div>
          </div>
        </div>
      </motion.div>
    </section>
  );
}
