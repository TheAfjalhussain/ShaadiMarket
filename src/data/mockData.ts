export interface Review {
  id: string;
  userName: string;
  rating: number;
  date: string;
  comment: string;
}

export interface ServicePackage {
  name: string;
  price: string;
  features: string[];
}

export interface Vendor {
  id: string;
  name: string;
  category: string;
  district: 'Gaya' | 'Nawada' | 'Both';
  rating: number;
  reviewsCount: number;
  experience: string;
  serviceArea: string;
  verified: boolean;
  image: string;
  description: string;
  startingPrice: string;
  gallery: string[];
  packages: ServicePackage[];
  reviews: Review[];
  whatsapp: string;
  phone: string;
}

export interface Product {
  id: string;
  title: string;
  price: number;
  category: string;
  rating: number;
  reviewsCount: number;
  image: string;
  gallery: string[];
  description: string;
  stock: number;
  deliveryInfo: string;
  variants?: string[];
  weddingType?: 'Hindu' | 'Muslim' | 'General';
}

export interface Collection {
  id: string;
  title: string;
  description: string;
  image: string;
  startingPrice: string;
  category: 'Hindu' | 'Muslim' | 'General' | 'Hampers' | 'Return Gifts';
  products: string[]; // List of product IDs in this collection
}

export interface ServiceCategory {
  id: string;
  name: string;
  image: string;
  description: string;
  count: number;
}

export interface Testimonial {
  id: string;
  coupleName: string;
  location: string;
  image: string;
  quote: string;
  serviceType: string;
}

export interface RealWeddingInspiration {
  id: string;
  title: string;
  location: string;
  image: string;
  vendorsUsed: string[];
  description: string;
}

export interface Enquiry {
  id: string;
  type: 'Vendor' | 'Product' | 'General';
  targetName: string; // Vendor name or Product name
  userName: string;
  phone: string;
  email: string;
  weddingDate: string;
  venue: string;
  district: string;
  serviceType?: string;
  packageSelection?: string;
  message: string;
  status: 'Pending' | 'Contacted' | 'Closed';
  date: string;
}

export interface Order {
  id: string;
  items: {
    productId: string;
    productTitle: string;
    price: number;
    quantity: number;
    variant?: string;
    image: string;
  }[];
  customerName: string;
  phone: string;
  email: string;
  address: string;
  district: string;
  subtotal: number;
  paymentMethod: string;
  status: 'Pending' | 'Confirmed' | 'Shipped' | 'Delivered';
  date: string;
}

// Initial Mock Data
export const CATEGORIES: string[] = [
  'Venues',
  'Photographers',
  'Makeup Artists',
  'Decorators',
  'Caterers',
  'Mehendi Artists',
  'DJs',
  'Planners'
];

export const DISTRICTS: string[] = ['Gaya', 'Nawada'];

