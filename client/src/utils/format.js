export function formatDesignDate(value) {
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return String(value || '');
  return date.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });
}

export function getInitials(name) {
  if (!name) return 'W';
  const parts = name.trim().split(/\s+/);
  if (parts.length >= 2) return (parts[0][0] + parts[1][0]).toUpperCase();
  return parts[0].substring(0, 2).toUpperCase();
}

export const deepCopy = (value) => JSON.parse(JSON.stringify(value));

/** CSS background for a template/design background object. */
export function backgroundStyle(bg) {
  if (!bg) return {};
  if (bg.type === 'grid') {
    return {
      backgroundColor: bg.value,
      backgroundImage: `linear-gradient(${bg.gridColor} 1px, transparent 1px), linear-gradient(90deg, ${bg.gridColor} 1px, transparent 1px)`,
      backgroundSize: `${bg.gridSize}px ${bg.gridSize}px`
    };
  }
  if (bg.type === 'solid') return { backgroundColor: bg.value };
  return { background: `linear-gradient(135deg, ${bg.color1 || '#F4F0FC'}, ${bg.color2 || '#FFFFFF'})` };
}

// API templates use `slug` for the id the rest of the app expects ("birthday-zoe-13")
export function normalizeApiTemplate(template) {
  return { ...template, id: template.slug, dbId: template.id };
}

export function normalizeApiDesign(design) {
  return {
    ...design,
    updatedAt: formatDesignDate(design.updatedAt),
    surfaces: design.surfaces || undefined,
    elements: design.elements || [],
    // Dashboard listings leave out the canvas; the full design is fetched before editing
    isPartial: !Array.isArray(design.elements)
  };
}
