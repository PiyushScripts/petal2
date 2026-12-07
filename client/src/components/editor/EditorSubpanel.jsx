import { useRef, useState } from 'react';
import { api } from '../../api/client.js';
import { useAuth } from '../../context/AuthContext.jsx';
import { useTemplates } from '../../context/TemplatesContext.jsx';
import { useToast } from '../../context/ToastContext.jsx';
import { deepCopy } from '../../utils/format.js';

const SHAPES = [
  ['circle', 'Circle'],
  ['rect', 'Rectangle'],
  ['arch', 'Arch Frame'],
  ['border', 'Decorative Border'],
  ['floral', 'Botanical Floral'],
  ['star', 'Star Accent'],
  ['blob', 'Abstract Blob'],
  ['line', 'Divider Line']
];

const TEXT_PRESETS = {
  heading: { content: 'YOUR HEADING', fontSize: 32, fontFamily: 'Playfair Display', fontWeight: '700', color: '#2C2A29' },
  subheading: { content: 'SUBTITLE OR HONOREE NAME', fontSize: 18, fontFamily: 'Outfit', fontWeight: '600', color: '#7C5CFC' },
  paragraph: { content: 'Add your custom event details, address, or RSVP message here...', fontSize: 14, fontFamily: 'Inter', fontWeight: '400', color: '#5C5856' }
};

const BG_PRESETS = ['#FAF8F5', '#FCECE4', '#F4F0FC', '#FFFFFF', '#1A1817', '#E8A9C1', '#7C5CFC'];

// Time plus a random part, so two elements added in the same millisecond still get different ids
const newId = () => `el-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`;

function newShape(shape) {
  const el = {
    id: newId(),
    type: 'shape',
    shapeType: shape,
    x: 150,
    y: 250,
    width: shape === 'line' ? 200 : 120,
    height: shape === 'line' ? 4 : 120,
    fill: shape === 'circle' ? '#E8E3F5' : shape === 'star' ? '#E8A9C1' : '#7C5CFC',
    stroke: '#2C2A29',
    strokeWidth: 2,
    rotation: 0
  };
  return shape === 'border' ? { ...el, x: 20, y: 20, width: 460, height: 660, fill: 'none' } : el;
}

const swatchStyle = (bg) =>
  bg.type === 'solid' ? { background: bg.value } : { background: `linear-gradient(135deg, ${bg.color1 || '#F4F0FC'}, ${bg.color2 || '#FFFFFF'})` };

function TemplatesTab({ editor }) {
  const { templates } = useTemplates();
  const showToast = useToast();
  const swap = (t) => {
    editor.update((d) => ({ ...d, bg: deepCopy(t.bg), elements: deepCopy(t.elements) }));
    editor.setSelectedId(null);
    showToast('Template swapped');
  };
  return (
    <>
      <div className="subpanel-header">
        <h3>Swap Template</h3>
        <p style={{ fontSize: '0.8rem', color: 'var(--text-muted)', marginTop: 4 }}>Select a layout composition to load on canvas:</p>
      </div>
      <div className="subpanel-content">
        <div className="template-swap-list" style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
          {templates.map((t) => (
            <div className="template-swap-item" key={t.id} onClick={() => swap(t)}>
              <div className="swap-item-info">
                <span className="swap-item-title">{t.title}</span>
                <div className="swap-item-meta">
                  <span className="swap-cat-badge">{t.category}</span>
                  <span className="swap-style-badge">{t.style}</span>
                </div>
              </div>
              <div className="swap-color-indicator" style={swatchStyle(t.bg)} title={t.color}></div>
            </div>
          ))}
        </div>
      </div>
    </>
  );
}

function ElementsTab({ editor }) {
  const showToast = useToast();
  return (
    <>
      <div className="subpanel-header"><h3>Add Elements</h3></div>
      <div className="subpanel-content">
        <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
          {SHAPES.map(([shape, label]) => (
            <button
              key={shape}
              className="btn-outline add-shape-btn"
              onClick={() => {
                editor.addElement(newShape(shape));
                showToast('Element added');
              }}
            >
              {label}
            </button>
          ))}
        </div>
      </div>
    </>
  );
}

function TextTab({ editor }) {
  const showToast = useToast();
  const add = (preset) => {
    editor.addElement({ id: newId(), type: 'text', x: 100, y: 300, width: 300, height: 50, rotation: 0, textAlign: 'center', ...TEXT_PRESETS[preset] });
    showToast('Text element added');
  };
  return (
    <>
      <div className="subpanel-header"><h3>Add Typography</h3></div>
      <div className="subpanel-content">
        <button className="btn-primary width-full add-text-btn" onClick={() => add('heading')}>Add Heading</button>
        <button className="btn-secondary width-full add-text-btn" onClick={() => add('subheading')}>Add Subheading</button>
        <button className="btn-outline width-full add-text-btn" onClick={() => add('paragraph')}>Add Body Paragraph</button>
      </div>
    </>
  );
}

