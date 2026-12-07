import { useState } from 'react';
import Modal from './Modal.jsx';

const EMPTY_FORM = { name: '', date: '', time: '', location: '', host: '', description: '' };

/*
 * React form example: a "controlled" form.
 * All fields live in one state object; each input shows form[field] and every keystroke calls
 * handleChange, so React state always holds what is typed.
 */
export default function InvitationModal({ onClose, onCreate }) {
  const [form, setForm] = useState(EMPTY_FORM);

  // One handler for every field: the input's `name` attribute says which key to update.
  // `event` is a SyntheticEvent (React's cross-browser wrapper around the browser event);
  // event.target is the <input> that changed.
  const handleChange = (event) => {
    const { name, value } = event.target;
    setForm((previous) => ({ ...previous, [name]: value }));
  };

  const handleSubmit = (event) => {
    event.preventDefault(); // stop the browser from reloading the page on submit
    onCreate(form);
    setForm(EMPTY_FORM);
  };

  return (
    <Modal className="invitation-form-modal" onClose={onClose}>
      <h2>Create Invitation & RSVP Event</h2>
      <p className="modal-sub">Set event parameters to receive guest RSVPs</p>

      <form className="form-grid" onSubmit={handleSubmit}>
        <div className="form-group full-width">
          <label htmlFor="inv-event-name">Event Name *</label>
          <input id="inv-event-name" name="name" type="text" placeholder="e.g. Maya's 30th Birthday Gala" required value={form.name} onChange={handleChange} />
        </div>

        <div className="form-group">
          <label htmlFor="inv-date">Event Date *</label>
          <input id="inv-date" name="date" type="date" required value={form.date} onChange={handleChange} />
        </div>

        <div className="form-group">
          <label htmlFor="inv-time">Event Time *</label>
          <input id="inv-time" name="time" type="time" required value={form.time} onChange={handleChange} />
        </div>

        <div className="form-group full-width">
          <label htmlFor="inv-location">Venue / Location *</label>
          <input id="inv-location" name="location" type="text" placeholder="e.g. The Botanical Gardens, 120 Park Ave" required value={form.location} onChange={handleChange} />
        </div>

        <div className="form-group">
          <label htmlFor="inv-host">Host Name(s) *</label>
          <input id="inv-host" name="host" type="text" placeholder="e.g. The Smith Family" required value={form.host} onChange={handleChange} />
        </div>

        <div className="form-group full-width">
          <label htmlFor="inv-desc">Event Description & Notes</label>
          <textarea id="inv-desc" name="description" rows="3" placeholder="Additional details, dress code, or registry notes..." value={form.description} onChange={handleChange}></textarea>
        </div>

        <div className="form-actions full-width">
          <button type="button" className="btn-secondary" onClick={onClose}>
            Cancel
          </button>
          <button type="submit" className="btn-primary">
            Create Invitation
          </button>
        </div>
      </form>
    </Modal>
  );
}
