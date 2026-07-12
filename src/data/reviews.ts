export interface SeedReview {
  id: string;
  userName: string;
  rating: number;
  comment: string;
  verifiedPurchase: boolean;
  productName: string;
  date: string;
}

export const SEED_REVIEWS: SeedReview[] = [
  {
    id: "r1",
    userName: "Aarav Sharma",
    rating: 5,
    comment: "The Celestial Solitaire is absolutely stunning. The diamond clarity is exceptional and the platinum setting feels incredibly premium. My fiancée was speechless!",
    verifiedPurchase: true,
    productName: "Celestial Solitaire Ring",
    date: "June 25, 2026",
  },
  {
    id: "r2",
    userName: "Priya Patel",
    rating: 5,
    comment: "Ordered the Lotus Diamond Pendant in rose gold and it's even more beautiful in person. The micro-pavé work is exquisite — you can tell it's handcrafted with care.",
    verifiedPurchase: true,
    productName: "Lotus Diamond Pendant",
    date: "July 1, 2026",
  },
  {
    id: "r3",
    userName: "Rahul Verma",
    rating: 5,
    comment: "The Milano Chain Bracelet sits perfectly on the wrist. The Italian-style flat links are incredibly comfortable for all-day wear. Quality is top-notch for the price.",
    verifiedPurchase: true,
    productName: "Milano Chain Bracelet",
    date: "June 18, 2026",
  },
  {
    id: "r4",
    userName: "Sneha Nair",
    rating: 4,
    comment: "The Chandelier Drop Earrings are gorgeous for weddings. The South Sea pearls have a beautiful lustre. Slightly heavy for all-day wear but absolutely worth it for events.",
    verifiedPurchase: true,
    productName: "Chandelier Drop Earrings",
    date: "May 30, 2026",
  },
  {
    id: "r5",
    userName: "Vikram Malhotra",
    rating: 4,
    comment: "Bought the Sovereign Signet Ring in 22K gold — the weight and craftsmanship are remarkable. The matte brushed finish gives it a very modern, masculine feel.",
    verifiedPurchase: true,
    productName: "Sovereign Signet Ring",
    date: "June 10, 2026",
  },
  {
    id: "r6",
    userName: "Ananya Rao",
    rating: 5,
    comment: "The Halo Stud Earrings are my everyday go-to now. They catch light beautifully and the butterfly backs are very secure. Received so many compliments!",
    verifiedPurchase: true,
    productName: "Halo Stud Earrings",
    date: "June 29, 2026",
  },
  {
    id: "r7",
    userName: "Kabir Singh",
    rating: 5,
    comment: "Gifted the Eternity Band to my wife for our anniversary. The rose gold is stunning and the channel-set diamonds sparkle from every angle. She hasn't taken it off since!",
    verifiedPurchase: true,
    productName: "Eternity Band",
    date: "June 22, 2026",
  },
  {
    id: "r8",
    userName: "Meera Deshmukh",
    rating: 4,
    comment: "The Heritage Kundan Pendant is a true work of art. The meenakari enamel on the reverse is gorgeous. Came beautifully packaged in a silk pouch — perfect heirloom piece.",
    verifiedPurchase: true,
    productName: "Heritage Kundan Pendant",
    date: "June 15, 2026",
  },
];