export const SERVICES: ServiceCategory[] = [
  {
    id: 'venues',
    name: 'Venues',
    image: 'https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&q=80&w=600',
    description: 'Elite marriage halls, resorts, and luxury gardens in Gaya & Nawada.',
    count: 12
  },
  {
    id: 'photographers',
    name: 'Photographers',
    image: 'https://images.unsplash.com/photo-1607190074257-dd4b7af0309f?auto=format&fit=crop&q=80&w=600',
    description: 'Premium candid, traditional, and pre-wedding cinematic shoots.',
    count: 18
  },
  {
    id: 'makeup-artists',
    name: 'Makeup Artists',
    image: 'https://images.unsplash.com/photo-1595777457583-95e059d581b8?auto=format&fit=crop&q=80&w=600',
    description: 'Bridal makeovers, mehndi lookups, and premium party makeup styling.',
    count: 15
  },
  {
    id: 'decorators',
    name: 'Decorators',
    image: 'https://images.unsplash.com/photo-1511285560929-80b456fea0bc?auto=format&fit=crop&q=80&w=600',
    description: 'Grand floral themes, palace decors, and lighting setups.',
    count: 9
  },
  {
    id: 'caterers',
    name: 'Caterers',
    image: 'https://images.unsplash.com/photo-1505253716362-afaea1d3d1af?auto=format&fit=crop&q=80&w=600',
    description: 'Sumptuous local Bihari, Awadhi, and multi-cuisine royal buffets.',
    count: 11
  },
  {
    id: 'mehendi-artists',
    name: 'Mehendi Artists',
    image: 'https://images.unsplash.com/photo-1610030469668-93535c17b6b3?auto=format&fit=crop&q=80&w=600',
    description: 'Intricate traditional Rajasthani, Arabic, and custom couple portrait henna.',
    count: 14
  },
  {
    id: 'djs',
    name: 'DJs & Sounds',
    image: 'https://images.unsplash.com/photo-1470225620780-dba8ba36b745?auto=format&fit=crop&q=80&w=600',
    description: 'High-power sound, LED consoles, and top wedding DJs for Bihar beats.',
    count: 8
  },
  {
    id: 'planners',
    name: 'Planners',
    image: 'https://images.unsplash.com/photo-1511795409834-ef04bbd61622?auto=format&fit=crop&q=80&w=600',
    description: 'End-to-end bespoke luxury micro-wedding coordinators.',
    count: 6
  }
];

