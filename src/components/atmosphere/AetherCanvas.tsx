import { useEffect, useRef } from 'react';
import type * as ThreeNamespace from 'three';
import { useReducedMotion } from '../../hooks/useReducedMotion';

interface AetherCanvasProps {
  variant?: 'hero' | 'ambient';
  className?: string;
}

interface FloatingPrism {
  group: ThreeNamespace.Group;
  baseY: number;
  rotSpeedX: number;
  rotSpeedY: number;
  floatSpeed: number;
  floatAmp: number;
  phase: number;
}

function createSoftParticleTexture(THREE: typeof ThreeNamespace): ThreeNamespace.CanvasTexture | null {
  const sprite = document.createElement('canvas');
  sprite.width = 64;
  sprite.height = 64;
  const ctx = sprite.getContext('2d');
  if (!ctx) return null;

  const grad = ctx.createRadialGradient(32, 32, 0, 32, 32, 32);
  grad.addColorStop(0, 'rgba(255, 255, 255, 1)');
  grad.addColorStop(0.28, 'rgba(224, 244, 255, 0.85)');
  grad.addColorStop(0.62, 'rgba(130, 210, 255, 0.25)');
  grad.addColorStop(1, 'rgba(7, 19, 36, 0)');
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, 64, 64);

  const texture = new THREE.CanvasTexture(sprite);
  texture.needsUpdate = true;
  return texture;
}

/**
 * Interactive Three.js WebGL sky atmosphere: renders floating 3D voxel crystals,
 * wireframe polyhedra, and twilight firefly stars with pointer parallax.
 * Respects reduced-motion, visibility, and offscreen pausing automatically.
 */
