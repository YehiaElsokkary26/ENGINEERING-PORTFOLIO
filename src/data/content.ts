/* Everything written on the site lives here. */

const img = (file: string) => `/images/${file}`

export const profile = {
  name: 'Yehia Elsokkary',
  title: '4th year GUC Computer Engineering student',
  availability: 'Cairo · open to engineering internships',
  intro:
    'Co-founder of Nazamly. I build web apps, embedded hardware and databases, and I have interned in cybersecurity and AI.',
  photo: img('headshot.webp'),
  aboutPhoto: img('about.webp'),
  email: 'yehia.elsokkary@gmail.com',
  github: 'https://github.com/YehiaElsokkary26',
  linkedin: 'https://www.linkedin.com/in/yehia-elsokkary-b785792b7/',
  instagram: 'https://www.instagram.com/yehia.elsokkaryy/',
}

/* ---------------- projects ---------------- */

export interface Picture {
  src: string
  alt: string
  /** CSS object-position */
  position?: string
  /** zooms in to trim an edge of the screenshot */
  zoom?: number
}

export const pictures = {
  nazamly: { src: img('nazamly.webp'), alt: 'Nazamly landing page', position: 'center top' },
  classroyale: { src: img('classroyale.webp'), alt: 'ClassRoyale weekly timetable', position: 'center top' },
  tomasulo: { src: img('tomasulo.webp'), alt: 'Tomasulo Lab processor simulator', position: 'center top' },
  klaket: { src: img('klaket.webp'), alt: 'Klaket welcome screen' },
  folio: { src: img('special-folio.webp'), alt: 'Special Folio student dashboard', position: 'center top', zoom: 1.084 },
  clubify: { src: img('clubify.webp'), alt: 'Clubify student hub home screen' },
  creativeSite: { src: img('film-site.webp'), alt: 'My creative portfolio website' },
  roof: { src: img('roof-space.webp'), alt: 'Inside Roof Mesh Ma3roof' },
} satisfies Record<string, Picture>

export const featured = {
  label: 'Featured · Co-founder · Mar – Jun 2026',
  title: 'Nazamly',
  picture: pictures.nazamly,
  summary:
    'A scheduling app I co-founded: an AI chatbot helps write your schedule, it finds free gaps, and shared rooms show when friends are all free.',
  hard: 'Handling teamwork, live data and secure access without making the app complicated.',
  how: 'A REST API with JWT sign-in and role-based access, a responsive React front end and Supabase for data.',
  tech: ['React', 'Node.js', 'Express', 'Supabase'],
  live: 'https://nazamly-final.vercel.app/',
}

export const hardware = {
  label: 'Hardware · Winter 2026 · Team of 7',
  title: 'Glove-controlled car and treasure box',
  summary:
    'Tilt the glove and the car drives. When a laptop camera sees the marker on the car lined up, the treasure box opens.',
  how: 'Three RP2040 boards running FreeRTOS: a motion sensor on the glove, four motors on the car and a servo lid on the box, talking over Wi-Fi. OpenCV reads the marker.',
  tech: ['C', 'FreeRTOS', 'Raspberry Pi Pico W', 'OpenCV'],
  glove: { src: img('glove.webp'), alt: 'The sensor glove with a microcontroller on a breadboard' },
  car: { src: img('car.webp'), alt: 'The four-wheel car with its breadboard and camera marker' },
}

export interface Project {
  title: string
  when: string
  color: string
  what: string
  /** heading above `did`; team builds where my part isn't listed say so */
  didLabel?: string
  did: string
  tech: string[]
  picture?: Picture
  art?: 'jackaroo' | 'hr'
  link?: { href: string; label: string }
}

