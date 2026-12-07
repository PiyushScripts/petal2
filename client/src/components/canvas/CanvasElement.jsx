import { renderSvgElement } from '../../utils/shapes.js';

/*
 * One reusable component draws a card element (text, shape or photo) everywhere it appears:
 * gallery thumbnails, the folded preview card and the editor canvas.
 * `units` changes how sizes are expressed: 'px' for the 500x700 canvas, 'percent' for the
 * preview card that scales with its container.
 */
export function ElementContent({ el, units = 'px', fill = false }) {
  if (el.type === 'text') {
    const scale = units === 'percent' ? (n) => `${n / 5}cqw` : (n) => `${n}px`;
    return (
      <div
        style={{
          fontFamily: el.fontFamily || 'Inter',
          fontSize: scale(el.fontSize || 14),
          fontWeight: el.fontWeight || '400',
          fontStyle: el.fontStyle || 'normal',
          color: el.color || '#2C2A29',
          letterSpacing: scale(el.letterSpacing || 0),
          lineHeight: el.lineHeight || 1.3,
          textAlign: el.textAlign || 'center',
          whiteSpace: 'pre-wrap',
          wordBreak: 'break-word',
          ...(fill ? { width: '100%', height: '100%' } : null)
        }}
      >
        {el.content}
      </div>
    );
  }
  if (el.type === 'shape') {
    // The SVG artwork is a fixed string per shape type (colours are validated in shapes.js)
    return <div style={{ width: '100%', height: '100%' }} dangerouslySetInnerHTML={{ __html: renderSvgElement(el) }} />;
  }
  if (el.type === 'image') {
    return <img src={el.url} style={{ width: '100%', height: '100%', objectFit: 'cover' }} alt="Photo" draggable={false} />;
  }
  return null;
}

/** Positioned wrapper used by thumbnails and the preview card (not interactive). */
export default function CanvasElement({ el, units = 'px' }) {
  const position =
    units === 'percent'
      ? { left: `${el.x / 5}%`, top: `${el.y / 7}%`, width: `${el.width / 5}%`, height: `${el.height / 7}%` }
      : { left: el.x, top: el.y, width: el.width, height: el.height };

  return (
    <div
      style={{ position: 'absolute', ...position, transform: `rotate(${el.rotation || 0}deg)` }}
      data-shape-type={el.shapeType || ''}
    >
      <ElementContent el={el} units={units} />
    </div>
  );
}
