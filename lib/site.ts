import gallery from './gallery.json';

export const site = {
  name: 'Excel Constructions',
  fullName: 'Excel Constructions & Interior Designers',
  displayName: 'EXCEL CONSTRUCTIONS',
  website: 'www.excelconstruction.in',
  websiteUrl: 'https://excelconstruction.in/',
  tagline: 'Building Dream Homes Since 1976',
  description:
    'Excel Constructions & Interior Designers is a Pune-based turnkey construction, renovation and interior design firm. A sister concern of Anant Promoters Builders & Contractors, established in 1976.',
  phoneLabel: '+91 80879 92308',
  phoneHref: 'tel:+918087992308',
  whatsapp: 'https://wa.me/918087992308',
  email: 'excelconstructionspune@gmail.com',
  emailHref: 'mailto:excelconstructionspune@gmail.com',
  address: '1995, Madiwale Colony, Sadashiv Peth, Near Acharya Atre Sabhagruh, Pune 411030',
  addressLines: ['1995, Madiwale Colony, Sadashiv Peth,', 'Near Acharya Atre Sabhagruh, Pune - 411 030'],
  mapLink: 'https://www.google.com/maps/search/?api=1&query=1995+Madiwale+Colony+Sadashiv+Peth+Pune+411030',
  mapEmbed:
    'https://maps.google.com/maps?q=1995%2C+Madiwale+Colony%2C+Sadashiv+Peth%2C+Pune+411030&output=embed',
  instagram: 'https://www.instagram.com/exceldesigners_official/',
  youtube: 'https://www.youtube.com/channel/UC6vAd2ND23jU24lR1Q6RDFg',
} as const;

export const nav = [
  { label: 'Home', href: '/' },
  { label: 'About Us', href: '/about-us' },
  { label: 'Services', href: '/services' },
  { label: 'Portfolio', href: '/portfolio' },
  { label: 'Contact Us', href: '/contact-us' },
] as const;

export type IconName =
  | 'users' | 'image' | 'tools' | 'thumb' | 'target' | 'pen' | 'clipboard'
  | 'clock' | 'check' | 'bulb' | 'award' | 'shield' | 'home' | 'building'
  | 'grid' | 'lotus' | 'layers' | 'wrench' | 'calendar';

export const features: { icon: IconName; title: string; subtitle: string }[] = [
  { icon: 'users', title: 'Since 1976', subtitle: 'A legacy of four decades in Pune' },
  { icon: 'image', title: '500+ Interiors', subtitle: '500+ homes and offices in Pune' },
  { icon: 'tools', title: 'Turnkey Execution', subtitle: 'Design to handover, one team' },
  { icon: 'thumb', title: 'Satisfied Customers', subtitle: 'Rated 5 stars on Google' },
];

export const whyChoose = [
  {
    icon: 'shield' as IconName,
    title: 'Responsibility',
    text: 'Every project we take on is our own. We stay with you from the first meeting to the final handover, and we address any concern at once.',
  },
  {
    icon: 'bulb' as IconName,
    title: 'Creativity & Integrity',
    text: 'We bring fresh, contemporary ideas to every space. Our reputation for honesty and sincerity was built over decades, and we never compromise it.',
  },
  {
    icon: 'award' as IconName,
    title: 'Quality',
    text: 'We set new standards for quality at every step, from the materials we use and the people we hire to the processes we follow on site.',
  },
];

export type Service = {
  slug: string;
  title: string;
  short: string;
  text: string[];
  image: string;
  icon: IconName;
  home?: string;
};

