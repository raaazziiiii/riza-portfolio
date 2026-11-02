import mongoose from 'mongoose';
import dotenv from 'dotenv';
import Project from './models/Project.js';
import Profile from './models/Profile.js';

dotenv.config();

// /images/<slug>/render-1.jpg, render-2.jpg ...
const renders = (slug, n) => Array.from({ length: n }, (_, i) => `/images/${slug}/render-${i + 1}.jpg`);
// /images/<slug>/drawing-1.jpg ... with a label under each
const drawings = (slug, labels) => labels.map((label, i) => ({ src: `/images/${slug}/drawing-${i + 1}.jpg`, label }));
const hero = (slug) => `/images/${slug}/hero.jpg`;

const projects = [
  // ---------------- COMMERCIAL ----------------
  {
    slug: 'yateem-optician-marassi',
    category: 'commercial', order: 1,
    title: 'Yateem Optician',
    location: 'Marassi Galleria Mall, Bahrain',
    description:
      "Step into a world of modern elegance at Yateem Optician within Marassi Galleria Mall. Our interior design embodies sophistication with refined contours, premium materials, and soft ambient lighting. Explore a spacious layout that seamlessly integrates with the mall's upscale atmosphere, offering a captivating experience for every visitor. At Yateem Optician, style meets architectural excellence, creating a destination where design enhances the beauty of eyewear.",
    hero: hero('yateem-optician-marassi'),
    renders: renders('yateem-optician-marassi', 6),
    drawings: drawings('yateem-optician-marassi', ['Floor plan', 'Reflected ceiling plan', 'Lighting layout', 'Fire alarm layout'])
  },
  {
    slug: 'perfumista-aloud',
    category: 'commercial', order: 2,
    title: "Perfumista Al'Oud",
    location: 'Marassi Galleria Mall, Bahrain',
    description:
      'Step into the alluring world of fragrances at our modern classical perfume shop in Marassi Galleria. With a captivating blend of sophistication and opulence, our interior design embraces a palette of dark grey accented with luxurious gold. The ambiance exudes timeless elegance, with architectural elements echoing classical motifs infused with contemporary flair. Soft lighting casts a warm glow over exquisite displays, showcasing an array of coveted scents. Immerse yourself in a sensory journey where tradition meets modernity, and every visit is a refined experience in luxury and style.',
    hero: hero('perfumista-aloud'),
    renders: renders('perfumista-aloud', 4),
    drawings: drawings('perfumista-aloud', [
      'Floor plan and elevation', 'Shop front elevation', 'Signage details',
      'Reflected ceiling plan', 'Firefighting layout', 'Joinery details'
    ])
  },
  {
    slug: 'bushaqer-real-estate',
    category: 'commercial', order: 3,
    title: 'Bushaqer Real Estate',
    location: 'Manama, Bahrain',
    description:
      'Discover the essence of modern sophistication at our contemporary real estate office, where bold design seamlessly blends with functionality. Our interior exudes sophistication with striking lines, rich hues, and curated decor, creating an inviting space for clients and agents alike. Natural light floods the open-concept layout, enhancing productivity and collaboration. From luxurious seating areas for client consultations to streamlined workstations equipped with the latest technology, every detail is tailored to elevate the real estate experience. Step into a world of innovation and professionalism, where modern design sets the stage for success.',
    hero: hero('bushaqer-real-estate'),
    renders: renders('bushaqer-real-estate', 4),
    drawings: drawings('bushaqer-real-estate', ['Floor plan'])
  },
  {
    slug: 'grnata-real-estate',
    category: 'commercial', order: 4,
    title: 'Grnata',
    location: 'Amwaj, Bahrain',
    description:
      'Discover the essence of modern sophistication at our contemporary real estate office, where bold design seamlessly blends with functionality. Our interior exudes sophistication with striking lines, rich hues, and curated decor, creating an inviting space for clients and agents alike. Natural light floods the open-concept layout, enhancing productivity and collaboration. Every detail is tailored to elevate the real estate experience, where modern design sets the stage for success.',
    hero: hero('grnata-real-estate'),
    renders: renders('grnata-real-estate', 4),
    drawings: drawings('grnata-real-estate', ['Floor plan', 'Reflected ceiling plan', 'Joinery details 1', 'Joinery details 2'])
  },
  {
    slug: 'yateem-optician-al-sayah',
    category: 'commercial', order: 5,
    title: 'Yateem Optician',
    location: 'Al Sayah Square, Bahrain',
    description:
      'Step into our optical showroom, where industrial charm harmonizes with contemporary sophistication. Our interior design seamlessly blends elements of the industrial aesthetic with modern flair, creating a unique and captivating space. Concrete finish walls lend a raw and urban feel, complemented by sleek metal accents and clean lines. Soft ambient lighting highlights our curated selection of eyewear, inviting customers to explore and discover their perfect pair. Step into a space where style and innovation converge, redefining the optical shopping experience.',
    hero: hero('yateem-optician-al-sayah'),
    renders: renders('yateem-optician-al-sayah', 4),
    drawings: drawings('yateem-optician-al-sayah', [
      'Floor plans and ceiling plans', 'Sectional elevation', 'Fire fighting layout', 'Joinery details'
    ])
  },

  // ---------------- RESIDENTIAL ----------------
  {
    slug: 'residential-bahrain',
    category: 'residential', order: 1,
    title: 'Residential Design',
    location: 'Bahrain',
    description:
      'This residential interior design embraces a serene and minimalist aesthetic, featuring a soothing palette of white and beige tones. The clean, uncluttered spaces promote relaxation and calm, with soft textures and subtle accents enhancing the simplicity of the design. Light wood elements and natural materials complement the neutral hues, creating a harmonious atmosphere that feels both timeless and inviting. Perfect for those who appreciate quiet elegance and functional beauty.',
    hero: hero('residential-bahrain'),
    renders: renders('residential-bahrain', 8),
    drawings: drawings('residential-bahrain', ['Ground floor plan', 'First floor plan'])
  },
  {
    slug: 'residential-mangalore',
    category: 'residential', order: 2,
    title: 'Residential Design',
    location: 'Mangalore, India',
    description:
      'Neoclassical interior design blends timeless elegance with modern sophistication, featuring grand architectural details, refined symmetry, and luxurious materials. Warm lighting enhances the ambiance, casting a soft glow on intricate moldings, rich textures, and classic furnishings. This fusion of classical charm and contemporary comfort creates an inviting, opulent space with a cozy yet regal atmosphere.',
    hero: hero('residential-mangalore'),
    renders: renders('residential-mangalore', 6),
    drawings: []
  },

  // ---------------- EXTERIOR / CONCEPT ----------------
  // PLACEHOLDER: edit the text and image count once the real pages are added
  {
    slug: 'concept-design-mangalore',
    category: 'exterior', order: 1,
    title: 'Concept Design',
    location: 'Mangalore, India',
    description: 'Exterior and concept design work. Replace this text with the description from the portfolio.',
    hero: hero('concept-design-mangalore'),
    renders: renders('concept-design-mangalore', 4),
    drawings: []
  },
  // ---------------- 360 VIRTUAL TOURS (Kuula) ----------------
  ...[
    ['buraimi-lagoon-park', 'Buraimi Lagoon Park', '7M40S'],
    ['al-adel-mosque', 'Al Adel Mosque', '7DjkR'],
    ['al-madeena-standalone-villa', 'Al Madeena Standalone Villa', '7DGqf'],
    ['dream-villa', 'Dream Villa', '71F5S'],
    ['jabal-akhter-farmhouse', 'Jabal Akhter Farmhouse', '7brLR']
  ].map(([slug, title, code], i) => ({
    slug, title, category: 'tours', order: i + 1,
    location: '360° virtual tour',
    hero: hero(slug),
    renders: [], drawings: [],
    tour360Url: `https://kuula.co/share/collection/${code}?logo=0&info=0&fs=1&vr=1&sd=1&gyro=0&initload=0&thumbs=1`
  }))
];

