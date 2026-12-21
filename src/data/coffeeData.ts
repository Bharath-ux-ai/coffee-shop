export interface SignatureDrink {
  id: string;
  name: string;
  price: string;
  numericPrice: number;
  subtitle: string;
  description: string;
  notes: string[];
  origin: string;
  serve: string;
  temp: 'Hot' | 'Iced' | 'Both';
  supportsMilkOption: boolean;
  image: string;
  alt: string;
}

export type MenuCategory =
  | 'Espresso'
  | 'Signature Coffee'
  | 'Cold Brew'
  | 'Matcha'
  | 'Desserts';

export type TempFilter = 'All' | 'Hot' | 'Iced';

export interface MenuItem {
  id: string;
  name: string;
  category: MenuCategory;
  price: string;
  numericPrice: number;
  description: string;
  tastingNotes: string;
  originOrCraft: string;
  sizeOrTemp: string;
  temp: 'Hot' | 'Iced' | 'Both' | 'Pastry';
  supportsMilkOption: boolean;
  featuredImage: string;
}

export interface BeanToBrewStage {
  number: string;
  slug: string;
  title: string;
  eyebrow: string;
  description: string;
  detail: string;
  metricLabel: string;
  metricValue: string;
  image: string;
  video?: string;
  mobileVideo?: string;
  alt: string;
}

export interface GalleryItem {
  id: string;
  title: string;
  caption: string;
  category: string;
  image: string;
  alt: string;
  spanClass: string;
}

export const HERO_MEDIA = {
  desktopVideo: '/media/hero.mp4',
  mobileVideo: '/media/hero-mobile.mp4',
  poster: '/images/hero-poster.webp',
};

export const SIGNATURE_MEDIA = {
  desktopVideo: '/media/signature-pour.mp4',
  mobileVideo: '/media/signature-pour-mobile.mp4',
  poster: '/images/signature-pour-poster.webp',
};

export const STORY_CONTENT = {
  eyebrow: '02 — Our Philosophy',
  headingTop: 'THE ART OF',
  headingAccent: 'slowing down.',
  lead: 'Every cup begins long before it reaches your table — on volcanic ridges wrapped in morning cloud, inside a quiet cast-iron drum, and in the unhurried steadiness of a barista’s pour.',
  body: 'At NOIRÉ COFFEE, extraction is not speed. It is precision tempered by patience: water calibrated to mineral balance, single-estate harvests roasted in micro-batches, and quiet architectural spaces built to restore attention.',
  metrics: [
    { label: 'Elevation', value: '1,950 – 2,200m' },
    { label: 'Roast Batch', value: '12 kg Small Drum' },
    { label: 'Extraction', value: '29 sec · 9.0 bar' },
  ],
  image: '/images/story-origin.webp',
  alt: 'Artisan barista pouring water from a matte black gooseneck kettle over blooming specialty coffee grounds',
};

export const SIGNATURE_DRINKS: SignatureDrink[] = [
  {
    id: 'velvet-espresso',
    name: 'Velvet Espresso',
    price: '$5.50',
    numericPrice: 5.5,
    subtitle: 'Double Ristretto · Dark Cocoa · Roasted Hazelnut',
    description:
      'Pulled at 93°C through an unpressurized brass basket for an unusually dense, syrupy crema that lingers like dark ganache.',
    notes: ['72% Dark Cacao', 'Toasted Piedmont Hazelnut', 'Molasses Finish'],
    origin: 'Huila, Colombia & Sidama, Ethiopia Blend',
    serve: '45 ml · Smoked Amber Demitasse',
    temp: 'Hot',
    supportsMilkOption: false,
    image: '/images/sig-velvet-espresso.webp',
    alt: 'Velvet Espresso double shot in smoked amber glass with dense mahogany crema',
  },
  {
    id: 'midnight-mocha',
    name: 'Midnight Mocha',
    price: '$7.50',
    numericPrice: 7.5,
    subtitle: 'Single-Origin Ganache · Steamed Silk Milk · Cacao Nib',
    description:
      'Melted 75% Ecuadorian dark chocolate folded beneath double espresso and micro-textured milk, finished with hand-crushed roasted cacao nibs.',
    notes: ['Single-Origin Cacao', 'Black Cherry', 'Velvet Microfoam'],
    origin: 'Antigua, Guatemala · Washed Bourbon',
    serve: '210 ml · Hand-Thrown Stoneware Coupe',
    temp: 'Both',
    supportsMilkOption: true,
    image: '/images/sig-midnight-mocha.webp',
    alt: 'Midnight Mocha in dark ceramic coupe with dark chocolate swirls and cocoa nibs',
  },
  {
    id: 'golden-latte',
    name: 'Golden Latte',
    price: '$7.50',
    numericPrice: 7.5,
    subtitle: 'Wildflower Honey · Kashmiri Saffron Cream · Warm Spice',
    description:
      'Fragrant saffron threads steeped gently in warm milk, layered with delicate wildflower honey, cardamom mist, and bright double espresso.',
    notes: ['Kashmiri Saffron', 'Raw Acacia Honey', 'Green Cardamom'],
    origin: 'Yirgacheffe, Ethiopia · Natural Heirloom',
    serve: '240 ml · Fluted Crystal Glass',
    temp: 'Both',
    supportsMilkOption: true,
    image: '/images/sig-golden-latte.webp',
    alt: 'Golden Latte in fluted crystal glass with saffron cream swirling into espresso',
  },
];