export const VENDORS: Vendor[] = [
  {
    id: 'v1',
    name: 'Magadh Shahi Marriage Banquet',
    category: 'Venues',
    district: 'Gaya',
    rating: 4.9,
    reviewsCount: 32,
    experience: '8 Years',
    serviceArea: 'Gaya, Bodhgaya & Nawada Outskirts',
    verified: true,
    image: 'https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&q=80&w=800',
    description: 'Discover Bihar’s state-of-the-art marriage castle, offering grand banquet halls, beautifully manicured lawn gardens supporting up to 2,000 guests, and fully air-conditioned helper suites. Perfect for regal weddings.',
    startingPrice: '₹1,50,000',
    gallery: [
      'https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&q=80&w=800',
      'https://images.unsplash.com/photo-1549417229-aa67d3263c09?auto=format&fit=crop&q=80&w=800',
      'https://images.unsplash.com/photo-1511285560929-80b456fea0bc?auto=format&fit=crop&q=80&w=800',
      'https://images.unsplash.com/photo-1469371670807-013ccf25f16a?auto=format&fit=crop&q=80&w=800'
    ],
    packages: [
      {
        name: 'Silver Lawn Package',
        price: '₹1,50,000',
        features: ['Lawn Access (7 PM to 2 AM)', 'Basic Stage Lighting', 'Sangeet Stage Setup', '3 Changing Rooms Included']
      },
      {
        name: 'Royal Palace Suite',
        price: '₹2,50,000',
        features: ['Full Banquet AC Hall & Lawn Access', 'Premium Palace Stage Decoration', 'Bridal Luxury Suite', '10 Guest Lodging Rooms', 'Power Backup Generator Included']
      }
    ],
    reviews: [
      { id: 'r1', userName: 'Avanish Kumar', rating: 5, date: '2026-05-12', comment: 'Absolutely mesmerizing lawn. My cousin’s wedding was conducted with grand decor. Highly cooperative Gaya staff.' },
      { id: 'r2', userName: 'Priyanka Ray', rating: 4.8, date: '2026-04-30', comment: 'Ample parking space and excellent suite setup. It is easily the best banquet hall in the Gaya-Bodhgaya region.' }
    ],
    whatsapp: '917667845540',
    phone: '7667845540'
  },
  {
    id: 'v2',
    name: 'Bihar Cinematic Studio',
    category: 'Photographers',
    district: 'Both',
    rating: 4.8,
    reviewsCount: 45,
    experience: '6 Years',
    serviceArea: 'Gaya & Nawada districts (with active travel crew)',
    verified: true,
    image: 'https://images.unsplash.com/photo-1607190074257-dd4b7af0309f?auto=format&fit=crop&q=80&w=800',
    description: 'Capture the purest emotional snippets of your wedding with Gaya’s finest photojournalists. Capturing gorgeous pre-wedding music videos, traditional Bihari rasams, and grand wedding receptions.',
    startingPrice: '₹45,000',
    gallery: [
      'https://images.unsplash.com/photo-1607190074257-dd4b7af0309f?auto=format&fit=crop&q=80&w=800',
      'https://images.unsplash.com/photo-1583939003579-730e3918a45a?auto=format&fit=crop&q=80&w=800',
      'https://images.unsplash.com/photo-1591604466107-ec97de577aff?auto=format&fit=crop&q=80&w=800',
      'https://images.unsplash.com/photo-1519225495810-7512c696505a?auto=format&fit=crop&q=80&w=800'
    ],
    packages: [
      {
        name: 'Wedding Standard',
        price: '₹45,000',
        features: ['1 Traditional Photographer', '1 Traditional Videographer', 'Edited Digital Album (150+ pics)', '1 Full Wedding Movie Highlight']
      },
      {
        name: 'Royal Premium Coverage',
        price: '₹85,000',
        features: ['2 Candid Photographers', '1 Cinematic Videographer', '4K drone coverage over Gaya/Nawada', 'Luxury Leather Album', 'Pre-Wedding Mini Video Shoot']
      }
    ],
    reviews: [
      { id: 'r3', userName: 'Rahul Singh', rating: 5, date: '2026-05-18', comment: 'The pre-wedding shoot near Kakolat falls in Nawada was breathtaking. Highly recommend this team!' },
      { id: 'r4', userName: 'Neha Keshri', rating: 4.5, date: '2026-03-15', comment: 'Very professional, they captured the detail of every Bihari wedding ritual (Ghurkhadi, Kanyadaanto, Haldi) flawlessly.' }
    ],
    whatsapp: '919876543211',
    phone: '9876543211'
  },
  {
    id: 'v3',
    name: 'Gaurangini Bridal Makeup Artistry',
    category: 'Makeup Artists',
    district: 'Gaya',
    rating: 4.7,
    reviewsCount: 29,
    experience: '5 Years',
    serviceArea: 'Gaya town and surrounding Bodhgaya areas',
    verified: true,
    image: 'https://images.unsplash.com/photo-1595777457583-95e059d581b8?auto=format&fit=crop&q=80&w=800',
    description: 'Specializing in gorgeous airbrush bridal makeup, royal Bengali/Bihari bridal styles, Haldi minimalistic aesthetics, and grand reception touchups using leading high-definition brands (MAC, Kryolan, NARS).',
    startingPrice: '₹15,000',
    gallery: [
      'https://images.unsplash.com/photo-1595777457583-95e059d581b8?auto=format&fit=crop&q=80&w=800',
      'https://images.unsplash.com/photo-1487412720507-e7ab37603c6f?auto=format&fit=crop&q=80&w=800',
      'https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?auto=format&fit=crop&q=80&w=800'
    ],
    packages: [
      {
        name: 'Bridal HD Makeup',
        price: '₹15,000',
        features: ['Full HD Face Makeup', 'Sari/Lahanga draping', 'Hair Styling & Extensions', 'High-quality Eyelashes']
      },
      {
        name: 'Elite Signature Airbrush',
        price: '₹22,000',
        features: ['Premium Airbrush Makeup', 'Nail Art & Draping', 'Assistant for Touchups till reception', 'Secondary look transition for Sangeet']
      }
    ],
    reviews: [
      { id: 'r5', userName: 'Anshika Pathak', rating: 5, date: '2026-02-14', comment: 'The airbrush makeup with heavy Kundan jewellery looked stunningly royal. Received countless compliments.' }
    ],
    whatsapp: '919876543212',
    phone: '9876543212'
  },
  {
    id: 'v4',
    name: 'Janak Dulari Shahi Mandap & Decorators',
    category: 'Decorators',
    district: 'Nawada',
    rating: 4.6,
    reviewsCount: 19,
    experience: '10 Years',
    serviceArea: 'Nawada city limits and adjoining blocks',
    verified: true,
    image: 'https://images.unsplash.com/photo-1511285560929-80b456fea0bc?auto=format&fit=crop&q=80&w=800',
    description: 'Transform your marriage venue with breathtaking sets! Famous for traditional Bihar style marigold arrays, luxurious Shehnai-themed red & gold drapery, and high-tech overhead LED stage panels.',
    startingPrice: '₹60,000',
    gallery: [
      'https://images.unsplash.com/photo-1511285560929-80b456fea0bc?auto=format&fit=crop&q=80&w=800',
      'https://images.unsplash.com/photo-1549417229-aa67d3263c09?auto=format&fit=crop&q=80&w=800',
      'https://images.unsplash.com/photo-1469371670807-013ccf25f16a?auto=format&fit=crop&q=80&w=800'
    ],
    packages: [
      {
        name: 'Elegant Mandap Decor',
        price: '₹60,000',
        features: ['Traditional Round Mandap setup', 'Fresh Rajnigandha & Rose styling', 'Varmala Stage & Two VIP Entry Gates']
      },
      {
        name: 'The Royal Durbar Setup',
        price: '₹1,20,000',
        features: ['Imposing Mughal Gate arches', 'Selfie booths & LED backdrops', 'Full venue ambient lighting', 'Royal chairs for Bride & Groom', 'Flower shower machines']
      }
    ],
    reviews: [
      { id: 'r6', userName: 'Vinayak Sharma', rating: 4, date: '2026-04-10', comment: 'The marigold floral canopy was incredibly fresh. Excellent work by the Nawada team.' }
    ],
    whatsapp: '919876543213',
    phone: '9876543213'
  },
  {
    id: 'v5',
    name: 'Banaras Shahi Bawarchi & Caterers',
    category: 'Caterers',
    district: 'Both',
    rating: 4.9,
    reviewsCount: 56,
    experience: '12 Years',
    serviceArea: 'All zones of Gaya and Nawada (Mobile kitchen setup)',
    verified: true,
    image: 'https://images.unsplash.com/photo-1505253716362-afaea1d3d1af?auto=format&fit=crop&q=80&w=800',
    description: 'Enjoy the majestic taste of Banarast and Magadh royalty combined. Renowned for rich Ghee Litti Chokha stations, royal Halwa assemblies, fragrant Kashmiri Dum Pulao, and classic Awadh Kormas.',
    startingPrice: '₹650',
    gallery: [
      'https://images.unsplash.com/photo-1505253716362-afaea1d3d1af?auto=format&fit=crop&q=80&w=800',
      'https://images.unsplash.com/photo-1587314168485-3236d6710814?auto=format&fit=crop&q=80&w=800'
    ],
    packages: [
      {
        name: 'Standard Bihar Royal Menu',
        price: '₹650',
        features: ['Live Ghee Litti Counter', '3 Main Course Dishes', '2 Indian breads', 'Kesar Jalebi & Gulab Jamun', 'Basic mineral water & soft drinks']
      },
      {
        name: 'Premium Shahi Feast',
        price: '₹950',
        features: ['Welcome Mocktails & Soups', 'Paneer Tikka & Kababs starter', 'Royal Biryani & Butter Naan array', 'Malpua & Rabdi with icecream', 'Trained waiter staff & premium bone-china dinnerware']
      }
    ],
    reviews: [
      { id: 'r7', userName: 'Manoj Baranwal', rating: 5, date: '2026-05-20', comment: 'Litti Chokha station in pure desi Ghee was the absolute showstopper. Highly professional catering team.' }
    ],
    whatsapp: '919876543214',
    phone: '9876543214'
  },
  {
    id: 'v6',
    name: 'Anjali Traditional Mehendi Studio',
    category: 'Mehendi Artists',
    district: 'Nawada',
    rating: 4.9,
    reviewsCount: 22,
    experience: '4 Years',
    serviceArea: 'Nawada, Gaya & adjoining blocks',
    verified: false,
    image: 'https://images.unsplash.com/photo-1610030469668-93535c17b6b3?auto=format&fit=crop&q=80&w=800',
    description: 'We carve memories on your hands. From heavy Marwari bridal patterns, modern Arabic minimalist lines to personalized story-based (portrait of bride & groom) mehendi. Pure herbal organic henna without any chemicals.',
    startingPrice: '₹6,000',
    gallery: [
      'https://images.unsplash.com/photo-1610030469668-93535c17b6b3?auto=format&fit=crop&q=80&w=800'
    ],
    packages: [
      {
        name: 'Traditional Bridal Package',
        price: '₹6,000',
        features: ['Full Elbow arms design', 'Bridal storyline motif', 'Organic self-crushed chemical-free Henna', '4 bridesmaid minimal palm designs']
      },
      {
        name: 'Gold Royal Portrait Package',
        price: '₹12,000',
        features: ['Full Knee/Leg designs', 'Intricate bride-groom profile portraits', 'Family package (Up to 15 members basic designs included)', 'Glitter finish highlighting']
      }
    ],
    reviews: [
      { id: 'r8', userName: 'Shambhavi Rai', rating: 5, date: '2026-04-18', comment: 'The depth of color was outstanding, and the design detail was breathtaking. Definitely recommend them for Nawada weddings.' }
    ],
    whatsapp: '919876543215',
    phone: '9876543215'
  },
  {
    id: 'v7',
    name: 'Magadh Beats Sound & Light DJ',
    category: 'DJs',
    district: 'Gaya',
    rating: 4.5,
    reviewsCount: 15,
    experience: '7 Years',
    serviceArea: 'Gaya & Bodhgaya',
    verified: true,
    image: 'https://images.unsplash.com/photo-1470225620780-dba8ba36b745?auto=format&fit=crop&q=80&w=800',
    description: 'Electrify your sangeet night and barat entry! Offering high-intensity base speakers, smoke machines, dynamic rotating lasers, truss structures, and a playlist loaded with regional energetic dance tracks.',
    startingPrice: '₹22,000',
    gallery: [
      'https://images.unsplash.com/photo-1470225620780-dba8ba36b745?auto=format&fit=crop&q=80&w=800'
    ],
    packages: [
      {
        name: 'Sangeet Party DJ',
        price: '₹22,000',
        features: ['High DB Standard Sound console', 'Basic LED spotlights', 'Professional energetic DJ playing regional Bihar & Bollywood hits', '4 hours non-stop set']
      },
      {
        name: 'Heavy Barat DJ Truss',
        price: '₹40,000',
        features: ['Heavy mobile trolley with double JBL speakers', 'Full overhead Truss lasers & strobe lights', 'Heavy smoke gun effect', 'Coordination with barat march near Gaya']
      }
    ],
    reviews: [
      { id: 'r9', userName: 'Abhishek Kumar', rating: 4.5, date: '2026-05-01', comment: 'The barat was on fire with their traditional regional beats! Sound distortion was non-existent. Sound was extremely clear.' }
    ],
    whatsapp: '919876543216',
    phone: '9876543216'
  },
  {
    id: 'v8',
    name: 'Shaadi Market Elite Planners',
    category: 'Planners',
    district: 'Both',
    rating: 4.9,
    reviewsCount: 26,
    experience: '5 Years',
    serviceArea: 'Gaya, Bodhgaya, Nawada town & Kakolat region',
    verified: true,
    image: 'https://images.unsplash.com/photo-1511795409834-ef04bbd61622?auto=format&fit=crop&q=80&w=800',
    description: 'We construct local Bihar weddings with modern premium aesthetics. Handing the stress of vendor negotiations, booking timelines, guest reception, and execution details so your family stays stress-free.',
    startingPrice: '₹1,00,000',
    gallery: [
      'https://images.unsplash.com/photo-1511795409834-ef04bbd61622?auto=format&fit=crop&q=80&w=800',
      'https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&q=80&w=800',
      'https://images.unsplash.com/photo-1513151233558-d860c5398176?auto=format&fit=crop&q=80&w=800'
    ],
    packages: [
      {
        name: 'Coordination Assistance',
        price: '₹50,000',
        features: ['Coordination for Vendors on actual days', 'Guest welcoming committee lead', 'Event timetable management', 'Support calls (Gaya & Nawada)']
      },
      {
        name: 'The Dream Shahi Wedding (End-to-End)',
        price: '₹1,50,000',
        features: ['Complete bespoke design & layout matching customer theme', 'Discount negotiations with Venues & Caterers', 'Dedicated 4-member on-field executive crew', 'Post-wedding wrapping assistance']
      }
    ],
    reviews: [
      { id: 'r10', userName: 'Dr. Pallavi Sinha', rating: 5, date: '2026-05-30', comment: 'They made our marriage reception at Gaya completely cinematic. Highly coordinated and transparent pricing.' }
    ],
    whatsapp: '919876543217',
    phone: '9876543217'
  }
];

