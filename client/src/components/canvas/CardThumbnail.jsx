import { useEffect, useRef, useState } from 'react';
import CanvasElement from './CanvasElement.jsx';
import { backgroundStyle } from '../../utils/format.js';

/**
 * Small preview of a 500x700 card. It is drawn at full size and scaled down to the card width:
 * useRef gives us the container's DOM node, useEffect + ResizeObserver keep the scale right
 * when the window is resized.
 */
export default function CardThumbnail({ bg, elements = [] }) {
  const containerRef = useRef(null);
  const [scale, setScale] = useState(1);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;
    const update = () => setScale(container.clientWidth / 500 || 1);
    update();
    const observer = new ResizeObserver(update);
    observer.observe(container);
    return () => observer.disconnect(); // cleanup when the card is removed
  }, []);

  return (
    <div className="card-canvas-container" ref={containerRef}>
      <div className="card-canvas-thumb" style={{ ...backgroundStyle(bg), transform: `scale(${scale})` }}>
        {elements.map((el, index) => (
          <CanvasElement key={el.id || index} el={el} />
        ))}
      </div>
    </div>
  );
}
