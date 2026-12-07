import { useState } from 'react';
import Modal from './Modal.jsx';
import { useAuth, DEMO_PASSWORD } from '../../context/AuthContext.jsx';
import { useUI } from '../../context/UIContext.jsx';
import { apiErrorMessage } from '../../api/client.js';

const DEMO_USERS = [
  { name: 'Elena Rostova', email: 'elena@example.com' },
  { name: 'Julian & Maya', email: 'julian@example.com' },
  { name: 'Sarah Sterling', email: 'sarah@example.com' }
];

function FlowerBadge() {
  return (
    <div className="spinning-badge-wrap" style={{ position: 'relative', top: 0, left: 0, marginBottom: 20 }}>
      <svg className="spinning-badge" viewBox="0 0 24 24" fill="none" stroke="#FFFFFF" strokeWidth="1.8" xmlns="http://www.w3.org/2000/svg">
        <circle cx="12" cy="12" r="3.5" fill="#FFFFFF" />
        <path d="M12 2 C9.5 2 8 4.5 8 7 C8 9.5 9.5 11 12 11 C14.5 11 16 9.5 16 7 C16 4.5 14.5 2 12 2 Z" fill="rgba(255,255,255,0.7)" />
        <path d="M12 22 C14.5 22 16 19.5 16 17 C16 14.5 14.5 13 12 13 C9.5 13 8 14.5 8 17 C8 19.5 9.5 22 12 22 Z" fill="rgba(255,255,255,0.7)" />
        <path d="M2 12 C2 14.5 4.5 16 7 16 C9.5 16 11 14.5 11 12 C11 9.5 9.5 8 7 8 C4.5 8 2 9.5 2 12 Z" fill="rgba(255,255,255,0.7)" />
        <path d="M22 12 C22 9.5 19.5 8 17 8 C14.5 8 13 9.5 13 12 C13 14.5 14.5 16 17 16 C19.5 16 22 14.5 22 12 Z" fill="rgba(255,255,255,0.7)" />
      </svg>
    </div>
  );
}

/** Reusable labelled input for the two forms below. */
function Field({ id, label, ...inputProps }) {
  return (
    <div className="form-group full-width slide-element">
      <label htmlFor={id}>{label}</label>
      <input id={id} {...inputProps} />
    </div>
  );
}

/*
 * React forms: both forms are controlled (each input's value comes from useState) and are
 * handled in onSubmit with event.preventDefault(), so the page never reloads.
 */
function SignInForm({ onSwitch, onDone }) {
  const { login } = useAuth();
  const [values, setValues] = useState({ email: 'elena@example.com', password: DEMO_PASSWORD });
  const [error, setError] = useState('');
  const [busy, setBusy] = useState(null); // which button is working: 'form' or a demo email

  const handleChange = (event) => setValues({ ...values, [event.target.name]: event.target.value });

  const signIn = async (email, password, busyKey) => {
    setError('');
    setBusy(busyKey);
    try {
      await login(email.trim(), password);
      onDone();
    } catch (err) {
      setError(apiErrorMessage(err));
    } finally {
      setBusy(null);
    }
  };

  const handleSubmit = (event) => {
    event.preventDefault(); // SyntheticEvent: cancel the browser's default form submission
    signIn(values.email, values.password, 'form');
  };

  return (
    <form className="form-grid" onSubmit={handleSubmit}>
      <div className="auth-header center slide-element">
        <h2 className="auth-title">Welcome Back</h2>
        <p className="auth-sub">Log in to your PetalWish account</p>
      </div>

      <Field id="signin-email" label="Email Address *" name="email" type="email" placeholder="name@example.com" required value={values.email} onChange={handleChange} />
      <Field id="signin-password" label="Password *" name="password" type="password" placeholder="••••••••" required autoComplete="current-password" value={values.password} onChange={handleChange} />

      {error && <p className="auth-error full-width" role="alert">{error}</p>}

      <div className="form-actions full-width slide-element">
        <button type="submit" className={`btn-primary width-full btn-pulse-glow ${busy === 'form' ? 'is-busy' : ''}`} disabled={Boolean(busy)}>
          {busy === 'form' ? 'Logging in…' : 'Log In'}
        </button>
      </div>

      <div className="demo-login-wrap full-width slide-element">
        <span className="demo-divider-text">OR CONTINUE AS DEMO USER</span>
        <div className="demo-user-btns">
          {DEMO_USERS.map((demo) => (
            <button
              key={demo.email}
              type="button"
              className={`demo-user-chip ${busy === demo.email ? 'is-busy' : ''}`}
              disabled={Boolean(busy)}
              onClick={() => signIn(demo.email, DEMO_PASSWORD, demo.email)}
            >
              {busy === demo.email ? 'Logging in…' : demo.name}
            </button>
          ))}
        </div>
      </div>

      <p className="mobile-switch-text slide-element">
        Don't have an account?{' '}
        <a href="#signup" onClick={(event) => { event.preventDefault(); onSwitch(); }}>Sign Up</a>
      </p>
    </form>
  );
}