export const projects: Project[] = [
  {
    title: 'ClassRoyale',
    when: 'Sep – Dec 2026',
    color: '#e3a8d8',
    what: 'A schedule management system for the GUC: timetables, advising, extra-hours payments and approvals in one portal, for six kinds of user. A team project.',
    did: 'Academic history and transcript PDFs, scheduling preferences, mandatory-course rules, the student wallet ledger and extra-hours refunds, with tests.',
    tech: ['MongoDB', 'Express', 'React', 'Node.js'],
    picture: pictures.classroyale,
  },
  {
    title: 'Tomasulo Lab',
    when: 'Winter 2026',
    color: '#ffd27a',
    what: 'A processor simulator that shows, cycle by cycle, how instructions run out of order: reservation stations, registers, cache and branch prediction.',
    didLabel: 'What the team built',
    did: 'A Python engine running in the browser behind a React interface, with a side-by-side comparison against a regular pipeline. Microprocessors course.',
    tech: ['Python', 'React', 'TypeScript', 'Computer architecture'],
    picture: pictures.tomasulo,
  },
  {
    title: 'Klaket',
    when: '2026 · in progress',
    color: '#ffb27a',
    what: 'A phone-first web app for film students and young filmmakers: post films, vote for Film of the Week and find your crew.',
    did: 'The React front end, Express API and Supabase database: sign-in with Google, watchlists, notifications, Explore and Events pages, and security fixes.',
    tech: ['React', 'TypeScript', 'Express', 'Supabase'],
    picture: pictures.klaket,
    link: { href: 'https://github.com/YehiaElsokkary26/CIMA-', label: 'Code' },
  },
  {
    title: 'Special Folio',
    when: 'Mar – May 2026',
    color: '#4fe0b5',
    what: 'A portfolio platform where students publish projects, and instructors and employers can find them. Built by a university software engineering team.',
    did: 'Worked as a team member on sign-in, profile management and data storage, using version control and agile practices.',
    tech: ['PHP', 'MySQL', 'JavaScript', 'HTML / CSS'],
    picture: pictures.folio,
  },
  {
    title: 'Clubify',
    when: '2026 · in progress',
    color: '#ff8a3d',
    what: 'A mobile-first hub for GUC student activities: find clubs, see who is recruiting and follow events.',
    did: 'Designing and building the student and admin screens, with animated page changes and a custom GUC colour theme.',
    tech: ['React', 'TypeScript', 'Tailwind', 'Framer Motion'],
    picture: pictures.clubify,
    link: { href: 'https://github.com/YehiaElsokkary26/CLUBIFY', label: 'Code' },
  },
  {
    title: 'Jackaroo',
    when: 'Dec 2024 – May 2025',
    color: '#9db2ff',
    what: 'The classic board game as a playable Java program, for four players with a full 52-card engine.',
    did: 'Split the board, marbles, players and deck into 15+ classes, wrote the rule engine and 50+ test cases.',
    tech: ['Java', 'OOP', 'Unit testing', 'Eclipse'],
    art: 'jackaroo',
  },
  {
    title: 'HR Management System',
    when: 'Mar – May 2025',
    color: '#4fe0b5',
    what: 'A web system for recruitment, employee records and payroll, on a normalised MySQL database.',
    did: 'Designed the 8-table schema and built the three modules with search, filtering and form validation.',
    tech: ['MySQL', 'JavaScript', 'Database design'],
    art: 'hr',
  },
  {
    title: 'My creative portfolio site',
    when: 'Mar – May 2025',
    color: '#ff8a3d',
    what: 'A responsive website that presents my creative work, live on the web.',
    did: 'Designed and built it from scratch: layout, navigation, transitions and phone support.',
    tech: ['JavaScript', 'HTML / CSS', 'UI / UX'],
    picture: pictures.creativeSite,
    link: { href: 'https://yehia-elsokkary-filmmaking.vercel.app/', label: 'Open the site' },
  },
]

/* ---------------- skills and education ---------------- */

export const skills = [
  { group: 'Core', color: '#7c93ff', items: ['React', 'TypeScript', 'JavaScript', 'HTML / CSS', 'Tailwind CSS', 'Vite'] },
  { group: 'Back end and data', color: '#4fe0b5', items: ['Node.js', 'Express.js', 'SQL', 'MySQL / PostgreSQL', 'Supabase', 'MongoDB', 'REST APIs', 'JWT'] },
  { group: 'Languages', color: '#c3a8ff', items: ['Java', 'Python', 'C', 'Assembly'] },
  { group: 'Engineering', color: '#ff8a3d', items: ['Data structures', 'Digital logic design', 'Signal processing', 'Circuit analysis', 'Computer organisation', 'FreeRTOS', 'Raspberry Pi Pico', 'Arduino'] },
]

