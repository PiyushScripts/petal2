import { Link, useLocation } from 'react-router-dom';

/** Catch-all route (path="*"): shown for any URL that matches no other route. */
export default function NotFoundPage() {
  const { pathname } = useLocation();
  return (
    <section className="not-found-view">
      <span className="not-found-code">404</span>
      <h2>Page not found</h2>
      <p style={{ color: 'var(--text-muted)' }}>
        There is no page at <code>{pathname}</code>.
      </p>
      <div style={{ display: 'flex', gap: 12 }}>
        <Link to="/" className="btn-primary">Go Home</Link>
        <Link to="/explore" className="btn-outline">Browse Templates</Link>
      </div>
    </section>
  );
}
