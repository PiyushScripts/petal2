import { useCallback, useRef, useState } from 'react';
import { deepCopy } from '../utils/format.js';

export const SURFACES = [
  { key: 'front', button: 'Front', label: 'Front Cover' },
  { key: 'insideLeft', button: 'Inside Left', label: 'Inside Left' },
  { key: 'insideRight', button: 'Inside Right', label: 'Inside Right' },
  { key: 'back', button: 'Back', label: 'Back Cover' }
];

const HISTORY_LIMIT = 30;

function defaultSurfaces(card) {
  const paper = { type: 'solid', value: '#FFFDF9' };
  const now = Date.now();
  return {
    front: { bg: deepCopy(card.bg), elements: deepCopy(card.elements || []) },
    insideLeft: {
      bg: { ...paper },
      elements: [{ id: `inside-left-${now}`, type: 'text', content: 'A little note,\nmade especially for you.', fontSize: 28, fontFamily: 'Playfair Display', fontStyle: 'italic', color: '#796D68', textAlign: 'center', x: 60, y: 285, width: 380, height: 100, rotation: 0 }]
    },
    insideRight: {
      bg: { ...paper },
      elements: [{ id: `inside-right-${now}`, type: 'text', content: 'Wishing you a beautiful day filled with moments worth remembering.\n\nWith warm wishes', fontSize: 24, fontFamily: 'Playfair Display', color: '#4F4743', lineHeight: 1.6, textAlign: 'center', x: 65, y: 240, width: 370, height: 220, rotation: 0 }]
    },
    back: {
      bg: { ...paper },
      elements: [{ id: `back-${now}`, type: 'text', content: 'PetalWish\nCards that connect.', fontSize: 18, fontFamily: 'Playfair Display', color: '#8A817C', lineHeight: 1.5, textAlign: 'center', x: 125, y: 560, width: 250, height: 80, rotation: 0 }]
    }
  };
}

/**
 * Custom hook holding all of the editor's state: the card being edited (title, background,
 * elements), the 4 card surfaces, the selected element, zoom, and undo/redo history.
 *
 * `doc` is React state, so every change re-renders the canvas. A ref mirrors it so event
 * handlers (dragging, keyboard shortcuts) always read the latest value.
 */
export function useCardEditor() {
  const [doc, setDoc] = useState({ title: 'My Custom Design', bg: { type: 'solid', value: '#FAF8F5' }, elements: [] });
  const [surface, setSurface] = useState('front');
  const [selectedId, setSelectedId] = useState(null);
  const [zoom, setZoom] = useState(1);
  const [historyInfo, setHistoryInfo] = useState({ canUndo: false, canRedo: false });

  const docRef = useRef(doc);
  const surfacesRef = useRef({});
  const surfaceRef = useRef('front');
  const undoStack = useRef([]);
  const redoStack = useRef([]);

  const syncHistoryInfo = () =>
    setHistoryInfo({ canUndo: undoStack.current.length > 1, canRedo: redoStack.current.length > 0 });

  const applyDoc = (next) => {
    docRef.current = next;
    setDoc(next);
  };

  /** Saves the current card as an undo step (skipped when nothing changed). */
  const record = useCallback(() => {
    const snapshot = JSON.stringify(docRef.current);
    const stack = undoStack.current;
    if (stack[stack.length - 1] !== snapshot) {
      stack.push(snapshot);
      if (stack.length > HISTORY_LIMIT) stack.shift();
      redoStack.current = [];
    }
    syncHistoryInfo();
  }, []);

  /** Changes the card. `record: true` also creates an undo step (false while dragging). */
  const update = useCallback(
    (changer, { record: shouldRecord = true } = {}) => {
      applyDoc(changer(docRef.current));
      if (shouldRecord) record();
    },
    [record]
  );

  const resetHistory = () => {
    undoStack.current = [];
    redoStack.current = [];
    record();
  };

  /** Opens a template or saved design in the editor. */
  const load = useCallback((card) => {
    surfacesRef.current = card.surfaces ? deepCopy(card.surfaces) : defaultSurfaces(card);
    surfaceRef.current = 'front';
    setSurface('front');
    const front = surfacesRef.current.front;
    applyDoc({ title: card.title || 'My Custom Design', bg: deepCopy(front.bg), elements: deepCopy(front.elements) });
    setSelectedId(null);
    setZoom(1);
    resetHistory();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const persistSurface = () => {
    surfacesRef.current[surfaceRef.current] = { bg: deepCopy(docRef.current.bg), elements: deepCopy(docRef.current.elements) };
  };

  const switchSurface = useCallback((key) => {
    if (!surfacesRef.current[key] || key === surfaceRef.current) return false;
    persistSurface();
    surfaceRef.current = key;
    setSurface(key);
    const next = surfacesRef.current[key];
    applyDoc({ ...docRef.current, bg: deepCopy(next.bg), elements: deepCopy(next.elements) });
    setSelectedId(null);
    resetHistory();
    return true;
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const undo = useCallback(() => {
    if (undoStack.current.length <= 1) return false;
    redoStack.current.push(undoStack.current.pop());
    applyDoc(JSON.parse(undoStack.current[undoStack.current.length - 1]));
    setSelectedId(null);
    syncHistoryInfo();
    return true;
  }, []);

  const redo = useCallback(() => {
    if (!redoStack.current.length) return false;
    const next = redoStack.current.pop();
    undoStack.current.push(next);
    applyDoc(JSON.parse(next));
    setSelectedId(null);
    syncHistoryInfo();
    return true;
  }, []);

  const updateElement = useCallback(
    (id, changes, options) =>
      update((d) => ({ ...d, elements: d.elements.map((el) => (el.id === id ? { ...el, ...changes } : el)) }), options),
    [update]
  );

  const addElement = useCallback(
    (element) => {
      update((d) => ({ ...d, elements: [...d.elements, element] }));
      setSelectedId(element.id);
    },
    [update]
  );

  const deleteElement = useCallback(
    (id) => {
      update((d) => ({ ...d, elements: d.elements.filter((el) => el.id !== id) }));
      setSelectedId((current) => (current === id ? null : current));
    },
    [update]
  );

  /** direction +1 brings forward (drawn later), -1 sends backward. */
  const moveLayer = useCallback(
    (id, direction) =>
      update((d) => {
        const elements = [...d.elements];
        const index = elements.findIndex((el) => el.id === id);
        const target = index + direction;
        if (index < 0 || target < 0 || target >= elements.length) return d;
        [elements[index], elements[target]] = [elements[target], elements[index]];
        return { ...d, elements };
      }),
    [update]
  );

  /** What gets saved: the front cover (dashboard thumbnail) plus all four surfaces. */
  const buildPayload = useCallback(() => {
    persistSurface();
    const front = surfacesRef.current.front || docRef.current;
    return {
      title: (docRef.current.title || '').trim().slice(0, 120) || 'My Custom Design',
      bg: deepCopy(front.bg),
      elements: deepCopy(front.elements),
      surfaces: deepCopy(surfacesRef.current)
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return {
    doc,
    docRef,
    surface,
    selectedId,
    setSelectedId,
    zoom,
    setZoom,
    ...historyInfo,
    load,
    update,
    record,
    undo,
    redo,
    switchSurface,
    updateElement,
    addElement,
    deleteElement,
    moveLayer,
    buildPayload
  };
}
