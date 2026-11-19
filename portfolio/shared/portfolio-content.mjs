const asset = (number) => `/images/Blue Minimalist Business Pitch Deck Presentation (${number}).png`;

const supplementalNames = [
  '050338.989', '050345.436', '050349.589', '050354.376', '050359.133',
  '050404.929', '050408.408', '050417.694', '050426.409', '050447.477',
  '050456.216', '050500.067', '050505.330', '050508.975', '050521.914',
  '050525.573', '050528.754', '050532.634', '050536.425', '050545.621',
  '050549.191', '050554.322', '050604.306', '050608.557', '050611.289',
  '050637.481', '050649.260', '050655.559', '050703.402', '050707.527',
  '050709.238', '050725.327', '050731.440', '050741.842', '050745.863',
  '050755.508', '050757.376', '050802.534', '050806.644', '050813.005',
  '050818.473', '050825.446', '050833.358', '050839.542', '050847.047',
  '050852.382', '050900.869', '050908.747', '050925.899', '050928.842',
  '050935.433', '050939.881', '050942.482', '050949.707', '050958.880'
];

const supplemental = (number) =>
  `/images/Blue Minimalist Business Pitch Deck Presentation - 2026-11-01T${supplementalNames[number - 1]}.png`;

const additionalPortfolioImage = (name) => `/images/additional-portfolio/${name}.webp`;

const conceptSceneNames = [
  'Scene 1_1 copy.png',
  'Scene 2_2 copy.png',
  'Scene 3_2 copy.png',
  'Scene 4_2 copy.png',
  'Scene 5_2 copy.png',
  'Scene 6_2 copy.png',
  'Scene 7_2 copy.png',
  'Scene 8_2 copy.png',
  'Scene 9_2 copy.png',
  'Scene 10_2 copy.png',
  'Scene 13_2 copy.png',
  'Scene 14(1) copy.png',
  'Scene 15 copy.png',
  'Scene 16 copy.png',
  'Scene 17 copy.png',
  'Scene 18 copy.png',
  'Scene 19 copy.png',
  'Scene 20 copy.png',
  'Scene 21 copy.png',
  'Scene 22 copy.png',
  'Scene 23.png',
  'Scene 24 copy.png',
  'Scene 25.png',
  'Scene 26 copy.png',
  'Scene 27 copy.png',
  'Scene 27 copy (1).png'
];
const conceptScenes = conceptSceneNames.map((filename, index) => ({
  src: `/images/scene/scene-${String(index + 1).padStart(2, '0')}.webp`,
  label: `Scene ${String(index + 1).padStart(2, '0')}`
}));
const uCapitalSceneLabels = [
  'Boardroom · executive view',
  'CEO meeting room',
  'CEO office',
  'Executive waiting lounge',
  'Reception · arrival view',
  'Reception · lounge view',
  'Reception · client seating'
];
const uCapitalScenes = uCapitalSceneLabels.map((label, index) => ({
  src: `/images/u-capital/u-capital-${String(index + 1).padStart(2, '0')}.webp`,
  label
}));
const bimmahSceneNames = [
  'Scene 4_1', 'Scene 9_2', 'Scene 12_1', 'Scene 16', 'Scene 20_1',
  'Scene 26_1', 'Scene 31_1', 'Scene 37', 'Scene 42', 'Scene 48'
];
const bimmahScenes = bimmahSceneNames.map((name) => ({
  src: `/images/scene-two/${name.toLowerCase().replace(/ /g, '-').replace(/_/g, '-')}.webp`,
  label: name.replace(/_/g, ' · ')
}));
const funZoneRenders = ['fun-zone-02', 'fun-zone-03'].map((name) => `/images/fun-zone/${name}.webp`);

const imageList = (numbers, getAsset = asset) => numbers.map(getAsset);
const drawings = (items, getAsset = asset) =>
  items.map(([number, label]) => ({ src: getAsset(number), label }));
const numberedDrawings = (numbers, labels, getAsset = asset) =>
  drawings(numbers.map((number, index) => [number, labels[index]]), getAsset);

export const SECTION_IMAGES = {
  commercial: asset(1),
  residential: asset(58),
  exterior: supplemental(45)
};

