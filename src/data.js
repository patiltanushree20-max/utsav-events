// Edit this file to change the website's content and WhatsApp number.
// Enter your WhatsApp number with country code, digits only (no + or spaces).
export const WHATSAPP_NUMBER = '910000000000'
export const BRAND_NAME = 'Utsav Events'
export const CONTACT_EMAIL = 'hello@example.com'
export const CONTACT_PHONE = '+91 00000 00000'
export const CONTACT_CITY = 'Pune, Maharashtra'

const img = (id, w = 800) =>
  `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=${w}&q=75`

export const buildWhatsAppUrl = (message, phone = WHATSAPP_NUMBER) =>
  `https://wa.me/${phone.replace(/\D/g, '')}?text=${encodeURIComponent(message)}`

export function formatWhatsAppMessage(draft = {}) {
  const lines = [`Hello ${BRAND_NAME}!`, `I would like to request an event.`]
  if (draft.eventType) lines.push(`• Event type: ${draft.eventType}`)
  if (draft.eventName) lines.push(`• Event / Reference: ${draft.eventName}`)
  if (draft.packageName) lines.push(`• Package style: ${draft.packageName}`)
  if (draft.date) lines.push(`• Preferred date: ${formatDay(draft.date)}`)
  if (draft.city) lines.push(`• City / Venue: ${draft.city}`)
  if (draft.guests) lines.push(`• Expected guests: ${draft.guests}`)
  if (draft.inclusions?.length) {
    lines.push(`• Services needed: ${draft.inclusions.join(', ')}`)
  }
  if (draft.addons?.length) {
    lines.push(`• Add-ons: ${draft.addons.join(', ')}`)
  }
  if (draft.name) lines.push(`• Name: ${draft.name}`)
  if (draft.phone) lines.push(`• Phone: ${draft.phone}`)
  if (draft.email) lines.push(`• Email: ${draft.email}`)
  if (draft.message) lines.push(`• Details: ${draft.message}`)
  lines.push('', 'Please share availability and next steps on WhatsApp. Thank you!')
  return lines.join('\n')
}

export const formatDay = d => {
  if (!d) return ''
  const parsed = new Date(d + 'T00:00')
  if (Number.isNaN(parsed.getTime())) return d
  return parsed.toLocaleDateString('en-IN', {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
  })
}

export const daysUntil = d => {
  const target = new Date(d + 'T00:00')
  const now = new Date()
  now.setHours(0, 0, 0, 0)
  return Math.ceil((target - now) / (1000 * 60 * 60 * 24))
}

export const heroSlides = [
  {
    image: img('1492684223066-81342ee5ff30', 1600),
    tag: 'Festivals & Live Celebrations',
    title: 'Celebrations worth remembering',
    subtitle:
      'Weddings, concerts, conferences and private parties — crafted end to end and planned easily over WhatsApp.',
  },
  {
    image: img('1519741497674-611481863552', 1600),
    tag: 'Signature Weddings',
    title: 'Every ritual, beautifully staged',
    subtitle:
      'From haldi florals to reception lights, we choreograph the whole celebration so you enjoy every moment.',
  },
  {
    image: img('1470229722913-7c0e2dbbafd3', 1600),
    tag: 'Concerts & Gatherings',
    title: 'Sound, light and electric crowds',
    subtitle:
      'Artist curation, stage engineering and seamless guest flow tailored to your venue and crowd.',
  },
]

export const stats = [
  { value: 240, suffix: '+', label: 'Events crafted' },
  { value: 18, suffix: '', label: 'Cities covered' },
  { value: 98, suffix: '%', label: 'Happy hosts' },
  { value: 15, suffix: ' min', label: 'WhatsApp reply' },
]