export const services: Service[] = [
  {
    slug: 'turn-key-constructions-and-interior-designing',
    title: 'Turn Key Constructions and Interior Designing',
    short: 'Turn Key Constructions & Interior Designing',
    icon: 'building',
    image: '/images/service-turnkey.webp',
    home: 'Turn Key Constructions & Interior Designing',
    text: [
      'Whether it is the construction of a new building or a complete interior design project, we offer complete solutions in both cases from conceptualisation to finish. For new premises we handle government liaisoning, architectural services, conversion of agricultural land to non-agricultural land, permissions for plan sanction and the completion certificate, up to handing over the keys.',
      'On interior projects we work on a turnkey basis: the entire scope of work, including material, labour, design and execution, is handled by us. This is especially helpful when the client cannot look into the daily progress, or lives outside India. Progress is shared through video calls and digital photographs of the site.',
    ],
  },
  {
    slug: 'bungalow-flat-renovations',
    title: 'Bungalow Flat Renovations',
    short: 'Bungalow Flat Renovations',
    icon: 'home',
    image: '/images/service-bungalow.webp',
    home: 'Bungalow Flat Renovations',
    text: [
      'It is always a good idea to add value to your old house by renovating it. Homes deteriorate with time and need maintenance and a makeover.',
      'We give a contemporary look to your old house with expert suggestions. We help you with space planning, kitchen layout planning, new lighting arrangements, ventilation planning, theme suggestions and a complete solution for remodelling your house.',
    ],
  },
  {
    slug: 'civil-works',
    title: 'Civil Works',
    short: 'Civil Works',
    icon: 'wrench',
    image: '/images/service-civil.webp',
    home: 'Civil Works',
    text: [
      'We provide floor extension, structural strengthening, reconstruction of WC and bathrooms, all types of masonry work, breaking and making new walls as per requirement, tiling, painting, sliding aluminium and PVC windows, plastering, kitchen renovation, waterproofing, electrification, compound walls, fabrication and structural breaking services.',
    ],
  },
  {
    slug: 'furniture-works',
    title: 'Furniture Works',
    short: 'Furniture Works',
    icon: 'layers',
    image: '/images/service-furniture.webp',
    home: 'Furniture Works',
    text: [
      'With contemporary designs we provide perfectly crafted furniture planned according to your house layout.',
      'Every piece is made with excellent design and quality material, matched to your purpose, choice and needs.',
    ],
  },
  {
    slug: 'false-ceiling',
    title: 'False Ceiling',
    short: 'False Ceiling',
    icon: 'grid',
    image: '/images/service-false-ceiling.webp',
    text: [
      'POP false ceilings have many advantages when decorating a home. They reduce the height of the ceiling, which helps cut electricity bills through reduced use of air conditioners, give indirect lighting and a cosy ambience, and hide wires and pipes underneath.',
      'A false ceiling plays a vital role in giving an aesthetic look to your home. We design ceilings according to your lighting needs and taste.',
    ],
  },
  {
    slug: 'modular-kitchen-trolleys',
    title: 'Modular Kitchen Trolleys',
    short: 'Modular Kitchen Trolleys',
    icon: 'tools',
    image: '/images/service-modular-kitchen.webp',
    text: [
      'Kitchen trolleys have increased the usable area of our recent homes by their compact nature and better accessibility. Today kitchens are smaller than before and the remaining area goes to larger living rooms, all thanks to kitchen trolleys.',
      'We provide international-standard modular kitchen trolleys, manufactured and installed according to the requirements of our clients, with excellent quality.',
    ],
  },
  {
    slug: 'vastu-shastra',
    title: 'Vastu Shastra',
    short: 'Vastu Shastra',
    icon: 'lotus',
    image: '/images/service-vastu.webp',
    home: 'Vastu Shastra',
    text: [
      'We provide authentic, professional Vastu and Geo-Pathy consultancy for homes, corporate houses and offices, with minimum breaking.',
      'We take pride in the good and long-standing relationships we have built with our clients through timely completion of every project.',
    ],
  },
  {
    slug: 'kitchen-trolley-tandem-drawers',
    title: 'Kitchen Trolley / Tandem Drawers',
    short: 'Kitchen Trolley / Tandem Drawers',
    icon: 'grid',
    image: '/images/service-tandem.webp',
    text: [
      'Tandem drawers support items weighing up to 35 to 60 kg, which makes them suitable for storing heavy utensils. They are sturdy and durable, and their hinges and channels have a long life.',
      'They accumulate less dust, are stable and open and close noiselessly with a soft-close mechanism. Their simple, sophisticated look suits a minimalist kitchen, they protect items better than wire baskets and they are easier to clean.',
    ],
  },
];

export const homeServices = services.filter((s) => s.home).slice(0, 5);