export const COVER_IMAGE = asset(61);

export const VIRTUAL_TOURS = [
  {
    slug: 'buraimi-island-restaurant',
    title: 'Buraimi Island Restaurant',
    poster: '/images/tours/buraimi-island-restaurant.jpg',
    url: 'https://kuula.co/share/collection/7M40S?logo=0&info=0&fs=1&vr=0&sd=1&gyro=0&initload=1&thumbs=1'
  },
  {
    slug: 'al-adel-mosque',
    title: 'Al Adel Mosque',
    poster: '/images/tours/al-adel-mosque.jpg',
    url: 'https://kuula.co/share/collection/7DjkR?logo=0&info=0&fs=1&vr=0&sd=1&gyro=0&initload=1&thumbs=1'
  },
  {
    slug: 'al-madeena-standalone-villa',
    title: 'Al Madeena Standalone Villa',
    poster: '/images/tours/al-madeena-standalone-villa.jpg',
    url: 'https://kuula.co/share/collection/7DGqf?logo=0&info=0&fs=1&vr=0&sd=1&gyro=0&initload=1&thumbs=1'
  },
  {
    slug: 'dream-villa',
    title: 'Dream Villa',
    poster: '/images/tours/dream-villa.jpg',
    url: 'https://kuula.co/share/collection/71F5S?logo=0&info=0&fs=1&vr=0&sd=1&gyro=0&initload=1&thumbs=1'
  },
  {
    slug: 'jebel-akhdar-farm-house',
    title: 'Jebel Akhdar Farm House',
    poster: '/images/tours/jebel-akhdar-farm-house.jpg',
    url: 'https://kuula.co/share/collection/7brLR?logo=0&info=0&fs=1&vr=0&sd=1&gyro=0&initload=1&thumbs=1'
  }
];

