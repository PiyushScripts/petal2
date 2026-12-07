import { useEffect } from 'react';
import { CloseIcon } from '../common/Icons.jsx';

/**
 * Reusable pop-up frame: dark overlay + card + close button. Every modal in the app uses it
 * and puts its own content inside as `children`.
 */
export default function Modal({ className = '', onClose, children, closeStyle, cardProps }) {
  // Close with the Escape key while the modal is open
  useEffect(() => {
    const onKey = (event) => event.key === 'Escape' && onClose();
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [onClose]);

  return (
    <div
      className="modal-overlay"
      // Clicking the dark area (not the card) closes the modal
      onMouseDown={(event) => event.target === event.currentTarget && onClose()}
    >
      <div className={`modal-card ${className}`} role="dialog" aria-modal="true" {...cardProps}>
        <button className="modal-close-btn" onClick={onClose} style={closeStyle} aria-label="Close">
          <CloseIcon size={20} />
        </button>
        {children}
      </div>
    </div>
  );
}