export const courses = [
  'Data structures', 'Object-oriented programming', 'Databases', 'Computer architecture', 'Computer organisation',
  'Digital logic design', 'Signal processing', 'Circuit analysis', 'Embedded systems', 'Microprocessors',
]

export const schoolResults = [
  { value: '99.4%', label: 'IG score' },
  { value: '8', label: 'O-Levels, all A*' },
  { value: 'A', label: 'A-Level Maths' },
]

/* ---------------- internships and work ---------------- */

export interface Internship {
  mark: string
  markColor: string
  color: string
  when: string
  org: string
  role: string
  text: string
  tags: string[]
  /** add a photo here and it appears next to the entry */
  photo?: Picture
}

export const internships: Internship[] = [
  {
    mark: 'e&',
    markColor: '#a81c18',
    color: '#ff9d94',
    when: 'Aug – Sep 2026',
    org: 'e& Egypt (Etisalat)',
    role: 'Summer Intern',
    text: 'Researched the premium postpaid market and compared the plans of all four Egyptian mobile operators across eleven points.',
    tags: ['Market research', 'Telecom', 'Comparison analysis'],
  },
  {
    mark: 'CS',
    markColor: '#3552d8',
    color: '#9db2ff',
    when: 'Jul – Aug 2025',
    org: 'CyShield',
    role: 'Cyber Security and AI Intern',
    text: 'Hands-on work in vulnerability assessment, network security and threat analysis, including AI-powered threat detection. Prepared security log data with Pandas and NumPy.',
    tags: ['Cybersecurity', 'AI', 'Pandas', 'NumPy'],
    photo: { src: img('cyshield.webp'), alt: 'Yehia sitting by the CyShield sign, holding a certificate', position: '70% 45%' },
  },
  {
    mark: 'EA',
    markColor: '#0f6b54',
    color: '#4fe0b5',
    when: 'Aug – Sep 2025',
    org: 'ELARABY',
    role: 'Summer Internship Trainee',
    text: "Joined the Digital Marketing team at one of Egypt's largest electronics companies: social media and campaigns, plus SEO, content creation, graphic design and strategy.",
    tags: ['Digital marketing', 'SEO', 'Content'],
    photo: { src: img('elaraby.webp'), alt: 'Yehia holding a certificate in front of the ELARABY sign', position: 'center 55%' },
  },
  {
    mark: 'FQ',
    markColor: '#5b3ea8',
    color: '#c3a8ff',
    when: 'Jul 2024 – Sep 2025',
    org: 'FilQahera',
    role: 'Multimedia Intern',
    text: 'Made short videos (Reels and TikToks) as part of the multimedia team, and brought a more cinematic way of shooting and editing to the channels.',
    tags: ['Video production', 'Social media'],
  },
  {
    mark: 'CIB',
    markColor: '#23356b',
    color: '#9db2ff',
    when: 'Summer 2024',
    org: 'Commercial International Bank',
    role: 'Intern',
    text: 'Gained hands-on experience in data literacy and digital transformation, sharpened presentation and communication skills, and completed two data literacy courses.',
    tags: ['Data literacy', 'Digital transformation', 'Banking'],
  },
]

export const roofMesh = {
  label: 'Co-founder · since Jul 2025',
  title: 'Roof Mesh Ma3roof',
  logo: img('roof-logo.webp'),
  summary: 'A creative space: a rooftop, open for filming, that I co-host.',
  text: 'I co-founded it from scratch. I find clients, negotiate contracts, produce campaigns and shaped its visual identity and creative direction.',
  tags: ['Co-founder', 'Client relations', 'Creative direction', 'Production'],
  instagram: 'https://www.instagram.com/shoofelroof/',
}

export const klean = {
  label: 'Since Sep 2023',
  title: 'KLEAN Corp',
  role: 'Lead Photographer and Content Creator',
  text: "The only visual content lead: I plan, shoot and edit the photo and video for the brand's campaigns and social media.",
  picture: { src: img('klean.webp'), alt: 'A campaign still I shot: a smiling model by the sea' },
}

/* ---------------- events ---------------- */