export const MENU_CATEGORIES: MenuCategory[] = [
  'Espresso',
  'Signature Coffee',
  'Cold Brew',
  'Matcha',
  'Desserts',
];

export const CATEGORY_IMAGES: Record<MenuCategory, string> = {
  Espresso: '/images/sig-velvet-espresso.webp',
  'Signature Coffee': '/images/sig-midnight-mocha.webp',
  'Cold Brew': '/images/menu-coldbrew.webp',
  Matcha: '/images/menu-matcha.webp',
  Desserts: '/images/menu-desserts.webp',
};

export const MENU_ITEMS: MenuItem[] = [
  // Espresso
  {
    id: 'esp-velvet',
    name: 'Velvet Espresso',
    category: 'Espresso',
    price: '$5.50',
    numericPrice: 5.5,
    description: 'Dense, syrupy double shot with dark cacao body and toasted hazelnut sweetness.',
    tastingNotes: 'Dark Cacao · Roasted Hazelnut · Brown Sugar',
    originOrCraft: 'Huila & Sidama House Lot · 29s extraction',
    sizeOrTemp: '45 ml · Hot',
    temp: 'Hot',
    supportsMilkOption: false,
    featuredImage: '/images/sig-velvet-espresso.webp',
  },
  {
    id: 'esp-ristretto',
    name: 'Noiré Ristretto',
    category: 'Espresso',
    price: '$5.00',
    numericPrice: 5.0,
    description: 'Restricted first-drop extraction capturing pure aromatic oils and zero bitterness.',
    tastingNotes: 'Blackberry Compote · Molasses · Cedar',
    originOrCraft: 'Tarrazú, Costa Rica · Honey Process',
    sizeOrTemp: '30 ml · Hot',
    temp: 'Hot',
    supportsMilkOption: false,
    featuredImage: '/images/b2b-brewing.webp',
  },
  {
    id: 'esp-cortado',
    name: 'Copper Cortado',
    category: 'Espresso',
    price: '$5.75',
    numericPrice: 5.75,
    description: 'Equal parts double ristretto and velvety whole or oat milk steamed to 58°C.',
    tastingNotes: 'Caramelized Fig · Toasted Almond · Cream',
    originOrCraft: 'House Espresso · 1:1 Ratio',
    sizeOrTemp: '110 ml · Hot',
    temp: 'Hot',
    supportsMilkOption: true,
    featuredImage: '/images/gal-latte-art.webp',
  },
  {
    id: 'esp-macchiato',
    name: 'Espresso Macchiato',
    category: 'Espresso',
    price: '$5.25',
    numericPrice: 5.25,
    description: 'Double espresso crowned with a single spoonful of lustrous warm microfoam.',
    tastingNotes: 'Bittersweet Chocolate · Dried Plum',
    originOrCraft: 'Antigua, Guatemala · Washed',
    sizeOrTemp: '65 ml · Hot',
    temp: 'Hot',
    supportsMilkOption: true,
    featuredImage: '/images/gal-closeup.webp',
  },

  // Signature Coffee
  {
    id: 'sig-mocha',
    name: 'Midnight Mocha',
    category: 'Signature Coffee',
    price: '$7.50',
    numericPrice: 7.5,
    description: 'Single-origin 75% Ecuadorian dark chocolate ganache, double espresso, steamed milk.',
    tastingNotes: 'Single-Origin Cacao · Black Cherry · Velvet Cream',
    originOrCraft: 'Guayas Cacao & Guatemala Bourbon',
    sizeOrTemp: '210 ml · Hot or Iced',
    temp: 'Both',
    supportsMilkOption: true,
    featuredImage: '/images/sig-midnight-mocha.webp',
  },
  {
    id: 'sig-golden',
    name: 'Golden Latte',
    category: 'Signature Coffee',
    price: '$7.50',
    numericPrice: 7.5,
    description: 'Wildflower honey-kissed espresso folded into saffron cream and crushed green cardamom.',
    tastingNotes: 'Saffron Blossom · Acacia Honey · Cardamom',
    originOrCraft: 'Yirgacheffe Natural · Infused Dairy/Oat',
    sizeOrTemp: '240 ml · Hot or Iced',
    temp: 'Both',
    supportsMilkOption: true,
    featuredImage: '/images/sig-golden-latte.webp',
  },
  {
    id: 'sig-pour-over',
    name: 'V60 Gesha Reserve',
    category: 'Signature Coffee',
    price: '$9.50',
    numericPrice: 9.5,
    description: 'Hand-poured single-estate Boquete Gesha brewed at table in custom ceramic carafe.',
    tastingNotes: 'Jasmine Blossom · Bergamot · White Peach',
    originOrCraft: 'Boquete, Panama · 2,050m Washed',
    sizeOrTemp: '260 ml · Hot Filter',
    temp: 'Hot',
    supportsMilkOption: false,
    featuredImage: '/images/story-origin.webp',
  },
  {
    id: 'sig-smoked-flat',
    name: 'Smoked Maple Flat White',
    category: 'Signature Coffee',
    price: '$6.75',
    numericPrice: 6.75,
    description: 'Double ristretto kissed with barrel-aged Vermont maple and silky microfoam.',
    tastingNotes: 'Smoked Maple · Toffee · Warm Oak',
    originOrCraft: 'House Espresso · Silky 160 ml',
    sizeOrTemp: '160 ml · Hot',
    temp: 'Hot',
    supportsMilkOption: true,
    featuredImage: '/images/gal-preparation.webp',
  },

  // Cold Brew
  {
    id: 'cb-nitro',
    name: 'Nitro Noiré',
    category: 'Cold Brew',
    price: '$6.75',
    numericPrice: 6.75,
    description: '18-hour cold extraction infused with pure nitrogen for a cascading Guinness-like head.',
    tastingNotes: 'Velvet Cocoa · Dark Cherry · Silky Foam',
    originOrCraft: 'Colombia & Brazil Slow Steep · 18 hrs',
    sizeOrTemp: '280 ml · Chilled Draft',
    temp: 'Iced',
    supportsMilkOption: false,
    featuredImage: '/images/menu-coldbrew.webp',
  },
  {
    id: 'cb-tonic',
    name: 'Blood Orange Espresso Tonic',
    category: 'Cold Brew',
    price: '$7.25',
    numericPrice: 7.25,
    description: 'Bright Ethiopian cold concentrate over botanical quinine tonic and dehydrated blood orange.',
    tastingNotes: 'Blood Orange · Cinchona Bark · Floral Espresso',
    originOrCraft: 'Gedeb, Ethiopia · Botanical Tonic',
    sizeOrTemp: '300 ml · Over Clear Ice Sphere',
    temp: 'Iced',
    supportsMilkOption: false,
    featuredImage: '/images/menu-coldbrew.webp',
  },
  {
    id: 'cb-cloud',
    name: 'Madagascar Vanilla Cloud',
    category: 'Cold Brew',
    price: '$7.00',
    numericPrice: 7.0,
    description: 'Slow-drip cold brew crowned with salted Madagascar vanilla bean sweet cream.',
    tastingNotes: 'Vanilla Pod · Sea Salt · Dark Caramel',
    originOrCraft: 'Kyoto-Style Slow Drip · 14 hrs',
    sizeOrTemp: '280 ml · Iced',
    temp: 'Iced',
    supportsMilkOption: true,
    featuredImage: '/images/menu-coldbrew.webp',
  },

  // Matcha
  {
    id: 'mat-ceremonial',
    name: 'Uji Ceremonial Matcha',
    category: 'Matcha',
    price: '$7.75',
    numericPrice: 7.75,
    description: 'First-harvest stone-milled Uji tencha whisked to jade froth with a bamboo chasen.',
    tastingNotes: 'Sweet Umami · Pistachio · Nori Breeze',
    originOrCraft: 'Uji, Kyoto Prefecture · First Flush',
    sizeOrTemp: '140 ml · Traditional Warm Whisk',
    temp: 'Hot',
    supportsMilkOption: false,
    featuredImage: '/images/menu-matcha.webp',
  },
  {
    id: 'mat-cloud',
    name: 'Iced Oat Matcha Cloud',
    category: 'Matcha',
    price: '$7.50',
    numericPrice: 7.5,
    description: 'Ceremonial Kyoto matcha suspended over cold-pressed oat milk and soft vanilla cloud.',
    tastingNotes: 'Jade Tea · Toasted Oat · Sweet Cream',
    originOrCraft: 'Uji Cultivar Samidori · Hand Whisked',
    sizeOrTemp: '280 ml · Iced Layered',
    temp: 'Iced',
    supportsMilkOption: true,
    featuredImage: '/images/menu-matcha.webp',
  },
  {
    id: 'mat-yuzu',
    name: 'Yuzu Sparkling Matcha',
    category: 'Matcha',
    price: '$8.25',
    numericPrice: 8.25,
    description: 'Vibrant stone-ground matcha layered over sparkling mineral water and Kochi yuzu zest.',
    tastingNotes: 'Aromatic Yuzu · Crisp Mineral · Matcha',
    originOrCraft: 'Kyoto Matcha & Kochi Yuzu Juice',
    sizeOrTemp: '280 ml · Sparkling Iced',
    temp: 'Iced',
    supportsMilkOption: false,
    featuredImage: '/images/menu-matcha.webp',
  },

  // Desserts
  {
    id: 'des-tart',
    name: 'Valrhona Dark Chocolate Tart',
    category: 'Desserts',
    price: '$9.50',
    numericPrice: 9.5,
    description: '70% Guanaja dark ganache in charcoal cocoa sablé pastry, finished with Maldon sea salt.',
    tastingNotes: 'Dark Ganache · Flaky Salt · Espresso Glaze',
    originOrCraft: 'Patisserie Made Daily · 70% Guanaja',
    sizeOrTemp: 'Individual Tart · Room Temp',
    temp: 'Pastry',
    supportsMilkOption: false,
    featuredImage: '/images/menu-desserts.webp',
  },
  {
    id: 'des-basque',
    name: 'Espresso Burnt Basque Cheesecake',
    category: 'Desserts',
    price: '$9.50',
    numericPrice: 9.5,
    description: 'Caramelized blistered crust opening to a custard-soft espresso-infused vanilla center.',
    tastingNotes: 'Burnt Caramel · Espresso Mascarpone · Vanilla',
    originOrCraft: 'Baked Fresh Every Morning',
    sizeOrTemp: 'Artisan Slice · Chilled Core',
    temp: 'Pastry',
    supportsMilkOption: false,
    featuredImage: '/images/menu-desserts.webp',
  },
  {
    id: 'des-financier',
    name: 'Brown Butter Almond Financier',
    category: 'Desserts',
    price: '$5.50',
    numericPrice: 5.5,
    description: 'Crisp caramelized edges, tender Marcona almond crumb infused with noisette butter.',
    tastingNotes: 'Toasted Almond · Beurre Noisette · Honey',
    originOrCraft: 'Served Warm Alongside Espresso',
    sizeOrTemp: 'Single Pastry · Warm',
    temp: 'Pastry',
    supportsMilkOption: false,
    featuredImage: '/images/menu-desserts.webp',
  },
];