export const services = [
  {
    id: 'weddings',
    name: 'Weddings',
    tagline: 'From intimate ceremonies to multi-day royal celebrations.',
    description:
      'Venue scouting, mandap & stage décor, hospitality, catering coordination, photography and smooth timelines planned as one cohesive story.',
    image: img('1519741497674-611481863552'),
    idealGuests: '50 – 800+ guests',
    leadTime: 'Plan 3+ months ahead',
    inclusions: [
      'Venue styling & floral décor',
      'Haldi, Mehendi & Sangeet setups',
      'Catering & menu curation',
      'Photography & cinematic film',
      'Guest welcome & RSVP desk',
      'Sound, DJ & stage lighting',
    ],
    highlights: ['Dedicated wedding director', 'Moodboard approval before setup', 'On-site run-sheet team'],
  },
  {
    id: 'conferences',
    name: 'Conferences',
    tagline: 'Crisp corporate events, summits and product launches.',
    description:
      'Auditorium staging, LED walls, sound checks, branded registration desks, speaker lounges and hospitality that keep your schedule effortless.',
    image: img('1540575467063-178a50c2df87'),
    idealGuests: '40 – 1,000+ attendees',
    leadTime: 'Plan 4–8 weeks ahead',
    inclusions: [
      'Stage design & LED backdrops',
      'Audio-visual & mic engineering',
      'Check-in & badge desk',
      'Breakout lounge styling',
      'Tea breaks & curated lunch',
      'Event coverage & recap reel',
    ],
    highlights: ['Full technical rehearsal', 'Live schedule coordination', 'Branded signage & kits'],
  },
  {
    id: 'concerts',
    name: 'Concerts',
    tagline: 'High-energy live nights with standout production.',
    description:
      'Artist booking, stage rigging, concert-grade lighting, entry management and crowd safety built for unforgettable open-air and indoor shows.',
    image: img('1501281668745-f7f57925c3b4'),
    idealGuests: '150 – 5,000+ guests',
    leadTime: 'Plan 6+ weeks ahead',
    inclusions: [
      'Artist & DJ coordination',
      'Concert lighting & trusses',
      'Pro sound & backline setup',
      'Barricading & crowd flow',
      'Entry & hospitality zones',
      'Aftermovie & stage photography',
    ],
    highlights: ['Experienced production crew', 'Backup power planning', 'Smooth gate coordination'],
  },
  {
    id: 'birthdays',
    name: 'Birthdays',
    tagline: 'Playful themes and joyful milestones for every age.',
    description:
      'Custom backdrops, balloon installations, dessert tables, games, live hosts and candid photography for kids birthdays, 1st milestones and surprise parties.',
    image: img('1530103862676-de8c9debad1d'),
    idealGuests: '20 – 200 guests',
    leadTime: 'Plan 2–3 weeks ahead',
    inclusions: [
      'Custom theme & backdrop',
      'Organic balloon installations',
      'Cake table & dessert bar',
      'Interactive games & host',
      'Return gift curation',
      'Candid photo coverage',
    ],
    highlights: ['Kid-safe décor materials', 'Fast venue turnaround', 'Custom colour palettes'],
  },
]