const profile = {
  name: 'Avram Riza Deen',
  title: 'Interior Designer',
  summary:
    "I am a skilled and creative interior designer specializing in commercial, residential & exterior design. With a passion for transforming spaces, I focus on blending functionality with aesthetic appeal to create environments that are not only visually striking but also practical and tailored to the client's needs. From dynamic commercial spaces to inviting residential interiors & striking exterior designs, I bring a thoughtful approach to each project, ensuring every detail is considered and every space is optimized. My work is driven by a commitment to quality, innovation and a deep understanding of design principles that enhance both form & function.",
  about:
    'With 7+ years of experience in interior design, I specialize in 3D modeling, rendering & 2D sketches. I create functional, visually engaging spaces for both residential & commercial projects, delivering designs that meet client needs with creativity & precision.',
  photo: '/images/profile.jpg',
  contact: { email: 'riza.deen2010@gmail.com', whatsapp: '+968 76438968', location: 'Muscat, Oman' },
  skills: ['AutoCAD', '3Ds Max', 'Sketchup', 'V-ray', 'Corona Renderer', 'Enscape', 'MS Excel', 'MS Word', 'MS Power Point', 'Lumion (Basic)', 'Photoshop (Basic)'],
  experience: [
    { company: 'Smart Homes', place: 'Seef, Bahrain', period: 'Apr 2024 - Jan 2025' },
    { company: 'Japan Interiors', place: 'Manama, Bahrain', period: 'Jan 2023 - Mar 2024' },
    { company: 'Curated Spaces', place: 'Mangalore, India', period: 'Aug 2021 - Nov 2022' },
    { company: 'Self Employed', place: 'Mangalore, India', period: 'Oct 2017 - Jul 2021' }
  ],
  education: [
    { degree: 'B.Sc (Interior Design & Decoration)', school: 'Vijayalakshmi Institute of Hospitality Science', place: 'Mangalore, India' },
    { degree: '2nd P.U.C', school: 'St. Aloysius P.U College', place: 'Mangalore, India' }
  ]
};

await mongoose.connect(process.env.MONGO_URI);
await Project.deleteMany({});
await Profile.deleteMany({});
await Project.insertMany(projects);
await Profile.create(profile);
console.log(`Seeded ${projects.length} projects and 1 profile`);
await mongoose.disconnect();