export const PRODUCTS: Product[] = [
  {
    id: 'p1',
    title: 'Nawada Shahi Nikah Kit (Premium Velveteen Box)',
    price: 3200,
    category: 'Nikah Kits',
    rating: 4.8,
    reviewsCount: 19,
    image: 'https://images.unsplash.com/photo-1564507592333-c60657eea523?auto=format&fit=crop&q=80&w=600',
    gallery: [
      'https://images.unsplash.com/photo-1564507592333-c60657eea523?auto=format&fit=crop&q=80&w=600'
    ],
    description: 'This meticulously designed Premium Royal Nikah Kit is packed with a grand velvet-covered Quran organizer, handcrafted brass attar holders, customizable couple signatures pen, premium wooden dry-fruit bowl, and soft embroidered prayer mats.',
    stock: 25,
    deliveryInfo: 'Free home delivery within 48 hours to Gaya & Nawada',
    variants: ['Premium Red', 'Royal Emerald Green', 'Vintage Gold'],
    weddingType: 'Muslim'
  },
  {
    id: 'p2',
    title: 'Gaya Ji Vedic Puja Ceremony Kit',
    price: 4500,
    category: 'Puja Kits',
    rating: 4.9,
    reviewsCount: 34,
    image: 'https://images.unsplash.com/photo-1609137144814-61763a033f24?auto=format&fit=crop&q=80&w=600',
    gallery: [
      'https://images.unsplash.com/photo-1609137144814-61763a033f24?auto=format&fit=crop&q=80&w=600'
    ],
    description: 'A holy and beautifully organized custom wedding puja kit curated by Vedic scholars in Bodhgaya. Includes certified pure camphor, select organic incense sticks, brass puja thali (plate) with intricate carvings, pure red vermilion (sindoor) from Banaras, dynamic oil diyas, and traditional sacred threads.',
    stock: 40,
    deliveryInfo: 'Next-day delivery available in Gaya and Nawada districts',
    variants: ['Standard Brass Thali', 'Elite Gold-Plated Thali'],
    weddingType: 'Hindu'
  },
  {
    id: 'p3',
    title: 'Magadh Special Dry-Fruit Shaadi Gift Hamper',
    price: 1800,
    category: 'Gift Hampers',
    rating: 4.7,
    reviewsCount: 15,
    image: 'https://images.unsplash.com/photo-1587314168485-3236d6710814?auto=format&fit=crop&q=80&w=600',
    gallery: [
      'https://images.unsplash.com/photo-1587314168485-3236d6710814?auto=format&fit=crop&q=80&w=600'
    ],
    description: 'An elegant return gift hamper or engagement presentation box enclosing selected high-quality almonds, organic raisins, cashews, salted pistachios, and delicious traditional sweets, elegantly packed in gold-leaf boxes with custom Gaya calligraphy tags.',
    stock: 120,
    deliveryInfo: 'Dispatched in bulk packs. Customized family tags free for orders above 20 boxes.',
    variants: ['Classic (500g)', 'Royal Jumbopack (1kg)'],
    weddingType: 'General'
  },
  {
    id: 'p4',
    title: 'Royal Brass Shrinath Mandap Essentials Box',
    price: 5400,
    category: 'Ceremony Essentials',
    rating: 4.6,
    reviewsCount: 8,
    image: 'https://images.unsplash.com/photo-1609137144814-61763a033f24?auto=format&fit=crop&q=80&w=600',
    gallery: [
      'https://images.unsplash.com/photo-1609137144814-61763a033f24?auto=format&fit=crop&q=80&w=600'
    ],
    description: 'Premium copper and brass utensils needed for the sacred Bihar Phera rituals. Crafted by traditional micro-artisans in Bihar. Includes absolute pure copper lota, spoon, ghee burner, and holy water vessel.',
    stock: 15,
    deliveryInfo: 'Dispatched securely via premium local transport across Gaya/Nawada.',
    weddingType: 'Hindu'
  },
  {
    id: 'p5',
    title: 'Premium Handcrafted Wedding Invitation Boxes',
    price: 250,
    category: 'Invitation Boxes',
    rating: 4.8,
    reviewsCount: 52,
    image: 'https://images.unsplash.com/photo-1513151233558-d860c5398176?auto=format&fit=crop&q=80&w=600',
    gallery: [
      'https://images.unsplash.com/photo-1513151233558-d860c5398176?auto=format&fit=crop&q=80&w=600'
    ],
    description: 'Gold-foiled wedding invitation boxes with intricate Bihar-style Madhubani patterns and soft royal velvet compartments for cards and sweets. Customized printing included.',
    stock: 500,
    deliveryInfo: 'Minimum order 100 boxes. Sample available for view in Gaya & Nawada.',
    variants: ['Maroon Gold', 'Royal Cream', 'Emerald Velvet'],
    weddingType: 'General'
  },
  {
    id: 'p6',
    title: 'Bihari Khaja & Anarsa Shaadi Return Gift Pouch',
    price: 450,
    category: 'Return Gifts',
    rating: 4.9,
    reviewsCount: 16,
    image: 'https://images.unsplash.com/photo-1505253716362-afaea1d3d1af?auto=format&fit=crop&q=80&w=600',
    gallery: [
      'https://images.unsplash.com/photo-1505253716362-afaea1d3d1af?auto=format&fit=crop&q=80&w=600'
    ],
    description: 'Premium handmade regional Bihar standard sweets (Gaya Silao Khaja and Nawada special Tilkut & sesame Anarsa) in an elegant jute pouch with shiny golden drawstrings.',
    stock: 350,
    deliveryInfo: 'Fresh batch prepared and delivered on your wedding day directly to the venue.',
    weddingType: 'General'
  }
];