export const PORTFOLIO_PROJECTS = [
  {
    slug: 'yateem-optician-marassi',
    category: 'commercial',
    order: 1,
    pageNumber: 4,
    title: 'Yateem Optician',
    location: 'Marassi Galleria Mall, Bahrain',
    description:
      "Step into a world of modern elegance at Yateem Optician within Marassi Galleria Mall. Our interior design embodies sophistication with refined contours, premium materials, and soft ambient lighting. Explore a spacious layout that seamlessly integrates with the mall's upscale atmosphere, offering a captivating experience for every visitor. At Yateem Optician, style meets architectural excellence, creating a destination where design enhances the beauty of eyewear.",
    hero: asset(2),
    renders: imageList([7, 8, 9, 10, 11]),
    drawings: numberedDrawings([3, 4, 5, 6], [
      'Floor plan',
      'Reflected ceiling plan',
      'Lighting layout',
      'Fire alarm layout'
    ])
  },
  {
    slug: 'perfumista-aloud',
    category: 'commercial',
    order: 2,
    pageNumber: 6,
    title: "Perfumista Al'Oud",
    location: 'Marassi Galleria Mall, Bahrain',
    description:
      'Step into the alluring world of fragrances at our modern classical perfume shop in Marassi Galleria. With a captivating blend of sophistication and opulence, our interior design embraces a palette of dark grey accented with luxurious gold. The ambiance exudes timeless elegance, with architectural elements echoing classical motifs infused with contemporary flair. Soft lighting casts a warm glow over exquisite displays, showcasing an array of coveted scents. Immerse yourself in a sensory journey where tradition meets modernity, and every visit is a refined experience in luxury and style.',
    hero: asset(12),
    renders: imageList([15, 16, 17]),
    drawings: numberedDrawings(
      [13, 14, 18, 19, 20, 21, 22, 23, 24],
      [
        'Floor plan',
        'Elevation',
        'Shop front elevation',
        'Signage details',
        'Reflected ceiling plan',
        'Firefighting layout',
        'Joinery details',
        'Joinery details',
        'Counter details'
      ]
    )
  },
  {
    slug: 'bushaqer-real-estate',
    category: 'commercial',
    order: 3,
    pageNumber: 9,
    title: 'Bushaqer Real Estate',
    location: 'Manama, Bahrain',
    description:
      'Discover the essence of modern sophistication at our contemporary real estate office, where bold design seamlessly blends with functionality. Our interior exudes sophistication with striking lines, rich hues, and curated decor, creating an inviting space for clients and agents alike. Natural light floods the open-concept layout, enhancing productivity and collaboration. From luxurious seating areas for client consultations to streamlined workstations equipped with the latest technology, every detail is tailored to elevate the real estate experience. Step into a world of innovation and professionalism, where modern design sets the stage for success.',
    hero: asset(26),
    renders: imageList([27, 28, 29, 30, 31]),
    drawings: numberedDrawings([25], ['Floor plan'])
  },
  {
    slug: 'grnata-real-estate',
    category: 'commercial',
    order: 4,
    pageNumber: 11,
    title: 'Grnata',
    location: 'Amwaj, Bahrain',
    description:
      'Discover the essence of modern sophistication at our contemporary real estate office, where bold design seamlessly blends with functionality. Our interior exudes sophistication with striking lines, rich hues, and curated decor, creating an inviting space for clients and agents alike. Natural light floods the open-concept layout, enhancing productivity and collaboration. Every detail is tailored to elevate the real estate experience, where modern design sets the stage for success.',
    hero: asset(32),
    renders: imageList([35, 36, 37]),
    drawings: numberedDrawings(
      [33, 34, 38, 39, 40, 41, 42, 43],
      [
        'Floor plan',
        'Reflected ceiling plan',
        'Joinery details',
        'Joinery details',
        'Counter details',
        'Ceiling details',
        'Ceiling details',
        'Joinery details'
      ]
    )
  },
  {
    slug: 'yateem-optician-al-sayah',
    category: 'commercial',
    order: 5,
    pageNumber: 14,
    title: 'Yateem Optician',
    location: 'Al Sayah Square, Bahrain',
    description:
      'Step into our optical showroom, where industrial charm harmonizes with contemporary sophistication. Our interior design seamlessly blends elements of the industrial aesthetic with modern flair, creating a unique and captivating space. Concrete finish walls lend a raw and urban feel, complemented by sleek metal accents and clean lines. Soft ambient lighting highlights our curated selection of eyewear, inviting customers to explore and discover their perfect pair. Step into a space where style and innovation converge, redefining the optical shopping experience.',
    hero: asset(44),
    renders: imageList([47, 48, 49, 50]),
    drawings: numberedDrawings(
      [45, 46, 51, 52, 53, 54, 55, 56, 57],
      [
        'Ground floor plan',
        'Mezzanine floor plan',
        'Sectional elevation',
        'Joinery details',
        'Joinery details',
        'Firefighting layout',
        'Joinery details',
        'Joinery details',
        'Joinery details'
      ]
    )
  },
  {
    slug: 'u-capital',
    category: 'commercial',
    order: 6,
    pageNumber: 16,
    title: 'U Capital',
    location: 'Corporate Office',
    description:
      'A refined corporate workplace shaped around thoughtful hospitality and focused collaboration. Warm wood finishes, soft neutral materials, and considered lighting bring a calm, cohesive character to the reception, executive rooms, and boardroom.',
    hero: uCapitalScenes[0].src,
    renders: [],
    scenes: uCapitalScenes,
    sceneGallery: {
      eyebrow: 'Corporate interiors · U Capital',
      title: 'A workplace with a warm welcome',
      intro:
        'From the boardroom to the reception, each space pairs a quiet material palette with welcoming details for clients and colleagues.'
    },
    drawings: []
  },
  {
    slug: 'al-shati-plaza',
    category: 'commercial',
    order: 7,
    title: 'Al Shati Plaza',
    location: 'Ajman, UAE',
    description:
      'Al Shati Plaza brings retail, hospitality, and workplace spaces together in a contemporary commercial destination. A refined stone facade, generous glazing, and warm illuminated canopies give the building a welcoming street presence, while the interior corridor carries the same calm palette and considered detailing throughout.',
    hero: '/images/al-shati-plaza/exterior-03.webp',
    renders: [
      '/images/al-shati-plaza/exterior-01.webp',
      '/images/al-shati-plaza/exterior-02.webp',
      '/images/al-shati-plaza/exterior-04.webp',
      '/images/al-shati-plaza/corridor.webp'
    ],
    drawings: []
  },
  {
    slug: 'fun-zone-marsa-ajman',
    category: 'commercial',
    order: 8,
    title: 'Fun Zone',
    location: 'Marsa Ajman',
    description:
      'Designed as a lively family destination at Marsa Ajman, Fun Zone combines arcade and virtual-reality experiences with outdoor rides and gathering spaces. Bright colors and distinctive lighting create an energetic atmosphere after dark, while clear paths and an open layout make the attractions easy to explore.',
    hero: '/images/fun-zone/fun-zone-01.webp',
    renders: funZoneRenders,
    drawings: []
  },
  {
    slug: 'residential-bahrain',
    category: 'residential',
    order: 1,
    pageNumber: 18,
    title: 'Residential Design',
    location: 'Bahrain',
    description:
      'This residential interior design embraces a serene and minimalist aesthetic, featuring a soothing palette of white and beige tones. The clean, uncluttered spaces promote relaxation and calm, with soft textures and subtle accents enhancing the simplicity of the design. Light wood elements and natural materials complement the neutral hues, creating a harmonious atmosphere that feels both timeless and inviting. Perfect for those who appreciate quiet elegance and functional beauty.',
    hero: asset(61),
    renders: imageList(Array.from({ length: 23 }, (_, index) => index + 62)),
    drawings: numberedDrawings([59, 60], ['Ground floor plan', 'First floor plan'])
  },
  {
    slug: 'residential-bahrain-2',
    category: 'residential',
    order: 2,
    pageNumber: 22,
    title: 'Residential Design',
    location: 'Bahrain',
    description: '',
    hero: asset(87),
    renders: imageList([88, 89, 90]),
    drawings: numberedDrawings([85, 86], ['Ground floor plan', 'First floor plan'])
  },
  {
    slug: 'residential-bahrain-3',
    category: 'residential',
    order: 3,
    pageNumber: 23,
    title: 'Residential Design',
    location: 'Bahrain',
    description:
      'This residential interior design combines warm beige and brown tones with pops of calming blue, creating a harmonious and inviting atmosphere. The neutral palette of beige and brown fosters a sense of comfort and elegance, while the blue accents introduce a refreshing touch of tranquility. The design strikes the perfect balance between warmth and serenity, offering a cozy yet stylish space for relaxation and everyday living.',
    hero: asset(93),
    renders: imageList([94, 95, 96, 97, 98, 99, 100]),
    drawings: numberedDrawings([91, 92], ['Ground floor plan', 'First floor plan'])
  },
  {
    slug: 'residential-bahrain-4',
    category: 'residential',
    order: 4,
    pageNumber: 25,
    title: 'Residential Design',
    location: 'Bahrain',
    description:
      'This interior design features a serene blend of white and beige tones, creating a clean and timeless backdrop. The neutral palette is complemented by a pop of green or blue, adding a refreshing touch of color and vibrancy. The combination of soft hues with bold accents brings balance, creating a space that is both calming and dynamic.',
    hero: supplemental(8),
    renders: imageList([2, 3, 6, 7, 8, 9, 10, 11, 12, 13, 14], supplemental),
    drawings: numberedDrawings([4, 5], ['Ground floor plan', 'First floor plan'], supplemental)
  },
  {
    slug: 'residential-mangalore',
    category: 'residential',
    order: 5,
    pageNumber: 28,
    title: 'Residential Design',
    location: 'Mangalore, India',
    description:
      'Neoclassical interior design blends timeless elegance with modern sophistication, featuring grand architectural details, refined symmetry, and luxurious materials. Warm lighting enhances the ambiance, casting a soft glow on intricate moldings, rich textures, and classic furnishings. This fusion of classical charm and contemporary comfort creates an inviting, opulent space with a cozy yet regal atmosphere.',
    hero: supplemental(20),
    renders: imageList([15, 16, 17, 18, 19, 21, 22, 23, 24, 25, 26, 28], supplemental),
    drawings: []
  },
  {
    slug: 'sarooj-oasis',
    category: 'residential',
    order: 6,
    title: 'Sarooj Oasis',
    location: 'Residential Development',
    description:
      'Sarooj Oasis is a residential development organized around a connected landscape of homes, pedestrian routes, and shared outdoor spaces. Aerial views reveal the masterplan, while the building and villa scenes show how contemporary architecture, planted areas, and welcoming public spaces come together across the community.',
    hero: additionalPortfolioImage('bird-view-02'),
    renders: [],
    drawings: [],
    designSets: [
      {
        title: 'Project Gallery',
        renders: [],
        drawings: [],
        renderGroups: [
          {
            title: 'Bird’s-eye views',
            renders: ['bird-view-02', 'bird-view-04'].map(additionalPortfolioImage)
          },
          {
            title: 'Buildings and landscape',
            renders: ['buildings-02', 'landscape-05'].map(additionalPortfolioImage)
          },
          {
            title: 'Villa renders',
            renders: ['villa-01', 'villa-02', 'villa-03', 'villa-04', 'villa-05'].map(additionalPortfolioImage)
          }
        ]
      }
    ]
  },
  {
    slug: 'concept-design-oman',
    category: 'exterior',
    order: 1,
    pageNumber: 30,
    title: 'Concept Design',
    location: 'Oman',
    description:
      "Set on a scenic hillside in Salalah, this resort concept blends modern architecture with the natural landscape. The design features a tiered hotel with infinity pools, private villas with panoramic views, and a cluster of stylish camping domes. Key amenities include multiple swimming pools, landscaped gardens, a kids' play area, sports courts, and open-air cafés. Thoughtfully planned pathways and green zones ensure a seamless connection between built spaces and nature, creating a calm and luxurious retreat.",
    hero: supplemental(29),
    renders: imageList([30, 31, 32, 33, 34, 35, 36, 37, 38, 39], supplemental),
    scenes: [
      ...conceptScenes,
      { src: additionalPortfolioImage('scene-41'), label: 'Scene 41' }
    ],
    drawings: []
  },
  {
    slug: 'exterior-design-bahrain',
    category: 'exterior',
    order: 2,
    pageNumber: 36,
    title: 'Exterior Design',
    location: 'Bahrain',
    description:
      'Modern classic exterior design - A refined residential design blending contemporary and classical elements. The facade features a mix of white surfaces, exposed brick and elegant arched windows, creating a timeless yet modern aesthetic. Greenery and subtle architectural details enhance the home’s sophistication and charm.',
    hero: null,
    renders: [],
    drawings: [],
    designSets: [
      {
        title: 'Villa I',
        pageNumber: 36,
        renders: imageList([40, 41], supplemental),
        drawings: numberedDrawings([42, 43, 44], ['Ground floor plan', 'First floor plan', 'Roof plan'], supplemental)
      },
      {
        title: 'Villa II',
        pageNumber: 37,
        renders: imageList([45], supplemental),
        drawings: numberedDrawings([46, 48, 47], ['Ground floor plan', 'First floor plan', 'Roof plan'], supplemental)
      },
      {
        title: 'Villa III',
        pageNumber: 38,
        renders: imageList([49], supplemental),
        drawings: numberedDrawings([50, 51], ['First floor plan', 'Roof plan'], supplemental)
      },
      {
        title: 'Villa IV',
        pageNumber: 39,
        renders: imageList([52], supplemental),
        drawings: numberedDrawings([53, 54, 55], ['Ground floor plan', 'First floor plan', 'Roof plan'], supplemental)
      }
    ]
  },
  {
    slug: 'bimmah-sinkhole-concept',
    category: 'exterior',
    order: 3,
    title: 'Bimmah Sinkhole Concept',
    location: 'Oman',
    description:
      'This visitor-experience concept frames Bimmah Sinkhole within a network of paths, shaded gathering areas, and carefully placed amenities. The landscape design works with the site’s natural character, guiding visitors between the sinkhole, planted park spaces, and places to pause and take in the setting.',
    hero: null,
    renders: [],
    scenes: bimmahScenes,
    sceneGallery: {
      eyebrow: 'Landscape concept · Oman',
      title: 'A visitor experience at Bimmah Sinkhole',
      intro:
        'Explore the concept through aerial views, park spaces, paths, and visitor-focused landscape scenes.'
    },
    drawings: []
  },
];