export const outOfFrame = {
  label: '12 December 2026 · organised from scratch',
  title: 'Out of Frame Screening',
  summary: 'A screening we built from nothing and ran ourselves, from the film on screen to the food.',
  handled: 'Media coverage, music and performances, film and logistics, ushers registering guests, lighting changes and food.',
  /** add up to four photos here and they appear beside the text */
  photos: [] as Picture[],
}

export const summitBanner = {
  picture: { src: img('forbes.webp'), alt: 'Yehia in front of the Forbes Middle East 30 Under 30 sign' },
  caption: 'At the Forbes Middle East 30 Under 30 Summit',
}

export interface EventEntry {
  title: string
  meta: string
  text: string
  photo?: Picture
}

export const events: EventEntry[] = [
  {
    title: 'Sync Summit',
    meta: 'Oct 2025 · Operations and stage',
    text: 'Worked behind the scenes with the operations and stage teams to bring the event to life.',
    photo: { src: img('sync-2025.webp'), alt: 'The Sync Summit crew together on stage', position: 'center 68%' },
  },
  {
    title: 'RiseUp Summit',
    meta: '2025 · Startups exhibition',
    text: 'Helped coordinate setup, guided startups to their booths and kept the exhibition area running, at the Grand Egyptian Museum.',
    photo: { src: img('riseup.webp'), alt: 'The RiseUp volunteer team in yellow vests' },
  },
  {
    title: 'AI Summit by RiseUp',
    meta: '2025 · Partners team',
    text: "Volunteered with the partners' team, solving problems on the spot and meeting people from across the field.",
    photo: { src: img('ai-summit.webp'), alt: 'Yehia sitting on the yellow RiseUp letters' },
  },
  {
    title: 'SYNC Summit',
    meta: '2024 · Crisis management',
    text: 'Operations team: kept my area running smoothly, handled logistics and stepped in wherever help was needed.',
    photo: { src: img('sync-2024.webp'), alt: 'The SYNC Summit team under a lit archway', position: 'left center' },
  },
  {
    title: 'CMIS MUN',
    meta: 'Media head',
    text: 'Led the media team for the Model United Nations conference.',
    photo: { src: img('mun.webp'), alt: 'The CMIS MUN media team with certificates' },
  },
  {
    title: 'AYB "Packing 25"',
    meta: '2025 · Marketing team leader',
    text: 'Led the marketing team for the Packing 25 campaign.',
    photo: { src: img('packing.webp'), alt: 'Packing 25 team leader card for Yehia', position: 'center 35%' },
  },
  {
    title: 'IEEE GUC',
    meta: 'Past role · Sep 2025 – Mar 2026',
    text: 'As Marketing and Media Head I led campaigns, content, the team and coverage of events.',
    photo: { src: img('ieee.webp'), alt: 'Yehia holding a camera at night', position: 'center 38%' },
  },
  {
    title: 'GUC Fun Day',
    meta: 'GUC · Volunteer',
    text: 'Helped run the university fun day.',
    photo: { src: img('funday.webp'), alt: 'Yehia and two teammates with a mascot at GUC Fun Day', position: 'center 62%' },
  },
  {
    title: 'Giving back',
    meta: 'AYB and Athar',
    text: "Taught basic maths to children in AYB's Children's Program, and ushered for International People with Disabilities Day at GUC, supporting guests through the day.",
  },
]

export const involvement = [
  {
    title: 'Societies',
    rows: [
      ['GUC MUN', "Where I am now. Before that, People's Operations, 2024 – 2025"],
      ['IEEE GUC', 'Past: Marketing and Media Head, after media design and marketing'],
      ['Athar', 'Fundraising and Events'],
      ['Cura and AYB', 'HR · Corporate Partnerships'],
    ],
  },
  {
    title: 'Also there',
    rows: [
      ['Ushering', "Graduation '25 · Athar Documentation Day"],
      ["World Scholar's Cup", '2021, judge and attendee'],
    ],
  },
]

/* ---------------- headline numbers ---------------- */

export const stats = [
  { value: '4th', label: 'year, Computer Engineering' },
  // the featured app and the hardware build sit outside the `projects` list
  { value: String(projects.length + 2), label: 'engineering projects' },
  { value: String(internships.length), label: 'internships' },
  { value: '2', label: 'ventures co-founded' },
]