/* Signed in: the file goes to the server (Multer) and only its URL is stored in the design.
   Guests (or if the upload fails): the image is embedded as a data URL. */
function UploadsTab({ editor }) {
  const { isSignedIn } = useAuth();
  const showToast = useToast();
  const inputRef = useRef(null);
  const [busy, setBusy] = useState(false);

  const addImage = (url, extra = {}) => {
    editor.addElement({ id: newId(), type: 'image', url, ...extra, x: 100, y: 200, width: 300, height: 250, rotation: 0 });
    showToast('Image uploaded successfully');
  };

  const handleFile = async (event) => {
    const file = event.target.files[0];
    event.target.value = ''; // lets the same file be picked again
    if (!file) return;

    if (isSignedIn) {
      setBusy(true);
      try {
        const response = await api.uploads.image(file);
        addImage(response.data.url, { uploadId: response.data.id });
        return;
      } catch (err) {
        console.info('[PetalWish] Image upload failed, embedding it in the design instead:', err.message);
      } finally {
        setBusy(false);
      }
    }

    const reader = new FileReader();
    reader.onload = (e) => addImage(e.target.result);
    reader.readAsDataURL(file);
  };

  return (
    <>
      <div className="subpanel-header"><h3>Upload Photo</h3></div>
      <div className="subpanel-content">
        <p style={{ fontSize: '0.85rem', color: 'var(--text-muted)' }}>Upload your personal image (JPG or PNG) to place on your design:</p>
        <input ref={inputRef} type="file" accept="image/*" style={{ display: 'none' }} onChange={handleFile} />
        <button className={`btn-primary width-full ${busy ? 'is-busy' : ''}`} disabled={busy} onClick={() => inputRef.current.click()}>
          {busy ? 'Uploading...' : 'Upload Image File'}
        </button>
      </div>
    </>
  );
}

function BackgroundTab({ editor }) {
  const showToast = useToast();
  const setColor = (value, options) => editor.update((d) => ({ ...d, bg: { type: 'solid', value } }), options);
  return (
    <>
      <div className="subpanel-header"><h3>Canvas Background</h3></div>
      <div className="subpanel-content">
        <label style={{ fontSize: '0.85rem', fontWeight: 600 }}>Solid Palette Presets</label>
        <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
          {BG_PRESETS.map((c) => (
            <div
              key={c}
              className="bg-preset-dot"
              title={c}
              style={{ width: 32, height: 32, borderRadius: '50%', background: c, border: '1px solid #CCC', cursor: 'pointer' }}
              onClick={() => {
                setColor(c);
                showToast('Background updated');
              }}
            ></div>
          ))}
        </div>
        <div className="prop-field-group" style={{ marginTop: 16 }}>
          <label>Custom Color Picker</label>
          <input
            type="color"
            value={editor.doc.bg.value || '#FAF8F5'}
            onChange={(e) => setColor(e.target.value, { record: false })}
            onBlur={editor.record}
          />
        </div>
      </div>
    </>
  );
}

function LayersTab({ editor }) {
  const showToast = useToast();
  return (
    <>
      <div className="subpanel-header"><h3>Canvas Layers</h3></div>
      <div className="subpanel-content">
        <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
          {editor.doc.elements.length === 0 && <p style={{ fontSize: '0.85rem', color: 'var(--text-muted)' }}>This page has no elements yet.</p>}
          {editor.doc.elements.map((el) => (
            <div
              key={el.id}
              className={`layer-item-row ${el.id === editor.selectedId ? 'active' : ''}`}
              onClick={() => editor.setSelectedId(el.id)}
              style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '8px 12px', border: '1px solid var(--border-color)', borderRadius: 6, background: 'var(--bg-subtle)', cursor: 'pointer' }}
            >
              <span style={{ fontSize: '0.85rem', fontWeight: 600, whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis', width: 140 }}>
                {el.type.toUpperCase()}: {el.content || el.shapeType || 'Image'}
              </span>
              <button
                className="btn-delete-layer"
                style={{ color: 'red', fontSize: '0.8rem', padding: '2px 6px' }}
                onClick={(e) => {
                  e.stopPropagation(); // SyntheticEvent: don't also select the row
                  editor.deleteElement(el.id);
                  showToast('Element deleted');
                }}
              >
                Delete
              </button>
            </div>
          ))}
        </div>
      </div>
    </>
  );
}

const TABS = { templates: TemplatesTab, elements: ElementsTab, text: TextTab, uploads: UploadsTab, background: BackgroundTab, layers: LayersTab };

/** The tool panel next to the left icon bar; `tab` picks which tool is shown. */
export default function EditorSubpanel({ tab, editor }) {
  const Tab = TABS[tab] || TemplatesTab;
  return (
    <div className="editor-subpanel" id="editor-subpanel">
      <Tab editor={editor} />
    </div>
  );
}
