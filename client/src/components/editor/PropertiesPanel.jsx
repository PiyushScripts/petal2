import { useToast } from '../../context/ToastContext.jsx';

const FONTS = [
  ['Inter', 'Inter (Sans)'],
  ['Playfair Display', 'Playfair Display (Serif)'],
  ['Outfit', 'Outfit (Display)'],
  ['Montserrat', 'Montserrat'],
  ['Merriweather', 'Merriweather'],
  ['Poppins', 'Poppins'],
  ['Georgia', 'Georgia']
];

const WEIGHTS = [
  ['300', 'Light (300)'],
  ['400', 'Regular (400)'],
  ['600', 'SemiBold (600)'],
  ['700', 'Bold (700)']
];

/*
 * Controlled form for the selected element. Typing and colour dragging update the canvas live
 * (no undo step per keystroke); leaving the field (onBlur) records one undo step.
 */
export default function PropertiesPanel({ editor }) {
  const showToast = useToast();
  const { doc, selectedId, updateElement, record, moveLayer, deleteElement } = editor;
  const el = doc.elements.find((item) => item.id === selectedId);

  const live = (changes) => updateElement(el.id, changes, { record: false });
  const commit = (changes) => updateElement(el.id, changes);

  let fields = null;
  if (el?.type === 'text') {
    fields = (
      <>
        <div className="prop-field-group">
          <label htmlFor="prop-text-content">Text Wording</label>
          <textarea id="prop-text-content" rows="3" value={el.content} onChange={(e) => live({ content: e.target.value })} onBlur={record}></textarea>
        </div>

        <div className="prop-field-group">
          <label htmlFor="prop-font-family">Font Family</label>
          <select id="prop-font-family" value={el.fontFamily || 'Inter'} onChange={(e) => commit({ fontFamily: e.target.value })}>
            {FONTS.map(([value, label]) => (
              <option key={value} value={value}>{label}</option>
            ))}
          </select>
        </div>

        <div className="prop-row-2">
          <div className="prop-field-group">
            <label htmlFor="prop-font-size">Font Size (px)</label>
            <input
              id="prop-font-size"
              type="number"
              min="8"
              max="120"
              value={el.fontSize || 14}
              onChange={(e) => live({ fontSize: parseInt(e.target.value, 10) || 14 })}
              onBlur={record}
            />
          </div>
          <div className="prop-field-group">
            <label htmlFor="prop-text-color">Color</label>
            <input id="prop-text-color" type="color" value={el.color || '#2C2A29'} onChange={(e) => live({ color: e.target.value })} onBlur={record} />
          </div>
        </div>

        <div className="prop-row-2">
          <div className="prop-field-group">
            <label htmlFor="prop-font-weight">Font Weight</label>
            <select id="prop-font-weight" value={String(el.fontWeight || '400')} onChange={(e) => commit({ fontWeight: e.target.value })}>
              {WEIGHTS.map(([value, label]) => (
                <option key={value} value={value}>{label}</option>
              ))}
            </select>
          </div>
          <div className="prop-field-group">
            <label htmlFor="prop-letter-spacing">Spacing (px)</label>
            <input
              id="prop-letter-spacing"
              type="number"
              value={el.letterSpacing || 0}
              onChange={(e) => live({ letterSpacing: parseInt(e.target.value, 10) || 0 })}
              onBlur={record}
            />
          </div>
        </div>
      </>
    );
  } else if (el?.type === 'shape') {
    fields = (
      <div className="prop-row-2">
        <div className="prop-field-group">
          <label htmlFor="prop-fill-color">Fill Color</label>
          <input id="prop-fill-color" type="color" value={el.fill && el.fill !== 'none' ? el.fill : '#7C5CFC'} onChange={(e) => live({ fill: e.target.value })} onBlur={record} />
        </div>
        <div className="prop-field-group">
          <label htmlFor="prop-stroke-color">Stroke Color</label>
          <input id="prop-stroke-color" type="color" value={el.stroke && el.stroke !== 'none' ? el.stroke : '#2C2A29'} onChange={(e) => live({ stroke: e.target.value })} onBlur={record} />
        </div>
      </div>
    );
  }

  return (
    <div className="editor-right-props" id="editor-right-props">
      <div className="props-header">
        <h3>Properties</h3>
      </div>
      <div className="props-content" id="props-content">
        {!el ? (
          <div className="no-selection-msg">Select any element on the canvas to customize typography, colors, size, or layer positioning.</div>
        ) : (
          <>
            {fields}
            <hr style={{ border: 0, borderTop: '1px solid var(--border-color)', margin: '12px 0' }} />
            <div className="prop-field-group">
              <label>Layer Ordering</label>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 8 }}>
                <button className="btn-outline btn-sm" onClick={() => moveLayer(el.id, 1)}>Bring Forward</button>
                <button className="btn-outline btn-sm" onClick={() => moveLayer(el.id, -1)}>Send Backward</button>
              </div>
            </div>
            <button
              className="btn-secondary btn-sm width-full"
              style={{ color: 'var(--status-danger)', borderColor: 'var(--status-danger)' }}
              onClick={() => {
                deleteElement(el.id);
                showToast('Element deleted');
              }}
            >
              Delete Element
            </button>
          </>
        )}
      </div>
    </div>
  );
}