export function AetherCanvas({ variant = 'hero', className = '' }: AetherCanvasProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const reducedMotion = useReducedMotion();

  useEffect(() => {
    if (reducedMotion) return;
    const container = containerRef.current;
    if (!container) return;

    let cancelled = false;
    let cleanupFn: (() => void) | null = null;

    void import('three').then((THREE) => {
      if (cancelled || !containerRef.current) return;

      let renderer: ThreeNamespace.WebGLRenderer | null = null;
      try {
        renderer = new THREE.WebGLRenderer({
          alpha: true,
          antialias: true,
          powerPreference: 'high-performance',
        });
      } catch {
        return;
      }

      const rect = container.getBoundingClientRect();
      const width = Math.max(rect.width || window.innerWidth, 1);
      const height = Math.max(rect.height || window.innerHeight, 1);

      renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
      renderer.setSize(width, height, false);
      renderer.setClearColor(0x000000, 0);
      renderer.domElement.style.width = '100%';
      renderer.domElement.style.height = '100%';
      renderer.domElement.style.display = 'block';
      container.appendChild(renderer.domElement);

      const scene = new THREE.Scene();
      const camera = new THREE.PerspectiveCamera(48, width / height, 0.1, 100);
      camera.position.set(0, 0, 12);

      const disposables: Array<{ dispose: () => void }> = [];

      const isMobile = window.innerWidth < 768;
      const particleCount =
        variant === 'hero' ? (isMobile ? 110 : 210) : isMobile ? 55 : 100;
      const positions = new Float32Array(particleCount * 3);
      const colors = new Float32Array(particleCount * 3);
      const speeds = new Float32Array(particleCount);
      const phases = new Float32Array(particleCount);

      const palette = [
        new THREE.Color('#B8F26E'),
        new THREE.Color('#56CCF2'),
        new THREE.Color('#FDE68A'),
        new THREE.Color('#E0F2FE'),
      ];

      for (let i = 0; i < particleCount; i++) {
        const idx = i * 3;
        positions[idx] = (Math.random() - 0.5) * 26;
        positions[idx + 1] = (Math.random() - 0.5) * 15;
        positions[idx + 2] = -2 - Math.random() * 14;

        const c = palette[i % palette.length]!;
        colors[idx] = c.r;
        colors[idx + 1] = c.g;
        colors[idx + 2] = c.b;

        speeds[i] = 0.004 + Math.random() * 0.009;
        phases[i] = Math.random() * Math.PI * 2;
      }

      const particleGeometry = new THREE.BufferGeometry();
      particleGeometry.setAttribute('position', new THREE.BufferAttribute(positions, 3));
      particleGeometry.setAttribute('color', new THREE.BufferAttribute(colors, 3));
      disposables.push(particleGeometry);

      const spriteTexture = createSoftParticleTexture(THREE);
      if (spriteTexture) disposables.push(spriteTexture);

      const particleMaterial = new THREE.PointsMaterial({
        size: variant === 'hero' ? 0.24 : 0.18,
        map: spriteTexture ?? undefined,
        vertexColors: true,
        transparent: true,
        opacity: variant === 'hero' ? 0.85 : 0.65,
        blending: THREE.AdditiveBlending,
        depthWrite: false,
        sizeAttenuation: true,
      });
      disposables.push(particleMaterial);

      const points = new THREE.Points(particleGeometry, particleMaterial);
      scene.add(points);

      const prismCount = variant === 'hero' ? (isMobile ? 6 : 13) : isMobile ? 4 : 8;
      const boxGeo = new THREE.BoxGeometry(0.46, 0.46, 0.46);
      const octaGeo = new THREE.OctahedronGeometry(0.34, 0);
      const boxEdgesGeo = new THREE.EdgesGeometry(boxGeo);
      const octaEdgesGeo = new THREE.EdgesGeometry(octaGeo);
      disposables.push(boxGeo, octaGeo, boxEdgesGeo, octaEdgesGeo);

      const fillMaterials = [
        new THREE.MeshBasicMaterial({
          color: '#1E64A8',
          transparent: true,
          opacity: 0.14,
        }),
        new THREE.MeshBasicMaterial({
          color: '#B8F26E',
          transparent: true,
          opacity: 0.08,
        }),
      ];
      const lineMaterials = [
        new THREE.LineBasicMaterial({
          color: '#67C8FF',
          transparent: true,
          opacity: 0.36,
        }),
        new THREE.LineBasicMaterial({
          color: '#B8F26E',
          transparent: true,
          opacity: 0.42,
        }),
        new THREE.LineBasicMaterial({
          color: '#FDE68A',
          transparent: true,
          opacity: 0.28,
        }),
      ];
      disposables.push(...fillMaterials, ...lineMaterials);

      const prisms: FloatingPrism[] = [];
      for (let i = 0; i < prismCount; i++) {
        const group = new THREE.Group();
        const useOcta = i % 3 === 0;
        const fill = new THREE.Mesh(
          useOcta ? octaGeo : boxGeo,
          fillMaterials[i % fillMaterials.length],
        );
        const wire = new THREE.LineSegments(
          useOcta ? octaEdgesGeo : boxEdgesGeo,
          lineMaterials[i % lineMaterials.length],
        );
        group.add(fill);
        group.add(wire);

        const spreadX = variant === 'hero' ? 18 : 20;
        const posX = (i / prismCount - 0.5) * spreadX + (Math.random() - 0.5) * 2.2;
        const posY = (Math.random() - 0.5) * 9.5;
        const posZ = -2.5 - Math.random() * 8.5;
        const scale = 0.6 + Math.random() * 0.9;

        group.position.set(posX, posY, posZ);
        group.scale.setScalar(scale);
        group.rotation.set(Math.random() * Math.PI, Math.random() * Math.PI, 0);
        scene.add(group);

        prisms.push({
          group,
          baseY: posY,
          rotSpeedX: (Math.random() - 0.5) * 0.008,
          rotSpeedY: (Math.random() - 0.5) * 0.011,
          floatSpeed: 0.45 + Math.random() * 0.65,
          floatAmp: 0.18 + Math.random() * 0.35,
          phase: Math.random() * Math.PI * 2,
        });
      }

      let isVisible = true;
      let isDocumentVisible = !document.hidden;
      let pointerX = 0;
      let pointerY = 0;
      let targetCamX = 0;
      let targetCamY = 0;
      let animId = 0;
      let elapsed = 0;

      const finePointer = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
      const onPointerMove = (e: PointerEvent) => {
        if (!finePointer) return;
        pointerX = (e.clientX / window.innerWidth - 0.5) * 2;
        pointerY = (e.clientY / window.innerHeight - 0.5) * 2;
      };

      const onResize = () => {
        if (!renderer || !container) return;
        const r = container.getBoundingClientRect();
        const w = Math.max(r.width || window.innerWidth, 1);
        const h = Math.max(r.height || window.innerHeight, 1);
        camera.aspect = w / h;
        camera.updateProjectionMatrix();
        renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
        renderer.setSize(w, h, false);
      };

      const observer = new IntersectionObserver(
        (entries) => {
          isVisible = entries[0]?.isIntersecting ?? true;
        },
        { threshold: 0.01 },
      );
      observer.observe(container);

      const onVisibilityChange = () => {
        isDocumentVisible = !document.hidden;
      };

      if (finePointer) {
        window.addEventListener('pointermove', onPointerMove, { passive: true });
      }
      window.addEventListener('resize', onResize, { passive: true });
      document.addEventListener('visibilitychange', onVisibilityChange);

      const animate = () => {
        animId = window.requestAnimationFrame(animate);
        if (!isVisible || !isDocumentVisible || !renderer) return;

        elapsed += 0.016;

        targetCamX += (pointerX * 0.65 - targetCamX) * 0.04;
        targetCamY += (-pointerY * 0.38 - targetCamY) * 0.04;
        camera.position.x = targetCamX;
        camera.position.y = targetCamY;
        camera.lookAt(0, 0, -4);

        const posAttr = particleGeometry.getAttribute('position') as ThreeNamespace.BufferAttribute;
        const arr = posAttr.array as Float32Array;
        for (let i = 0; i < particleCount; i++) {
          const idx = i * 3;
          const nextY = (arr[idx + 1] ?? 0) + (speeds[i] ?? 0.005);
          arr[idx] = (arr[idx] ?? 0) + Math.sin(elapsed * 0.8 + (phases[i] ?? 0)) * 0.003;
          arr[idx + 1] = nextY;
          if (nextY > 8) {
            arr[idx + 1] = -8;
            arr[idx] = (Math.random() - 0.5) * 26;
          }
        }
        posAttr.needsUpdate = true;

        for (const p of prisms) {
          p.group.rotation.x += p.rotSpeedX;
          p.group.rotation.y += p.rotSpeedY;
          p.group.position.y = p.baseY + Math.sin(elapsed * p.floatSpeed + p.phase) * p.floatAmp;
        }

        renderer.render(scene, camera);
      };

      animId = window.requestAnimationFrame(animate);

      cleanupFn = () => {
        window.cancelAnimationFrame(animId);
        observer.disconnect();
        if (finePointer) {
          window.removeEventListener('pointermove', onPointerMove);
        }
        window.removeEventListener('resize', onResize);
        document.removeEventListener('visibilitychange', onVisibilityChange);

        for (const d of disposables) {
          d.dispose();
        }
        if (renderer) {
          if (renderer.domElement.parentNode === container) {
            container.removeChild(renderer.domElement);
          }
          renderer.dispose();
        }
      };
    });

    return () => {
      cancelled = true;
      cleanupFn?.();
    };
  }, [reducedMotion, variant]);

  if (reducedMotion) return null;

  return (
    <div
      ref={containerRef}
      aria-hidden="true"
      className={`pointer-events-none absolute inset-0 overflow-hidden ${className}`}
    />
  );
}
