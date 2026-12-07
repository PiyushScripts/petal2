import { createContext, useCallback, useContext, useRef, useState } from 'react';

/*
 * Context API example #1 — toasts.
 * Any component, however deep, can call showToast('...') with useToast() instead of
 * receiving a showToast prop from every parent (that would be props drilling).
 */
const ToastContext = createContext(null);

export function ToastProvider({ children }) {
  const [toasts, setToasts] = useState([]);
  const nextId = useRef(1);

  const showToast = useCallback((message) => {
    const id = nextId.current++;
    setToasts((list) => [...list, { id, message, leaving: false }]);
    // Fade out after 2.8s, then remove (same timing as the original site)
    setTimeout(() => setToasts((list) => list.map((t) => (t.id === id ? { ...t, leaving: true } : t))), 2800);
    setTimeout(() => setToasts((list) => list.filter((t) => t.id !== id)), 3100);
  }, []);

  return (
    <ToastContext.Provider value={showToast}>
      {children}
      <div className="toast-container">
        {toasts.map((toast) => (
          <div
            key={toast.id}
            className="toast"
            style={toast.leaving ? { opacity: 0, transition: 'opacity 0.3s ease-out' } : undefined}
          >
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#7C5CFC" strokeWidth="2">
              <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"></path>
              <polyline points="22 4 12 14.01 9 11.01"></polyline>
            </svg>
            {/* React escapes text automatically, so names / server messages are safe here */}
            <span>{toast.message}</span>
          </div>
        ))}
      </div>
    </ToastContext.Provider>
  );
}

export function useToast() {
  const showToast = useContext(ToastContext);
  if (!showToast) throw new Error('useToast must be used inside <ToastProvider>');
  return showToast;
}
