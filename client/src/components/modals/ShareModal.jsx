import { useState } from 'react';
import Modal from './Modal.jsx';
import { useToast } from '../../context/ToastContext.jsx';

const SHARE_URL = 'https://petalwish.app/design/share-7x92k1a';
const isValidEmail = (email) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);

export default function ShareModal({ designTitle, onClose }) {
  const showToast = useToast();
  const [recipientName, setRecipientName] = useState('');
  const [emails, setEmails] = useState('');
  const [message, setMessage] = useState('');
  const [sending, setSending] = useState(false);

  const copyLink = async () => {
    try {
      await navigator.clipboard.writeText(SHARE_URL);
    } catch {
      /* clipboard blocked: the link is still visible to copy by hand */
    }
    onClose();
    showToast('Design link copied to clipboard!');
  };

  const sendEmail = async (event) => {
    event.preventDefault();
    if (!emails.trim()) {
      showToast('Please enter at least one recipient email address.');
      return;
    }
    const recipients = emails.split(/[;,]/).map((email) => email.trim()).filter(Boolean);
    if (!recipients.length || recipients.some((email) => !isValidEmail(email))) {
      showToast('Please enter valid recipient email addresses.');
      return;
    }

    const name = recipientName.trim();
    const greeting = name ? `Hi ${name},` : 'Hi,';
    const customMessage = message.trim() || 'I wanted to share this card with you.';
    const subject = `Check out ${designTitle || 'this card'}`;
    const body = `${greeting}\n\n${customMessage}\n\nYou can view it here:\n${SHARE_URL}`;
    const to = recipients.join(', ');

    setSending(true);
    try {
      const response = await fetch('https://api.emailjs.com/api/v1.0/email/send', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          service_id: 'service_fz70vl9',
          template_id: 'template_0ty4njh',
          user_id: 'yFdSrc1GvjZm7sWd0',
          template_params: {
            to_email: to,
            recipient_email: to,
            email: to,
            user_email: to,
            recipient: to,
            to: to,
            to_name: name || 'Friend',
            name: name || 'Friend',
            subject,
            message: body,
            custom_message: customMessage,
            card_url: SHARE_URL
          }
        })
      });
      if (!response.ok) throw new Error((await response.text()) || `EmailJS request failed (${response.status})`);
      onClose();
      showToast('Email sent successfully.');
    } catch (error) {
      console.error('Unable to send email:', error);
      showToast('The email could not be sent. Please try again.');
    } finally {
      setSending(false);
    }
  };

  return (
    <Modal className="share-modal-box" onClose={onClose}>
      <h3>Share Your Design</h3>
      <p>Share a direct link to your customized creation with friends, family, or guests.</p>
      <div className="share-input-box" style={{ marginBottom: 24 }}>
        <input type="text" readOnly value={SHARE_URL} onFocus={(e) => e.target.select()} />
        <button className="btn-primary" onClick={copyLink}>Copy Link</button>
      </div>

      <form className="email-card-section" style={{ borderTop: '1px solid var(--border-color)', paddingTop: 20, textAlign: 'left' }} onSubmit={sendEmail}>
        <h4 style={{ marginBottom: 8, fontFamily: 'var(--font-heading)', color: 'var(--text-dark)' }}>Email this Card</h4>
        <p style={{ fontSize: '0.9rem', marginBottom: 16, color: 'var(--text-muted)' }}>Send this card directly to someone's inbox.</p>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
          <div className="form-group">
            <input type="text" placeholder="Recipient Name" value={recipientName} onChange={(e) => setRecipientName(e.target.value)} />
          </div>
          <div className="form-group">
            <input type="text" placeholder="Recipient Email Addresses (comma-separated)" value={emails} onChange={(e) => setEmails(e.target.value)} />
          </div>
          <div className="form-group">
            <textarea rows="5" placeholder="Write your message..." value={message} onChange={(e) => setMessage(e.target.value)}></textarea>
          </div>
          <button type="submit" className="btn-secondary" disabled={sending} style={{ width: '100%', justifyContent: 'center', marginTop: 4 }}>
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" style={{ marginRight: 6 }}>
              <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"></path>
              <polyline points="22,6 12,13 2,6"></polyline>
            </svg>
            <span>{sending ? 'Sending...' : 'Send Email'}</span>
          </button>
        </div>
      </form>
    </Modal>
  );
}