export const COLLECTIONS: Collection[] = [
  {
    id: 'c1',
    title: 'Magadh Hindu Wedding Essentials Bundle',
    description: 'A comprehensive curated kit containing high-quality certified Gangajal, traditional Banaras sindoor, authentic Phera brassware, fine cotton shawls, and everything crucial for local Vedic rituals.',
    image: 'https://images.unsplash.com/photo-1511285560929-80b456fea0bc?auto=format&fit=crop&q=80&w=800',
    startingPrice: '₹8,500',
    category: 'Hindu',
    products: ['p2', 'p4']
  },
  {
    id: 'c2',
    title: 'Elaborate Muslim Nikah Ceremony Bundle',
    description: 'A luxurious custom bundle for Muslim marriages featuring premium velvet-bound Quran cabinets, handmade calligraphic signature folders, traditional silver-coated rosewater sprayers, and authentic gold-finish Attar.',
    image: 'https://images.unsplash.com/photo-1564507592333-c60657eea523?auto=format&fit=crop&q=80&w=800',
    startingPrice: '₹9,800',
    category: 'Muslim',
    products: ['p1', 'p5']
  },
  {
    id: 'c3',
    title: 'Bihar Traditional Return Gift Collections',
    description: 'Surprise your wedding guests with sweet memories of Magadh. Curates rich Gaya Silao Khaja boxes, Nawada special Anarsa bags, and custom dry-fruit pouches packed in Madhubani-styled handmade paper bags.',
    image: 'https://images.unsplash.com/photo-1587314168485-3236d6710814?auto=format&fit=crop&q=80&w=800',
    startingPrice: '₹250 / guest',
    category: 'Return Gifts',
    products: ['p3', 'p6']
  }
];