export const events = [
  {
    id: 1,
    name: 'Sunset Music Night',
    type: 'Concert',
    date: '2027-02-13',
    time: '6:00 PM – 10:30 PM',
    city: 'Pune',
    venue: 'Koregaon Courtyard Lawn',
    vibe: 'Live Indie & Acoustics',
    summary:
      'A golden-hour open-air showcase featuring indie bands, warm fairy-light lounges and curated street-food stalls.',
    highlights: ['3 live indie sets', 'Open-air lounge seating', 'Craft mocktail bar', 'Acoustic sunset opening'],
    image: img('1470229722913-7c0e2dbbafd3'),
  },
  {
    id: 2,
    name: 'Startup Summit',
    type: 'Conference',
    date: '2027-02-27',
    time: '9:30 AM – 5:30 PM',
    city: 'Mumbai',
    venue: 'Bandra Convention Hall',
    vibe: 'Founders & Product Leaders',
    summary:
      'A full-day gathering of builders, investors and designers with keynote panels, live pitch booths and networking lounges.',
    highlights: ['Keynote panels', 'Founder pitch arena', 'Networking coffee zones', 'Curated lunch buffet'],
    image: img('1540575467063-178a50c2df87'),
  },
  {
    id: 3,
    name: 'Wedding Expo',
    type: 'Expo',
    date: '2027-03-07',
    time: '11:00 AM – 8:00 PM',
    city: 'Kolhapur',
    venue: 'Royal Pavilion Grounds',
    vibe: 'Bridal, Décor & Inspiration',
    summary:
      'Walk through live mandap mockups, meet florists, photographers and stylists, and plan your dream wedding in one afternoon.',
    highlights: ['Live décor walkthroughs', 'Tasting counters', '1-on-1 planner desk', 'Stage lighting demos'],
    image: img('1511795409834-ef04bbd61622'),
  },
  {
    id: 4,
    name: 'Holi Colour Festival',
    type: 'Festival',
    date: '2027-03-22',
    time: '10:00 AM – 4:00 PM',
    city: 'Sangli',
    venue: 'Riverside Garden Arena',
    vibe: 'Organic Colours & DJ Stage',
    summary:
      'Celebrate spring with skin-safe herbal colours, high-energy DJ sets, rain dance zones and festive thandai counters.',
    highlights: ['Herbal organic colours', 'Main DJ dance stage', 'Festive snack stalls', 'Family-friendly zone'],
    image: img('1492684223066-81342ee5ff30'),
  },
  {
    id: 5,
    name: 'Royal Sangeet Showcase',
    type: 'Expo',
    date: '2027-04-04',
    time: '5:00 PM – 10:00 PM',
    city: 'Nashik',
    venue: 'Vineyard Heritage Lawn',
    vibe: 'Choreography, Couture & Stage',
    summary:
      'An evening preview of grand sangeet stage lighting, floral entries, bridal stylists and live percussion performances.',
    highlights: ['Live stage lighting show', 'Sangeet choreographer meet', 'Floral photo tunnels', 'Dessert tasting bar'],
    image: img('1519741497674-611481863552'),
  },
  {
    id: 6,
    name: 'Street Food & Music Carnival',
    type: 'Food',
    date: '2027-04-17',
    time: '4:00 PM – 11:00 PM',
    city: 'Pune',
    venue: 'Balewadi Festival Grounds',
    vibe: 'Culinary Pop-Ups & Bands',
    summary:
      'Over 40 regional kitchens, live chaat battles, artisan desserts and back-to-back acoustic bands under carnival lights.',
    highlights: ['40+ curated food stalls', 'Live chef demos', 'Family seating lawn', 'Evening band lineup'],
    image: img('1555939594-58d7cb561ad1'),
  },
  {
    id: 7,
    name: 'Laugh Out Loud Stand-Up Night',
    type: 'Comedy',
    date: '2027-04-24',
    time: '7:30 PM – 10:00 PM',
    city: 'Mumbai',
    venue: 'Lower Parel Studio Stage',
    vibe: 'Live Stand-Up & Open Mic',
    summary:
      'A high-energy night of observational comedy featuring headlining comics, surprise crowd-work sets and cozy café seating.',
    highlights: ['3 headline comedians', 'Interactive crowd work', 'Intimate theatre audio', 'Café bites & drinks'],
    image: img('1501281668745-f7f57925c3b4'),
  },
  {
    id: 8,
    name: 'Design & Photography Workshop',
    type: 'Workshop',
    date: '2027-05-08',
    time: '10:00 AM – 4:30 PM',
    city: 'Pune',
    venue: 'Baner Creative Loft',
    vibe: 'Hands-On Event Styling',
    summary:
      'Learn floral tablescapes, ambient lighting composition and event photography framing directly from working stylists.',
    highlights: ['Live tablescape lab', 'Lighting setup demo', 'Camera framing tips', 'Completion certificate'],
    image: img('1464366400600-7168b8af9bc3'),
  },
  {
    id: 9,
    name: 'Monsoon Sufi & Classical Eve',
    type: 'Concert',
    date: '2027-06-19',
    time: '6:30 PM – 10:30 PM',
    city: 'Satara',
    venue: 'Hillview Amphitheatre',
    vibe: 'Soulful Live Vocals',
    summary:
      'Candlelit amphitheatre melodies blending classical ragas, tabla rhythms and Sufi vocals beneath the evening breeze.',
    highlights: ['Live Sufi ensemble', 'Candlelit stage décor', 'Warm tea & snacks lounge', 'Acoustic amphitheatre'],
    image: img('1514525253161-7a46d19cd819'),
  },
  {
    id: 10,
    name: 'Kids Wonderland Carnival',
    type: 'Festival',
    date: '2027-05-23',
    time: '10:30 AM – 6:00 PM',
    city: 'Kolhapur',
    venue: 'Greenfield Club Lawn',
    vibe: 'Games, Magic & Balloons',
    summary:
      'A joyful family day packed with magic shows, puppet theatre, balloon artistry, craft corners and themed photo booths.',
    highlights: ['Live magic & puppet show', 'DIY craft stations', 'Safe play zones', 'Custom birthday booth'],
    image: img('1530103862676-de8c9debad1d'),
  },
  {
    id: 11,
    name: 'Tech & Creators Conclave',
    type: 'Conference',
    date: '2027-07-10',
    time: '9:00 AM – 6:00 PM',
    city: 'Bengaluru',
    venue: 'Indiranagar Grand Ballroom',
    vibe: 'AI, Media & Community',
    summary:
      'A modern creator and technology conference with fireside chats, demo pods, live podcast booths and evening mixers.',
    highlights: ['Fireside speaker stage', 'Live podcast corner', 'Creator demo booths', 'Evening networking mixer'],
    image: img('1505373877841-8d25f7d46678'),
  },
  {
    id: 12,
    name: 'Navratri Garba Grand Night',
    type: 'Festival',
    date: '2027-10-09',
    time: '7:00 PM – 11:30 PM',
    city: 'Sangli',
    venue: 'City Arena Grounds',
    vibe: 'Traditional Beats & Lights',
    summary:
      'Spin through the night with a live dhol orchestra, marigold canopies, best-dressed spotlights and festive snack plazas.',
    highlights: ['Live Garba orchestra', 'Marigold stage canopy', 'Best attire spotlight', 'Secure family entry'],
    image: img('1533174072545-7a4b6ad7a6c3'),
  },
]

