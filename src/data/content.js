/*
  CONTENT FILE — edit this to personalize the portfolio.
  All personal info uses clearly labeled placeholders.
  Never invent real achievements/clients; replace with your own.
*/

export const site = {
  title: 'Alfath Putra Winata — Visual Communication Design',
  description: 'Personal creative portfolio of Alfath Putra Winata, a Visual Communication Design student based in Jakarta, Indonesia.',
  ogImage: '', // Optional: absolute URL or /images/og.jpg for social sharing
};

export const profile = {
  // --- PERSONAL (edit these) ---
  name: 'Alfath Putra Winata',         // Full display name
  firstName: 'Alfath Putra',           // First line of hero name
  lastName: 'Winata',                  // Second line of hero name (outlined)
  role: 'Visual Communication Design Student',
  location: 'Jakarta, Indonesia',
  availability: 'Open for collaborations & internships',
  intro:
    'A Visual Communication Design student based in Jakarta, focused on shaping ideas into clear, thoughtful visual experiences through type, image, and composition.',
  aboutLead:
    'I see design as a way to give meaning form — turning ideas into visuals that feel clear, considered, and human.',
  aboutBody: [
    'I am Alfath Putra Winata, a Visual Communication Design (DKV) student at SMKIT As-Syifa Boarding School Jalancagak. My practice spans graphic design, visual communication, typography, branding, and digital design.',
    'I enjoy experimenting with different visual styles and developing creative concepts into meaningful designs, balancing curiosity with deliberate craft.',
    'I am currently building my skills through personal projects, collaborative work, and real-world creative experiences, while exploring how visual design can communicate with purpose.',
  ],
  philosophy: [
    { label: 'Clarity', text: 'Design should communicate before it decorates.' },
    { label: 'Tension', text: 'The most memorable visuals live between order and disruption.' },
    { label: 'Care', text: 'Good craft is a form of respect for the viewer.' },
  ],
  interests: ['Editorial Design', 'Typographic Systems', 'Brand Identity', 'Analog Photography', 'Visual Culture'],

  // --- CONTACT (replace with your real links) ---
  email: 'hello@yourname.com', // <- replace
  instagram: { label: '@yourusername', url: 'https://instagram.com/yourusername' }, // <- replace
  behance: { label: 'behance.net/yourusername', url: 'https://behance.net/yourusername' }, // <- replace

  // --- IMAGES (replace with your own files in /public/images/) ---
  portrait: 'https://images.unsplash.com/photo-1529139574466-a303027c1d8b?q=80&w=1200&auto=format&fit=crop',
  portraitAlt: 'Portrait placeholder — replace with your own photograph',
  heroImage: 'https://images.unsplash.com/photo-1547891654-e66ed7ebb968?q=80&w=1600&auto=format&fit=crop',
  heroImageAlt: 'Abstract painted composition representing visual exploration',
  heroImageCaption: 'Visual exploration / composition study',
};

export const categories = [
  'All',
  'Visual Identity',
  'Poster Series',
  'Experimental Typography',
  'Nirmana Studies',
  'Product Photography',
  'Editorial Design',
  'Creative Projects',
];

export const categoryIntros = {
  'Visual Identity': 'Branding and visual identity work exploring clear, cohesive visual systems.',
  'Poster Series': 'Educational, campaign, and experimental posters built around visual communication.',
  'Experimental Typography': 'Creative typography explorations treating letterforms as visual material.',
  'Nirmana Studies': 'Two-dimensional and three-dimensional design compositions grounded in visual fundamentals.',
  'Product Photography': 'Product and commercial photography studies in lighting, framing, and presentation.',
  'Editorial Design': 'Layout, publication, and editorial projects focused on hierarchy and reading rhythm.',
  'Creative Projects': 'Personal experiments and miscellaneous creative works across different media.',
};

export const categorySlug = (name) =>
  name
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/(^-|-$)/g, '');

