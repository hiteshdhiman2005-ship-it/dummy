import type { Product, BlogPost } from './types';

export const PRODUCTS: Product[] = [
  {
    id: '1',
    name: 'Prestige Elite Chronograph',
    price: 899,
    description: 'A sophisticated chronograph watch featuring a stainless steel case, sapphire crystal, and water resistance up to 100 meters.',
    category: 'Luxury',
    image: 'https://images.unsplash.com/photo-1523170335258-f5ed11844a49?auto=format&fit=crop&q=80&w=800',
    features: [
      'Precision quartz chronograph movement with a 1/10-second subdial',
      'High-grade 316L stainless steel case and link bracelet',
      'Scratch-resistant sapphire crystal with an anti-reflective coating',
      'Water-resistant to 100 m (10 ATM) and suitable for swimming',
      'Luminous hour markers and hands for high visibility'
    ],
    movement: 'High-Precision Quartz Chronograph',
    waterResistance: '100m (10 ATM)',
    glassType: 'Scratch-Resistant Sapphire Crystal',
    strapMaterial: '316L Stainless Steel',
    featured: true,
  },
  {
    id: '3',
    name: 'Prestige Sport X',
    price: 499,
    description: 'Built for active lifestyles with shock resistance and advanced durability.',
    category: 'Sports',
    image: 'https://images.unsplash.com/photo-1542496658-e33a6d0d50f6?auto=format&fit=crop&q=80&w=800',
    features: [
      'Ultra-durable, carbon-reinforced composite case',
      'Shock-absorbing housing that protects the movement',
      'Textured, hypoallergenic vulcanized-rubber sports strap',
      'Unidirectional rotating ceramic timing bezel',
      'Water-resistant to 200 m (20 ATM) and certified for scuba diving'
    ],
    movement: 'Impact-Shielded Heavy Duty Quartz',
    waterResistance: '200m (20 ATM)',
    glassType: 'Hardened Mineral Crystal',
    strapMaterial: 'Vulcanized High-Durability Rubber',
    featured: true,
  },
  {
    id: '4',
    name: 'Prestige Smart Pro',
    price: 349,
    description: 'Modern smartwatch with fitness tracking, notifications, and long battery life.',
    category: 'Smart',
    image: 'https://images.unsplash.com/photo-1510017803434-a899398421b3?auto=format&fit=crop&q=80&w=800',
    features: [
      '1.4-inch, high-resolution always-on AMOLED touchscreen with a bezel-less design',
      'Continuous heart-rate, blood-oxygen (SpO2), and sleep tracking',
      'Bluetooth pairing with iOS and Android devices for notifications and music controls',
      'Advanced multisport GPS tracking and step counting',
      'Up to 14 days of typical use on a single charge'
    ],
    movement: 'Prestige WearOS Electronic Chipset',
    waterResistance: '30m (3 ATM) - Splash Resistant',
    glassType: 'Gorilla Ceramic Glass',
    strapMaterial: 'Soft-touch, durable silicone strap (matte black)',
    featured: false,
  },
  {
    id: '5',
    name: 'Prestige Classic Heritage',
    price: 699,
    description: 'Inspired by traditional watchmaking with timeless aesthetics and reliable performance.',
    category: 'Classic',
    image: 'https://images.unsplash.com/photo-1434056886845-dac89ffe9b56?auto=format&fit=crop&q=80&w=800',
    features: [
      'Ultra-thin 38 mm polished stainless steel vintage case',
      'Minimalist cream eggshell dial with gold leaf-shaped indices',
      'Custom Swiss-caliber, hand-wound mechanical movement',
      'Supple, textured Italian nubuck leather strap',
      'Water-resistant to 30 m (3 ATM)'
    ],
    movement: 'Swiss Mechanical Hand-Wound',
    waterResistance: '30m (3 ATM)',
    glassType: 'Double-domed acrylic crystal for a vintage look',
    strapMaterial: 'Supple Italian Nubuck Flat Leather (Black)',
    featured: false,
  },
  {
    id: '6',
    name: 'Prestige Meridian Dress Watch',
    price: 749,
    description: 'A refined dress watch with a polished case, clean dial, and comfortable leather strap for formal occasions.',
    category: 'Luxury',
    image: 'https://images.unsplash.com/photo-1524805444758-089113d48a6d?auto=format&fit=crop&q=80&w=800',
    features: [
      'Polished stainless steel case with a slim profile',
      'Minimal dial with clear applied hour markers',
      'Reliable precision quartz movement',
      'Comfortable leather strap with a secure buckle',
      'Water resistant to 50m (5 ATM)'
    ],
    movement: 'Precision Quartz',
    waterResistance: '50m (5 ATM)',
    glassType: 'Scratch-Resistant Mineral Crystal',
    strapMaterial: 'Leather',
    featured: true,
  },
  {
    id: '7',
    name: 'Prestige Navigator Automatic',
    price: 1_099,
    description: 'An automatic everyday timepiece pairing a legible dial with a versatile stainless steel bracelet.',
    category: 'Luxury',
    image: 'https://images.unsplash.com/photo-1490367532201-b9bc1dc483f6?auto=format&fit=crop&q=80&w=800',
    features: [
      'Self-winding automatic movement',
      'Stainless steel case and matching bracelet',
      'High-contrast dial for at-a-glance readability',
      'Exhibition-style mechanical design details',
      'Water resistant to 100m (10 ATM)'
    ],
    movement: 'Automatic Mechanical',
    waterResistance: '100m (10 ATM)',
    glassType: 'Scratch-Resistant Mineral Crystal',
    strapMaterial: 'Stainless Steel',
    featured: true,
  },
  {
    id: '8',
    name: 'Prestige Modern Minimal',
    price: 429,
    description: 'A versatile minimalist watch with a streamlined case and understated dial for everyday styling.',
    category: 'Classic',
    image: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&q=80&w=800',
    features: [
      'Clean, easy-to-read minimalist dial',
      'Lightweight stainless steel case',
      'Accurate quartz movement',
      'Adjustable strap for a comfortable fit',
      'Water resistant to 30m (3 ATM)'
    ],
    movement: 'Quartz',
    waterResistance: '30m (3 ATM)',
    glassType: 'Mineral Crystal',
    strapMaterial: 'Stainless Steel',
    featured: false,
  },
  {
    id: '9',
    name: 'Prestige Active Chrono',
    price: 579,
    description: 'A sporty chronograph with a bold face and durable construction for busy days and weekend adventures.',
    category: 'Sports',
    image: 'https://images.unsplash.com/photo-1524592094714-0f0654e20314?auto=format&fit=crop&q=80&w=800',
    features: [
      'Chronograph subdials for elapsed-time tracking',
      'Durable stainless steel case',
      'Textured dial with high-contrast markers',
      'Comfortable sport-ready strap',
      'Water resistant to 100m (10 ATM)'
    ],
    movement: 'Quartz Chronograph',
    waterResistance: '100m (10 ATM)',
    glassType: 'Scratch-Resistant Mineral Crystal',
    strapMaterial: 'Textured Rubber',
    featured: false,
  },
  {
    id: '10',
    name: 'Prestige Precision Stop Watch',
    price: 249,
    description: 'A dependable sports stop watch with clear elapsed-time tracking for training, competition, and everyday timing.',
    category: 'Sports',
    image: 'https://images.pexels.com/photos/5563404/pexels-photo-5563404.jpeg?auto=compress&cs=tinysrgb&w=800',
    features: [
      'Dedicated start, stop, and reset controls',
      'Precision quartz timing with elapsed-time tracking',
      'High-contrast dial for quick, easy reading',
      'Durable stainless steel case and comfortable sport strap',
      'Water resistant to 50m (5 ATM)'
    ],
    movement: 'Precision Quartz Stopwatch',
    waterResistance: '50m (5 ATM)',
    glassType: 'Scratch-Resistant Mineral Crystal',
    strapMaterial: 'Textured Rubber',
    featured: false,
  }
];