export const BEAN_TO_BREW_STAGES: BeanToBrewStage[] = [
  {
    number: '01',
    slug: 'sourcing',
    title: 'Sourcing',
    eyebrow: 'High-Altitude Origin',
    description:
      'We partner directly with family-run estates perched above 1,850 meters in Ethiopia, Colombia, and Panama — harvesting only ruby-ripe cherries picked by hand at peak sugar density.',
    detail: '100% single-harvest traceability & direct estate premiums above specialty benchmarks.',
    metricLabel: 'Harvest Altitude',
    metricValue: '1,850 – 2,200m ASL',
    image: '/images/b2b-sourcing.webp',
    video: '/media/sourcing.mp4',
    mobileVideo: '/media/sourcing-mobile.mp4',
    alt: 'High-altitude misty coffee plantation with ripe red coffee cherries at dawn',
  },
  {
    number: '02',
    slug: 'roasting',
    title: 'Roasting',
    eyebrow: 'Slow Cast-Iron Drum',
    description:
      'Each micro-lot is profiled inside a restored cast-iron drum roaster, stretching the Maillard caramelization phase so natural cocoa, stone fruit, and floral aromatics bloom without char.',
    detail: 'Roasted every Tuesday in 12 kg lots and rested 10 days for harmonic degassing.',
    metricLabel: 'Peak Roast Curve',
    metricValue: '12 min · 204°C Drop',
    image: '/images/b2b-roasting.webp',
    video: '/media/roasting.mp4',
    mobileVideo: '/media/roasting-mobile.mp4',
    alt: 'Freshly roasted mahogany Arabica coffee beans steaming inside a copper cooling tray',
  },
  {
    number: '03',
    slug: 'brewing',
    title: 'Brewing',
    eyebrow: 'Calculated Extraction',
    description:
      'Burrs aligned to the micron, water mineralized to 75 ppm hardness, and extractions timed to the tenth of a second. Every pull honors the terroir locked inside the bean.',
    detail: 'Precision 9.0 bar pressure profiling with custom copper-lined naked portafilters.',
    metricLabel: 'Extraction Ratio',
    metricValue: '1 : 2.1 · 29 Seconds',
    image: '/images/b2b-brewing.webp',
    video: '/media/brewing.mp4',
    mobileVideo: '/media/brewing-mobile.mp4',
    alt: 'Macro close-up of syrupy espresso extraction flowing from a naked portafilter',
  },
  {
    number: '04',
    slug: 'experience',
    title: 'Experience',
    eyebrow: 'The Quiet Ritual',
    description:
      'Served in hand-thrown dark ceramic and smoked glass beneath warm tungsten shadows. No clamor, no rush — only aroma, warmth, and the quiet pleasure of presence.',
    detail: 'Curated acoustic ambiance, warm stone surfaces, and unhurried table service.',
    metricLabel: 'Serving Vessel',
    metricValue: '62°C Pre-Warmed Cup',
    image: '/images/b2b-experience.webp',
    video: '/media/experience.mp4',
    mobileVideo: '/media/experience-mobile.mp4',
    alt: 'Minimalist luxury café table with fluted ceramic espresso cup under warm ambient lighting',
  },
];