function SignUpForm({ onSwitch, onDone }) {
  const { register } = useAuth();
  const [values, setValues] = useState({ name: '', email: '', password: '' });
  const [error, setError] = useState('');
  const [busy, setBusy] = useState(false);

  const handleChange = (event) => setValues({ ...values, [event.target.name]: event.target.value });

  const handleSubmit = async (event) => {
    event.preventDefault();
    setError('');
    setBusy(true);
    try {
      await register(values.name.trim(), values.email.trim(), values.password);
      setValues({ name: '', email: '', password: '' });
      onDone();
    } catch (err) {
      setError(apiErrorMessage(err)); // e.g. "Password must contain at least one number" from the server
    } finally {
      setBusy(false);
    }
  };

  return (
    <form className="form-grid" onSubmit={handleSubmit}>
      <div className="auth-header center slide-element">
        <h2 className="auth-title">Create Account</h2>
        <p className="auth-sub">Join PetalWish today</p>
      </div>

      <Field id="signup-name" label="Full Name *" name="name" type="text" placeholder="e.g. Elena Rostova" required value={values.name} onChange={handleChange} />
      <Field id="signup-email" label="Email Address *" name="email" type="email" placeholder="name@example.com" required value={values.email} onChange={handleChange} />
      <Field id="signup-password" label="Password *" name="password" type="password" placeholder="At least 8 characters, with a number" required minLength={8} autoComplete="new-password" value={values.password} onChange={handleChange} />

      {error && <p className="auth-error full-width" role="alert">{error}</p>}

      <div className="form-actions full-width slide-element">
        <button type="submit" className={`btn-primary width-full btn-pulse-glow ${busy ? 'is-busy' : ''}`} disabled={busy}>
          {busy ? 'Creating account…' : 'Create Account'}
        </button>
      </div>

      <p className="mobile-switch-text slide-element">
        Already have an account?{' '}
        <a href="#signin" onClick={(event) => { event.preventDefault(); onSwitch(); }}>Sign In</a>
      </p>
    </form>
  );
}

export default function AuthModal() {
  const { loginOpen, closeLogin } = useUI();
  const [showSignUp, setShowSignUp] = useState(false);

  if (!loginOpen) return null;

  return (
    <Modal className={`auth-modal-box auth-wrapper ${showSignUp ? 'toggled' : ''}`} onClose={closeLogin} closeStyle={{ zIndex: 150 }}>
      <div className="modal-petal petal-1"></div>
      <div className="modal-petal petal-2"></div>
      <div className="modal-petal petal-3"></div>

      <div className="auth-panel signin-panel">
        <SignInForm onSwitch={() => setShowSignUp(true)} onDone={closeLogin} />
      </div>
      <div className="auth-panel signup-panel">
        <SignUpForm onSwitch={() => setShowSignUp(false)} onDone={closeLogin} />
      </div>

      {/* Sliding overlay: moves left/right when switching between the two forms */}
      <div className="auth-overlay-container">
        <div className="auth-overlay">
          <div className="overlay-panel overlay-left">
            <FlowerBadge />
            <h2>Welcome Back!</h2>
            <p>To keep connected with us please login with your personal info</p>
            <button className="nav-btn-secondary" onClick={() => setShowSignUp(false)}>Sign In</button>
          </div>
          <div className="overlay-panel overlay-right">
            <FlowerBadge />
            <h2>Hello, Friend!</h2>
            <p>Enter your details and start your creative journey with us</p>
            <button className="nav-btn-secondary" onClick={() => setShowSignUp(true)}>Sign Up</button>
          </div>
        </div>
      </div>
    </Modal>
  );
}
