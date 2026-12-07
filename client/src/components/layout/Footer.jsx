import { Link } from 'react-router-dom';
import { CATEGORIES, exploreUrl } from '../../data/navigation.js';

// Reusable column: one component, rendered four times with different props
function FooterColumn({ title, links }) {
  return (
    <div className="footer-col">
      <h4>{title}</h4>
      <ul>
        {links.map((link) => (
          <li key={link.label}>
            <Link to={link.to}>{link.label}</Link>
          </li>
        ))}
      </ul>
    </div>
  );
}

const categoryLinks = CATEGORIES.map((category) => ({ label: category, to: exploreUrl(category) }));

export default function Footer() {
  return (
    <footer className="footer" id="footer">
      <div className="footer-container">
        <div className="footer-grid">
          <div className="footer-brand">
            <div className="brand-logo">
              <img className="brand-flower-mark" src="/assets/images/petalwish-flower-mark.png" alt="" />
              <span className="brand-name brand-name-gradient">PetalWish</span>
            </div>
            <p className="footer-tagline">Cards that connect.</p>
          </div>

          <FooterColumn title="Create" links={[{ label: 'Templates', to: '/explore' }, ...categoryLinks]} />
          <FooterColumn title="Occasions" links={categoryLinks} />
          <FooterColumn
            title="Resources"
            links={[
              { label: 'Inspiration', to: '/explore' },
              { label: 'Popular Designs', to: '/explore' },
              { label: 'New Templates', to: '/explore' },
              { label: 'FAQ', to: '/explore#faq-accordion' }
            ]}
          />
          <FooterColumn
            title="Company"
            links={[
              { label: 'About', to: '/' },
              { label: 'Contact', to: '/' },
              { label: 'Privacy', to: '/' },
              { label: 'Terms', to: '/' }
            ]}
          />
        </div>

        <div className="footer-bottom">
          <p>&copy; 2026 PetalWish. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
