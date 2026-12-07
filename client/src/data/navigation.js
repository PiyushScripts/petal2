// Menu data: the Navbar, mobile menu, chips and footer are all generated from these arrays
// with .map(), so adding a category means editing data here, not copying HTML.

export const CATEGORIES = ['Wedding', 'Birthday', 'Baby & Kids', 'Party'];

export const MEGA_MENU = [
  {
    category: 'Wedding',
    columns: [
      { heading: 'Invitations', links: ['Wedding Invitations', 'Save the Date', 'Engagement', 'Bridal Shower', 'Bachelor/Bachelorette'] },
      { heading: 'Cards & Stationery', links: ['Wedding Announcements', 'RSVP', 'Thank You'] }
    ]
  },
  {
    category: 'Birthday',
    columns: [
      { heading: 'Invitations', links: ['Birthday Invitations', 'Kids Birthday', 'Adult Birthday'] },
      { heading: 'Cards & Milestones', links: ['Birthday Cards', 'Milestone Birthdays', 'Birthday'] }
    ]
  },
  {
    category: 'Baby & Kids',
    columns: [
      { heading: 'Invitations', links: ['Baby Shower', 'First Birthday', 'Baptism'] },
      { heading: 'Announcements & Cards', links: ['Baby Announcement', 'Kids'] }
    ]
  },
  {
    category: 'Party',
    columns: [
      { heading: 'Invitations', links: ['Party Invitations', 'Graduation', 'Anniversary'] },
      { heading: 'Events & Holidays', links: ['Celebration', 'Holiday Party'] }
    ]
  }
];

export const FILTER_OPTIONS = {
  occasion: { label: 'Occasion', all: 'All Occasions', values: CATEGORIES },
  style: { label: 'Style', all: 'All Styles', values: ['Minimal', 'Modern', 'Elegant', 'Floral', 'Luxury', 'Editorial', 'Classic'] },
  color: { label: 'Color Palette', all: 'All Colors', values: ['Pink', 'Purple', 'Blue', 'Green', 'Neutral', 'Black', 'Multicolor'] },
  orientation: { label: 'Orientation', all: 'All Orientations', values: ['Portrait', 'Landscape', 'Square'] }
};

/** URL of the template library filtered by category (and optionally a search). */
export function exploreUrl(category = 'All', q = '') {
  const params = new URLSearchParams();
  if (category && category !== 'All') params.set('category', category);
  if (q) params.set('q', q);
  const qs = params.toString();
  return qs ? `/explore?${qs}` : '/explore';
}