export const galleryItems = [
  {
    id: 'g1',
    title: 'Floral Mandap Glow',
    category: 'Weddings',
    location: 'Pune',
    image: img('1519741497674-611481863552', 1000),
  },
  {
    id: 'g2',
    title: 'Main Stage Energy',
    category: 'Concerts',
    location: 'Mumbai',
    image: img('1470229722913-7c0e2dbbafd3', 1000),
  },
  {
    id: 'g3',
    title: 'Summit Keynote Hall',
    category: 'Conferences',
    location: 'Mumbai',
    image: img('1540575467063-178a50c2df87', 1000),
  },
  {
    id: 'g4',
    title: 'Festival Crowd Lights',
    category: 'Festivals',
    location: 'Sangli',
    image: img('1492684223066-81342ee5ff30', 1000),
  },
  {
    id: 'g5',
    title: 'Candlelit Reception Table',
    category: 'Weddings',
    location: 'Kolhapur',
    image: img('1511795409834-ef04bbd61622', 1000),
  },
  {
    id: 'g6',
    title: 'Live Arena Night',
    category: 'Concerts',
    location: 'Pune',
    image: img('1501281668745-f7f57925c3b4', 1000),
  },
  {
    id: 'g7',
    title: 'Confetti Birthday Corner',
    category: 'Birthdays',
    location: 'Pune',
    image: img('1530103862676-de8c9debad1d', 1000),
  },
  {
    id: 'g8',
    title: 'Evening Fairy Canopy',
    category: 'Weddings',
    location: 'Nashik',
    image: img('1464366400600-7168b8af9bc3', 1000),
  },
]

export const plans = [
  {
    id: 'celebration',
    name: 'Celebration',
    badge: 'Intimate',
    minGuests: 20,
    maxGuests: 80,
    guestLabel: 'Up to 80 guests',
    idealFor: 'Birthdays, engagements, house parties and small family functions.',
    features: [
      'Theme styling & backdrop décor',
      'Entry welcome board & lighting',
      'One dedicated on-site coordinator',
      'Vendor scheduling support',
      'WhatsApp planning updates',
    ],
    matrix: {
      coordinator: '1 Coordinator',
      decor: 'Signature backdrop',
      catering: 'Optional add-on',
      photo: 'Optional add-on',
      entertainment: 'Optional add-on',
      customStage: 'Compact setup',
    },
  },
  {
    id: 'grand',
    name: 'Grand',
    badge: 'Most Requested',
    featured: true,
    minGuests: 81,
    maxGuests: 300,
    guestLabel: '80 – 300 guests',
    idealFor: 'Weddings, receptions, corporate summits and milestone parties.',
    features: [
      'Custom themed décor & florals',
      'Catering & hospitality coordination',
      'Candid photography coverage',
      'Sound, DJ & ambient lighting',
      'Dedicated team of coordinators',
      'Full event-day timeline',
    ],
    matrix: {
      coordinator: 'Team of 3',
      decor: 'Full themed + florals',
      catering: 'Full coordination',
      photo: 'Included',
      entertainment: 'DJ & sound',
      customStage: 'Custom stage & truss',
    },
  },
  {
    id: 'royal',
    name: 'Royal',
    badge: 'Full Scale',
    minGuests: 301,
    maxGuests: 1000,
    guestLabel: '300 – 1,000+ guests',
    idealFor: 'Multi-day destination weddings, festivals, expos and major concerts.',
    features: [
      'End-to-end multi-day event planning',
      'Bespoke stage, LED & lighting design',
      'Photo, cinematic film & drone reel',
      'Live bands, artists & anchor booking',
      'Guest hospitality & welcome lounge',
      'Senior director + full ground crew',
    ],
    matrix: {
      coordinator: 'Director + crew',
      decor: 'Bespoke production',
      catering: 'Multi-counter curation',
      photo: 'Photo + film + drone',
      entertainment: 'Live band / artists',
      customStage: 'Full concert / LED stage',
    },
  },
]

