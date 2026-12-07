import { useState } from 'react';
import Modal from './Modal.jsx';
import { useTemplates } from '../../context/TemplatesContext.jsx';
import { useToast } from '../../context/ToastContext.jsx';
import { useOpenEditor } from '../../hooks/useOpenEditor.js';
import { deepCopy } from '../../utils/format.js';

const COLOR_BACKGROUNDS = {
  Pink: { type: 'solid', value: '#FCECE4' },
  Purple: { type: 'gradient', color1: '#F4F0FC', color2: '#FFFFFF' },
  Black: { type: 'solid', value: '#1A1817' },
  Neutral: { type: 'solid', value: '#FAF8F5' }
};

/** Picks a template from the event details and style choices, then fills in the text. */
function buildMagicTemplate(templates, { details, visuals, style, color }) {
  const text = `${details} ${visuals}`.toLowerCase();
  let match = style !== 'Best match' ? templates.find((t) => (t.style || '').toLowerCase() === style.toLowerCase()) : null;
  if (!match && text.includes('floral')) match = templates.find((t) => t.style === 'Floral');
  else if (!match && (text.includes('luxury') || text.includes('gold') || text.includes('black'))) match = templates.find((t) => t.style === 'Luxury' || t.color === 'Black');
  else if (!match && text.includes('baby')) match = templates.find((t) => t.category === 'Baby Shower');
  else if (!match && text.includes('wedding')) match = templates.find((t) => t.category === 'Wedding');
  if (!match) match = templates[0];

  const card = deepCopy(match);
  card.isCustom = true;
  card.title = `Magic Invite: ${details.split('\n')[0].substring(0, 30)}`;
  if (COLOR_BACKGROUNDS[color]) card.bg = { ...COLOR_BACKGROUNDS[color] };

  const lines = details.split('\n').filter((line) => line.trim().length > 0);
  let textIndex = 0;
  card.elements.forEach((el) => {
    if (el.type === 'text') {
      if (lines[textIndex]) el.content = lines[textIndex].toUpperCase();
      textIndex += 1;
    }
  });
  return card;
}

/*
 * React form with textarea and select fields. Each field has its own useState — compare with
 * InvitationModal, which keeps all fields in one object.
 */
export default function MagicInviteModal({ onClose }) {
  const { templates } = useTemplates();
  const showToast = useToast();
  const { openTemplate } = useOpenEditor();
  const [details, setDetails] = useState('');
  const [visuals, setVisuals] = useState('');
  const [style, setStyle] = useState('Best match');
  const [color, setColor] = useState('Best match');

  const handleSubmit = (event) => {
    event.preventDefault();
    const card = buildMagicTemplate(templates, { details: details.trim(), visuals: visuals.trim(), style, color });
    onClose();
    openTemplate(card);
    showToast('✨ Magic Invite created your custom design!');
  };

  return (
    <Modal className="magic-invite-modal" onClose={onClose}>
      <div className="magic-modal-top-bar center">
        <span className="magic-sub-header">Magic invite</span>
      </div>

      <div className="magic-modal-header center">
        <h2 className="magic-title">
          Customize your <span className="magic-ai-gradient">AI</span> invite
        </h2>
        <p className="magic-sub">Share your event details & visual preferences, and AI will craft the perfect design.</p>
      </div>

      <form className="form-grid" onSubmit={handleSubmit}>
        <div className="form-group full-width">
          <label htmlFor="magic-event-details">Event details *</label>
          <textarea id="magic-event-details" rows="3" required placeholder="Share the event name, date, time, location, and any special details." value={details} onChange={(e) => setDetails(e.target.value)}></textarea>
        </div>

        <div className="form-group full-width">
          <label htmlFor="magic-visuals-desc">Describe your visuals</label>
          <textarea id="magic-visuals-desc" rows="3" placeholder="Describe the visuals you'd like on your invitation (e.g. botanical floral border, soft pastel pink, luxury gold accents)..." value={visuals} onChange={(e) => setVisuals(e.target.value)}></textarea>
        </div>

        <div className="magic-selectors-row">
          <div className="magic-select-chip-wrap">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#7C5CFC" strokeWidth="2">
              <path d="M12 19l7-7 3 3-7 7-3-3z"></path>
              <path d="M18 13l-1.5-7.5L2 2l3.5 14.5L13 18l5-5z"></path>
            </svg>
            <span>Style</span>
            <select value={style} onChange={(e) => setStyle(e.target.value)}>
              <option value="Best match">Best match</option>
              <option value="Minimal">Minimalist</option>
              <option value="Floral">Botanical Floral</option>
              <option value="Modern">Modern & Bold</option>
              <option value="Luxury">Luxury Gold</option>
              <option value="Editorial">Editorial</option>
            </select>
          </div>

          <div className="magic-select-chip-wrap">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#E8A9C1" strokeWidth="2">
              <circle cx="12" cy="12" r="10"></circle>
              <path d="M12 2a10 10 0 0 0 0 20z"></path>
            </svg>
            <span>Colors</span>
            <select value={color} onChange={(e) => setColor(e.target.value)}>
              <option value="Best match">Best match</option>
              <option value="Pink">Soft Pastel Pink</option>
              <option value="Purple">Royal Lavender Purple</option>
              <option value="Black">Luxury Black & Gold</option>
              <option value="Neutral">Neutral Linen</option>
            </select>
          </div>
        </div>

        <div className="form-actions full-width margin-top-sm">
          <button type="submit" className="btn-magic-gradient">
            <span>Generate Invite</span>
          </button>
        </div>

        <div className="magic-modal-footer center">
          <span className="magic-free-badge">Unlimited Free Tries • Powered by PetalWish Magic AI</span>
        </div>
      </form>
    </Modal>
  );
}