/*
  ARTWORK GALLERY SLOTS
  Each project (and its category page) has 8 image placeholders in `outcome`.
  To add your own artwork, replace any URL below with a local path such as
  '/images/my-artwork-01.jpg'. Slot 1 and slot 6 display as larger featured tiles.
  No real artwork is claimed — every slot is labeled as a placeholder.
*/
export const artworkAlt = (title, index) =>
  `${title} artwork ${String(index + 1).padStart(2, '0')} placeholder — replace with your own artwork`

export const projects = [
  {
    id: 'silent-noise',
    index: '01',
    title: 'Visual Identity',
    category: 'Visual Identity',
    year: '[Year]',
    format: 'Branding & Visual Identity',
    tools: '[Add tools used]',
    cover: 'https://images.unsplash.com/photo-1618005198919-d3d4b5a92ead?q=80&w=1400&auto=format&fit=crop',
    coverAlt: 'Visual identity project cover placeholder — replace with your own artwork',
    color: '#D9CFC0',
    featured: true,
    overview: 'A branding and visual identity study focused on building a clear, cohesive visual system.',
    concept:
      'This project explores how a brand can express its character through a consistent visual language. The direction centers on defining a tone, basic marks, and supporting elements that feel aligned and intentional.',
    process: [
      'Gathered references and defined the mood and keywords for the identity.',
      'Explored logo directions, typography, and color combinations.',
      'Developed a small system of visual elements to keep the identity consistent.',
    ],
    exploration:
      'The exploration compares different ways to balance personality and clarity, testing how type, color, and simple graphic forms can work together as one system.',
    outcome: [
      'https://images.unsplash.com/photo-1618005198919-d3d4b5a92ead?q=80&w=1600&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1541701494587-cb58502866ab?q=80&w=1600&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1558591710-4b4a1ae0f04d?q=80&w=1200&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1550684848-fac1c5b4e853?q=80&w=1200&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1513519245088-0e12902e5a38?q=80&w=1200&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1500462918059-b1a0cb512f1d?q=80&w=1200&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1536924940846-227afb31e2a5?q=80&w=1200&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1533158326339-7f3cf2404354?q=80&w=1200&auto=format&fit=crop',
    ],
  },
  {
    id: 'rasa',
    index: '02',
    title: 'Poster Series',
    category: 'Poster Series',
    year: '[Year]',
    format: 'Educational, Campaign & Experimental Posters',
    tools: '[Add tools used]',
    cover: 'https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?q=80&w=1400&auto=format&fit=crop',
    coverAlt: 'Poster series cover placeholder — replace with your own artwork',
    color: '#DDD3C6',
    featured: true,
    overview: 'A poster series exploring educational, campaign, and experimental visual communication.',
    concept:
      'This series looks at how posters can deliver a message with impact and clarity. Each piece explores a different tone, from informative to expressive, while keeping communication at the center.',
    process: [
      'Defined the message and audience for each poster direction.',
      'Sketched layout and typography options to establish hierarchy.',
      'Refined composition, color, and type to strengthen the visual message.',
    ],
    exploration:
      'The exploration focuses on layout, scale, and typographic contrast, testing how different visual approaches can change the way a message is felt and understood.',
    outcome: [
      'https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?q=80&w=1600&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1514432324607-a09d9b4aefdd?q=80&w=1600&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1579783902614-a3fb3927b6a5?q=80&w=1200&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1578301978693-85fa9c0320b9?q=80&w=1200&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1561214115-f2f134cc4912?q=80&w=1200&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1541961017774-22349e4a1262?q=80&w=1200&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1513364776144-60967b0f800f?q=80&w=1200&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1602143407151-7111542de6e8?q=80&w=1200&auto=format&fit=crop',
    ],
  },
  {
    id: 'fragmented-forms',
    index: '03',
    title: 'Experimental Typography',
    category: 'Experimental Typography',
    year: '[Year]',
    format: 'Creative Typography Exploration',
    tools: '[Add tools used]',
    cover: 'https://images.unsplash.com/photo-1561070791-2526d30994b5?q=80&w=1400&auto=format&fit=crop',
    coverAlt: 'Experimental typography cover placeholder — replace with your own artwork',
    color: '#D4D8D7',
    featured: true,
    overview: 'A creative typography exploration focused on form, rhythm, and visual expression.',
    concept:
      'This project treats type as a visual material, not just a carrier of words. It explores how letterforms can be stretched, layered, and rearranged to create new meaning and character.',
    process: [
      'Studied type structures and selected letterforms to experiment with.',
      'Tested manual and digital variations in composition and spacing.',
      'Refined selected explorations into a more cohesive visual set.',
    ],
    exploration:
      'The exploration moves between readable and expressive treatments, looking for a balance where typography remains engaging while still communicating a clear visual idea.',
    outcome: [
      'https://images.unsplash.com/photo-1561070791-2526d30994b5?q=80&w=1600&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1618004912476-29818d81ae2e?q=80&w=1600&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1494438639946-1ebd1d20bf85?q=80&w=1200&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1455390582262-044cdead277a?q=80&w=1200&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1545235617-9465d2a55698?q=80&w=1200&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1571115177098-24ec42ed204d?q=80&w=1200&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1519690889869-e705e59f72e1?q=80&w=1200&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1554189097-ffe88e998a2b?q=80&w=1200&auto=format&fit=crop',
    ],
  },
  {
    id: 'ordinary-objects',
    index: '04',
    title: 'Nirmana Studies',
    category: 'Nirmana Studies',
    year: '[Year]',
    format: '2D & 3D Design Compositions',
    tools: '[Add tools used]',
    cover: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?q=80&w=1400&auto=format&fit=crop',
    coverAlt: 'Nirmana studies cover placeholder — replace with your own artwork',
    color: '#E2DDD6',
    featured: false,
    overview: 'A collection of two-dimensional and three-dimensional nirmana composition studies.',
    concept:
      'This project focuses on the fundamentals of visual design through nirmana. It explores how elements like point, line, shape, texture, and space can create balance, rhythm, and depth.',
    process: [
      'Practiced basic visual elements and composition principles.',
      'Built 2D and 3D studies through structured, hands-on exploration.',
      'Evaluated each composition for balance, contrast, and visual harmony.',
    ],
    exploration:
      'The exploration examines how simple forms can produce strong visual relationships, developing sensitivity to structure, proportion, and spatial composition.',
    outcome: [
      'https://images.unsplash.com/photo-1523275335684-37898b6baf30?q=80&w=1600&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1585386959984-a4155224a1ad?q=80&w=1600&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1531403009284-440f080d1e12?q=80&w=1200&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1524995997946-a1c2e315a42f?q=80&w=1200&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1481627834876-b7833e8f5570?q=80&w=1200&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1507238691740-187a5b1d37b8?q=80&w=1200&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1512820790803-83ca734da794?q=80&w=1200&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1495446815901-a7297e633e8d?q=80&w=1200&auto=format&fit=crop',
    ],
  },
  {
    id: 'in-between',
    index: '05',
    title: 'Product Photography',
    category: 'Product Photography',
    year: '[Year]',
    format: 'Product & Commercial Photography',
    tools: '[Add tools used]',
    cover: 'https://images.unsplash.com/photo-1544716278-ca5e3f4abd8c?q=80&w=1400&auto=format&fit=crop',
    coverAlt: 'Product photography cover placeholder — replace with your own artwork',
    color: '#DCD6CC',
    featured: false,
    overview: 'A product and commercial photography study focused on lighting, composition, and visual clarity.',
    concept:
      'This project explores how photography can present a product with character and purpose. The focus is on using light, angle, and setting to highlight form, texture, and detail.',
    process: [
      'Selected products and planned the mood for each shot.',
      'Arranged simple setups and tested lighting and camera angles.',
      'Reviewed and refined the photos for clarity and consistency.',
    ],
    exploration:
      'The exploration compares different compositions and lighting styles to find a clean, appealing look that supports the product without distracting from it.',
    outcome: [
      'https://images.unsplash.com/photo-1544716278-ca5e3f4abd8c?q=80&w=1600&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1473186505569-9c61870c11f9?q=80&w=1600&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1519682337058-a94d519337bc?q=80&w=1200&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1452587925148-ce544e77e70d?q=80&w=1200&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1495707902641-75cac588d2e9?q=80&w=1200&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1526170375885-4d8ecf77b99f?q=80&w=1200&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1516035069371-29a1b244cc32?q=80&w=1200&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1503602642458-232111445657?q=80&w=1200&auto=format&fit=crop',
    ],
  },
  {
    id: 'bloom-signal',
    index: '06',
    title: 'Editorial Design',
    category: 'Editorial Design',
    year: '[Year]',
    format: 'Layout, Publication & Editorial Projects',
    tools: '[Add tools used]',
    cover: 'https://images.unsplash.com/photo-1549490349-8643362247b5?q=80&w=1400&auto=format&fit=crop',
    coverAlt: 'Editorial design cover placeholder — replace with your own artwork',
    color: '#D6D0CB',
    featured: false,
    overview: 'An editorial design study exploring layout, hierarchy, and readability in publication formats.',
    concept:
      'This project focuses on arranging text and images into a clear, engaging reading experience. It explores how grids, spacing, and typography can guide the reader through content.',
    process: [
      'Planned the content structure and visual direction for the layout.',
      'Built grid systems and tested typographic hierarchy.',
      'Refined spacing, pacing, and image placement for a balanced result.',
    ],
    exploration:
      'The exploration looks at how layout choices affect tone and readability, balancing structure with visual interest across the page.',
    outcome: [
      'https://images.unsplash.com/photo-1549490349-8643362247b5?q=80&w=1600&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1574169208507-84376144848b?q=80&w=1600&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1506880018603-83d5b814b5a6?q=80&w=1200&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1544717305-2782549b5136?q=80&w=1200&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1516979187457-637abb4f9353?q=80&w=1200&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1524578271613-d550eacf6090?q=80&w=1200&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1507842217343-583bb7270b66?q=80&w=1200&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1567538096630-e0c55bd6374c?q=80&w=1200&auto=format&fit=crop',
    ],
  },
  {
    id: 'market-day',
    index: '07',
    title: 'Creative Projects',
    category: 'Creative Projects',
    year: '[Year]',
    format: 'Personal Experiments & Creative Works',
    tools: '[Add tools used]',
    cover: 'https://images.unsplash.com/photo-1523726491678-bf852e717f6a?q=80&w=1400&auto=format&fit=crop',
    coverAlt: 'Creative projects cover placeholder — replace with your own artwork',
    color: '#DDD5C8',
    featured: false,
    overview: 'A selection of personal experiments and miscellaneous creative works across different media.',
    concept:
      'This space brings together self-initiated explorations made out of curiosity and creative play. It reflects an ongoing process of trying new ideas, styles, and visual approaches.',
    process: [
      'Started from personal ideas, prompts, or visual curiosities.',
      'Experimented with different tools, styles, and techniques.',
      'Selected and refined pieces that represent the exploration well.',
    ],
    exploration:
      'The exploration is open and flexible, allowing room to learn by making and to discover new directions through hands-on creative practice.',
    outcome: [
      'https://images.unsplash.com/photo-1523726491678-bf852e717f6a?q=80&w=1600&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1558655146-9f40138edfeb?q=80&w=1600&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1546868871-7041f2a55e12?q=80&w=1200&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1611930022073-b7a4ba5fcccd?q=80&w=1200&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1556228720-195a672e8a03?q=80&w=1200&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1608571423902-eed4a5ad8108?q=80&w=1200&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1526947425960-945c6e72858f?q=80&w=1200&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1571781926291-c477ebfd024b?q=80&w=1200&auto=format&fit=crop',
    ],
  },
];

export const skills = [
  { name: 'Graphic Design', note: 'Visual composition & concept' },
  { name: 'Typography', note: 'Type pairing & expressive type' },
  { name: 'Layout Design', note: 'Grid systems & editorial pacing' },
  { name: 'Visual Identity', note: 'Logo, system & application' },
  { name: 'Photography', note: 'Product & visual storytelling' },
  { name: 'Adobe Creative Suite', note: 'Photoshop, Illustrator, InDesign' },
  { name: 'Affinity Tools', note: 'Designer, Photo, Publisher' },
];
