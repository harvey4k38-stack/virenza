import { Product, Review } from './types';

export const PRODUCTS: Product[] = [
  {
    id: '1',
    name: 'The Signature Tennis Chain',
    price: 249,
    description: 'Our flagship piece. Hand-set VVS-grade stones in a precision-engineered chrome setting. Designed for daily wear and maximum impact.',
    images: [
      'https://images.unsplash.com/photo-1611085583191-a3b1588d3541?auto=format&fit=crop&q=80&w=800',
      'https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?auto=format&fit=crop&q=80&w=800',
    ],
    category: 'Tennis Chains',
    widths: ['3mm', '4mm', '5mm'],
    lengths: ['18"', '20"', '22"'],
    features: ['Hand-set stones', 'Water resistant', 'Lifetime warranty', 'Premium clasp']
  },
  {
    id: '2',
    name: 'Midnight Chrome Link',
    price: 189,
    description: 'A bold statement piece featuring deep chrome accents. Minimalist design meets high-performance materials.',
    images: [
      'https://images.unsplash.com/photo-1602173574767-37ac01994b2a?auto=format&fit=crop&q=80&w=800',
      'https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?auto=format&fit=crop&q=80&w=800',
    ],
    category: 'Links',
    widths: ['5mm', '6mm'],
    lengths: ['20"', '22"'],
    features: ['Chrome PVD coating', '316L Stainless Steel', 'Scratch resistant']
  },
  {
    id: '3',
    name: 'Chrome Essence Bracelet',
    price: 129,
    description: 'Sleek, refined, and undeniably masculine. The Chrome Essence Bracelet is the perfect companion to our tennis chains.',
    images: [
      'https://images.unsplash.com/photo-1611591437281-460bfbe1220a?auto=format&fit=crop&q=80&w=800',
      'https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?auto=format&fit=crop&q=80&w=800',
    ],
    category: 'Bracelets',
    widths: ['4mm'],
    lengths: ['7"', '8"', '9"'],
    features: ['High-polish finish', 'Secure box clasp', 'Hypoallergenic']
  },
  {
    id: '4',
    name: 'Emerald Cut Tennis Chain',
    price: 299,
    description: 'Sophistication in every facet. The emerald cut stones provide a unique light reflection that stands out in any room.',
    images: [
      'https://images.unsplash.com/photo-1605100804763-247f67b3557e?auto=format&fit=crop&q=80&w=800',
      'https://images.unsplash.com/photo-1573408301185-9146fe634ad0?auto=format&fit=crop&q=80&w=800',
    ],
    category: 'Tennis Chains',
    widths: ['5mm'],
    lengths: ['18"', '20"'],
    features: ['Emerald cut stones', 'Premium chrome setting', 'Elite craftsmanship']
  },
  {
    id: '5',
    name: 'Stealth Matte Chain',
    price: 159,
    description: 'For those who prefer a more understated look. Matte black finish with subtle chrome highlights.',
    images: [
      'https://images.unsplash.com/photo-1535632787350-4e68ef0ac584?auto=format&fit=crop&q=80&w=800',
      'https://images.unsplash.com/photo-1602751584412-700029df7e15?auto=format&fit=crop&q=80&w=800',
    ],
    category: 'Chains',
    widths: ['3mm', '4mm'],
    lengths: ['20"', '22"', '24"'],
    features: ['Matte PVD finish', 'Heavyweight feel', 'Modern aesthetic']
  },
  {
    id: '6',
    name: 'Iced Out Cuban Link',
    price: 349,
    description: 'The ultimate power move. Fully iced out cuban links that catch the light from every angle.',
    images: [
      'https://images.unsplash.com/photo-1598560917505-59a3ad559071?auto=format&fit=crop&q=80&w=800',
      'https://images.unsplash.com/photo-1611085583191-a3b1588d3541?auto=format&fit=crop&q=80&w=800',
    ],
    category: 'Links',
    widths: ['10mm', '12mm'],
    lengths: ['18"', '20"', '22"'],
    features: ['Full stone coverage', 'Reinforced clasp', 'Statement piece']
  }
];

export const REVIEWS: Review[] = [
  {
    id: '1',
    author: 'Marcus J.',
    rating: 5,
    content: 'The quality is insane. I have owned several chains from other brands, but VIRENZA is on another level. The weight and the shine are perfect.',
    date: '2 weeks ago'
  },
  {
    id: '2',
    author: 'David L.',
    rating: 5,
    content: 'Clean design, fast shipping. The 4mm tennis chain is exactly what I was looking for. Subtle but definitely gets noticed.',
    date: '1 month ago'
  },
  {
    id: '3',
    author: 'Alex T.',
    rating: 4,
    content: 'Very happy with the purchase. The clasp feels very secure which was my main concern. Will be buying the matching bracelet soon.',
    date: '3 weeks ago'
  },
  {
    id: '4',
    author: 'Sam R.',
    rating: 5,
    content: 'Built with intent is right. You can feel the craftsmanship. The chrome accents on the link chain are a nice touch.',
    date: '2 months ago'
  }
];