export const BLOG_POSTS: BlogPost[] = [
  {
    id: 'b1',
    slug: 'history-of-luxury-watches',
    title: 'What Is the History of Luxury Watches?',
    summary: 'Luxury watches evolved from 16th-century portable clocks into wristwatches, shaped by mechanical innovation and skilled craftsmanship. Their history spans classic gold dress watches, automatic movements, and modern designs.',
    content: [
      'The history of horology stretches back to 16th-century Europe, where portable spring-driven clocks emerged in Germany and Italy. These bulky, ornamental timepieces were initially worn around the neck. In the early 20th century, the practical needs of wartime helped popularize wristwatches, transforming them from decorative jewelry into reliable personal tools.',
      'By the middle of the 20th century, Swiss watchmakers had refined mechanical calibers, turning watches into symbols of status, prestige, and personal taste. Watchmakers introduced water-resistant cases, automatic winding rotors, robust dive bezels, and complications such as dual time zones.',
      'Today, a mechanical luxury watch is valued not only for its function but also as an example of mechanical artistry. The appeal of a classic gold dress watch for men or a minimalist luxury wristwatch worn with a white shirt shows how the history of vintage gold watches continues to influence modern style.'
    ],
    publishedDate: 'January 15, 2026',
    image: 'https://images.unsplash.com/photo-1490367532201-b9bc1dc483f6?auto=format&fit=crop&q=80&w=800',
    imageAlt: 'Man adjusting a classic gold dress watch with a white dial and dark leather strap on a white shirt cuff',
    keywords: [
      'classic gold dress watch for men',
      'minimalist luxury wristwatch with white shirt',
      "timeless men's dress watch style",
      'vintage gold watch history'
    ],
    author: 'Eleanor Sterling',
    readTime: '5 min read'
  },
  {
    id: 'b3',
    slug: 'automatic-vs-quartz-watches-under-1000',
    title: 'Automatic vs. Quartz: The Best Automatic Watches Under $1,000',
    summary: 'Compare automatic and quartz watches, and explore blue-dial stainless steel models and some of the best automatic dive watches under $1,000 for everyday wear.',
    content: [
      'The main difference between automatic and quartz watches is how they are powered. A quartz watch uses a battery to send an electric current through a tiny quartz crystal, making it vibrate 32,768 times per second. This allows for accurate timekeeping—typically within about 15 seconds per month—with minimal maintenance.',
      'Automatic watches are powered by the wearer’s movement. As you move your arm, a weighted rotor inside the watch spins and winds the mainspring. As the mainspring unwinds, it drives a train of gears and escapements, making the seconds hand sweep rather than tick once per second.',
      'Quartz watches generally offer greater accuracy and affordability, while automatic watches appeal to people who appreciate mechanical craftsmanship. A close-up of a men’s steel chronograph watch reveals details such as a brushed bracelet, luminous dial, and diver-ready bezel. These features can make a stainless steel mechanical watch a versatile choice under $1,000.'
    ],
    publishedDate: 'March 5, 2026',
    image: 'https://images.unsplash.com/photo-1523170335258-f5ed11844a49?auto=format&fit=crop&q=80&w=800',
    imageAlt: 'Close-up of a stainless steel automatic chronograph dive watch featuring a deep blue dial, black bezel, and steel bracelet',
    keywords: [
      'blue dial stainless steel automatic watch',
      'best automatic dive watches under 1000',
      "men's steel chronograph watch close up",
      'everyday stainless steel mechanical watch'
    ],
    author: 'Marcus Vance',
    readTime: '6 min read'
  },
  {
    id: 'b4',
    slug: 'how-to-maintain-mechanical-watches',
    title: 'How to Maintain Mechanical Watches and Automatic Timepieces',
    summary: 'Discover professional watchmaking secrets on how to maintain mechanical watch gears and cases at home for peak lifetime accuracy.',
    content: [
      'A fine watch can last for generations when it is handled with care. To keep a mechanical watch in good condition, follow a few basic rules. Clean it periodically with a soft, dry microfiber cloth to remove smudges from the crystal and case. Dirt trapped between bracelet links can act as an abrasive and wear them down.',
      'Keep your watch away from strong magnetic fields. Speakers, laptops, and refrigerators can magnetize its hairspring, causing the watch to run too fast or too slowly. If this happens, a watchmaker can demagnetize it.',
      'Finally, check the water-resistance seals and make sure the crown is pushed in or screwed down before exposing the watch to water. Plan to have the watch serviced every three to five years. During a service, a watchmaker can clean, lubricate, and reseal the internal components to help extend the movement’s life.'
    ],
    publishedDate: 'April 20, 2026',
    image: 'https://images.unsplash.com/photo-1434056886845-dac89ffe9b56?auto=format&fit=crop&q=80&w=800',
    imageAlt: 'Classic wristwatch showing its dial and polished watch case',
    author: 'Silvia Cruz',
    readTime: '4 min read'
  },
  {
    id: 'b5',
    slug: 'trending-watch-styles-2026',
    title: 'Trending Watch Styles and Designs for 2026',
    summary: 'Explore the latest trending watch styles shaping the industry, from integrated luxury bracelets to sustainable materials.',
    content: [
      'Watch design trends in 2026 favor thoughtfully smaller sizes and structural innovation. Oversized cases are becoming less prominent, while integrated-bracelet sports watches measuring 37 mm to 39 mm are gaining attention for their versatile style and comfortable fit.',
      'Color trends are shifting, too. Forest green, deep navy, and textured terracotta dials are appearing alongside classic black and silver. Collectors are showing growing interest in guilloché and enamel dials, whose intricate designs reveal their detail in the light.',
      'Sustainability is also influencing manufacturing choices. From straps made with recycled ocean-bound plastics or vegan grape leather to cases made from recycled stainless steel, premium watchmaking is showing that elegance can go hand in hand with environmental responsibility.'
    ],
    publishedDate: 'May 12, 2026',
    image: 'https://images.unsplash.com/photo-1542496658-e33a6d0d50f6?auto=format&fit=crop&q=80&w=800',
    imageAlt: 'Contemporary wristwatch with a prominent dial and modern styling',
    author: 'Adrian Thorne',
    readTime: '5 min read'
  }
];
