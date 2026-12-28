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
      'Precision Quartz Chronograph movement with 1/10-sec subdial',
      'High-grade 316L Stainless Steel case and link bracelet',
      'Scratch-resistant Sapphire Crystal face with anti-reflective coating',
      'Water resistant to 100m (10 ATM), safe for swimming',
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
      'Ultra-durable carbon-reinforced composite hardware case',
      'Superior shock-absorption housing protects the movement',
      'Textured hypoallergenic vulcanized rubber sport strap',
      'Uni-directional rotating timing ceramic bezel',
      'Water resistant to 200m (20 ATM), certified for scuba diving'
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
      '1.4-inch high-resolution Always-On AMOLED bezel-less touchscreen',
      'Continuous heart rate, Blood Oxygen (SpO2), and sleep tracker sensors',
      'Bluetooth pairing to iOS/Android for smart notifications & music controls',
      'Advanced multi-sport GPS tracking and step metrics',
      'Up to 14 days of typical use on a single charge'
    ],
    movement: 'Prestige WearOS Electronic Chipset',
    waterResistance: '30m (3 ATM) - Splash Resistant',
    glassType: 'Gorilla Ceramic Glass',
    strapMaterial: 'Soft-touch Durable Silicon Strap (Matte Black)',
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
      'Ultra-thin 38mm polished stainless steel vintage case',
      'Minimalist cream-egg shell dial with gold leaf-shaped indices',
      'Custom Swiss Caliper hand-wound mechanical core',
      'Supple textured Italian nubuck leather strap',
      'Water resistant to 30m (3 ATM)'
    ],
    movement: 'Swiss Mechanical Hand-Wound',
    waterResistance: '30m (3 ATM)',
    glassType: 'Double-Domed Acrylic crystal for vintage warmth',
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
      'The journey of horology began in 16th-century Europe, where portable spring-driven clocks emerged in Germany and Italy. Initially, these were bulky ornamental objects worn around the neck. It was not until the early 20th century that the war-time utility paved the way for wristwatches, transitioning watches from precious decorative jewelry items into reliable personal tools.',
      'As time grew closer to the mid-century, Swiss watchmakers perfected mechanical calibers, turning watches into the ultimate badges of status, prestige, and personal taste. Legendary brands introduced waterproofing, automatic self-winding rotors, robust dive bezels, and complications like dual timezones.',
      'In the digital age, a mechanical luxury watch has transcended utility entirely. It is a work of mechanical kinetic art. The timeless appeal of a classic gold dress watch for men and a minimalist luxury wristwatch with white shirt styling shows how subtle dress watches connect vintage gold watch history with modern personal style.'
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
    title: 'Automatic vs Quartz: Best Automatic Watches Under 1000',
    summary: 'Compare automatic and quartz watches and find a blue dial stainless steel automatic watch, including the best automatic dive watches under 1000 for everyday wear.',
    content: [
      'The core difference between Automatic and Quartz watches lies in what breathes life into them. Quartz watches are battery-pulsed. A battery sends electric currents through a minuscule synthetic quartz crystal, causing it to vibrate exactly 32,768 times per second. This results in incredibly accurate timekeeping (typically drifting only +/-15 seconds a month) with minimal maintenance required.',
      'Automatic watches are powered by kinetic gravity. As you move your arm throughout the day, a tiny weighted rotor inside the watch spins, winding the mainspring. Release of that mainspring tension drives a complex train of gears and escapements, causing the seconds hand to sweep continuously instead of stepping chunkily second-by-second.',
      'While Quartz is technically superior in precision and affordability, Automatics are beloved for their soul. They are mini machines working entirely without cords, batteries, or software. A men\'s steel chronograph watch close up reveals the brushed bracelet, luminous dial, and diver-ready bezel that help make an everyday stainless steel mechanical watch an adaptable choice below $1,000.'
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
    title: 'How to Maintain Mechanical Watch & Automatic Timepieces',
    summary: 'Discover professional watchmaking secrets on how to maintain mechanical watch gears and cases at home for peak lifetime accuracy.',
    content: [
      'A fine watch is engineered to last for generations, but only if it is handled with care. To master how to maintain mechanical watch movements, you must follow several baseline rules. First and foremost, clean your watch periodically. Use a soft, dry microfiber cloth to wipe smudged sapphire crystal faces and watch cases. Dirt in metal bracelet links acts as an abrasive, wearing them out prematurely.',
      'Avoid strong magnetic fields. Speakers, laptops, and refrigerators can magnetize the fine hairspring inside mechanical watches, causing them to run excessively fast or slow. If this happens, a simple trip to a watchmaker for demagnetization will solve it.',
      'Finally, pay close attention to water gaskets. Always ensure your winding crown is pushed in or screwed down completely before any liquid exposure. For anyone learning how to maintain mechanical watch calibers, plan a full brand overhaul service every 3 to 5 years, where experts clean, oil, and reseal internal components to maximize longevity.'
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
    title: 'Trending Watch Styles & Designs for 2026',
    summary: 'Explore the latest trending watch styles shaping the industry, from integrated luxury bracelets to sustainable materials.',
    content: [
      'Horological design trends are changing in 2026, leaning towards thoughtful size reductions and structural innovations. Jumbo watch cases are stepping back. Integrated-bracelet sports watches in the 37mm to 39mm range represent some of the most prominent trending watch styles, celebrating unisex appeal and streamlined comfort.',
      'Color scales are also shifting. Forest greens, deep navy blues, and textured terracotta sand dials are replacing simple black and silver dials. Collectors looking to find trending watch styles are showing an appetite for textured guilloché and enamel dials that exhibit genuine artistic complexity under direct light.',
      'Finally, material sustainability is leading manufacturing choices. From straps woven from recycled ocean-bound plastics and vegan grape leather to cases machined from fully recycled stainless steel Alloys, premium watchmaking is proving that high elegance can exist hand-to-hand with planetary responsibility.'
    ],
    publishedDate: 'May 12, 2026',
    image: 'https://images.unsplash.com/photo-1542496658-e33a6d0d50f6?auto=format&fit=crop&q=80&w=800',
    imageAlt: 'Contemporary wristwatch with a prominent dial and modern styling',
    author: 'Adrian Thorne',
    readTime: '5 min read'
  }
];
