import { Component, type ReactNode, useEffect, useMemo, useRef, useState } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import * as THREE from 'three';

class WebGLErrorBoundary extends Component<
  { children: ReactNode },
  { hasError: boolean }
> {
  state = { hasError: false };
  static getDerivedStateFromError() {
    return { hasError: true };
  }
  render() {
    if (this.state.hasError) return null;
    return this.props.children;
  }
}

interface DustFieldProps {
  pointerRef: React.MutableRefObject<{ x: number; y: number }>;
}

function AromaticDustField({ pointerRef }: DustFieldProps) {
  const pointsRef = useRef<THREE.Points>(null);

  const count = 68;
  const { positions, speeds, phases, sizes } = useMemo(() => {
    const pos = new Float32Array(count * 3);
    const spd = new Float32Array(count);
    const phs = new Float32Array(count);
    const sz = new Float32Array(count);

    for (let i = 0; i < count; i++) {
      pos[i * 3] = (Math.random() - 0.5) * 12;
      pos[i * 3 + 1] = (Math.random() - 0.5) * 8;
      pos[i * 3 + 2] = (Math.random() - 0.5) * 4;
      spd[i] = 0.12 + Math.random() * 0.25;
      phs[i] = Math.random() * Math.PI * 2;
      sz[i] = 0.6 + Math.random() * 1.4;
    }

    return { positions: pos, speeds: spd, phases: phs, sizes: sz };
  }, []);

  const shaderMaterial = useMemo(() => {
    return new THREE.ShaderMaterial({
      transparent: true,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
      uniforms: {
        uTime: { value: 0 },
        uColorCream: { value: new THREE.Color('#E9DFD0') },
        uColorCopper: { value: new THREE.Color('#B77A4C') },
      },
      vertexShader: `
        attribute float aSize;
        attribute float aPhase;
        varying float vAlpha;
        varying float vMix;
        uniform float uTime;

        void main() {
          vec4 mvPosition = modelViewMatrix * vec4(position, 1.0);
          gl_PointSize = aSize * (160.0 / -mvPosition.z);
          vAlpha = 0.22 + 0.18 * sin(uTime * 0.8 + aPhase);
          vMix = 0.5 + 0.5 * sin(aPhase * 2.0);
          gl_Position = projectionMatrix * mvPosition;
        }
      `,
      fragmentShader: `
        varying float vAlpha;
        varying float vMix;
        uniform vec3 uColorCream;
        uniform vec3 uColorCopper;

        void main() {
          float dist = length(gl_PointCoord - vec2(0.5));
          if (dist > 0.5) discard;
          float soft = smoothstep(0.5, 0.05, dist);
          vec3 col = mix(uColorCopper, uColorCream, vMix);
          gl_FragColor = vec4(col, soft * vAlpha);
        }
      `,
    });
  }, []);

  useEffect(() => {
    return () => {
      shaderMaterial.dispose();
    };
  }, [shaderMaterial]);

  useFrame(({ clock }, delta) => {
    const pts = pointsRef.current;
    if (!pts) return;

    const dt = Math.min(delta, 0.05);
    const t = clock.getElapsedTime();
    shaderMaterial.uniforms.uTime.value = t;

    const posAttr = pts.geometry.getAttribute('position') as THREE.BufferAttribute;
    const arr = posAttr.array as Float32Array;

    for (let i = 0; i < count; i++) {
      const idx = i * 3;
      arr[idx + 1] += speeds[i] * dt;
      arr[idx] += Math.sin(t * 0.35 + phases[i]) * 0.08 * dt;

      if (arr[idx + 1] > 4.2) {
        arr[idx + 1] = -4.2;
        arr[idx] = (Math.random() - 0.5) * 12;
      }
    }
    posAttr.needsUpdate = true;

    pts.rotation.y = THREE.MathUtils.lerp(pts.rotation.y, pointerRef.current.x * 0.08, 0.04);
    pts.rotation.x = THREE.MathUtils.lerp(pts.rotation.x, -pointerRef.current.y * 0.05, 0.04);
  });

  return (
    <points ref={pointsRef} material={shaderMaterial}>
      <bufferGeometry>
        <bufferAttribute
          attach="attributes-position"
          count={count}
          array={positions}
          itemSize={3}
        />
        <bufferAttribute attach="attributes-aSize" count={count} array={sizes} itemSize={1} />
        <bufferAttribute attach="attributes-aPhase" count={count} array={phases} itemSize={1} />
      </bufferGeometry>
    </points>
  );
}

interface HeroAtmosphereCanvasProps {
  active: boolean;
}

export function HeroAtmosphereCanvas({ active }: HeroAtmosphereCanvasProps) {
  const [supported, setSupported] = useState(false);
  const pointerRef = useRef({ x: 0, y: 0 });

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const isSmallScreen = window.innerWidth < 768;
    if (prefersReduced || isSmallScreen) return;

    try {
      const canvas = document.createElement('canvas');
      const gl = canvas.getContext('webgl2') || canvas.getContext('webgl');
      if (gl) {
        setSupported(true);
      }
    } catch {
      setSupported(false);
    }

    const onPointerMove = (e: MouseEvent) => {
      pointerRef.current.x = (e.clientX / window.innerWidth) * 2 - 1;
      pointerRef.current.y = (e.clientY / window.innerHeight) * 2 - 1;
    };

    window.addEventListener('mousemove', onPointerMove, { passive: true });
    return () => window.removeEventListener('mousemove', onPointerMove);
  }, []);

  if (!supported) return null;

  return (
    <WebGLErrorBoundary>
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-10 opacity-30"
      >
        <Canvas
          dpr={[1, 1.5]}
          camera={{ position: [0, 0, 5.5], fov: 45 }}
          frameloop={active ? 'always' : 'never'}
          gl={{ alpha: true, antialias: false, powerPreference: 'low-power' }}
        >
          <AromaticDustField pointerRef={pointerRef} />
        </Canvas>
      </div>
    </WebGLErrorBoundary>
  );
}