export const workSteps: { icon: IconName; title: string; text: string }[] = [
  {
    icon: 'users',
    title: 'Meeting',
    text: 'The process begins with a discussion of your requirements, needs, tastes and budget. We understand how the space will be used before we plan anything.',
  },
  {
    icon: 'target',
    title: 'Planning',
    text: 'We study the existing structure and plan the space without disturbing it. You get a clear layout, a timeframe and a cost estimate for the project.',
  },
  {
    icon: 'pen',
    title: 'Designing',
    text: 'We give the space a contemporary look that makes the most of every square foot. Client participation is encouraged in every phase, with iterations until you approve.',
  },
  {
    icon: 'clipboard',
    title: 'Material Selection',
    text: 'We help you choose durable, high-quality materials and finishes. Our recommendations always keep your budget and the latest products in the market in mind.',
  },
  {
    icon: 'clock',
    title: 'Site Execution',
    text: 'Our experienced team of designers and civil engineers starts work on site. Every project receives personal attention and progress is shared with you regularly.',
  },
  {
    icon: 'check',
    title: 'Delivery',
    text: 'We finish the site work and hand over a home that is ready to move into. The result is a wow effect for your guests and peace of mind for you.',
  },
];

export type Testimonial = { title: string; text: string; name: string };

export const testimonials: Testimonial[] = [
  {
    title: 'unique, spacious and elegant',
    name: 'Yogesh Mane',
    text: 'We wanted our dream home to be unique, spacious, and elegant. And we think Jay sir and team has captured that accurately.',
  },
  {
    title: 'designed to last',
    name: 'Ankit Kachhwaha',
    text: 'Jay is one of the best interior designers we have come across. The best thing about Jay and his team is that they design keeping in mind that it should last long, instead of suggesting quick-fix designs and materials. His designs look good and they are reliable. He also keeps the touch of your personal choices, so you always feel that it is your house designed by you.',
  },
  {
    title: 'smooth and stress-free',
    name: 'Omkar Kokane',
    text: 'Right from the start, Jay understood our requirements and budget and shared a quotation accordingly. He shared multiple design options for everything, visited the flat at regular intervals and made sure quality work was delivered. His entire team put in their best efforts and finished the project before the expected date.',
  },
  {
    title: 'loved the work',
    name: 'Lakshmidurgaprasad Pilli',
    text: 'I absolutely loved the work. Jay is very professional and made the entire experience amazing. The best part is that Jay clearly understood our requirements and budget, and provided the best possible home. A big thanks to Jay and his team for making our dream house.',
  },
  {
    title: 'timely and within budget',
    name: 'Dheeraj Gandhale',
    text: 'Jay listened to our requirements patiently and, with his expertise, produced designs that are elegant and timeless. He helped us choose the right material and vendor every time. Their execution was timely and the budget was always in line with the estimate shared earlier.',
  },
  {
    title: 'patient and budget-friendly',
    name: 'Jyoti Chavan',
    text: 'Our budget was small and every other designer quoted almost double. When we met Jay sir we got positive vibes and the estimate was close to our budget. The work moved smoothly and we hardly had to visit the site. We made many changes, but sir handled everything patiently.',
  },
  {
    title: 'excellent quality',
    name: 'Ramdas Wadkar',
    text: 'Overall experience and quality has been excellent.',
  },
  {
    title: 'exceptional service',
    name: 'Chandrashekhar Sabban',
    text: 'Jay sir, you and your team, thank you very much for your exceptional service for my house interior work.',
  },
  {
    title: 'great creativity',
    name: 'Amit Patil',
    text: 'We are impressed with the creativity with which the team designs and delivers the work. Their service is simply incomparable. Jay provided us different choices of design and vendors with his expert ideas. We really recommend Excel Constructions for home interior design.',
  },
  {
    title: 'dream home made real',
    name: 'Unmesh Kadam',
    text: 'Jay is a calm, professional and knowledgeable person who listens to your requirements carefully and gives expert suggestions. The team made the journey of turning my flat into a sweet home very smooth. Trust, transparency and timelines were all full marks.',
  },
];

export type GalleryItem = { src: string; category: string; alt: string; sourceUrl?: string | null };

export const galleryItems = gallery as GalleryItem[];

export const galleryCategories = [
  { key: 'living', label: 'Living Room' },
  { key: 'bedroom', label: 'Bedroom' },
  { key: 'kitchen', label: 'Kitchen & Dining' },
  { key: 'furniture', label: 'Furniture & Wardrobes' },
  { key: 'renovation', label: 'Renovation' },
] as const;
