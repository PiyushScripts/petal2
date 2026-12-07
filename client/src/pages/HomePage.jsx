import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import LottieConfetti from '../components/common/LottieConfetti.jsx';
import FavoriteButton from '../components/templates/FavoriteButton.jsx';
import { useFavorites } from '../context/FavoritesContext.jsx';
import { useOpenEditor } from '../hooks/useOpenEditor.js';
import { exploreUrl } from '../data/navigation.js';

const TRENDING = [
  { id: 'back-to-school', title: 'Back to School Party', image: 'back-to-school-collage-v2.png', alt: 'Back to School Party invitation' },
  { id: 'housewarming-modern', title: 'Housewarming Party', image: 'housewarming-botanical-v2.png', alt: 'Botanical housewarming party invitation', alternate: true }
];

const WEDDING_PILLS = [
  { label: 'Wedding invites', icon: '💒', q: '' },
  { label: 'Engagement party', icon: '💍', q: 'engagement' },
  { label: 'Save the date', icon: '📅', q: 'save the date' }
];

const BABY_PILLS = [
  { label: 'Baby shower', icon: '🎁', q: 'baby shower' },
  { label: 'Gender reveal', icon: '🚼', q: 'gender reveal' },
  { label: 'Baptism', icon: '✝', q: 'baptism' }
];

// Each button opens the library on a real category, optionally searching within it
// (if nothing matches the search, the library falls back to the whole category)
const REASONS = [
  { label: 'Housewarming', icon: '🔑', color: 'icon-purple', category: 'Party', q: 'housewarming' },
  { label: 'Milestone birthdays', icon: '🎂', color: 'icon-pink', category: 'Birthday', q: 'milestone' },
  { label: 'Birth announcements', icon: '🍼', color: 'icon-cyan', category: 'Baby & Kids', q: 'announcement' },
  { label: 'Anniversary parties', icon: '💍', color: 'icon-orange', category: 'Party', q: 'anniversary' },
  { label: 'Business events', icon: '💼', color: 'icon-blue', category: 'Party', q: 'business' }
];

// Reusable pill button: label, icon and colour come in as props
function PillButton({ label, icon, iconClass = '', onClick }) {
  return (
    <button className="wish-pill-btn" onClick={onClick}>
      <span>{label}</span>
      <span className={`arrow-circle ${iconClass}`}>{icon}</span>
    </button>
  );
}

function TrendingCard({ item, isFavorite, onToggleFavorite, onUse }) {
  return (
    <div className="template-card trending-card-item">
      <div className={`card-preview-wrap animated-template-preview ${item.alternate ? 'animated-template-preview-alt' : ''}`}>
        <LottieConfetti alternate={item.alternate} />
        <div className="card-canvas-container illustrated-card-container">
          <img className="illustrated-template-art" src={`/assets/images/${item.image}`} alt={item.alt} />
        </div>
        <div className="card-overlay">
          <div className="overlay-bottom">
            <button className="btn-primary btn-sm btn-use-template" onClick={() => onUse(item.id)}>
              Use Template
            </button>
          </div>
        </div>
      </div>
      <div className="card-details">
        <div className="card-details-left">
          <span className="card-category-pill">Party</span>
          <h3 className="card-title">{item.title}</h3>
        </div>
        <FavoriteButton isFavorite={isFavorite} onToggle={() => onToggleFavorite(item.id)} />
      </div>
    </div>
  );
}

