// Export the card as a high-resolution PNG with the HTML5 Canvas API (500x700 surface -> 1000x1400)
export function exportCardToPng({ title, bg, elements }) {
  const width = 1000;
  const height = 1400;
  const scale = 2;
  const canvas = document.createElement('canvas');
  canvas.width = width;
  canvas.height = height;
  const ctx = canvas.getContext('2d');

  if (bg.type === 'solid' || bg.type === 'grid') {
    ctx.fillStyle = bg.value || '#FAF8F5';
    ctx.fillRect(0, 0, width, height);
  } else {
    const grad = ctx.createLinearGradient(0, 0, width, height);
    grad.addColorStop(0, bg.color1 || '#F4F0FC');
    grad.addColorStop(1, bg.color2 || '#FFFFFF');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, width, height);
  }

  // Images load asynchronously, so each element is drawn inside a Promise, in layer order
  const drawElement = (el) =>
    new Promise((resolve) => {
      ctx.save();
      const cx = (el.x + el.width / 2) * scale;
      const cy = (el.y + el.height / 2) * scale;
      ctx.translate(cx, cy);
      ctx.rotate(((el.rotation || 0) * Math.PI) / 180);
      ctx.translate(-cx, -cy);

      const x = el.x * scale;
      const y = el.y * scale;
      const w = el.width * scale;
      const h = el.height * scale;
      const done = () => {
        ctx.restore();
        resolve();
      };

      if (el.type === 'text') {
        ctx.fillStyle = el.color || '#2C2A29';
        ctx.font = `${el.fontStyle || ''} ${el.fontWeight || '400'} ${(el.fontSize || 14) * scale}px "${el.fontFamily || 'Inter'}", sans-serif`;
        ctx.textAlign = el.textAlign || 'center';
        ctx.textBaseline = 'top';
        const textX = el.textAlign === 'center' || !el.textAlign ? x + w / 2 : el.textAlign === 'right' ? x + w : x;
        const lineHeight = (el.fontSize || 14) * (el.lineHeight || 1.3) * scale;
        String(el.content || '').split('\n').forEach((line, i) => ctx.fillText(line, textX, y + i * lineHeight));
        done();
      } else if (el.type === 'shape') {
        ctx.fillStyle = el.fill || 'transparent';
        ctx.strokeStyle = el.stroke || '#2C2A29';
        ctx.lineWidth = (el.strokeWidth || 2) * scale;
        const hasFill = el.fill && el.fill !== 'none';
        const hasStroke = el.stroke && el.stroke !== 'none';
        if (el.shapeType === 'rect' || el.shapeType === 'border') {
          if (hasFill) ctx.fillRect(x, y, w, h);
          if (hasStroke) ctx.strokeRect(x, y, w, h);
        } else if (el.shapeType === 'circle') {
          ctx.beginPath();
          ctx.arc(x + w / 2, y + h / 2, w / 2, 0, Math.PI * 2);
          if (hasFill) ctx.fill();
          if (hasStroke) ctx.stroke();
        } else if (hasFill) {
          ctx.fillRect(x, y, w, h); // basic fallback for illustrated shapes
        }
        done();
      } else if (el.type === 'image') {
        const img = new Image();
        img.crossOrigin = 'anonymous';
        img.onload = () => {
          ctx.drawImage(img, x, y, w, h);
          done();
        };
        img.onerror = done;
        img.src = el.url;
      } else {
        done();
      }
    });

  return elements
    .reduce((chain, el) => chain.then(() => drawElement(el)), Promise.resolve())
    .then(() => {
      const link = document.createElement('a');
      link.download = `${(title || 'Design').replace(/\s+/g, '_')}_PetalWish.png`;
      link.href = canvas.toDataURL('image/png');
      link.click();
    });
}
