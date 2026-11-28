import { useEffect, useRef } from 'react';
import { useReducedMotion } from '../../hooks/useReducedMotion';

interface EmberParticle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  size: number;
  alpha: number;
  life: number;
  maxLife: number;
  swaySeed: number;
  hot: boolean;
}

interface EmberCanvasProps {
  intensity?: 'hero' | 'summon';
  className?: string;
}

export function EmberCanvas({ intensity = 'hero', className = '' }: EmberCanvasProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const reducedMotion = useReducedMotion();

  useEffect(() => {
    if (reducedMotion) return;
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animationFrameId = 0;
    let isVisible = true;
    let isDocumentVisible = !document.hidden;
    let width = 0;
    let height = 0;
    let particles: EmberParticle[] = [];

    const createParticle = (startRandomY: boolean): EmberParticle => {
      const originBiasX =
        intensity === 'summon'
          ? width * (0.3 + Math.random() * 0.4)
          : width * (0.28 + Math.random() * 0.62);
      const maxLife = 160 + Math.random() * 200;
      return {
        x: originBiasX,
        y: startRandomY ? Math.random() * height : height + 10 + Math.random() * 40,
        vx: (Math.random() - 0.5) * 0.42,
        vy: -(0.38 + Math.random() * 0.85) * (intensity === 'summon' ? 1.25 : 1),
        size: 1 + Math.random() * 2.1,
        alpha: 0.35 + Math.random() * 0.65,
        life: startRandomY ? Math.random() * maxLife : 0,
        maxLife,
        swaySeed: Math.random() * Math.PI * 2,
        hot: Math.random() > 0.42,
      };
    };

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      if (rect.width === 0 || rect.height === 0) return;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = rect.width;
      height = rect.height;
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      const isMobile = window.innerWidth < 768;
      const count = intensity === 'summon' ? (isMobile ? 22 : 45) : isMobile ? 25 : 60;
      particles = Array.from({ length: count }, () => createParticle(true));
    };

    resize();

    const observer = new IntersectionObserver(
      (entries) => {
        isVisible = entries[0]?.isIntersecting ?? true;
      },
      { threshold: 0.01 },
    );
    observer.observe(canvas);

    const onVisibilityChange = () => {
      isDocumentVisible = !document.hidden;
    };
    document.addEventListener('visibilitychange', onVisibilityChange);
    window.addEventListener('resize', resize, { passive: true });

    let tick = 0;
    const render = () => {
      animationFrameId = window.requestAnimationFrame(render);
      if (!isVisible || !isDocumentVisible || width === 0 || height === 0) return;

      tick += 0.025;
      ctx.clearRect(0, 0, width, height);

      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];
        if (!p) continue;

        p.life += 1;
        p.x += p.vx + Math.sin(tick + p.swaySeed) * 0.24;
        p.y += p.vy;

        if (p.life >= p.maxLife || p.y < -20) {
          particles[i] = createParticle(false);
          continue;
        }

        const progress = p.life / p.maxLife;
        const fadeIn = Math.min(1, progress * 5);
        const fadeOut = 1 - Math.pow(progress, 2);
        const currentAlpha = p.alpha * fadeIn * fadeOut;

        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
        ctx.fillStyle = p.hot
          ? `rgba(196, 106, 53, ${currentAlpha.toFixed(3)})`
          : `rgba(182, 154, 99, ${(currentAlpha * 0.8).toFixed(3)})`;
        ctx.fill();

        if (p.hot && p.size > 1.8) {
          ctx.beginPath();
          ctx.arc(p.x, p.y, p.size * 2.4, 0, Math.PI * 2);
          ctx.fillStyle = `rgba(196, 106, 53, ${(currentAlpha * 0.18).toFixed(3)})`;
          ctx.fill();
        }
      }
    };

    animationFrameId = window.requestAnimationFrame(render);

    return () => {
      window.cancelAnimationFrame(animationFrameId);
      observer.disconnect();
      document.removeEventListener('visibilitychange', onVisibilityChange);
      window.removeEventListener('resize', resize);
    };
  }, [intensity, reducedMotion]);

  if (reducedMotion) {
    return null;
  }

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className={`pointer-events-none absolute inset-0 h-full w-full ${className}`}
    />
  );
}