export const TESTIMONIALS: Testimonial[] = [
  {
    id: 't1',
    coupleName: 'Amit & Rashmi Keshri',
    location: 'Gaya to Bodhgaya wedding',
    image: 'https://images.unsplash.com/photo-1607190074257-dd4b7af0309f?auto=format&fit=crop&q=80&w=200',
    quote: 'ShaadiMarket made navigating Gaya vendor options unbelievably simple! From Mithila Royal Banquet to Bihar Cinematic Photographers, everything was finalized under 3 hours instead of running around towns in summer.',
    serviceType: 'Venue + Photographer'
  },
  {
    id: 't2',
    coupleName: 'Farhan & Sana Malik',
    location: 'Nawada Town Wedding',
    image: 'https://images.unsplash.com/photo-1583939003579-730e3918a45a?auto=format&fit=crop&q=80&w=200',
    quote: 'Finding premium Nikah essentials in Nawada used to require traveling to Patna. ShaadiMarket delivered the beautiful Royal Nikah Box straight to our doorstep, and the decorators they verified did a fabulous job.',
    serviceType: 'Nikah Kit + Decorators'
  },
  {
    id: 't3',
    coupleName: 'Rajesh & Kavita Pathak',
    location: 'Gaya Swarajpuri Reception',
    image: 'https://images.unsplash.com/photo-1591604466107-ec97de577aff?auto=format&fit=crop&q=80&w=200',
    quote: 'Extremely professional customer support! When we had issues with finalizing caterer options in Gaya, their WhatsApp advisor connected us with Banaras Shahi Bawarchi Bawari. The Ghee Litti and Malpua were divine!',
    serviceType: 'Catering Coordination'
  }
];

export const REAL_WEDDINGS: RealWeddingInspiration[] = [
  {
    id: 'w1',
    title: 'The Royal Red Marigold Banquets',
    location: 'Gaya',
    image: 'https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&q=80&w=600',
    vendorsUsed: ['Magadh Shahi Marriage Banquet', 'Bihar Cinematic Studio'],
    description: 'A stellar combination of regional red flowers and classic Bihari folk music highlights. The entry gate had heavy grand arches decorated with fresh yellow marigolds that lit up beautifully in the evening.'
  },
  {
    id: 'w2',
    title: 'Serene Sunset Kakolat Falls Pre-wedding',
    location: 'Nawada',
    image: 'https://images.unsplash.com/photo-1607190074257-dd4b7af0309f?auto=format&fit=crop&q=80&w=600',
    vendorsUsed: ['Bihar Cinematic Studio', 'Anjali Traditional Mehendi Studio'],
    description: 'A magical natural pre-wedding shoot with the cascading waterfalls of Nawada as the backdrop. The couple opted for custom portrait mehendi that integrated details of their love story.'
  }
];
