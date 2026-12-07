import { useEffect, useRef } from 'react';
import lottie from 'lottie-web/build/player/lottie_light';

// Falling confetti drawn with Lottie, built from code (no animation file needed)
const COLORS = [[1, 0.25, 0.48, 1], [0.05, 0.75, 0.5, 1], [0.49, 0.36, 0.98, 1], [1, 0.78, 0.18, 1], [1, 1, 1, 1]];

function makeLayer(index, alternate) {
  const x = 35 + ((index * 83) % 530);
  const endX = x + (index % 2 ? 34 : -28);
  const size = 9 + (index % 4) * 4;
  const color = COLORS[(index + (alternate ? 2 : 0)) % COLORS.length];
  return {
    ddd: 0, ind: index + 1, ty: 4, nm: `confetti-${index}`, sr: 1,
    ks: {
      o: { a: 0, k: 88 },
      r: { a: 1, k: [{ t: 0, s: [0] }, { t: 90, s: [360] }] },
      p: { a: 1, k: [{ t: 0, s: [x, -40 - index * 31, 0] }, { t: 90, s: [endX, 650 - index * 9, 0] }] },
      a: { a: 0, k: [0, 0, 0] }, s: { a: 0, k: [100, 100, 100] }
    },
    ao: 0,
    shapes: [
      index % 3 === 0
        ? { ty: 'rc', d: 1, s: { a: 0, k: [size * 2.2, size * 0.65] }, p: { a: 0, k: [0, 0] }, r: { a: 0, k: 3 }, nm: 'Ribbon' }
        : { ty: 'el', d: 1, s: { a: 0, k: [size, size] }, p: { a: 0, k: [0, 0] }, nm: 'Dot' },
      { ty: 'fl', c: { a: 0, k: color }, o: { a: 0, k: 100 }, r: 1, nm: 'Fill' }
    ],
    ip: 0, op: 90, st: 0, bm: 0
  };
}

/**
 * useRef + useEffect: Lottie needs a real DOM node to draw into. The effect runs after React
 * has put the <div> on the page, and the cleanup function destroys the animation when the
 * component leaves the page (otherwise it would keep running in the background).
 */
export default function LottieConfetti({ className = '', alternate = false }) {
  const containerRef = useRef(null);

  useEffect(() => {
    const container = containerRef.current;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      container.classList.add('lottie-fallback');
      return;
    }
    const animation = lottie.loadAnimation({
      container,
      renderer: 'svg',
      loop: true,
      autoplay: true,
      animationData: {
        v: '5.12.2', fr: 30, ip: 0, op: 90, w: 600, h: 600, nm: 'PetalWish celebration', ddd: 0, assets: [],
        layers: Array.from({ length: 13 }, (_, index) => makeLayer(index, alternate))
      }
    });
    return () => animation.destroy();
  }, [alternate]);

  return <div className={`template-lottie-layer ${className}`} aria-hidden="true" ref={containerRef}></div>;
}
