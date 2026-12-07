// Built-in template catalogue: used until the API answers, and when the server is offline.
// The same templates are seeded into MongoDB (server/src/data/templates.json).
export const INITIAL_TEMPLATES = [
  // HOUSEWARMING & BIRTHDAY ARTISTIC SERIES (INSPIRED BY PAPERLESS POST / GREETINGS ISLAND)
  {
    id: 'birthday-zoe-13',
    title: 'Zoe Turns 13 Invite',
    category: 'Birthday',
    style: 'Modern',
    color: 'Pink',
    orientation: 'Portrait',
    tags: ['birthday', 'zoe', '13', 'pink', 'celebrate'],
    bg: { type: 'solid', value: '#FFF0F2' },
    elements: [
      { id: 'el-zoe-t1', type: 'text', content: 'COME CELEBRATE!', fontSize: 14, fontFamily: 'Outfit', fontWeight: '700', color: '#C04E68', letterSpacing: 2, textAlign: 'center', x: 40, y: 80, width: 420, height: 30, rotation: 0 },
      { id: 'el-zoe-t2', type: 'text', content: 'ZOE TURNS 13', fontSize: 32, fontFamily: 'Playfair Display', fontWeight: '900', color: '#C04E68', textAlign: 'center', x: 40, y: 140, width: 420, height: 60, rotation: 0 },
      { id: 'el-zoe-t3', type: 'text', content: 'AT NAVY PIER\nRSVP 212-4484344', fontSize: 13, fontFamily: 'Inter', fontWeight: '600', color: '#C04E68', letterSpacing: 1, lineHeight: 1.6, textAlign: 'center', x: 40, y: 220, width: 420, height: 50, rotation: 0 },
      { id: 'el-zoe-t4', type: 'text', content: 'HBD', fontSize: 14, fontFamily: 'Outfit', fontWeight: '700', color: '#C04E68', textAlign: 'center', x: 40, y: 300, width: 420, height: 30, rotation: 0 }
    ]
  },
  {
    id: 'birthday-teacup',
    title: 'Sweet Sips & Cakes',
    category: 'Birthday',
    style: 'Editorial',
    color: 'Pink',
    orientation: 'Portrait',
    tags: ['sweet', 'sips', 'cake', 'teacup', 'birthday', 'pastel'],
    bg: { type: 'solid', value: '#FAF6F0' },
    elements: [
      { id: 'el-tea-svg', type: 'shape', shapeType: 'teacup-cake', x: 150, y: 30, width: 200, height: 170, rotation: 0 },
      { id: 'el-tea-t1', type: 'text', content: 'come celebrate', fontSize: 13, fontFamily: 'Playfair Display', fontWeight: '400', fontStyle: 'italic', color: '#E88D96', letterSpacing: 2, textAlign: 'center', x: 40, y: 215, width: 420, height: 30, rotation: 0 },
      { id: 'el-tea-t2', type: 'text', content: 'Marsha\'s\n21st Birthday\nBash', fontSize: 32, fontFamily: 'Playfair Display', fontWeight: '700', fontStyle: 'italic', color: '#D87882', letterSpacing: 0, lineHeight: 1.15, textAlign: 'center', x: 40, y: 245, width: 420, height: 110, rotation: 0 },
      { id: 'el-tea-line', type: 'shape', shapeType: 'line', x: 200, y: 370, width: 100, height: 2, stroke: '#E88D96', strokeWidth: 1, fill: 'none', rotation: 0 },
      { id: 'el-tea-t3', type: 'text', content: 'ON FRIDAY, OCTOBER 18 AT 8:00 PM\n1617 ARROW ST., STRATTON', fontSize: 12, fontFamily: 'Inter', fontWeight: '500', color: '#6E6A67', letterSpacing: 1.5, lineHeight: 1.7, textAlign: 'center', x: 40, y: 400, width: 420, height: 50, rotation: 0 },
      { id: 'el-tea-t4', type: 'text', content: 'RSVP TO CHRISTY • 987-654-3210', fontSize: 11, fontFamily: 'Outfit', fontWeight: '600', color: '#E88D96', letterSpacing: 2, textAlign: 'center', x: 40, y: 520, width: 420, height: 30, rotation: 0 }
    ]
  },
  {
    id: 'housewarming-door',
    title: 'Floral Door Housewarming',
    category: 'Party',
    style: 'Botanical',
    color: 'Blue',
    orientation: 'Portrait',
    tags: ['floral', 'door', 'housewarming', 'keys', 'memories'],
    bg: { type: 'solid', value: '#FAF4ED' },
    elements: [
      { id: 'el-door-svg', type: 'shape', shapeType: 'floral-door', x: 150, y: 30, width: 200, height: 250, rotation: 0 },
      { id: 'el-door-t1', type: 'text', content: 'NEW KEYS  •  NEW MEMORIES', fontSize: 11, fontFamily: 'Outfit', fontWeight: '700', color: '#5C5856', letterSpacing: 3, textAlign: 'center', x: 40, y: 290, width: 420, height: 30, rotation: 0 },
      { id: 'el-door-t2', type: 'text', content: 'Aurora & Isaac', fontSize: 36, fontFamily: 'Playfair Display', fontWeight: '400', fontStyle: 'italic', color: '#2C2A29', letterSpacing: 0, textAlign: 'center', x: 40, y: 325, width: 420, height: 60, rotation: 0 },
      { id: 'el-door-line', type: 'shape', shapeType: 'line', x: 200, y: 395, width: 100, height: 2, stroke: '#5A8F69', strokeWidth: 1.5, fill: 'none', rotation: 0 },
      { id: 'el-door-t3', type: 'text', content: 'INVITE YOU TO A\nHOUSEWARMING CELEBRATION', fontSize: 11, fontFamily: 'Inter', fontWeight: '600', color: '#5C5856', letterSpacing: 2.5, lineHeight: 1.8, textAlign: 'center', x: 40, y: 415, width: 420, height: 50, rotation: 0 },
      { id: 'el-door-t4', type: 'text', content: 'SAT | 5.16.26 | NOON\n839 RED HAWK ROAD, CEDAR CITY', fontSize: 12, fontFamily: 'Inter', fontWeight: '500', color: '#6E6A67', letterSpacing: 1.5, lineHeight: 1.6, textAlign: 'center', x: 40, y: 510, width: 420, height: 50, rotation: 0 }
    ]
  },
  {
    id: 'housewarming-coffee',
    title: 'Cheeky Morning Breakfast',
    category: 'Party',
    style: 'Minimal',
    color: 'Neutral',
    orientation: 'Portrait',
    tags: ['breakfast', 'coffee', 'moka', 'housewarming', 'cheeky'],
    bg: { type: 'solid', value: '#FFF9F2' },
    elements: [
      { id: 'el-coffee-t1', type: 'text', content: 'please gather with us at a celebratory', fontSize: 13, fontFamily: 'Playfair Display', fontWeight: '400', fontStyle: 'italic', color: '#6E6A67', letterSpacing: 1, textAlign: 'center', x: 40, y: 60, width: 420, height: 30, rotation: 0 },
      { id: 'el-coffee-t2', type: 'text', content: 'BREAKFAST\nHOUSEWARMING', fontSize: 26, fontFamily: 'Outfit', fontWeight: '700', color: '#2C2A29', letterSpacing: 2, lineHeight: 1.25, textAlign: 'center', x: 40, y: 95, width: 420, height: 75, rotation: 0 },
      { id: 'el-coffee-svg', type: 'shape', shapeType: 'coffee-croissant', x: 150, y: 180, width: 200, height: 160, rotation: 0 },
      { id: 'el-coffee-line', type: 'shape', shapeType: 'line', x: 200, y: 350, width: 100, height: 2, stroke: '#2C2A29', strokeWidth: 1.5, fill: 'none', rotation: 0 },
      { id: 'el-coffee-t3', type: 'text', content: 'SAT  •  SEPT 19  •  10AM', fontSize: 13, fontFamily: 'Outfit', fontWeight: '700', color: '#2C2A29', letterSpacing: 2, textAlign: 'center', x: 40, y: 370, width: 420, height: 30, rotation: 0 },
      { id: 'el-coffee-t4', type: 'text', content: 'hosted by The Fergusons\n112 Haverhill Drive, Maryland\nrespond to dina at 123.456.7890', fontSize: 12, fontFamily: 'Inter', fontWeight: '400', color: '#5C5856', lineHeight: 1.8, textAlign: 'center', x: 40, y: 410, width: 420, height: 70, rotation: 0 }
    ]
  },
  {
    id: 'housewarming-dinner',
    title: 'Dinner Is Served',
    category: 'Party',
    style: 'Modern',
    color: 'Multicolor',
    orientation: 'Portrait',
    tags: ['dinner', 'served', 'feast', 'wine', 'housewarming'],
    bg: { type: 'solid', value: '#F8F3EC' },
    elements: [
      { id: 'el-feast-t1', type: 'text', content: 'COME ON OVER FOR', fontSize: 12, fontFamily: 'Outfit', fontWeight: '700', color: '#5A8F69', letterSpacing: 3, textAlign: 'center', x: 40, y: 60, width: 420, height: 30, rotation: 0 },
      { id: 'el-feast-t2', type: 'text', content: 'GOOD FOOD\n&\nGOOD TIMES!', fontSize: 26, fontFamily: 'Playfair Display', fontWeight: '700', fontStyle: 'italic', color: '#D87882', letterSpacing: 1, lineHeight: 1.2, textAlign: 'center', x: 40, y: 95, width: 420, height: 95, rotation: 0 },
      { id: 'el-feast-svg', type: 'shape', shapeType: 'feast-table', x: 150, y: 200, width: 200, height: 170, rotation: 0 },
      { id: 'el-feast-t3', type: 'text', content: 'AT\nJohn & Shari\'s\nHOUSEWARMING PARTY', fontSize: 12, fontFamily: 'Playfair Display', fontWeight: '600', fontStyle: 'italic', color: '#2C2A29', letterSpacing: 1, lineHeight: 1.4, textAlign: 'center', x: 40, y: 255, width: 420, height: 60, rotation: 0 },
      { id: 'el-feast-t4', type: 'text', content: 'JULY 16 AT 6PM\n853 WOLF RIDGE DRIVE, SAUSALITO', fontSize: 11, fontFamily: 'Inter', fontWeight: '600', color: '#5C5856', letterSpacing: 1.5, lineHeight: 1.7, textAlign: 'center', x: 40, y: 395, width: 420, height: 50, rotation: 0 }
    ]
  },
  {
    id: 'birthday-floral',
    title: 'Garden Birthday Party',
    category: 'Birthday',
    style: 'Botanical',
    color: 'Purple',
    orientation: 'Portrait',
    tags: ['floral', 'botanical', 'birthday', 'purple', 'garden'],
    bg: { type: 'gradient', color1: '#E8DDFF', color2: '#FFF0F5' },
    elements: [
      { id: 'el-b3-wreath', type: 'shape', shapeType: 'botanical-wreath', x: 150, y: 30, width: 200, height: 200, rotation: 0 },
      { id: 'el-b3-t1', type: 'text', content: 'PLEASE JOIN US FOR A', fontSize: 11, fontFamily: 'Outfit', fontWeight: '600', color: '#5A3F80', letterSpacing: 3, textAlign: 'center', x: 40, y: 240, width: 420, height: 25, rotation: 0 },
      { id: 'el-b3-t2', type: 'text', content: 'Garden Birthday', fontSize: 40, fontFamily: 'Playfair Display', fontWeight: '600', fontStyle: 'italic', color: '#2B1A4A', textAlign: 'center', x: 40, y: 270, width: 420, height: 65, rotation: 0 },
      { id: 'el-b3-t3', type: 'text', content: 'HONORING SOPHIA', fontSize: 12, fontFamily: 'Outfit', fontWeight: '700', color: '#7C5CFC', letterSpacing: 3, textAlign: 'center', x: 40, y: 345, width: 420, height: 28, rotation: 0 },
      { id: 'el-b3-line', type: 'shape', shapeType: 'line', x: 200, y: 385, width: 100, height: 2, stroke: '#7C5CFC', strokeWidth: 1.5, fill: 'none', rotation: 0 },
      { id: 'el-b3-t4', type: 'text', content: 'Sunday, June 14th at 2:00 PM\nThe Rose Pavilion Gardens', fontSize: 14, fontFamily: 'Playfair Display', fontWeight: '400', fontStyle: 'italic', color: '#4B3F50', lineHeight: 1.8, textAlign: 'center', x: 40, y: 410, width: 420, height: 60, rotation: 0 }
    ]
  },
  {
    id: 'birthday-pastel',
    title: 'Sweet Treats & Party',
    category: 'Birthday',
    style: 'Modern',
    color: 'Pink',
    orientation: 'Portrait',
    tags: ['sweet', 'treats', 'birthday', 'party', 'fun', 'pastel'],
    bg: { type: 'gradient', color1: '#FFD3E8', color2: '#FFECE6' },
    elements: [
      { id: 'el-b4-cake', type: 'shape', shapeType: 'teacup-cake', x: 150, y: 40, width: 200, height: 170, rotation: 0 },
      { id: 'el-b4-t1', type: 'text', content: 'LET\'S CELEBRATE', fontSize: 12, fontFamily: 'Outfit', fontWeight: '700', color: '#D83872', letterSpacing: 4, textAlign: 'center', x: 40, y: 230, width: 420, height: 28, rotation: 0 },
      { id: 'el-b4-t2', type: 'text', content: 'Julian Is\nTurning 25!', fontSize: 38, fontFamily: 'Playfair Display', fontWeight: '700', fontStyle: 'italic', color: '#6A1030', lineHeight: 1.15, textAlign: 'center', x: 40, y: 265, width: 420, height: 100, rotation: 0 },
      { id: 'el-b4-line', type: 'shape', shapeType: 'line', x: 200, y: 380, width: 100, height: 2, stroke: '#D83872', strokeWidth: 1.5, fill: 'none', rotation: 0 },
      { id: 'el-b4-t3', type: 'text', content: 'OCTOBER 28 | 9 PM TILL LATE\nTHE SKYLINE LOUNGE', fontSize: 13, fontFamily: 'Outfit', fontWeight: '600', color: '#4A2A38', letterSpacing: 1.5, lineHeight: 1.6, textAlign: 'center', x: 40, y: 410, width: 420, height: 50, rotation: 0 }
    ]
  },
  {
    id: 'birthday-luxury',
    title: 'Luxury Gold Birthday Gala',
    category: 'Birthday',
    style: 'Luxury',
    color: 'Black',
    orientation: 'Portrait',
    tags: ['luxury', 'black', 'gold', 'birthday', 'gala'],
    bg: { type: 'gradient', color1: '#1F1B18', color2: '#3D352F' },
    elements: [
      { id: 'el-b5-frame', type: 'shape', shapeType: 'border', x: 25, y: 25, width: 450, height: 650, stroke: '#D4AF37', strokeWidth: 1.5, fill: 'none', rotation: 0 },
      { id: 'el-b5-glasses', type: 'shape', shapeType: 'champagne-glasses', x: 150, y: 50, width: 200, height: 220, rotation: 0 },
      { id: 'el-b5-t1', type: 'text', content: 'EXCLUSIVE INVITATION', fontSize: 11, fontFamily: 'Inter', fontWeight: '600', color: '#D4AF37', letterSpacing: 4, textAlign: 'center', x: 40, y: 290, width: 420, height: 28, rotation: 0 },
      { id: 'el-b5-t2', type: 'text', content: 'Golden Gala', fontSize: 46, fontFamily: 'Playfair Display', fontWeight: '700', fontStyle: 'italic', color: '#FFFFFF', textAlign: 'center', x: 40, y: 325, width: 420, height: 70, rotation: 0 },
      { id: 'el-b5-t3', type: 'text', content: 'CELEBRATING MARCUS\'S 40TH', fontSize: 12, fontFamily: 'Inter', fontWeight: '600', color: '#D4AF37', letterSpacing: 3, textAlign: 'center', x: 40, y: 410, width: 420, height: 28, rotation: 0 },
      { id: 'el-b5-line', type: 'shape', shapeType: 'line', x: 200, y: 450, width: 100, height: 1, stroke: '#D4AF37', strokeWidth: 1, fill: 'none', rotation: 0 },
      { id: 'el-b5-t4', type: 'text', content: 'SATURDAY, NOV 14 AT 8:00 PM\nTHE RITZ CARLTON BALLROOM', fontSize: 13, fontFamily: 'Inter', fontWeight: '400', color: '#E8E4DF', letterSpacing: 2, lineHeight: 1.8, textAlign: 'center', x: 40, y: 475, width: 420, height: 60, rotation: 0 }
    ]
  },
  {
    id: 'birthday-modern',
    title: 'Chic Morning Birthday Brunch',
    category: 'Birthday',
    style: 'Modern',
    color: 'Neutral',
    orientation: 'Portrait',
    tags: ['brunch', 'morning', 'birthday', 'coffee'],
    bg: { type: 'gradient', color1: '#FFE6D5', color2: '#FFF5EE' },
    elements: [
      { id: 'el-b6-coffee', type: 'shape', shapeType: 'coffee-croissant', x: 100, y: 45, width: 300, height: 180, rotation: 0 },
      { id: 'el-b6-t1', type: 'text', content: 'CELEBRATE WITH US', fontSize: 11, fontFamily: 'Outfit', fontWeight: '700', color: '#E88D96', letterSpacing: 4, textAlign: 'center', x: 40, y: 245, width: 420, height: 28, rotation: 0 },
      { id: 'el-b6-t2', type: 'text', content: 'Emily\'s 21st', fontSize: 46, fontFamily: 'Playfair Display', fontWeight: '700', fontStyle: 'italic', color: '#5C3A21', textAlign: 'center', x: 40, y: 280, width: 420, height: 70, rotation: 0 },
      { id: 'el-b6-line', type: 'shape', shapeType: 'line', x: 200, y: 365, width: 100, height: 2, stroke: '#7C5CFC', strokeWidth: 1.5, fill: 'none', rotation: 0 },
      { id: 'el-b6-t3', type: 'text', content: 'FRIDAY, AUGUST 7 • 9 PM\nCLUB LUNA, SOHO', fontSize: 13, fontFamily: 'Outfit', fontWeight: '600', color: '#2C2A29', letterSpacing: 1.5, lineHeight: 1.6, textAlign: 'center', x: 40, y: 395, width: 420, height: 50, rotation: 0 }
    ]
  },
  {
    id: 'birthday-photo',
    title: 'Fun Balloon First Birthday',
    category: 'Birthday',
    style: 'Modern',
    color: 'Pink',
    orientation: 'Portrait',
    tags: ['balloons', 'first', 'birthday', 'party'],
    bg: { type: 'gradient', color1: '#FFDCE4', color2: '#FFF0F2' },
    elements: [
      { id: 'el-b7-balloons', type: 'shape', shapeType: 'balloon-arch', x: 100, y: 35, width: 300, height: 200, rotation: 0 },
      { id: 'el-b7-t1', type: 'text', content: 'ONE YEAR OF WONDER', fontSize: 11, fontFamily: 'Outfit', fontWeight: '700', color: '#D83872', letterSpacing: 3, textAlign: 'center', x: 40, y: 250, width: 420, height: 28, rotation: 0 },
      { id: 'el-b7-t2', type: 'text', content: 'Lucas Turns 1', fontSize: 40, fontFamily: 'Playfair Display', fontWeight: '700', fontStyle: 'italic', color: '#4A1025', textAlign: 'center', x: 40, y: 285, width: 420, height: 65, rotation: 0 },
      { id: 'el-b7-line', type: 'shape', shapeType: 'line', x: 200, y: 360, width: 100, height: 2, stroke: '#D83872', strokeWidth: 1.5, fill: 'none', rotation: 0 },
      { id: 'el-b7-t3', type: 'text', content: 'SUNDAY, SEPT 20 | 4 PM\n14 WEST RIDGE ROAD', fontSize: 13, fontFamily: 'Inter', fontWeight: '500', color: '#5C5856', letterSpacing: 1.5, lineHeight: 1.7, textAlign: 'center', x: 40, y: 385, width: 420, height: 50, rotation: 0 }
    ]
  },
  {
    id: 'birthday-kids',
    title: 'Cheerful Kids Birthday',
    category: 'Birthday',
    style: 'Modern',
    color: 'Pink',
    orientation: 'Portrait',
    tags: ['kids', 'birthday', 'cheerful', 'pastel'],
    bg: { type: 'gradient', color1: '#FFEAF2', color2: '#FFF5F8' },
    elements: [
      { id: 'el-b8-hat', type: 'shape', shapeType: 'birthday-hat', x: 130, y: 40, width: 240, height: 220, rotation: 0 },
      { id: 'el-b8-t1', type: 'text', content: 'IT\'S PARTY TIME!', fontSize: 13, fontFamily: 'Outfit', fontWeight: '700', color: '#7C5CFC', letterSpacing: 3, textAlign: 'center', x: 40, y: 275, width: 420, height: 28, rotation: 0 },
      { id: 'el-b8-t2', type: 'text', content: 'Oliver\'s 1st', fontSize: 38, fontFamily: 'Playfair Display', fontWeight: '700', fontStyle: 'italic', color: '#2B1A4A', textAlign: 'center', x: 40, y: 310, width: 420, height: 65, rotation: 0 },
      { id: 'el-b8-t3', type: 'text', content: 'SATURDAY, MAY 2 • 3:00 PM\nSUNNY PARK PAVILION', fontSize: 13, fontFamily: 'Outfit', fontWeight: '600', color: '#5C5856', letterSpacing: 1, lineHeight: 1.6, textAlign: 'center', x: 40, y: 385, width: 420, height: 50, rotation: 0 }
    ]
  },

  // WEDDING (6)
  {
    id: 'wedding-rebecca-eli',
    title: 'Rebecca & Eli Save the Date',
    category: 'Wedding',
    style: 'Elegant',
    color: 'Pink',
    orientation: 'Portrait',
    tags: ['wedding', 'save the date', 'rebecca', 'eli', 'photo', 'pink'],
    bg: { type: 'solid', value: '#FFF0F2' },
    elements: [
      { id: 'el-w-re-t1', type: 'text', content: 'SAVE the DATE', fontSize: 16, fontFamily: 'Outfit', fontWeight: '700', color: '#C04E68', letterSpacing: 3, textAlign: 'center', x: 40, y: 180, width: 420, height: 30, rotation: 0 },
      { id: 'el-w-re-t2', type: 'text', content: 'REBECCA & ELI', fontSize: 26, fontFamily: 'Playfair Display', fontWeight: '700', color: '#C04E68', textAlign: 'center', x: 40, y: 220, width: 420, height: 40, rotation: 0 },
      { id: 'el-w-re-t3', type: 'text', content: 'OCTOBER 19, 2027 • SAN DIEGO\nformal invitation to follow', fontSize: 12, fontFamily: 'Inter', fontWeight: '500', color: '#C04E68', letterSpacing: 1, lineHeight: 1.6, textAlign: 'center', x: 40, y: 280, width: 420, height: 50, rotation: 0 }
    ]
  },
  {
    id: 'wedding-lena-theo',
    title: 'Lena & Theo Wedding Invitation',
    category: 'Wedding',
    style: 'Elegant',
    color: 'Pink',
    orientation: 'Portrait',
    tags: ['wedding', 'invitation', 'lena', 'theo', 'pink'],
    bg: { type: 'solid', value: '#FFFFFF' },
    elements: [
      { id: 'el-w-lt-t1', type: 'text', content: 'WITH JOY, YOU ARE INVITED TO\nTHE WEDDING OF', fontSize: 12, fontFamily: 'Outfit', fontWeight: '600', color: '#8C2D3A', letterSpacing: 2, lineHeight: 1.5, textAlign: 'center', x: 40, y: 80, width: 420, height: 40, rotation: 0 },
      { id: 'el-w-lt-t2', type: 'text', content: 'Lena & Theo', fontSize: 36, fontFamily: 'Playfair Display', fontWeight: '700', fontStyle: 'italic', color: '#8C2D3A', textAlign: 'center', x: 40, y: 140, width: 420, height: 60, rotation: 0 },
      { id: 'el-w-lt-t3', type: 'text', content: 'SATURDAY, AUGUST 15, 2026\nAT 5 O\'CLOCK IN THE EVENING\nMAGNOLIA WEDDING ESTATE\nATLANTA, GEORGIA', fontSize: 12, fontFamily: 'Inter', fontWeight: '600', color: '#8C2D3A', letterSpacing: 1, lineHeight: 1.8, textAlign: 'center', x: 40, y: 220, width: 420, height: 100, rotation: 0 },
      { id: 'el-w-lt-t4', type: 'text', content: 'RECEPTION TO FOLLOW', fontSize: 12, fontFamily: 'Outfit', fontWeight: '700', color: '#8C2D3A', letterSpacing: 2, textAlign: 'center', x: 40, y: 340, width: 420, height: 30, rotation: 0 }
    ]
  },
  {
    id: 'wedding-botanical',
    title: 'Ring Ceremony Invitation',
    category: 'Wedding',
    style: 'Elegant',
    color: 'Green',
    orientation: 'Portrait',
    tags: ['wedding', 'rings', 'gold', 'elegant'],
    bg: { type: 'gradient', color1: '#EAF6EC', color2: '#F4FAF6' },
    elements: [
      { id: 'el-w1-rings', type: 'shape', shapeType: 'wedding-rings', x: 140, y: 40, width: 220, height: 180, rotation: 0 },
      { id: 'el-w1-t1', type: 'text', content: 'TOGETHER WITH THEIR FAMILIES', fontSize: 11, fontFamily: 'Inter', fontWeight: '600', color: '#2E5A39', letterSpacing: 3, textAlign: 'center', x: 40, y: 235, width: 420, height: 28, rotation: 0 },
      { id: 'el-w1-t2', type: 'text', content: 'Charlotte & William', fontSize: 40, fontFamily: 'Playfair Display', fontWeight: '600', fontStyle: 'italic', color: '#1B3522', textAlign: 'center', x: 40, y: 270, width: 420, height: 65, rotation: 0 },
      { id: 'el-w1-line', type: 'shape', shapeType: 'line', x: 200, y: 350, width: 100, height: 2, stroke: '#5A8F69', strokeWidth: 1, fill: 'none', rotation: 0 },
      { id: 'el-w1-t4', type: 'text', content: 'SATURDAY, THE FIFTH OF AUGUST\nAT FOUR O\'CLOCK IN THE AFTERNOON', fontSize: 13, fontFamily: 'Inter', fontWeight: '400', color: '#2C2A29', letterSpacing: 1.5, lineHeight: 1.9, textAlign: 'center', x: 40, y: 375, width: 420, height: 60, rotation: 0 }
    ]
  },
  {
    id: 'wedding-minimal',
    title: 'Floral Arch Save The Date',
    category: 'Wedding',
    style: 'Minimal',
    color: 'Pink',
    orientation: 'Portrait',
    tags: ['wedding', 'floral', 'arch', 'save the date'],
    bg: { type: 'gradient', color1: '#FEECE6', color2: '#FFF5F0' },
    elements: [
      { id: 'el-w2-door', type: 'shape', shapeType: 'floral-door', x: 150, y: 30, width: 200, height: 250, rotation: 0 },
      { id: 'el-w2-t1', type: 'text', content: 'SAVE THE DATE', fontSize: 13, fontFamily: 'Outfit', fontWeight: '700', color: '#C86850', letterSpacing: 5, textAlign: 'center', x: 40, y: 295, width: 420, height: 28, rotation: 0 },
      { id: 'el-w2-t2', type: 'text', content: 'Evelyn + Daniel', fontSize: 40, fontFamily: 'Playfair Display', fontWeight: '400', fontStyle: 'italic', color: '#4A1D13', textAlign: 'center', x: 40, y: 330, width: 420, height: 65, rotation: 0 },
      { id: 'el-w2-t3', type: 'text', content: '09 . 18 . 2026', fontSize: 22, fontFamily: 'Outfit', fontWeight: '500', color: '#C86850', letterSpacing: 4, textAlign: 'center', x: 40, y: 410, width: 420, height: 38, rotation: 0 }
    ]
  },
  {
    id: 'wedding-elegant',
    title: 'Elegant Wedding Feast',
    category: 'Wedding',
    style: 'Elegant',
    color: 'Neutral',
    orientation: 'Portrait',
    tags: ['wedding', 'elegant', 'dinner', 'feast'],
    bg: { type: 'gradient', color1: '#FFEAD5', color2: '#FFFBF7' },
    elements: [
      { id: 'el-w3-feast', type: 'shape', shapeType: 'feast-table', x: 150, y: 40, width: 200, height: 180, rotation: 0 },
      { id: 'el-w3-t1', type: 'text', content: 'Madeline & Alexander', fontSize: 36, fontFamily: 'Playfair Display', fontWeight: '600', fontStyle: 'italic', color: '#5C3E21', textAlign: 'center', x: 40, y: 240, width: 420, height: 60, rotation: 0 },
      { id: 'el-w3-t2', type: 'text', content: 'request the honor of your presence', fontSize: 14, fontFamily: 'Playfair Display', fontWeight: '300', fontStyle: 'italic', color: '#8A6D51', textAlign: 'center', x: 40, y: 310, width: 420, height: 30, rotation: 0 },
      { id: 'el-w3-t3', type: 'text', content: 'SATURDAY, OCTOBER 10, 2026\nAT FIVE O\'CLOCK IN THE EVENING', fontSize: 13, fontFamily: 'Inter', fontWeight: '400', color: '#2C2A29', letterSpacing: 2, lineHeight: 1.8, textAlign: 'center', x: 40, y: 350, width: 420, height: 60, rotation: 0 }
    ]
  },
  {
    id: 'wedding-luxury',
    title: 'Luxury Gold Foil Wedding',
    category: 'Wedding',
    style: 'Luxury',
    color: 'Black',
    orientation: 'Portrait',
    tags: ['wedding', 'luxury', 'black', 'gold'],
    bg: { type: 'gradient', color1: '#1A1817', color2: '#2D2826' },
    elements: [
      { id: 'el-w4-border', type: 'shape', shapeType: 'border', x: 25, y: 25, width: 450, height: 650, stroke: '#E8A9C1', strokeWidth: 1.5, fill: 'none', rotation: 0 },
      { id: 'el-w4-envelope', type: 'shape', shapeType: 'envelope-seal', x: 120, y: 50, width: 260, height: 200, rotation: 0 },
      { id: 'el-w4-t1', type: 'text', content: 'THE WEDDING OF', fontSize: 11, fontFamily: 'Inter', fontWeight: '600', color: '#E8A9C1', letterSpacing: 5, textAlign: 'center', x: 40, y: 275, width: 420, height: 28, rotation: 0 },
      { id: 'el-w4-t2', type: 'text', content: 'Victoria & Gabriel', fontSize: 42, fontFamily: 'Playfair Display', fontWeight: '600', fontStyle: 'italic', color: '#FFFFFF', textAlign: 'center', x: 40, y: 310, width: 420, height: 65, rotation: 0 },
      { id: 'el-w4-t3', type: 'text', content: 'JUNE 20, 2026 • 4:00 PM\nTHE PLAZA HOTEL, NEW YORK', fontSize: 13, fontFamily: 'Inter', fontWeight: '400', color: '#E8E4DF', letterSpacing: 2, lineHeight: 1.8, textAlign: 'center', x: 40, y: 395, width: 420, height: 60, rotation: 0 }
    ]
  },
  {
    id: 'wedding-floral',
    title: 'Romantic Heart Wedding',
    category: 'Wedding',
    style: 'Floral',
    color: 'Pink',
    orientation: 'Portrait',
    tags: ['wedding', 'heart', 'pink', 'romantic'],
    bg: { type: 'gradient', color1: '#FFDCE0', color2: '#FFF0F2' },
    elements: [
      { id: 'el-w5-heart', type: 'shape', shapeType: 'heart-vines', x: 140, y: 40, width: 220, height: 200, rotation: 0 },
      { id: 'el-w5-t1', type: 'text', content: 'FOREVER BEGINS NOW', fontSize: 11, fontFamily: 'Outfit', fontWeight: '700', color: '#D8386A', letterSpacing: 4, textAlign: 'center', x: 40, y: 260, width: 420, height: 28, rotation: 0 },
      { id: 'el-w5-t2', type: 'text', content: 'Isabella & Theodore', fontSize: 36, fontFamily: 'Playfair Display', fontWeight: '700', fontStyle: 'italic', color: '#4A1020', textAlign: 'center', x: 40, y: 295, width: 420, height: 60, rotation: 0 },
      { id: 'el-w5-t3', type: 'text', content: 'SEPTEMBER 12, 2026 • 3:30 PM\nMAGNOLIA GARDENS ESTATE', fontSize: 13, fontFamily: 'Inter', fontWeight: '400', color: '#5C5856', letterSpacing: 2, lineHeight: 1.8, textAlign: 'center', x: 40, y: 375, width: 420, height: 60, rotation: 0 }
    ]
  },
  {
    id: 'wedding-modern',
    title: 'Morning Brunch Wedding',
    category: 'Wedding',
    style: 'Modern',
    color: 'Neutral',
    orientation: 'Portrait',
    tags: ['wedding', 'brunch', 'modern', 'morning', 'coffee'],
    bg: { type: 'gradient', color1: '#FFE6CC', color2: '#FFF5EB' },
    elements: [
      { id: 'el-w6-coffee', type: 'shape', shapeType: 'coffee-croissant', x: 100, y: 40, width: 300, height: 170, rotation: 0 },
      { id: 'el-w6-t1', type: 'text', content: 'WE ARE GETTING MARRIED', fontSize: 11, fontFamily: 'Outfit', fontWeight: '700', color: '#8A5C2E', letterSpacing: 3, textAlign: 'center', x: 40, y: 230, width: 420, height: 28, rotation: 0 },
      { id: 'el-w6-t2', type: 'text', content: 'Hannah + Ethan', fontSize: 40, fontFamily: 'Playfair Display', fontWeight: '700', fontStyle: 'italic', color: '#7C5CFC', textAlign: 'center', x: 40, y: 265, width: 420, height: 65, rotation: 0 },
      { id: 'el-w6-t3', type: 'text', content: '11 . 07 . 2026', fontSize: 22, fontFamily: 'Outfit', fontWeight: '600', color: '#5C3E21', letterSpacing: 3, textAlign: 'center', x: 40, y: 345, width: 420, height: 38, rotation: 0 }
    ]
  },

  // BABY SHOWER (4)
  {
    id: 'baby-little-honey',
    title: 'A Little Honey Baby Shower',
    category: 'Baby & Kids',
    style: 'Modern',
    color: 'Neutral',
    orientation: 'Portrait',
    tags: ['baby', 'shower', 'honey', 'bee'],
    bg: { type: 'solid', value: '#FFFFFF' },
    elements: [
      { id: 'el-b-lh-t1', type: 'text', content: 'let\'s celebrate!', fontSize: 12, fontFamily: 'Outfit', fontWeight: '600', color: '#6D541D', letterSpacing: 2, textAlign: 'center', x: 40, y: 70, width: 420, height: 30, rotation: 0 },
      { id: 'el-b-lh-t2', type: 'text', content: 'a little honey', fontSize: 34, fontFamily: 'Playfair Display', fontWeight: '700', fontStyle: 'italic', color: '#6D541D', textAlign: 'center', x: 40, y: 110, width: 420, height: 50, rotation: 0 },
      { id: 'el-b-lh-t3', type: 'text', content: 'is on the way?', fontSize: 16, fontFamily: 'Outfit', fontWeight: '500', color: '#6D541D', textAlign: 'center', x: 40, y: 170, width: 420, height: 30, rotation: 0 },
      { id: 'el-b-lh-t4', type: 'text', content: 'JESSIE\'S BABY SHOWER\nSAT | AUGUST 15 | 2PM\n38 parkside drive, fresno\nrsvp to: dbaker@gmail.com\nregistered at target', fontSize: 11, fontFamily: 'Inter', fontWeight: '600', color: '#6D541D', letterSpacing: 0.5, lineHeight: 1.6, textAlign: 'center', x: 40, y: 220, width: 420, height: 120, rotation: 0 }
    ]
  },
  {
    id: 'baby-gender-reveal',
    title: 'Gender Reveal Invitation',
    category: 'Baby & Kids',
    style: 'Modern',
    color: 'Multicolor',
    orientation: 'Portrait',
    tags: ['baby', 'shower', 'gender reveal', 'reveal'],
    bg: { type: 'solid', value: '#FFFFFF' },
    elements: [
      { id: 'el-b-gr-t1', type: 'text', content: 'what will baby francis be?', fontSize: 14, fontFamily: 'Outfit', fontWeight: '600', color: '#006064', letterSpacing: 1, textAlign: 'center', x: 40, y: 60, width: 420, height: 30, rotation: 0 },
      { id: 'el-b-gr-t2', type: 'text', content: 'JOIN US FOR A\ngender reveal party!', fontSize: 24, fontFamily: 'Playfair Display', fontWeight: '700', color: '#006064', lineHeight: 1.3, textAlign: 'center', x: 40, y: 110, width: 420, height: 70, rotation: 0 },
      { id: 'el-b-gr-t3', type: 'text', content: 'FOR Baby Francis', fontSize: 14, fontFamily: 'Outfit', fontWeight: '600', color: '#006064', textAlign: 'center', x: 40, y: 190, width: 420, height: 30, rotation: 0 },
      { id: 'el-b-gr-t4', type: 'text', content: 'SEP 25 | 2026\n23251 winwood drive\nclaremont, california\nregrets only to sarah\n616-254-8672', fontSize: 11, fontFamily: 'Inter', fontWeight: '500', color: '#006064', lineHeight: 1.6, textAlign: 'center', x: 40, y: 230, width: 420, height: 100, rotation: 0 }
    ]
  },
  {
    id: 'baby-neutral',
    title: 'Moon & Stars Baby Shower',
    category: 'Baby & Kids',
    style: 'Modern',
    color: 'Green',
    orientation: 'Portrait',
    tags: ['baby', 'shower', 'moon', 'stars'],
    bg: { type: 'gradient', color1: '#D6EFFF', color2: '#FFF0F5' },
    elements: [
      { id: 'el-bb1-moon', type: 'shape', shapeType: 'moon-stars', x: 120, y: 40, width: 260, height: 220, rotation: 0 },
      { id: 'el-bb1-t1', type: 'text', content: 'WELCOME LITTLE ONE', fontSize: 12, fontFamily: 'Outfit', fontWeight: '700', color: '#3A7F85', letterSpacing: 4, textAlign: 'center', x: 40, y: 280, width: 420, height: 28, rotation: 0 },
      { id: 'el-bb1-t2', type: 'text', content: 'Baby Shower', fontSize: 44, fontFamily: 'Playfair Display', fontWeight: '600', fontStyle: 'italic', color: '#1B3C40', textAlign: 'center', x: 40, y: 315, width: 420, height: 70, rotation: 0 },
      { id: 'el-bb1-t3', type: 'text', content: 'HONORING EMMA MILLER', fontSize: 12, fontFamily: 'Outfit', fontWeight: '600', color: '#3A7F85', letterSpacing: 2, textAlign: 'center', x: 40, y: 395, width: 420, height: 28, rotation: 0 }
    ]
  },
  {
    id: 'baby-floral',
    title: 'Sweet Baby Girl Shower',
    category: 'Baby & Kids',
    style: 'Floral',
    color: 'Pink',
    orientation: 'Portrait',
    tags: ['baby', 'shower', 'floral', 'girl', 'pink'],
    bg: { type: 'gradient', color1: '#FFD3E2', color2: '#FFF5F7' },
    elements: [
      { id: 'el-bb2-cake', type: 'shape', shapeType: 'teacup-cake', x: 150, y: 40, width: 200, height: 170, rotation: 0 },
      { id: 'el-bb2-t1', type: 'text', content: 'OH BABY!', fontSize: 14, fontFamily: 'Outfit', fontWeight: '700', color: '#D83872', letterSpacing: 5, textAlign: 'center', x: 40, y: 230, width: 420, height: 30, rotation: 0 },
      { id: 'el-bb2-t2', type: 'text', content: 'Celebrating\nBaby Girl', fontSize: 40, fontFamily: 'Playfair Display', fontWeight: '700', fontStyle: 'italic', color: '#6A1030', lineHeight: 1.2, textAlign: 'center', x: 40, y: 265, width: 420, height: 95, rotation: 0 }
    ]
  },
  {
    id: 'baby-minimal',
    title: 'Minimalist Stork Announcement',
    category: 'Baby & Kids',
    style: 'Minimal',
    color: 'Neutral',
    orientation: 'Portrait',
    tags: ['baby', 'announcement', 'stork'],
    bg: { type: 'gradient', color1: '#E6E6FA', color2: '#FFF0F5' },
    elements: [
      { id: 'el-bb3-stork', type: 'shape', shapeType: 'stork', x: 130, y: 40, width: 240, height: 220, rotation: 0 },
      { id: 'el-bb3-t1', type: 'text', content: 'HEAVEN SENT', fontSize: 13, fontFamily: 'Outfit', fontWeight: '700', color: '#7C5CFC', letterSpacing: 4, textAlign: 'center', x: 40, y: 275, width: 420, height: 28, rotation: 0 },
      { id: 'el-bb3-t2', type: 'text', content: 'Liam James', fontSize: 48, fontFamily: 'Playfair Display', fontWeight: '700', fontStyle: 'italic', color: '#2B1A4A', textAlign: 'center', x: 40, y: 310, width: 420, height: 70, rotation: 0 }
    ]
  },
  {
    id: 'baby-announcement',
    title: 'Baby Mobile Announcement',
    category: 'Baby & Kids',
    style: 'Modern',
    color: 'Neutral',
    orientation: 'Portrait',
    tags: ['baby', 'announcement', 'mobile'],
    bg: { type: 'gradient', color1: '#E2F3E6', color2: '#F4FAF6' },
    elements: [
      { id: 'el-bb4-mobile', type: 'shape', shapeType: 'baby-mobile', x: 110, y: 40, width: 280, height: 220, rotation: 0 },
      { id: 'el-bb4-t1', type: 'text', content: 'INTRODUCING OUR SON', fontSize: 11, fontFamily: 'Outfit', fontWeight: '700', color: '#3E7B4A', letterSpacing: 3, textAlign: 'center', x: 40, y: 280, width: 420, height: 28, rotation: 0 },
      { id: 'el-bb4-t2', type: 'text', content: 'Noah Alexander', fontSize: 38, fontFamily: 'Playfair Display', fontWeight: '700', fontStyle: 'italic', color: '#1B3520', textAlign: 'center', x: 40, y: 315, width: 420, height: 60, rotation: 0 }
    ]
  },

  // GRADUATION (4)
  {
    id: 'grad-modern',
    title: 'Graduation Feast Celebration',
    category: 'Party',
    style: 'Modern',
    color: 'Green',
    orientation: 'Portrait',
    tags: ['graduation', 'dinner', 'modern', 'feast'],
    bg: { type: 'gradient', color1: '#E6F0E9', color2: '#FAFDFB' },
    elements: [
      { id: 'el-g1-feast', type: 'shape', shapeType: 'feast-table', x: 150, y: 40, width: 200, height: 175, rotation: 0 },
      { id: 'el-g1-t1', type: 'text', content: 'CLASS OF 2026', fontSize: 13, fontFamily: 'Outfit', fontWeight: '700', color: '#3E7B4A', letterSpacing: 5, textAlign: 'center', x: 40, y: 230, width: 420, height: 28, rotation: 0 },
      { id: 'el-g1-t2', type: 'text', content: 'GRADUATION', fontSize: 44, fontFamily: 'Playfair Display', fontWeight: '700', fontStyle: 'italic', color: '#1B3520', textAlign: 'center', x: 40, y: 265, width: 420, height: 70, rotation: 0 },
      { id: 'el-g1-t3', type: 'text', content: 'HONORING BENJAMIN CARTER', fontSize: 12, fontFamily: 'Inter', fontWeight: '600', color: '#3E7B4A', letterSpacing: 2, textAlign: 'center', x: 40, y: 350, width: 420, height: 28, rotation: 0 }
    ]
  },
  {
    id: 'grad-elegant',
    title: 'Elegant Cap Graduation',
    category: 'Party',
    style: 'Elegant',
    color: 'Black',
    orientation: 'Portrait',
    tags: ['graduation', 'elegant', 'black', 'mortarboard'],
    bg: { type: 'gradient', color1: '#1F1916', color2: '#3D312B' },
    elements: [
      { id: 'el-g2-border', type: 'shape', shapeType: 'border', x: 25, y: 25, width: 450, height: 650, stroke: '#E8A9C1', strokeWidth: 1.5, fill: 'none', rotation: 0 },
      { id: 'el-g2-cap', type: 'shape', shapeType: 'mortarboard', x: 120, y: 50, width: 260, height: 220, rotation: 0 },
      { id: 'el-g2-t1', type: 'text', content: 'THE GRADUATE', fontSize: 12, fontFamily: 'Inter', fontWeight: '600', color: '#E8A9C1', letterSpacing: 4, textAlign: 'center', x: 40, y: 290, width: 420, height: 28, rotation: 0 },
      { id: 'el-g2-t2', type: 'text', content: 'Samantha Hayes', fontSize: 40, fontFamily: 'Playfair Display', fontWeight: '600', fontStyle: 'italic', color: '#FFFFFF', textAlign: 'center', x: 40, y: 325, width: 420, height: 60, rotation: 0 }
    ]
  },
  {
    id: 'grad-photo',
    title: 'Brunch Graduation Celebration',
    category: 'Party',
    style: 'Editorial',
    color: 'Neutral',
    orientation: 'Portrait',
    tags: ['graduation', 'brunch', 'celebration', 'coffee'],
    bg: { type: 'gradient', color1: '#FFE6CC', color2: '#FFF5EB' },
    elements: [
      { id: 'el-g3-coffee', type: 'shape', shapeType: 'coffee-croissant', x: 100, y: 40, width: 300, height: 175, rotation: 0 },
      { id: 'el-g3-t1', type: 'text', content: 'SHE DID IT!', fontSize: 14, fontFamily: 'Outfit', fontWeight: '700', color: '#7C5CFC', letterSpacing: 4, textAlign: 'center', x: 40, y: 230, width: 420, height: 30, rotation: 0 },
      { id: 'el-g3-t2', type: 'text', content: 'Chloe Vance, B.A.', fontSize: 36, fontFamily: 'Playfair Display', fontWeight: '700', fontStyle: 'italic', color: '#2B1A4A', textAlign: 'center', x: 40, y: 265, width: 420, height: 60, rotation: 0 }
    ]
  },
  {
    id: 'grad-minimal',
    title: 'Garden Graduation Party',
    category: 'Party',
    style: 'Minimal',
    color: 'Green',
    orientation: 'Portrait',
    tags: ['graduation', 'botanical', 'garden', 'party'],
    bg: { type: 'gradient', color1: '#E2F3E6', color2: '#F4FAF6' },
    elements: [
      { id: 'el-g4-door', type: 'shape', shapeType: 'floral-door', x: 150, y: 30, width: 200, height: 250, rotation: 0 },
      { id: 'el-g4-t1', type: 'text', content: 'COLLEGE GRADUATION', fontSize: 12, fontFamily: 'Inter', fontWeight: '600', color: '#3E7B4A', letterSpacing: 4, textAlign: 'center', x: 40, y: 295, width: 420, height: 28, rotation: 0 },
      { id: 'el-g4-t2', type: 'text', content: 'Class of 2026', fontSize: 44, fontFamily: 'Playfair Display', fontWeight: '700', fontStyle: 'italic', color: '#1B3520', textAlign: 'center', x: 40, y: 330, width: 420, height: 70, rotation: 0 }
    ]
  },

  // ANNIVERSARY (3)
  {
    id: 'anniv-elegant',
    title: 'Anniversary Wine Dinner',
    category: 'Party',
    style: 'Elegant',
    color: 'Neutral',
    orientation: 'Portrait',
    tags: ['anniversary', 'elegant', 'wine', 'dinner'],
    bg: { type: 'gradient', color1: '#FFEAD5', color2: '#FFF5EE' },
    elements: [
      { id: 'el-a1-wine', type: 'shape', shapeType: 'wine-glass', x: 150, y: 40, width: 200, height: 220, rotation: 0 },
      { id: 'el-a1-t1', type: 'text', content: 'CELEBRATING 25 YEARS', fontSize: 12, fontFamily: 'Outfit', fontWeight: '700', color: '#C88B50', letterSpacing: 4, textAlign: 'center', x: 40, y: 275, width: 420, height: 28, rotation: 0 },
      { id: 'el-a1-t2', type: 'text', content: 'David & Rachel', fontSize: 44, fontFamily: 'Playfair Display', fontWeight: '700', fontStyle: 'italic', color: '#4A2A10', textAlign: 'center', x: 40, y: 310, width: 420, height: 70, rotation: 0 }
    ]
  },
  {
    id: 'anniv-modern',
    title: 'Still In Love Anniversary',
    category: 'Party',
    style: 'Modern',
    color: 'Pink',
    orientation: 'Portrait',
    tags: ['anniversary', 'modern', 'love', 'cake'],
    bg: { type: 'gradient', color1: '#FFD3E8', color2: '#FFECE6' },
    elements: [
      { id: 'el-a2-cake', type: 'shape', shapeType: 'teacup-cake', x: 150, y: 40, width: 200, height: 165, rotation: 0 },
      { id: 'el-a2-t1', type: 'text', content: 'CHEERS TO 10 YEARS', fontSize: 12, fontFamily: 'Outfit', fontWeight: '700', color: '#D83872', letterSpacing: 3, textAlign: 'center', x: 40, y: 220, width: 420, height: 28, rotation: 0 },
      { id: 'el-a2-t2', type: 'text', content: 'STILL IN LOVE', fontSize: 40, fontFamily: 'Playfair Display', fontWeight: '700', fontStyle: 'italic', color: '#6A1030', textAlign: 'center', x: 40, y: 255, width: 420, height: 65, rotation: 0 }
    ]
  },
  {
    id: 'anniv-minimal',
    title: '50 Golden Years',
    category: 'Party',
    style: 'Minimal',
    color: 'Neutral',
    orientation: 'Portrait',
    tags: ['anniversary', 'golden', 'milestone', 'wreath'],
    bg: { type: 'gradient', color1: '#FFF0D6', color2: '#FFFDF5' },
    elements: [
      { id: 'el-a3-wreath', type: 'shape', shapeType: 'botanical-wreath', x: 150, y: 30, width: 200, height: 200, rotation: 0 },
      { id: 'el-a3-t1', type: 'text', content: 'ANNIVERSARY CELEBRATION', fontSize: 11, fontFamily: 'Inter', fontWeight: '600', color: '#D4AF37', letterSpacing: 4, textAlign: 'center', x: 40, y: 245, width: 420, height: 28, rotation: 0 },
      { id: 'el-a3-t2', type: 'text', content: '50 Golden Years', fontSize: 44, fontFamily: 'Playfair Display', fontWeight: '600', fontStyle: 'italic', color: '#5C4A21', textAlign: 'center', x: 40, y: 280, width: 420, height: 70, rotation: 0 }
    ]
  },

  // OTHER CATEGORIES (7)
  {
    id: 'thankyou-floral',
    title: 'Floral Envelope Thank You',
    category: 'Party',
    style: 'Botanical',
    color: 'Green',
    orientation: 'Portrait',
    tags: ['thank you', 'envelope', 'floral', 'gratitude'],
    bg: { type: 'gradient', color1: '#E2FAF0', color2: '#F4FAF6' },
    elements: [
      { id: 'el-t1-env', type: 'shape', shapeType: 'envelope-seal', x: 120, y: 40, width: 260, height: 200, rotation: 0 },
      { id: 'el-t1-t1', type: 'text', content: 'WITH SINCERE GRATITUDE', fontSize: 11, fontFamily: 'Inter', fontWeight: '600', color: '#2E7A4A', letterSpacing: 4, textAlign: 'center', x: 40, y: 260, width: 420, height: 28, rotation: 0 },
      { id: 'el-t1-t2', type: 'text', content: 'Thank You', fontSize: 52, fontFamily: 'Playfair Display', fontWeight: '700', fontStyle: 'italic', color: '#1B3520', textAlign: 'center', x: 40, y: 295, width: 420, height: 80, rotation: 0 }
    ]
  },
  {
    id: 'congrats-luxury',
    title: 'Luxury Champagne Celebration',
    category: 'Party',
    style: 'Luxury',
    color: 'Black',
    orientation: 'Portrait',
    tags: ['congratulations', 'luxury', 'champagne', 'gold'],
    bg: { type: 'gradient', color1: '#1F1D1C', color2: '#3D3532' },
    elements: [
      { id: 'el-c1-border', type: 'shape', shapeType: 'border', x: 25, y: 25, width: 450, height: 650, stroke: '#E8A9C1', strokeWidth: 1.5, fill: 'none', rotation: 0 },
      { id: 'el-c1-champagne', type: 'shape', shapeType: 'champagne-glasses', x: 150, y: 50, width: 200, height: 220, rotation: 0 },
      { id: 'el-c1-t1', type: 'text', content: 'WARMEST WISHES', fontSize: 11, fontFamily: 'Inter', fontWeight: '600', color: '#E8A9C1', letterSpacing: 4, textAlign: 'center', x: 40, y: 285, width: 420, height: 28, rotation: 0 },
      { id: 'el-c1-t2', type: 'text', content: 'Congratulations!', fontSize: 44, fontFamily: 'Playfair Display', fontWeight: '600', fontStyle: 'italic', color: '#FFFFFF', textAlign: 'center', x: 40, y: 320, width: 420, height: 70, rotation: 0 }
    ]
  },
  {
    id: 'housewarming-modern',
    title: 'Floral Door Housewarming',
    category: 'Party',
    style: 'Botanical',
    color: 'Blue',
    orientation: 'Portrait',
    tags: ['housewarming', 'party', 'door', 'botanical'],
    bg: { type: 'gradient', color1: '#DCEFFF', color2: '#F4F8FA' },
    elements: [
      { id: 'el-h1-door', type: 'shape', shapeType: 'floral-door', x: 150, y: 30, width: 200, height: 250, rotation: 0 },
      { id: 'el-h1-t1', type: 'text', content: 'OUR NEW HOME', fontSize: 12, fontFamily: 'Outfit', fontWeight: '700', color: '#3A7F9E', letterSpacing: 4, textAlign: 'center', x: 40, y: 295, width: 420, height: 28, rotation: 0 },
      { id: 'el-h1-t2', type: 'text', content: 'Housewarming', fontSize: 44, fontFamily: 'Playfair Display', fontWeight: '600', fontStyle: 'italic', color: '#1B3C4B', textAlign: 'center', x: 40, y: 330, width: 420, height: 70, rotation: 0 }
    ]
  },
  {
    id: 'dinner-editorial',
    title: 'Autumn Supper Soiree',
    category: 'Party',
    style: 'Editorial',
    color: 'Neutral',
    orientation: 'Portrait',
    tags: ['dinner', 'supper', 'autumn', 'soiree', 'feast'],
    bg: { type: 'gradient', color1: '#FFEAD5', color2: '#FAF8F3' },
    elements: [
      { id: 'el-d1-feast', type: 'shape', shapeType: 'feast-table', x: 150, y: 35, width: 200, height: 175, rotation: 0 },
      { id: 'el-d1-t1', type: 'text', content: 'YOU ARE CORDIALLY INVITED TO', fontSize: 11, fontFamily: 'Inter', fontWeight: '600', color: '#8A5C2E', letterSpacing: 3, textAlign: 'center', x: 40, y: 225, width: 420, height: 28, rotation: 0 },
      { id: 'el-d1-t2', type: 'text', content: 'An Autumn Supper', fontSize: 44, fontFamily: 'Playfair Display', fontWeight: '600', fontStyle: 'italic', color: '#4A2E10', textAlign: 'center', x: 40, y: 260, width: 420, height: 70, rotation: 0 }
    ]
  },
  {
    id: 'party-cocktail',
    title: 'Cocktail & Bites Evening',
    category: 'Party',
    style: 'Modern',
    color: 'Neutral',
    orientation: 'Portrait',
    tags: ['party', 'cocktail', 'bites', 'evening', 'glasses'],
    bg: { type: 'gradient', color1: '#E8DDFF', color2: '#FFF9F2' },
    elements: [
      { id: 'el-p1-glasses', type: 'shape', shapeType: 'champagne-glasses', x: 150, y: 40, width: 200, height: 220, rotation: 0 },
      { id: 'el-p1-t1', type: 'text', content: 'JOIN US FOR', fontSize: 13, fontFamily: 'Outfit', fontWeight: '700', color: '#7C5CFC', letterSpacing: 4, textAlign: 'center', x: 40, y: 275, width: 420, height: 28, rotation: 0 },
      { id: 'el-p1-t2', type: 'text', content: 'COCKTAILS & BITES', fontSize: 38, fontFamily: 'Outfit', fontWeight: '700', color: '#2B1A4A', letterSpacing: 1, textAlign: 'center', x: 40, y: 310, width: 420, height: 50, rotation: 0 }
    ]
  },
  {
    id: 'holiday-gala',
    title: 'Holiday Feast Celebration',
    category: 'Party',
    style: 'Botanical',
    color: 'Green',
    orientation: 'Portrait',
    tags: ['holiday', 'feast', 'celebration', 'wreath'],
    bg: { type: 'gradient', color1: '#E6F3EA', color2: '#F4FAF6' },
    elements: [
      { id: 'el-hol-wreath', type: 'shape', shapeType: 'botanical-wreath', x: 150, y: 30, width: 200, height: 200, rotation: 0 },
      { id: 'el-hol-t1', type: 'text', content: 'SEASON\'S GREETINGS', fontSize: 12, fontFamily: 'Inter', fontWeight: '600', color: '#3E7B4A', letterSpacing: 4, textAlign: 'center', x: 40, y: 245, width: 420, height: 28, rotation: 0 },
      { id: 'el-hol-t2', type: 'text', content: 'Holiday Soiree', fontSize: 46, fontFamily: 'Playfair Display', fontWeight: '700', fontStyle: 'italic', color: '#1B3520', textAlign: 'center', x: 40, y: 280, width: 420, height: 70, rotation: 0 }
    ]
  },
  {
    id: 'celestial-gala',
    title: 'Evening Under The Stars',
    category: 'Party',
    style: 'Luxury',
    color: 'Black',
    orientation: 'Portrait',
    tags: ['celestial', 'stars', 'gala', 'evening', 'moon'],
    bg: { type: 'gradient', color1: '#120E1F', color2: '#27203E' },
    elements: [
      { id: 'el-cel-border', type: 'shape', shapeType: 'border', x: 25, y: 25, width: 450, height: 650, stroke: '#E8A9C1', strokeWidth: 1.5, fill: 'none', rotation: 0 },
      { id: 'el-cel-moon', type: 'shape', shapeType: 'moon-stars', x: 120, y: 40, width: 260, height: 220, rotation: 0 },
      { id: 'el-cel-t1', type: 'text', content: 'UNDER THE STARS', fontSize: 12, fontFamily: 'Outfit', fontWeight: '700', color: '#E8A9C1', letterSpacing: 4, textAlign: 'center', x: 40, y: 280, width: 420, height: 28, rotation: 0 },
      { id: 'el-cel-t2', type: 'text', content: 'Celestial Gala', fontSize: 46, fontFamily: 'Playfair Display', fontWeight: '600', fontStyle: 'italic', color: '#FFFFFF', textAlign: 'center', x: 40, y: 315, width: 420, height: 70, rotation: 0 }
    ]
  },
  {
    id: 'back-to-school',
    title: 'Back to School Party',
    category: 'Party',
    style: 'Modern',
    color: 'Blue',
    orientation: 'Portrait',
    tags: ['party', 'back to school', 'school', 'grid'],
    bg: {
      type: 'solid',
      value: '#ECEFF1'
    },
    elements: [
      {
        id: 'el-bts-title',
        type: 'text',
        content: 'BaCk 2 sChOoL PaRtY',
        fontSize: 28,
        fontFamily: 'Playfair Display',
        fontWeight: '700',
        color: '#37474F',
        textAlign: 'center',
        x: 40,
        y: 260,
        width: 420,
        height: 50,
        rotation: 0
      },
      {
        id: 'el-bts-date',
        type: 'text',
        content: 'Sunday\nSEPTEMBER 6TH\nat 1:00 PM',
        fontSize: 16,
        fontFamily: 'Inter',
        fontWeight: '500',
        color: '#37474F',
        textAlign: 'center',
        lineHeight: 1.5,
        x: 40,
        y: 320,
        width: 420,
        height: 90,
        rotation: 0
      },
      {
        id: 'el-bts-location',
        type: 'text',
        content: "JACKSON'S BACKYARD,\n789 GALA LANE",
        fontSize: 14,
        fontFamily: 'Inter',
        fontWeight: '600',
        color: '#37474F',
        letterSpacing: 1,
        textAlign: 'center',
        lineHeight: 1.5,
        x: 40,
        y: 420,
        width: 420,
        height: 60,
        rotation: 0
      }
    ]
  }
];
