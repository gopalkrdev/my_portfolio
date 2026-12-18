import { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { motion } from 'framer-motion';
import {
  Shield,
  Satellite,
  Box,
  Server,
  RotateCw,
  Eye,
  ZoomIn,
  ZoomOut,
  RotateCcw,
  Maximize2,
  Minimize2,
} from 'lucide-react';

type ModelType = 'shield' | 'neural' | 'infra' | 'satellite';

interface HotspotInfo {
  id: string;
  label: string;
  detail: string;
}

const MODEL_META: Record<
  ModelType,
  {
    label: string;
    icon: typeof Shield;
    title: string;
    project: string;
    description: string;
    hotspots: HotspotInfo[];
  }
> = {
  shield: {
    label: 'Cyber Defense',
    icon: Shield,
    title: 'Cyber Defense Shield Model',
    project: 'Inspired by PassiveShield & CyberKavach',
    description:
      'Multi-layered 3D geodesic defense core with counter-rotating orbital rings and perimeter security nodes.',
    hotspots: [
      { id: 'core', label: 'Geodesic Core', detail: 'Central rule + anomaly scoring engine.' },
      { id: 'ring', label: 'Security Rings', detail: 'Dual counter-rotating perimeter inspection layers.' },
      { id: 'shell', label: 'Wireframe Mesh', detail: 'Outer packet filtering & rate-limit boundary.' },
    ],
  },
  neural: {
    label: 'AI Neural Net',
    icon: Box,
    title: 'Artificial Intelligence Neural Lattice',
    project: 'Inspired by Isolation Forest & AI Pipelines',
    description:
      '3×3×3 interconnected 3D synaptic node lattice representing multi-dimensional feature extraction and anomaly scoring.',
    hotspots: [
      { id: 'nodes', label: 'Feature Nodes', detail: '27 spatial nodes representing input & hidden layers.' },
      { id: 'frame', label: 'Latent Bounds', detail: 'Decision boundary enclosing normal traffic clusters.' },
      { id: 'pulse', label: 'Signal Flow', detail: 'Continuous 3D rotation illustrating live inference.' },
    ],
  },
  infra: {
    label: 'Digital Infra',
    icon: Server,
    title: 'Digital Infrastructure & Server Topology',
    project: 'Inspired by Next.js + Node API + Docker PostgreSQL',
    description:
      '3D server rack cluster connected via network links with animated data packets flowing between services.',
    hotspots: [
      { id: 'racks', label: 'Server Racks', detail: 'Containerized web, API, and database service nodes.' },
      { id: 'links', label: 'Network Bus', detail: 'High-speed REST & WebSocket communication channels.' },
      { id: 'packets', label: 'Data Packets', detail: 'Animated payloads traversing client-to-DB pipelines.' },
    ],
  },
  satellite: {
    label: 'SAR Satellite',
    icon: Satellite,
    title: 'Orbital Radar Satellite (SAR)',
    project: 'Inspired by SARvatra (NASA Space Apps 2026)',
    description:
      'Procedural 3D satellite featuring dual solar array wings, central payload bus, parabolic SAR dish, and scan cone.',
    hotspots: [
      { id: 'bus', label: 'Payload Bus', detail: 'Houses telemetry & onboard radar signal processors.' },
      { id: 'wings', label: 'Solar Arrays', detail: 'Dual photovoltaic wings powering orbital operations.' },
      { id: 'dish', label: 'SAR Scan Cone', detail: 'Cloud-penetrating radar beam for flood mapping.' },
    ],
  },
};

export function Models3DLab({ theme }: { theme: 'dark' | 'light' }) {
  const stageWrapperRef = useRef<HTMLDivElement | null>(null);
  const mountRef = useRef<HTMLDivElement | null>(null);
  const [activeModel, setActiveModel] = useState<ModelType>('shield');
  const [activeHotspot, setActiveHotspot] = useState<string>(MODEL_META.shield.hotspots[0].id);
  const [wireframe, setWireframe] = useState(false);
  const [autoSpin, setAutoSpin] = useState(true);
  const [isFullscreen, setIsFullscreen] = useState(false);

  const autoSpinRef = useRef(autoSpin);
  const targetZoomRef = useRef(6.2);
  const resetTriggerRef = useRef(0);

  useEffect(() => {
    autoSpinRef.current = autoSpin;
  }, [autoSpin]);

  useEffect(() => {
    setActiveHotspot(MODEL_META[activeModel].hotspots[0].id);
  }, [activeModel]);

  useEffect(() => {
    const onFsChange = () => setIsFullscreen(Boolean(document.fullscreenElement));
    document.addEventListener('fullscreenchange', onFsChange);
    return () => document.removeEventListener('fullscreenchange', onFsChange);
  }, []);

  const toggleFullscreen = async () => {
    const el = stageWrapperRef.current;
    if (!el) return;
    if (!document.fullscreenElement) {
      await el.requestFullscreen().catch(() => undefined);
    } else {
      await document.exitFullscreen().catch(() => undefined);
    }
  };

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    const width = container.clientWidth || 440;
    const height = container.clientHeight || 360;

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(42, width / height, 0.1, 60);
    camera.position.set(0, 0.5, targetZoomRef.current);

    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.setClearColor(0x000000, 0);
    container.appendChild(renderer.domElement);

    const ambient = new THREE.AmbientLight(0xffffff, 0.72);
    scene.add(ambient);

    const keyLight = new THREE.DirectionalLight(theme === 'light' ? 0xffedd5 : 0x60a5fa, 1.8);
    keyLight.position.set(4, 6, 5);
    scene.add(keyLight);

    const rimLight = new THREE.DirectionalLight(theme === 'light' ? 0xf97316 : 0x06b6d4, 1.4);
    rimLight.position.set(-5, -3, -4);
    scene.add(rimLight);

    const isLight = theme === 'light';
    const primaryColor = isLight ? 0xea580c : 0x3b82f6;
    const secondaryColor = isLight ? 0xf97316 : 0x06b6d4;
    const accentColor = isLight ? 0x0f172a : 0xe2e8f0;

    const rootGroup = new THREE.Group();
    scene.add(rootGroup);

    const disposables: Array<{ dispose: () => void }> = [];
    const packetMeshes: Array<{ mesh: THREE.Mesh; offset: number; radius: number }> = [];

    if (activeModel === 'shield') {
      const coreGeo = new THREE.DodecahedronGeometry(1.15, 0);
      const coreMat = new THREE.MeshStandardMaterial({
        color: primaryColor,
        metalness: 0.65,
        roughness: 0.25,
        wireframe,
      });
      rootGroup.add(new THREE.Mesh(coreGeo, coreMat));
      disposables.push(coreGeo, coreMat);

      const shellGeo = new THREE.IcosahedronGeometry(1.65, 1);
      const shellMat = new THREE.MeshBasicMaterial({
        color: secondaryColor,
        wireframe: true,
        transparent: true,
        opacity: 0.45,
      });
      rootGroup.add(new THREE.Mesh(shellGeo, shellMat));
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
    } else if (activeModel === 'infra') {
      // 3D Server Racks + Network Links + Animated Data Packets
      const rackGeo = new THREE.BoxGeometry(0.65, 1.7, 0.65);
      const rackMat = new THREE.MeshStandardMaterial({
        color: accentColor,
        metalness: 0.65,
        roughness: 0.3,
        wireframe,
      });
      const ledGeo = new THREE.BoxGeometry(0.45, 0.08, 0.68);
      const ledMat = new THREE.MeshBasicMaterial({ color: secondaryColor });
      disposables.push(rackGeo, rackMat, ledGeo, ledMat);

      const rackPositions = [-1.45, 0, 1.45];
      rackPositions.forEach((rx) => {
        const rack = new THREE.Mesh(rackGeo, rackMat);
        rack.position.set(rx, 0, 0);
        rootGroup.add(rack);

        [-0.45, 0, 0.45].forEach((ly) => {
          const led = new THREE.Mesh(ledGeo, ledMat);
          led.position.set(rx, ly, 0);
          rootGroup.add(led);
        });
      });

      const busGeo = new THREE.CylinderGeometry(0.035, 0.035, 3.3, 12);
      const busMat = new THREE.MeshStandardMaterial({ color: primaryColor });
      const bus = new THREE.Mesh(busGeo, busMat);
      bus.rotation.z = Math.PI / 2;
      bus.position.y = -1.1;
      rootGroup.add(bus);
      disposables.push(busGeo, busMat);

      const pktGeo = new THREE.SphereGeometry(0.09, 14, 14);
      const pktMat = new THREE.MeshBasicMaterial({ color: secondaryColor });
      disposables.push(pktGeo, pktMat);
      for (let i = 0; i < 4; i++) {
        const pkt = new THREE.Mesh(pktGeo, pktMat);
        pkt.position.y = -1.1;
        rootGroup.add(pkt);
        packetMeshes.push({ mesh: pkt, offset: i * 1.5, radius: 1.45 });
      }
    } else if (activeModel === 'satellite') {
      const busGeo = new THREE.BoxGeometry(0.9, 0.9, 1.3);
      const busMat = new THREE.MeshStandardMaterial({
        color: accentColor,
        metalness: 0.7,
        roughness: 0.25,
        wireframe,
      });
      rootGroup.add(new THREE.Mesh(busGeo, busMat));
      disposables.push(busGeo, busMat);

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

      const strutGeo = new THREE.CylinderGeometry(0.04, 0.04, 3.2, 12);
      const strutMat = new THREE.MeshStandardMaterial({ color: secondaryColor });
      const strut = new THREE.Mesh(strutGeo, strutMat);
      strut.rotation.z = Math.PI / 2;
      rootGroup.add(strut);
      disposables.push(strutGeo, strutMat);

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
      rootGroup.add(new THREE.Mesh(frameGeo, frameMat));
      disposables.push(frameGeo, frameMat);
    }

    let isDragging = false;
    let prevX = 0;
    let prevY = 0;
    let velX = 0;
    let velY = 0;
    let lastResetSeen = resetTriggerRef.current;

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

    const clock = new THREE.Clock();
    let frameId = 0;
    const animate = () => {
      frameId = requestAnimationFrame(animate);
      const t = clock.getElapsedTime();

      if (resetTriggerRef.current !== lastResetSeen) {
        lastResetSeen = resetTriggerRef.current;
        rootGroup.rotation.set(activeModel === 'satellite' ? 0.25 : 0, 0, activeModel === 'satellite' ? -0.15 : 0);
        velX = 0;
        velY = 0;
      }

      camera.position.z += (targetZoomRef.current - camera.position.z) * 0.08;

      packetMeshes.forEach((p) => {
        p.mesh.position.x = Math.sin(t * 1.8 + p.offset) * p.radius;
      });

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
  const selectedHotspot = meta.hotspots.find((h) => h.id === activeHotspot) || meta.hotspots[0];

  return (
    <section id="models-3d" className="section-container" style={{ padding: '5rem 1.5rem' }}>
      <motion.div
        ref={stageWrapperRef}
        initial={{ opacity: 0, y: 18 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.5 }}
        className="glass-panel"
        style={{
          borderRadius: '22px',
          padding: 'clamp(1.5rem, 3.5vw, 2.5rem)',
          background: isFullscreen ? 'var(--bg-void)' : undefined,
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
              ENTER THE DIGITAL DIMENSION
            </span>
            <h2
              className="font-display"
              style={{
                fontSize: 'clamp(1.7rem, 3vw, 2.35rem)',
                fontWeight: 800,
                marginTop: '0.35rem',
                marginBottom: '0.5rem',
              }}
            >
              {meta.title}
            </h2>
            <div className="font-mono" style={{ fontSize: '0.78rem', color: 'var(--accent-blue)', marginBottom: '0.75rem' }}>
              {meta.project}
            </div>
            <p style={{ color: 'var(--text-secondary)', fontSize: '0.94rem', marginBottom: '1.2rem' }}>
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
                      padding: '0.5rem 0.9rem',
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

            {/* Interactive Hotspots */}
            <div style={{ marginBottom: '1rem' }}>
              <div className="font-mono" style={{ fontSize: '0.7rem', color: 'var(--text-muted)', marginBottom: '0.45rem' }}>
                INSPECT 3D LAYERS / HOTSPOTS
              </div>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '6px', marginBottom: '0.55rem' }}>
                {meta.hotspots.map((h) => {
                  const sel = h.id === selectedHotspot.id;
                  return (
                    <button
                      key={h.id}
                      type="button"
                      onClick={() => setActiveHotspot(h.id)}
                      className="font-mono"
                      style={{
                        fontSize: '0.72rem',
                        padding: '4px 10px',
                        borderRadius: '999px',
                        border: sel ? '1px solid var(--accent-cyan)' : '1px solid var(--border-glass)',
                        background: sel ? 'rgba(6, 182, 212, 0.12)' : 'transparent',
                        color: sel ? 'var(--accent-cyan)' : 'var(--text-muted)',
                        cursor: 'pointer',
                      }}
                    >
                      {h.label}
                    </button>
                  );
                })}
              </div>
              <div style={{ fontSize: '0.84rem', color: 'var(--text-secondary)' }}>
                <strong>{selectedHotspot.label}:</strong> {selectedHotspot.detail}
              </div>
            </div>

            {/* Viewer Controls */}
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '7px' }}>
              <button
                type="button"
                onClick={() => (targetZoomRef.current = Math.max(3.8, targetZoomRef.current - 0.7))}
                className="btn-ghost"
                style={ctrlBtnStyle}
                aria-label="Zoom in"
              >
                <ZoomIn size={14} />
              </button>
              <button
                type="button"
                onClick={() => (targetZoomRef.current = Math.min(9.5, targetZoomRef.current + 0.7))}
                className="btn-ghost"
                style={ctrlBtnStyle}
                aria-label="Zoom out"
              >
                <ZoomOut size={14} />
              </button>
              <button
                type="button"
                onClick={() => {
                  targetZoomRef.current = 6.2;
                  resetTriggerRef.current += 1;
                }}
                className="btn-ghost"
                style={ctrlBtnStyle}
                aria-label="Reset camera view"
              >
                <RotateCcw size={14} /> Reset
              </button>
              <button
                type="button"
                onClick={() => setWireframe((v) => !v)}
                className="btn-ghost"
                style={ctrlBtnStyle}
              >
                <Eye size={14} /> {wireframe ? 'Solid' : 'Wireframe'}
              </button>
              <button
                type="button"
                onClick={() => setAutoSpin((v) => !v)}
                className="btn-ghost"
                style={ctrlBtnStyle}
              >
                <RotateCw size={14} /> {autoSpin ? 'Pause' : 'Spin'}
              </button>
              <button
                type="button"
                onClick={toggleFullscreen}
                className="btn-ghost"
                style={ctrlBtnStyle}
                aria-label="Toggle fullscreen"
              >
                {isFullscreen ? <Minimize2 size={14} /> : <Maximize2 size={14} />}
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
                height: isFullscreen ? '72vh' : 370,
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
              DRAG TO ORBIT 360° • ZOOM &amp; HOTSPOT CONTROLS ACTIVE
            </div>
          </div>
        </div>
      </motion.div>
    </section>
  );
}

const ctrlBtnStyle: React.CSSProperties = {
  padding: '0.42rem 0.78rem',
  fontSize: '0.78rem',
};
