import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import InvitationModal from '../components/modals/InvitationModal.jsx';
import { ChevronLeftIcon, PlusIcon } from '../components/common/Icons.jsx';
import { useToast } from '../context/ToastContext.jsx';
import { STORAGE_KEYS, readLocalList, writeJson } from '../utils/storage.js';

const DEFAULT_EVENT = {
  name: 'Celebration Invitation',
  date: 'Saturday, October 24, 2026',
  time: '6:00 PM EST',
  location: 'Grand Ballroom, New York',
  host: 'PetalWish Hosts'
};

/** "2026-10-24" -> "Saturday, October 24, 2026" (read as a local date, not UTC) */
function formatEventDate(value) {
  const [year, month, day] = value.split('-').map(Number);
  if (!year || !month || !day) return value;
  return new Date(year, month - 1, day).toLocaleDateString('en-US', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' });
}

/** "18:30" -> "6:30 PM" */
function formatEventTime(value) {
  const [hours, minutes] = value.split(':').map(Number);
  if (Number.isNaN(hours) || Number.isNaN(minutes)) return value;
  return `${hours % 12 || 12}:${String(minutes).padStart(2, '0')} ${hours < 12 ? 'AM' : 'PM'}`;
}

const GUEST_NAMES =['Alex Morgan', 'Jordan Lee', 'Taylor Swift', 'Sam Wilson', 'Chris Evans'];
const STATUS_COLORS = { Accept: '#2E7D32', Maybe: '#ED6C02', Decline: '#D32F2F' };

function StatCard({ title, value, variant = '' }) {
  return (
    <div className={`stat-card ${variant}`}>
      <span className="stat-card-title">{title}</span>
      <span className="stat-card-value">{value}</span>
    </div>
  );
}

function Bar({ label, count, total, className }) {
  return (
    <div className="bar-group">
      <div className={`bar ${className}`} style={{ height: `${(count / Math.max(1, total)) * 100}%` }}>
        <span className="bar-num">{count}</span>
      </div>
      <span className="bar-label">{label}</span>
    </div>
  );
}

function MetaRow({ icon, children }) {
  return (
    <div className="meta-row">
      {icon}
      <span>{children}</span>
    </div>
  );
}

const icon = (paths) => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    {paths}
  </svg>
);

export default function RsvpPage() {
  const navigate = useNavigate();
  const showToast = useToast();
  const [rsvps, setRsvps] = useState(() => readLocalList(STORAGE_KEYS.RSVPS));
  const [event, setEvent] = useState(DEFAULT_EVENT);
  const [modalOpen, setModalOpen] = useState(false);

  // Save responses on this device whenever the list changes
  useEffect(() => {
    writeJson(STORAGE_KEYS.RSVPS, rsvps);
  }, [rsvps]);

  // Derived values: computed from state on every render, no extra state needed
  const counts = {
    Accept: rsvps.filter((r) => r.status === 'Accept').length,
    Maybe: rsvps.filter((r) => r.status === 'Maybe').length,
    Decline: rsvps.filter((r) => r.status === 'Decline').length
  };
  const total = rsvps.length;

  const respond = (status) => {
    const name = GUEST_NAMES[Math.floor(Math.random() * GUEST_NAMES.length)];
    const time = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
    setRsvps((list) => [{ id: `${Date.now()}-${list.length}`, name, status, time }, ...list]);
    showToast(`RSVP submitted: ${status}`);
  };

  const createEvent = (form) => {
    // The date/time inputs give "2026-10-24" and "18:30"; show them like the sample event
    setEvent({ ...form, date: formatEventDate(form.date), time: formatEventTime(form.time) });
    setModalOpen(false);
    showToast('New Invitation Event Created!');
  };

  return (
    <main className="app-view active" id="view-rsvp">
      <div className="rsvp-layout">
        <div className="rsvp-container">
          <div className="rsvp-header">
            <button className="btn-secondary btn-sm" onClick={() => navigate('/dashboard')}>
              <ChevronLeftIcon size={16} />
              <span>Back</span>
            </button>
            <h2>Invitation & RSVP Management</h2>
            <button className="btn-primary" onClick={() => setModalOpen(true)}>
              <PlusIcon size={16} />
              <span>New Invitation Event</span>
            </button>
          </div>

          <div className="rsvp-stats-grid">
            <StatCard title="Total Responses" value={total} />
            <StatCard title="Attending (Accept)" value={counts.Accept} variant="success" />
            <StatCard title="Maybe" value={counts.Maybe} variant="warning" />
            <StatCard title="Declined" value={counts.Decline} variant="danger" />
          </div>

          <div className="rsvp-dashboard-content">
            <div className="rsvp-event-card">
              <span className="event-badge">Active Invitation</span>
              <h3 className="event-name">{event.name}</h3>
              <div className="event-meta">
                <MetaRow icon={icon(<><rect x="3" y="4" width="18" height="18" rx="2" ry="2"></rect><line x1="16" y1="2" x2="16" y2="6"></line><line x1="8" y1="2" x2="8" y2="6"></line><line x1="3" y1="10" x2="21" y2="10"></line></>)}>
                  Date: {event.date}
                </MetaRow>
                <MetaRow icon={icon(<><circle cx="12" cy="12" r="10"></circle><polyline points="12 6 12 12 16 14"></polyline></>)}>
                  Time: {event.time}
                </MetaRow>
                <MetaRow icon={icon(<><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"></path><circle cx="12" cy="10" r="3"></circle></>)}>
                  Location: {event.location}
                </MetaRow>
                <MetaRow icon={icon(<><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"></path><circle cx="12" cy="7" r="4"></circle></>)}>
                  Hosted by: {event.host}
                </MetaRow>
              </div>

              <div className="guest-rsvp-box">
                <h4>Will you be attending?</h4>
                <div className="rsvp-action-btns">
                  <button className="rsvp-choice-btn accept" onClick={() => respond('Accept')}>Accept</button>
                  <button className="rsvp-choice-btn maybe" onClick={() => respond('Maybe')}>Maybe</button>
                  <button className="rsvp-choice-btn decline" onClick={() => respond('Decline')}>Decline</button>
                </div>
              </div>
            </div>

            <div className="rsvp-chart-card">
              <h3>Response Breakdown</h3>
              <div className="chart-container">
                <div className="bar-chart">
                  <Bar label="Accept" count={counts.Accept} total={total} className="bar-accept" />
                  <Bar label="Maybe" count={counts.Maybe} total={total} className="bar-maybe" />
                  <Bar label="Decline" count={counts.Decline} total={total} className="bar-decline" />
                </div>
              </div>

              <div className="guest-list-wrap">
                <h4>Recent Guest Submissions</h4>
                <ul className="guest-log-list">
                  {total === 0 ? (
                    <li className="guest-log-empty">No responses recorded yet. Click an RSVP button above to test!</li>
                  ) : (
                    rsvps.map((r, index) => (
                      <li className="guest-log-item" key={r.id || `${r.time}-${index}`}>
                        <span>
                          <strong>{r.name}</strong> ({r.time})
                        </span>
                        <span style={{ fontWeight: 600, color: STATUS_COLORS[r.status] }}>{r.status}</span>
                      </li>
                    ))
                  )}
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>

      {modalOpen && <InvitationModal onClose={() => setModalOpen(false)} onCreate={createEvent} />}
    </main>
  );
}
