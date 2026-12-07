import { useState } from 'react';
import { ChevronDownIcon, DownloadIcon, ImageIcon, SaveIcon, StarIcon, UsersIcon } from '../common/Icons.jsx';

const STEPS = [
  { number: '01', title: 'Choose a template', text: 'Start with a professionally designed layout curated for birthdays, weddings, baby showers, or holiday greetings.' },
  { number: '02', title: 'Make it yours', text: 'Customize fonts, wording, geometric shapes, background gradients, and upload your personal photos seamlessly.' },
  { number: '03', title: 'Share your design', text: 'Export high-resolution PNGs for print, share digital links, or send online invitation RSVPs to track guest responses.' }
];

const PenIcon = () => (
  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <path d="M12 20h9"></path>
    <path d="M16.5 3.5a2.121 2.121 0 0 1 3 3L7 19l-4 1 1-4L16.5 3.5z"></path>
  </svg>
);

const FEATURES = [
  { icon: <StarIcon size={24} />, title: 'Professional Templates', text: 'Beautiful designs crafted with editorial typography, balanced white space, and gold-standard aesthetics for every occasion.' },
  { icon: <PenIcon />, title: 'Easy Customization', text: 'Full control over every element. Move, rotate, resize text nodes, vector shapes, layers, and color palettes effortlessly.' },
  { icon: <ImageIcon size={24} />, title: 'Photo Uploads', text: 'Incorporate your cherished memories directly into photo frames with aspect ratio preservation and drag positioning.' },
  { icon: <SaveIcon size={24} />, title: 'Save Designs', text: 'Your work is saved locally in your personal workspace so you can return, duplicate, or re-edit whenever you want.' },
  { icon: <DownloadIcon size={24} />, title: 'Instant Download', text: 'Export crisp, high-resolution PNG downloads directly from your browser without watermarks or delay.' },
  { icon: <UsersIcon size={24} />, title: 'RSVP Management', text: 'Turn any design into an interactive online invitation. Share event links and track guest responses in real time.' }
];

const TESTIMONIALS = [
  { text: 'I created a beautiful birthday invitation in just a few minutes. The typography choices and color palettes look so refined!', initials: 'EC', name: 'Elena Rostova', role: 'Event Organizer', avatarStyle: { background: '#E8A9C1' } },
  { text: 'The templates made the entire process incredibly easy. Customizing our wedding save-the-date was smooth and super intuitive.', initials: 'JM', name: 'Julian & Maya', role: 'Newlyweds', avatarStyle: { background: '#7C5CFC', color: '#fff' } },
  { text: 'I loved being able to customize every detail from SVG botanical borders to photo frames and instantly download crisp PNGs.', initials: 'SB', name: 'Sarah Sterling', role: 'Graphic Designer', avatarStyle: { background: '#F4DFC8', color: '#2C2A29' } }
];

const FAQS = [
  { q: 'Can I customize the templates?', a: 'Yes! Every template in PetalWish is 100% customizable. You can modify text, adjust fonts and line spacing, change vector colors, add new shapes, upload images, and alter background gradients.' },
  { q: 'Can I upload my own photos?', a: 'Absolutely. Click on the "Uploads" tab in the editor sidebar to upload JPG or PNG files directly from your computer. You can place, resize, and position them on your design canvas.' },
  { q: 'Can I save my designs?', a: 'Yes! Clicking "Save" in the editor stores your project in "My Designs" — in your account when you are logged in, or on this device as a guest. You can revisit and edit your saved designs anytime.' },
  { q: 'Can I download my design?', a: 'Yes. You can export your finished design as a high-definition PNG image file directly to your device with a single click.' },
  { q: 'Can I create invitations and collect RSVPs?', a: 'Yes! PetalWish includes an integrated Invitation Creator and RSVP Manager. You can attach event details (date, time, venue, host description) and let guests accept, decline, or mark maybe.' },
  { q: 'Can guests RSVP directly through the app?', a: 'Yes. When you publish an invitation, a dedicated interactive RSVP link is generated allowing your guests to submit their attendance status instantly.' },
  { q: 'Is my design saved automatically?', a: 'Your design changes maintain a real-time history stack for Undo and Redo operations. You can hit `Ctrl + S` or click the "Save" button to commit permanent updates to your workspace.' }
];

function SectionHeader({ tag, title, subtitle }) {
  return (
    <div className="section-header center">
      <span className="section-tag">{tag}</span>
      <h2 className="section-title">{title}</h2>
      {subtitle && <p className="section-subtitle">{subtitle}</p>}
    </div>
  );
}

// Each FAQ item remembers on its own whether it is open (useState per component instance)
function FaqItem({ question, answer }) {
  const [open, setOpen] = useState(false);
  return (
    <div className={`faq-item ${open ? 'active' : ''}`}>
      <button className="faq-question" onClick={() => setOpen(!open)} aria-expanded={open}>
        <span>{question}</span>
        <ChevronDownIcon className="faq-chevron" size={20} />
      </button>
      <div className="faq-answer">
        <p>{answer}</p>
      </div>
    </div>
  );
}

export function HowItWorks() {
  return (
    <section className="how-it-works-section">
      <SectionHeader
        tag="Simple 3-Step Process"
        title="How PetalWish Works"
        subtitle="Crafting personalized, high-end greeting cards and invitations takes just moments"
      />
      <div className="steps-grid">
        {STEPS.map((step) => (
          <div className="step-card" key={step.number}>
            <div className="step-number">{step.number}</div>
            <h3>{step.title}</h3>
            <p>{step.text}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

export function Features() {
  return (
    <section className="features-section">
      <SectionHeader tag="Platform Highlights" title="Everything you need to design" />
      <div className="features-grid">
        {FEATURES.map((feature) => (
          <div className="feature-card" key={feature.title}>
            <div className="feature-icon">{feature.icon}</div>
            <h3>{feature.title}</h3>
            <p>{feature.text}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

export function Testimonials() {
  return (
    <section className="testimonials-section">
      <SectionHeader tag="Loved By Creators" title="What people are saying" />
      <div className="testimonials-grid">
        {TESTIMONIALS.map((t) => (
          <div className="testimonial-card" key={t.name}>
            <div className="quote-icon">“</div>
            <p className="testimonial-text">{t.text}</p>
            <div className="testimonial-author">
              <div className="author-avatar" style={t.avatarStyle}>{t.initials}</div>
              <div>
                <span className="author-name">{t.name}</span>
                <span className="author-role">{t.role}</span>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

export function Faq() {
  return (
    <section className="faq-section">
      <SectionHeader tag="Got Questions?" title="Frequently Asked Questions" />
      <div className="faq-accordion" id="faq-accordion">
        {FAQS.map((faq) => (
          <FaqItem key={faq.q} question={faq.q} answer={faq.a} />
        ))}
      </div>
    </section>
  );
}