export default function HomePage() {
  const navigate = useNavigate();
  const { openTemplate, openBlank } = useOpenEditor();
  const { isFavorite, toggleFavorite } = useFavorites();
  const [heroScrolled, setHeroScrolled] = useState(false);

  // useEffect with cleanup: listen to scrolling only while the home page is shown
  useEffect(() => {
    const onScroll = () => setHeroScrolled(window.scrollY > 50);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const goToCategory = (category, q) => navigate(exploreUrl(category, q));
  // Homepage collage cards open the editor with the matching template
  const cardProps = (templateId) => ({
    role: 'button',
    tabIndex: 0,
    onClick: () => openTemplate(templateId),
    onKeyDown: (event) => event.key === 'Enter' && openTemplate(templateId)
  });

  return (
    <main className="app-view active" id="view-home">
      <section className="new-hero-section">
        <div className="new-hero-container">
          <div className="new-hero-content">
            <h1 className="new-hero-title">
              Ready to <span className="highlight-pink">celebrate?</span>
            </h1>
            <p className="new-hero-subtitle">Life's a party, and it all starts with the perfect invite or card.</p>
          </div>
          <div className="new-hero-visual-wrap">
            <div className={`new-hero-visual-bg ${heroScrolled ? 'scrolled' : ''}`}>
              <img
                className="hero-reference-image homepage-interactive-card"
                src="/assets/images/zoe-birthday-hero.png"
                alt="Zoe Turns 13 birthday card surrounded by balloons, music notes, and party decorations"
                {...cardProps('birthday-zoe-13')}
              />
              <LottieConfetti className="hero-lottie-layer" />
            </div>
          </div>
        </div>
      </section>

      <section className="new-trending-section">
        <div className="new-section-header">
          <h2>
            Explore what's <span className="highlight-pink">trending</span>
          </h2>
        </div>
        <div className="trending-cards-grid">
          {TRENDING.map((item) => (
            <TrendingCard
              key={item.id}
              item={item}
              isFavorite={isFavorite(item.id)}
              onToggleFavorite={toggleFavorite}
              onUse={openTemplate}
            />
          ))}
        </div>
      </section>

      <section className="new-wish-section">
        <div className="wish-container">
          <div className="wish-left-collage">
            <div className="collage-back-card">
              <div className="cake-card-inner">
                <div className="cake-title">Have the Cake and Eat it Too!</div>
                <div className="cake-subtitle">JUNE 20, 2026 | 8:00 PM</div>
              </div>
            </div>
            <div className="collage-front-card">
              <div className="photo-card-inner">
                <div className="photo-title">Chiara Bellini's 40th birthday party</div>
                <div className="photo-date">JUNE 20, 2026 | 7:30 PM</div>
              </div>
            </div>
          </div>
          <div className="wish-right-content">
            <h2 className="wish-title">
              <span className="highlight-orange">Make a wish</span> and celebrate with style
            </h2>
            <div className="wish-actions">
              <PillButton label="Birthday invites" icon="➔" onClick={() => goToCategory('Birthday')} />
              <PillButton label="Birthday cards" icon="➔" onClick={() => goToCategory('Birthday')} />
            </div>
          </div>
        </div>
      </section>

      <section className="new-wedding-section">
        <div className="wedding-container">
          <div className="wedding-left-content">
            <h2 className="wedding-title">
              Say <span className="highlight-pink">"I do"</span> to happily ever after
            </h2>
            <div className="wedding-actions">
              {WEDDING_PILLS.map((pill) => (
                <PillButton key={pill.label} {...pill} iconClass="icon-pink" onClick={() => goToCategory('Wedding', pill.q)} />
              ))}
            </div>
          </div>
          <div className="wedding-right-collage">
            <div className="wedding-visual-bg">
              <div className="collage-back-card-wedding homepage-interactive-card" {...cardProps('wedding-rebecca-eli')}>
                <div className="wedding-card-back-inner">
                  <div className="card-suit-top">R ♥</div>
                  <div className="card-photo-placeholder">
                    <svg viewBox="0 0 100 120" style={{ width: '100%', height: '100%' }}>
                      <rect width="100%" height="100%" fill="#FCECE4" />
                      <path d="M12,40 C12,40 30,10 50,10 C70,10 88,40 88,40" stroke="#E8A9C1" strokeWidth="2" fill="none" />
                    </svg>
                  </div>
                  <div className="wedding-txt-main">SAVE the DATE</div>
                  <div className="wedding-txt-names">REBECCA & ELI</div>
                  <div className="wedding-txt-date">OCTOBER 19, 2027 • SAN DIEGO</div>
                  <div className="wedding-txt-note">formal invitation to follow</div>
                  <div className="card-suit-bottom">R ♥</div>
                </div>
              </div>
              <div className="collage-front-card-wedding homepage-interactive-card" {...cardProps('wedding-lena-theo')}>
                <div className="wedding-card-front-inner">
                  <div className="front-small-txt">WITH JOY, YOU ARE INVITED TO THE WEDDING OF</div>
                  <div className="front-title">Lena & Theo</div>
                  <div className="front-details">
                    SATURDAY, AUGUST 15, 2026 AT 5 O'CLOCK IN THE EVENING MAGNOLIA WEDDING ESTATE ATLANTA, GEORGIA
                  </div>
                  <div className="front-footer">RECEPTION TO FOLLOW</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="new-baby-section">
        <div className="baby-container">
          <div className="baby-left-collage">
            <div className="baby-visual-bg">
              <div className="collage-left-card-baby homepage-interactive-card" {...cardProps('baby-little-honey')}>
                <div className="baby-card-left-inner">
                  <div className="baby-badge-top">let's celebrate!</div>
                  <div className="baby-title-main">a little honey</div>
                  <div className="baby-subtitle-main">is on the way?</div>
                  <div className="baby-illustration-honey">🐝 🍯</div>
                  <div className="baby-host-details">JESSIE'S BABY SHOWER</div>
                  <div className="baby-date-details">SAT | AUGUST 15 | 2PM</div>
                  <div className="baby-address-details">38 parkside drive, fresno rsvp to: dbaker@gmail.com registered at target</div>
                </div>
              </div>
              <div className="collage-right-card-baby homepage-interactive-card" {...cardProps('baby-gender-reveal')}>
                <div className="baby-card-right-inner">
                  <div className="baby-q-text">what will baby francis be?</div>
                  <div className="baby-hearts-graphic">💙 💗</div>
                  <div className="baby-event-type">JOIN US FOR A gender reveal party!</div>
                  <div className="baby-for-txt">FOR Baby Francis</div>
                  <div className="baby-date-right">
                    SEP 25 | 2026 23251 winwood drive claremont, california regrets only to sarah 616-254-8672
                  </div>
                </div>
              </div>
            </div>
          </div>
          <div className="baby-right-content">
            <h2 className="baby-title">
              Welcome <span className="highlight-cyan">tiny</span> treasures
            </h2>
            <div className="baby-actions">
              {BABY_PILLS.map((pill) => (
                <PillButton key={pill.label} {...pill} iconClass="icon-cyan" onClick={() => goToCategory('Baby & Kids', pill.q)} />
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="new-reasons-section">
        <div className="reasons-container">
          <div className="reasons-fan-container">
            {[1, 2, 3, 4, 5, 6].map((n) => (
              <div key={n} className={`fan-card card-f${n}`}></div>
            ))}
          </div>

          <h2 className="reasons-title">
            <span className="highlight-blue">More reasons</span> to celebrate
          </h2>

          <div className="reasons-grid">
            {REASONS.map((reason) => (
              <button key={reason.label} className="reason-grid-btn" onClick={() => goToCategory(reason.category, reason.q)}>
                <span>{reason.label}</span>
                <span className={`icon-circle ${reason.color}`}>{reason.icon}</span>
              </button>
            ))}
            <button className="reason-grid-btn" onClick={openBlank}>
              <span>Upload your own</span>
              <span className="icon-circle icon-green">➕</span>
            </button>
          </div>
        </div>
      </section>
    </main>
  );
}