export const matrixRows = [
  { key: 'coordinator', label: 'Event Team' },
  { key: 'decor', label: 'Décor & Styling' },
  { key: 'catering', label: 'Catering Setup' },
  { key: 'photo', label: 'Photo & Video' },
  { key: 'entertainment', label: 'Music & Artists' },
  { key: 'customStage', label: 'Stage & Lighting' },
]

export const addons = [
  'Floral Arch & Canopy',
  'Live Band',
  'DJ & Concert Lights',
  'Drone & Cinematic Film',
  'Photo Booth',
  'Custom Theme Cake',
  'Mehendi & Hospitality Desk',
  'LED Stage Backdrop',
]

export const processSteps = [
  {
    step: '01',
    title: 'Pick your vibe',
    text: 'Explore services, upcoming events, gallery setups and packages to pick what inspires you.',
  },
  {
    step: '02',
    title: 'Customize details',
    text: 'Select your date, city, guest count and favourite add-ons right inside the site.',
  },
  {
    step: '03',
    title: 'Send on WhatsApp',
    text: 'Tap once to open WhatsApp with your complete request pre-filled — our team responds directly.',
  },
]

export const reviews = [
  {
    name: 'Priya S.',
    event: 'Wedding · Pune',
    quote: 'Our wedding ran on time and we actually enjoyed every ceremony with our family.',
  },
  {
    name: 'Rahul K.',
    event: 'Conference · Mumbai',
    quote: 'The summit setup was seamless from registration badges to the closing keynote.',
  },
  {
    name: 'Sneha P.',
    event: 'Birthday · Kolhapur',
    quote: 'My daughter still talks about her jungle theme party and the custom games host.',
  },
  {
    name: 'Amit D.',
    event: 'Music Night · Sangli',
    quote: 'Sending our brief on WhatsApp took two minutes and the team nailed the stage lighting.',
  },
]

export const faqs = [
  {
    category: 'WhatsApp',
    q: 'How do I request an event?',
    a: 'Fill out the Request page (or click any WhatsApp button on a service, event, photo or package). It opens WhatsApp with your full brief ready to send — no online forms or checkout needed.',
  },
  {
    category: 'WhatsApp',
    q: 'How quickly will I get a reply on WhatsApp?',
    a: 'Our coordinators typically respond within 15 minutes during daytime hours to confirm date availability and understand your vision.',
  },
  {
    category: 'Planning',
    q: 'How early should I reach out?',
    a: 'Three months ahead is ideal for weddings and festivals, four to eight weeks for conferences, and two to three weeks for birthdays or private parties.',
  },
  {
    category: 'Customization',
    q: 'Can I customise a package or mix services?',
    a: 'Yes! Every package is just a starting point. Toggle the services and add-ons you want and share them on WhatsApp so we can tailor the entire plan around your guests and venue.',
  },
  {
    category: 'Logistics',
    q: 'Which cities do you cover?',
    a: 'We regularly plan events across Pune, Mumbai, Kolhapur, Sangli, Satara, Nashik and nearby destinations. Message us on WhatsApp for outstation celebrations.',
  },
  {
    category: 'Logistics',
    q: 'Can I request to reserve a spot for an upcoming public event?',
    a: 'Yes — open the Events page, select the event you want to attend, and tap "Request on WhatsApp" with your preferred guest count.',
  },
]

export const eventTypeChoices = [
  'Wedding',
  'Conference',
  'Concert',
  'Birthday',
  'Festival',
  'Engagement',
  'Private Party',
  'Expo',
]