export const CAFE_GALLERY: GalleryItem[] = [
  {
    id: 'gal-1',
    title: 'The Flagship Bar',
    caption: 'Monolithic honed travertine, fluted walnut, and brushed copper accents.',
    category: 'Luxury Café Interior',
    image: '/images/gal-interior.webp',
    alt: 'Luxury minimalist specialty coffee bar interior with warm ambient architectural lighting',
    spanClass: 'md:col-span-7 md:row-span-2 min-h-[320px] md:min-h-[460px]',
  },
  {
    id: 'gal-2',
    title: 'Measured Precision',
    caption: 'Every gram weighed, tamped evenly, and purged before extraction.',
    category: 'Coffee Preparation',
    image: '/images/gal-preparation.webp',
    alt: 'Barista hand tamping espresso coffee grounds in a brass portafilter on walnut counter',
    spanClass: 'md:col-span-5 min-h-[240px]',
  },
  {
    id: 'gal-3',
    title: 'Silk Pour',
    caption: 'Free-poured microfoam rosettes swirling across dense tiger crema.',
    category: 'Barista Craft',
    image: '/images/gal-latte-art.webp',
    alt: 'Overhead shot of barista pouring silky microfoam latte art into a dark espresso cup',
    spanClass: 'md:col-span-5 min-h-[240px]',
  },
  {
    id: 'gal-4',
    title: 'Crema & Roast',
    caption: 'Microscopic golden bubbles suspended atop freshly ground espresso.',
    category: 'Macro Study',
    image: '/images/gal-closeup.webp',
    alt: 'Extreme macro close-up of roasted specialty coffee beans and rich espresso crema',
    spanClass: 'md:col-span-5 min-h-[280px]',
  },
  {
    id: 'gal-5',
    title: 'Dusk Sanctuary',
    caption: 'Warm amber glow settling over quiet corner tables at twilight.',
    category: 'Warm Ambient Lighting',
    image: '/images/gal-ambient.webp',
    alt: 'Warm ambient dusk lighting inside NOIRÉ COFFEE tasting lounge with steaming cups',
    spanClass: 'md:col-span-7 min-h-[280px]',
  },
];

export const VISIT_INFO = {
  eyebrow: '07 — Visit Us',
  headingTop: 'Come as you are.',
  headingAccent: 'Stay a while.',
  addressLines: ['42 Atelier Passage, Mercer Quarter', 'New York, NY 10013 (Placeholder)'],
  hours: [
    { days: 'Monday – Friday', time: '07:00 – 19:00' },
    { days: 'Saturday – Sunday', time: '08:00 – 20:00' },
  ],
  contact: {
    email: 'concierge@noirecoffee.example',
    phone: '+1 (000) 555-0194',
  },
  coordinates: '40.7233° N, 74.0030° W',
};
