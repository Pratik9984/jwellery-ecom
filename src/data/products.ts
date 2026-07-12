import { Product } from "@/types";

// Helper for dates to match plain timestamp structures used in seed scripts
const mockTimestamp = {
  seconds: Math.floor(Date.now() / 1000),
  nanoseconds: 0,
};

export const SEED_PRODUCTS: Product[] = [
  // ─── Rings ────────────────────────────────────────────────
  {
    id: "j1",
    name: "Aurum Celestial Solitaire Ring",
    slug: "aurum-celestial-solitaire-ring",
    brand: "Aurum",
    category: "rings",
    description: "A breathtaking solitaire ring featuring a brilliant-cut certified diamond set in a classic six-prong platinum setting. The Celestial is crafted for those once-in-a-lifetime moments — engagements, anniversaries, and milestones that deserve forever brilliance.",
    howToUse: "Avoid contact with harsh chemicals and perfumes. Remove before heavy physical activity. Clean with a soft lint-free cloth and lukewarm soapy water. Store separately in a velvet pouch.",
    images: [
      "https://images.unsplash.com/photo-1605100804763-247f67b3557e?q=80&w=800",
      "https://images.unsplash.com/photo-1603561591411-07134e71a2a9?q=80&w=800"
    ],
    tags: ["bestseller"],
    rating: 4.9,
    reviewCount: 42,
    isActive: true,
    createdAt: mockTimestamp as any,
    nutrition: {
      servingSize: "950 Platinum",
      servingsPerContainer: 18, // represents karat
      protein: "0.50 ct Certified Diamond",
      calories: "Six-Prong Cathedral Setting",
      carbs: "3.8 grams",
      fat: "IGI Certified · Lifetime Exchange"
    },
    variants: [
      {
        sku: "J1-PLT-6",
        flavor: "Platinum / Brilliant Cut",
        size: "Size 6",
        price: 42900,
        mrp: 49900,
        stock: 5
      },
      {
        sku: "J1-PLT-7",
        flavor: "Platinum / Brilliant Cut",
        size: "Size 7",
        price: 42900,
        mrp: 49900,
        stock: 8
      }
    ]
  },
  {
    id: "j2",
    name: "Aurum Eternity Band",
    slug: "aurum-eternity-band",
    brand: "Aurum",
    category: "rings",
    description: "An elegant full eternity band encrusted with channel-set round diamonds in 18K rose gold. The seamless circle of stones symbolizes everlasting love and commitment, making it a perfect wedding band or anniversary gift.",
    howToUse: "Clean with a professional jewellery cleaning solution. Avoid abrasive surfaces. Have prongs inspected annually by a certified jeweller.",
    images: [
      "https://images.unsplash.com/photo-1602751584552-8ba73aad10e1?q=80&w=800"
    ],
    tags: ["new"],
    rating: 4.8,
    reviewCount: 19,
    isActive: true,
    createdAt: mockTimestamp as any,
    nutrition: {
      servingSize: "18K Rose Gold",
      servingsPerContainer: 18,
      protein: "1.20 ct Total Diamond Weight",
      calories: "Channel Setting",
      carbs: "4.2 grams",
      fat: "BIS Hallmarked · Lifetime Exchange"
    },
    variants: [
      {
        sku: "J2-RG-6",
        flavor: "Rose Gold / Diamond",
        size: "Size 6",
        price: 35900,
        mrp: 42000,
        stock: 7
      }
    ]
  },
  {
    id: "j3",
    name: "Aurum Sovereign Signet",
    slug: "aurum-sovereign-signet",
    brand: "Aurum",
    category: "rings",
    description: "A bold 22K yellow gold signet ring with a matte-brushed oval face and polished shank. Rooted in heritage design, the Sovereign combines contemporary weight with classic aristocratic form for everyday statement wear.",
    howToUse: "Polish with a gold-safe microfiber cloth. Avoid swimming pools and chlorinated water. Store flat in the provided ring box.",
    images: [
      "https://images.unsplash.com/photo-1611591437281-460bfbe1220a?q=80&w=800"
    ],
    tags: [],
    rating: 4.6,
    reviewCount: 24,
    isActive: true,
    createdAt: mockTimestamp as any,
    nutrition: {
      servingSize: "22K Yellow Gold",
      servingsPerContainer: 22,
      protein: "No Gemstones (Solid Gold)",
      calories: "Matte Brushed Face / Polished Shank",
      carbs: "8.5 grams",
      fat: "BIS 916 Hallmarked"
    },
    variants: [
      {
        sku: "J3-YG-9",
        flavor: "Yellow Gold / Brushed",
        size: "Size 9",
        price: 28500,
        mrp: 32000,
        stock: 12
      }
    ]
  },

  // ─── Necklaces ────────────────────────────────────────────
  {
    id: "j4",
    name: "Aurum Empress Layered Necklace",
    slug: "aurum-empress-layered-necklace",
    brand: "Aurum",
    category: "necklaces",
    description: "A stunning double-layered 18K gold necklace featuring a delicate bar pendant on the first chain and a pavé diamond disc on the second. Designed for effortless layering and versatile from boardroom to evening soirée.",
    howToUse: "Fasten the lobster clasp gently. Avoid tangling by hanging on a necklace stand. Clean with a soft cloth dampened with warm water.",
    images: [
      "https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?q=80&w=800",
      "https://images.unsplash.com/photo-1611652022419-a9419f74343d?q=80&w=800"
    ],
    tags: ["bestseller"],
    rating: 4.8,
    reviewCount: 38,
    isActive: true,
    createdAt: mockTimestamp as any,
    nutrition: {
      servingSize: "18K Yellow Gold",
      servingsPerContainer: 18,
      protein: "0.35 ct Pavé Diamond Disc",
      calories: "Lobster Clasp Closure",
      carbs: "6.8 grams",
      fat: "BIS Hallmarked · Lifetime Exchange"
    },
    variants: [
      {
        sku: "J4-YG-16",
        flavor: "Yellow Gold / Dual Layer",
        size: "16-inch Chain",
        price: 32900,
        mrp: 38900,
        stock: 9
      },
      {
        sku: "J4-YG-18",
        flavor: "Yellow Gold / Dual Layer",
        size: "18-inch Chain",
        price: 34900,
        mrp: 40900,
        stock: 6
      }
    ]
  },
  {
    id: "j5",
    name: "Aurum Rivière Diamond Necklace",
    slug: "aurum-riviere-diamond-necklace",
    brand: "Aurum",
    category: "necklaces",
    description: "A masterpiece of graduated brilliance. This platinum rivière necklace features 45 individually set round diamonds graduating from 0.10ct at the clasp to 0.50ct at center. Pure red-carpet opulence.",
    howToUse: "Store in the original Aurum presentation case. Professional ultrasonic cleaning recommended bi-annually. Insure immediately upon purchase.",
    images: [
      "https://images.unsplash.com/photo-1515562141589-67f0d569b6e2?q=80&w=800"
    ],
    tags: ["new"],
    rating: 5.0,
    reviewCount: 11,
    isActive: true,
    createdAt: mockTimestamp as any,
    nutrition: {
      servingSize: "950 Platinum",
      servingsPerContainer: 950,
      protein: "8.50 ct Total Diamond Weight",
      calories: "Four-Prong Basket Setting",
      carbs: "32.5 grams",
      fat: "GIA Certified · Lifetime Exchange"
    },
    variants: [
      {
        sku: "J5-PLT-16",
        flavor: "Platinum / Graduated Diamonds",
        size: "16-inch Rivière",
        price: 45900,
        mrp: 52000,
        stock: 3
      }
    ]
  },

  // ─── Bracelets ────────────────────────────────────────────
  {
    id: "j6",
    name: "Aurum Milano Chain Bracelet",
    slug: "aurum-milano-chain-bracelet",
    brand: "Aurum",
    category: "bracelets",
    description: "An Italian-inspired flat-link chain bracelet in high-polish 18K white gold. The Milano features a seamless fold-over clasp and sits flush on the wrist for a sleek, contemporary look that pairs beautifully with watches or stacked bracelets.",
    howToUse: "Press the fold-over clasp firmly to secure. Remove before showering. Polish with a jeweller's cloth monthly to maintain lustre.",
    images: [
      "https://images.unsplash.com/photo-1573408301185-9146fe634ad0?q=80&w=800",
      "https://images.unsplash.com/photo-1611591437281-460bfbe1220a?q=80&w=800"
    ],
    tags: ["bestseller", "deal"],
    rating: 4.9,
    reviewCount: 55,
    isActive: true,
    createdAt: mockTimestamp as any,
    nutrition: {
      servingSize: "18K White Gold",
      servingsPerContainer: 18,
      protein: "No Gemstones (Solid Gold)",
      calories: "Fold-Over Safety Clasp",
      carbs: "12.4 grams",
      fat: "BIS Hallmarked · Lifetime Exchange"
    },
    variants: [
      {
        sku: "J6-WG-7",
        flavor: "White Gold / Flat Link",
        size: "7-inch Bracelet",
        price: 24900,
        mrp: 29900,
        stock: 10
      },
      {
        sku: "J6-WG-7.5",
        flavor: "White Gold / Flat Link",
        size: "7.5-inch Bracelet",
        price: 26900,
        mrp: 31900,
        stock: 6
      }
    ]
  },
  {
    id: "j7",
    name: "Aurum Tennis Bracelet",
    slug: "aurum-tennis-bracelet",
    brand: "Aurum",
    category: "bracelets",
    description: "The quintessential diamond tennis bracelet. A continuous line of 40 round brilliant-cut diamonds set in flexible 18K yellow gold links. Engineered for comfort, security, and blinding sparkle from every angle.",
    howToUse: "Secure the double-lock safety clasp before wear. Avoid bending sharply. Have link tension inspected annually by a certified goldsmith.",
    images: [
      "https://images.unsplash.com/photo-1611591437281-460bfbe1220a?q=80&w=800"
    ],
    tags: [],
    rating: 4.7,
    reviewCount: 21,
    isActive: true,
    createdAt: mockTimestamp as any,
    nutrition: {
      servingSize: "18K Yellow Gold",
      servingsPerContainer: 18,
      protein: "5.00 ct Total Diamond Weight",
      calories: "Double-Lock Safety Clasp",
      carbs: "14.2 grams",
      fat: "IGI Certified · Lifetime Exchange"
    },
    variants: [
      {
        sku: "J7-YG-7",
        flavor: "Yellow Gold / Round Brilliant",
        size: "7-inch Bracelet",
        price: 38900,
        mrp: 44000,
        stock: 4
      }
    ]
  },

  // ─── Earrings ─────────────────────────────────────────────
  {
    id: "j8",
    name: "Aurum Halo Stud Earrings",
    slug: "aurum-halo-stud-earrings",
    brand: "Aurum",
    category: "earrings",
    description: "Classic round diamond studs elevated with a shimmering halo of micro-pavé diamonds in 18K white gold. The Halo studs add a touch of refined brilliance to any ensemble — from silk sarees to power suits.",
    howToUse: "Push butterfly backs firmly to secure. Remove before sleeping. Clean with a soft brush and diluted mild soap solution.",
    images: [
      "https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?q=80&w=800",
      "https://images.unsplash.com/photo-1588444837495-c6cfeb53f32d?q=80&w=800"
    ],
    tags: ["bestseller"],
    rating: 4.8,
    reviewCount: 63,
    isActive: true,
    createdAt: mockTimestamp as any,
    nutrition: {
      servingSize: "18K White Gold",
      servingsPerContainer: 18,
      protein: "1.00 ct Total Diamond Weight",
      calories: "Butterfly Push-Back Closure",
      carbs: "3.2 grams (pair)",
      fat: "IGI Certified · Lifetime Exchange"
    },
    variants: [
      {
        sku: "J8-WG-SM",
        flavor: "White Gold / Halo",
        size: "Small (0.25ct center)",
        price: 18900,
        mrp: 22900,
        stock: 15
      },
      {
        sku: "J8-WG-LG",
        flavor: "White Gold / Halo",
        size: "Large (0.50ct center)",
        price: 28900,
        mrp: 33900,
        stock: 8
      }
    ]
  },
  {
    id: "j9",
    name: "Aurum Chandelier Drop Earrings",
    slug: "aurum-chandelier-drop-earrings",
    brand: "Aurum",
    category: "earrings",
    description: "Statement chandelier earrings crafted in 22K gold with intricate filigree work and suspended South Sea pearl drops. A celebration of Indian artisanship and royal glamour — perfect for weddings and festive occasions.",
    howToUse: "Handle filigree elements gently. Store separately to avoid tangling. Avoid spraying perfume directly on pearls.",
    images: [
      "https://images.unsplash.com/photo-1588444837495-c6cfeb53f32d?q=80&w=800"
    ],
    tags: ["new"],
    rating: 4.7,
    reviewCount: 17,
    isActive: true,
    createdAt: mockTimestamp as any,
    nutrition: {
      servingSize: "22K Yellow Gold",
      servingsPerContainer: 22,
      protein: "South Sea Pearl Drops (8mm)",
      calories: "Lever-Back Hook Closure",
      carbs: "9.6 grams (pair)",
      fat: "BIS 916 Hallmarked"
    },
    variants: [
      {
        sku: "J9-YG-OS",
        flavor: "Yellow Gold / Pearl Drop",
        size: "One Size",
        price: 22500,
        mrp: 26900,
        stock: 11
      }
    ]
  },

  // ─── Pendants ─────────────────────────────────────────────
  {
    id: "j10",
    name: "Aurum Lotus Diamond Pendant",
    slug: "aurum-lotus-diamond-pendant",
    brand: "Aurum",
    category: "pendants",
    description: "A mesmerizing lotus-motif pendant set with 28 micro-pavé diamonds in 18K rose gold, suspended on a delicate cable chain. The Lotus symbolizes purity and new beginnings — a meaningful everyday talisman.",
    howToUse: "Secure the spring-ring clasp with both hands. Avoid submerging in water. Clean with a jeweller's polishing cloth.",
    images: [
      "https://images.unsplash.com/photo-1599643477877-530eb83abc8e?q=80&w=800",
      "https://images.unsplash.com/photo-1611652022419-a9419f74343d?q=80&w=800"
    ],
    tags: ["bestseller"],
    rating: 4.9,
    reviewCount: 47,
    isActive: true,
    createdAt: mockTimestamp as any,
    nutrition: {
      servingSize: "18K Rose Gold",
      servingsPerContainer: 18,
      protein: "0.45 ct Pavé Diamonds",
      calories: "Spring-Ring Clasp",
      carbs: "4.1 grams (pendant + chain)",
      fat: "BIS Hallmarked · Lifetime Exchange"
    },
    variants: [
      {
        sku: "J10-RG-16",
        flavor: "Rose Gold / Lotus Motif",
        size: "16-inch Chain",
        price: 15900,
        mrp: 19900,
        stock: 14
      },
      {
        sku: "J10-RG-18",
        flavor: "Rose Gold / Lotus Motif",
        size: "18-inch Chain",
        price: 16900,
        mrp: 20900,
        stock: 9
      }
    ]
  },
  {
    id: "j11",
    name: "Aurum Heritage Kundan Pendant",
    slug: "aurum-heritage-kundan-pendant",
    brand: "Aurum",
    category: "pendants",
    description: "A regal Kundan pendant handcrafted by master artisans in 22K gold, featuring uncut polki diamonds and ruby meenakari enamel work on the reverse. A museum-worthy heirloom piece for the discerning collector.",
    howToUse: "Handle with extreme care — handcrafted Kundan is delicate. Store in the provided silk pouch. Clean only with a dry soft cloth.",
    images: [
      "https://images.unsplash.com/photo-1611652022419-a9419f74343d?q=80&w=800"
    ],
    tags: ["deal"],
    rating: 4.8,
    reviewCount: 33,
    isActive: true,
    createdAt: mockTimestamp as any,
    nutrition: {
      servingSize: "22K Yellow Gold",
      servingsPerContainer: 22,
      protein: "Uncut Polki Diamonds + Ruby",
      calories: "Traditional Kundan Setting",
      carbs: "18.5 grams",
      fat: "BIS 916 Hallmarked · Certificate of Artisanship"
    },
    variants: [
      {
        sku: "J11-YG-20",
        flavor: "Yellow Gold / Kundan Polki",
        size: "20-inch Chain",
        price: 39500,
        mrp: 45900,
        stock: 4
      }
    ]
  }
];
