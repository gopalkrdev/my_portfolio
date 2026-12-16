import { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { Sparkles, CircleDot, Layers, RotateCcw } from 'lucide-react';

type PortraitMode = 'dots' | 'neon' | 'spatial';

interface HolographicPortrait3DProps {
  imageSrc: string;
  name: string;
  role: string;
}

const DOT_VERTEX_SHADER = `
  attribute float aSize;
  attribute vec3 aColor;
  attribute vec3 aScatter;
  uniform float uProgress;
  uniform float uTime;
  uniform vec2 uMouse;
  uniform float uHovered;
  uniform float uNeon;
  varying vec3 vColor;
  varying float vAlpha;

  void main() {
    // Staggered smooth assembly from scattered zero state to portrait
    float delay = clamp(length(position.xy) * 0.22, 0.0, 0.45);
    float t = clamp((uProgress - delay) / (1.0 - delay), 0.0, 1.0);
    float ease = 1.0 - pow(1.0 - t, 3.0);

    vec3 pos = mix(aScatter, position, ease);

    // Subtle breathing 3D wave once assembled
    pos.z += sin(uTime * 1.8 + pos.x * 2.8 + pos.y * 2.2) * 0.035 * ease;

    // Interactive 3D magnetic cursor ripple
    if (uHovered > 0.5 && ease > 0.7) {
      vec2 mouseWorld = vec2(uMouse.x * 1.45, uMouse.y * 1.65);
      float dist = distance(pos.xy, mouseWorld);
      if (dist < 0.72) {
        float force = (0.72 - dist) / 0.72;
        vec2 dir = normalize(pos.xy - mouseWorld + vec2(0.0001));
        pos.xy += dir * force * 0.28;
        pos.z += force * 0.65;
      }
    }

    if (uNeon > 0.5) {
      float luma = dot(aColor, vec3(0.299, 0.587, 0.114));
      vec3 cyan = vec3(0.0, 0.96, 0.83);
      vec3 violet = vec3(0.61, 0.36, 0.9);
      vec3 gold = vec3(1.0, 0.72, 0.01);
      vec3 cyber = mix(violet, cyan, clamp(luma * 1.35, 0.0, 1.0));
      vColor = mix(cyber, gold, smoothstep(0.72, 0.98, luma));
    } else {
      vColor = aColor;
    }

    vAlpha = mix(0.25, 1.0, ease);

    vec4 mvPosition = modelViewMatrix * vec4(pos, 1.0);
    gl_PointSize = aSize * (280.0 / -mvPosition.z) * mix(0.6, 1.0, ease);
    gl_Position = projectionMatrix * mvPosition;
  }
`;

const DOT_FRAGMENT_SHADER = `
  varying vec3 vColor;
  varying float vAlpha;

  void main() {
    vec2 cxy = 2.0 * gl_PointCoord - 1.0;
    float r = dot(cxy, cxy);
    if (r > 1.0) discard;

    // Crisp glowing circular dot with soft edge
    float edge = 1.0 - smoothstep(0.55, 1.0, r);
    gl_FragColor = vec4(vColor, edge * vAlpha);
  }
`;

const SPATIAL_VERTEX_SHADER = `
  uniform float uTime;
  uniform vec2 uMouse;
  uniform sampler2D uTexture;
  varying vec2 vUv;

  void main() {
    vUv = uv;
    vec4 tex = texture2D(uTexture, uv);
    float luma = dot(tex.rgb, vec3(0.299, 0.587, 0.114));

    vec3 pos = position;
    float wave = sin(uv.x * 5.0 + uTime * 1.6) * cos(uv.y * 5.0 + uTime * 1.3) * 0.04;
    float dist = distance(uv, uMouse * 0.5 + 0.5);
    float bulge = smoothstep(0.45, 0.0, dist) * 0.22;

    pos.z += luma * 0.36 + wave + bulge;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(pos, 1.0);
  }
`;

const SPATIAL_FRAGMENT_SHADER = `
  uniform float uTime;
  uniform vec2 uMouse;
  uniform sampler2D uTexture;
  varying vec2 vUv;

  void main() {
    vec2 uv = vUv;
    vec2 centered = uv - 0.5;
    float d = length(max(abs(centered) - vec2(0.45, 0.45), 0.0)) - 0.04;
    float alpha = 1.0 - smoothstep(-0.008, 0.008, d);
    if (alpha < 0.01) discard;

    vec4 color = texture2D(uTexture, uv);
    float lightDist = distance(uv, uMouse * 0.5 + 0.5);
    float specular = smoothstep(0.55, 0.0, lightDist) * 0.26;
    float edgeGlow = smoothstep(0.32, 0.49, max(abs(centered.x), abs(centered.y)));
    vec3 rimColor = mix(vec3(0.0, 0.96, 0.83), vec3(0.61, 0.36, 0.9), 0.5 + 0.5 * sin(uTime + uv.y * 4.0));

    gl_FragColor = vec4(color.rgb + vec3(specular * 0.6) + rimColor * edgeGlow * 0.32, alpha);
  }
`;

export function HolographicPortrait3D({ imageSrc, name, role }: HolographicPortrait3DProps) {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const [mode, setMode] = useState<PortraitMode>('dots');
  const modeRef = useRef<PortraitMode>(mode);
  const progressRef = useRef<number>(0);
  const [assemblyPct, setAssemblyPct] = useState(0);
  const [tilt, setTilt] = useState({ rx: 0, ry: 0 });

  useEffect(() => {
    modeRef.current = mode;
  }, [mode]);

  const replayAssembly = () => {
    progressRef.current = 0;
    setAssemblyPct(0);
    if (mode === 'spatial') {
      setMode('dots');
    }
  };

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const width = container.clientWidth || 360;
    const height = container.clientHeight || 400;

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(42, width / height, 0.1, 50);
    camera.position.z = 4.55;

    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.setClearColor(0x000000, 0);
    container.appendChild(renderer.domElement);

    const spatialUniforms = {
      uTime: { value: 0 },
      uMouse: { value: new THREE.Vector2(0, 0) },
      uTexture: { value: new THREE.Texture() },
    };

    const planeGeo = new THREE.PlaneGeometry(2.85, 3.3, 64, 64);
    const planeMat = new THREE.ShaderMaterial({
      vertexShader: SPATIAL_VERTEX_SHADER,
      fragmentShader: SPATIAL_FRAGMENT_SHADER,
      uniforms: spatialUniforms,
      transparent: true,
    });
    const spatialMesh = new THREE.Mesh(planeGeo, planeMat);
    spatialMesh.visible = false;
    scene.add(spatialMesh);

    const dotUniforms = {
      uProgress: { value: 0 },
      uTime: { value: 0 },
      uMouse: { value: new THREE.Vector2(0, 0) },
      uHovered: { value: 0 },
      uNeon: { value: 0 },
    };

    let dotPoints: THREE.Points | null = null;

    const textureLoader = new THREE.TextureLoader();
    textureLoader.load(imageSrc, (tex) => {
      tex.colorSpace = THREE.SRGBColorSpace;
      tex.minFilter = THREE.LinearFilter;
      tex.magFilter = THREE.LinearFilter;
      spatialUniforms.uTexture.value = tex;

      const img = tex.image as HTMLImageElement;
      if (img && img.width && img.height) {
        const cols = 88;
        const rows = 102;
        const offCanvas = document.createElement('canvas');
        offCanvas.width = cols;
        offCanvas.height = rows;
        const ctx = offCanvas.getContext('2d');
        if (ctx) {
          ctx.drawImage(img, 0, 0, cols, rows);
          const data = ctx.getImageData(0, 0, cols, rows).data;
          const total = cols * rows;

          const positions = new Float32Array(total * 3);
          const scatters = new Float32Array(total * 3);
          const colors = new Float32Array(total * 3);
          const sizes = new Float32Array(total);

          for (let y = 0; y < rows; y++) {
            for (let x = 0; x < cols; x++) {
              const idx = y * cols + x;
              const pIdx = idx * 4;
              const r = data[pIdx] / 255;
              const g = data[pIdx + 1] / 255;
              const b = data[pIdx + 2] / 255;
              const luma = 0.299 * r + 0.587 * g + 0.114 * b;

              // Target portrait position
              const px = (x / cols - 0.5) * 2.85;
              const py = (0.5 - y / rows) * 3.3;
              const pz = luma * 0.42;

              positions[idx * 3] = px;
              positions[idx * 3 + 1] = py;
              positions[idx * 3 + 2] = pz;

              // Initial "Zero" cosmic scatter coordinates
              const angle = Math.random() * Math.PI * 2;
              const radius = 0.3 + Math.random() * 2.4;
              scatters[idx * 3] = Math.cos(angle) * radius;
              scatters[idx * 3 + 1] = Math.sin(angle) * radius;
              scatters[idx * 3 + 2] = (Math.random() - 0.5) * 3.8;

              colors[idx * 3] = r;
              colors[idx * 3 + 1] = g;
              colors[idx * 3 + 2] = b;

              // Halftone-inspired dot size: crisp detail across dark & bright areas
              sizes[idx] = 0.036 + luma * 0.028;
            }
          }

          const dotGeo = new THREE.BufferGeometry();
          dotGeo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
          dotGeo.setAttribute('aScatter', new THREE.BufferAttribute(scatters, 3));
          dotGeo.setAttribute('aColor', new THREE.BufferAttribute(colors, 3));
          dotGeo.setAttribute('aSize', new THREE.BufferAttribute(sizes, 1));

          const dotMat = new THREE.ShaderMaterial({
            vertexShader: DOT_VERTEX_SHADER,
            fragmentShader: DOT_FRAGMENT_SHADER,
            uniforms: dotUniforms,
            transparent: true,
            depthWrite: false,
          });

          dotPoints = new THREE.Points(dotGeo, dotMat);
          scene.add(dotPoints);
        }
      }
    });

    const targetMouse = new THREE.Vector2(0, 0);
    let isHovered = false;

    const onPointerMove = (e: PointerEvent) => {
      const rect = container.getBoundingClientRect();
      const nx = ((e.clientX - rect.left) / rect.width) * 2 - 1;
      const ny = -(((e.clientY - rect.top) / rect.height) * 2 - 1);
      targetMouse.set(nx, ny);
      isHovered = true;
    };

    const onPointerLeave = () => {
      targetMouse.set(0, 0);
      isHovered = false;
    };

    container.addEventListener('pointermove', onPointerMove);
    container.addEventListener('pointerleave', onPointerLeave);

    const onResize = () => {
      if (!container) return;
      const w = container.clientWidth || 360;
      const h = container.clientHeight || 400;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };
    window.addEventListener('resize', onResize);

    const clock = new THREE.Clock();
    let frameId = 0;
    let lastUiPct = -1;

    const animate = () => {
      frameId = requestAnimationFrame(animate);
      const dt = Math.min(clock.getDelta(), 0.05);
      const t = clock.elapsedTime;

      if (progressRef.current < 1) {
        progressRef.current = Math.min(1, progressRef.current + dt * 0.52);
        const pct = Math.round(progressRef.current * 100);
        if (pct !== lastUiPct) {
          lastUiPct = pct;
          setAssemblyPct(pct);
        }
      }

      dotUniforms.uProgress.value = progressRef.current;
      dotUniforms.uTime.value = t;
      dotUniforms.uMouse.value.lerp(targetMouse, 0.1);
      dotUniforms.uHovered.value += ((isHovered ? 1 : 0) - dotUniforms.uHovered.value) * 0.12;
      dotUniforms.uNeon.value = modeRef.current === 'neon' ? 1.0 : 0.0;

      spatialUniforms.uTime.value = t;
      spatialUniforms.uMouse.value.lerp(targetMouse, 0.08);

      const rotY = dotUniforms.uMouse.value.x * 0.24;
      const rotX = -dotUniforms.uMouse.value.y * 0.18;

      if (modeRef.current === 'spatial') {
        spatialMesh.visible = true;
        if (dotPoints) dotPoints.visible = false;
        spatialMesh.rotation.y = rotY;
        spatialMesh.rotation.x = rotX;
      } else {
        spatialMesh.visible = false;
        if (dotPoints) {
          dotPoints.visible = true;
          dotPoints.rotation.y = rotY;
          dotPoints.rotation.x = rotX;
        }
      }

      renderer.render(scene, camera);
    };

    animate();

    return () => {
      cancelAnimationFrame(frameId);
      container.removeEventListener('pointermove', onPointerMove);
      container.removeEventListener('pointerleave', onPointerLeave);
      window.removeEventListener('resize', onResize);
      planeGeo.dispose();
      planeMat.dispose();
      if (dotPoints) {
        dotPoints.geometry.dispose();
        (dotPoints.material as THREE.Material).dispose();
      }
      renderer.dispose();
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, [imageSrc]);

  const handleCardMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    setTilt({ rx: -y * 12, ry: x * 12 });
  };

  return (
    <div className="perspective-stage" style={{ position: 'relative', width: '100%', maxWidth: 425, margin: '0 auto' }}>
      {/* Orbiting 3D Rings */}
      <div
        aria-hidden="true"
        className="orbit-ring-1"
        style={{
          position: 'absolute',
          inset: '-26px',
          borderRadius: '50%',
          border: '1.5px solid rgba(0, 245, 212, 0.35)',
          boxShadow: '0 0 24px rgba(0, 245, 212, 0.18)',
          pointerEvents: 'none',
        }}
      />
      <div
        aria-hidden="true"
        className="orbit-ring-2"
        style={{
          position: 'absolute',
          inset: '-42px',
          borderRadius: '50%',
          border: '1px dashed rgba(155, 93, 229, 0.42)',
          pointerEvents: 'none',
        }}
      />

      {/* 3D Tilting Spatial Frame */}
      <div
        onMouseMove={handleCardMove}
        onMouseLeave={() => setTilt({ rx: 0, ry: 0 })}
        className="glass-panel preserve-3d"
        style={{
          position: 'relative',
          borderRadius: '28px',
          padding: '14px',
          transform: `rotateX(${tilt.rx}deg) rotateY(${tilt.ry}deg)`,
          transition: 'transform 0.22s cubic-bezier(0.22, 1, 0.36, 1)',
          boxShadow:
            '0 30px 80px rgba(0, 0, 0, 0.65), 0 0 45px rgba(0, 245, 212, 0.16), inset 0 1px 0 rgba(255,255,255,0.16)',
        }}
      >
        {/* Top HUD Bar */}
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            marginBottom: '10px',
            padding: '0 6px',
          }}
        >
          <span
            className="font-mono"
            style={{
              fontSize: '0.72rem',
              color: 'var(--accent-cyan)',
              display: 'inline-flex',
              alignItems: 'center',
              gap: '6px',
              letterSpacing: '0.06em',
            }}
          >
            <span
              style={{
                width: 7,
                height: 7,
                borderRadius: '50%',
                background: '#00f5d4',
                boxShadow: '0 0 10px #00f5d4',
              }}
            />
            DOT MATRIX 3D • {assemblyPct}%
          </span>

          <button
            type="button"
            onClick={replayAssembly}
            className="font-mono"
            title="Replay 0 to 100% dot assembly"
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '4px',
              fontSize: '0.7rem',
              color: 'var(--accent-cyan)',
              background: 'rgba(0, 245, 212, 0.1)',
              border: '1px solid rgba(0, 245, 212, 0.3)',
              borderRadius: '999px',
              padding: '3px 9px',
              cursor: 'pointer',
            }}
          >
            <RotateCcw size={11} />
            0→100%
          </button>
        </div>

        {/* Interactive WebGL Canvas */}
        <div
          ref={containerRef}
          style={{
            width: '100%',
            height: 390,
            borderRadius: '20px',
            overflow: 'hidden',
            position: 'relative',
            background: 'radial-gradient(circle at 50% 35%, rgba(58, 134, 255, 0.16), rgba(3, 5, 10, 0.94))',
            cursor: 'crosshair',
          }}
        />

        {/* Floating Identity Tag */}
        <div
          className="glass-panel"
          style={{
            marginTop: '12px',
            borderRadius: '16px',
            padding: '10px 14px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            gap: '10px',
            transform: 'translateZ(26px)',
          }}
        >
          <div>
            <div className="font-display" style={{ fontSize: '1.08rem', fontWeight: 700, color: '#fff' }}>
              {name}
            </div>
            <div style={{ fontSize: '0.78rem', color: 'var(--text-secondary)' }}>{role}</div>
          </div>
          <div
            className="font-mono"
            style={{
              fontSize: '0.7rem',
              padding: '4px 10px',
              borderRadius: '999px',
              background: 'rgba(0, 245, 212, 0.12)',
              border: '1px solid rgba(0, 245, 212, 0.35)',
              color: 'var(--accent-cyan)',
              whiteSpace: 'nowrap',
            }}
          >
            8,976 DOTS
          </div>
        </div>

        {/* 3D Dimension Mode Switcher */}
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(3, 1fr)',
            gap: '8px',
            marginTop: '10px',
          }}
        >
          {(
            [
              { id: 'dots', label: 'Dot Matrix', icon: CircleDot },
              { id: 'neon', label: 'Neon Dots', icon: Sparkles },
              { id: 'spatial', label: 'Spatial 3D', icon: Layers },
            ] as const
          ).map(({ id, label, icon: Icon }) => {
            const active = mode === id;
            return (
              <button
                key={id}
                type="button"
                onClick={() => setMode(id)}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  gap: '6px',
                  padding: '8px 6px',
                  borderRadius: '12px',
                  fontSize: '0.76rem',
                  fontWeight: 600,
                  cursor: 'pointer',
                  border: active
                    ? '1px solid rgba(0, 245, 212, 0.7)'
                    : '1px solid rgba(255, 255, 255, 0.08)',
                  background: active
                    ? 'linear-gradient(135deg, rgba(0, 245, 212, 0.2), rgba(58, 134, 255, 0.2))'
                    : 'rgba(255, 255, 255, 0.03)',
                  color: active ? '#00f5d4' : 'var(--text-secondary)',
                  transition: 'all 0.2s ease',
                }}
              >
                <Icon size={13} />
                {label}
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}
