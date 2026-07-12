export interface HeroSlide {
  id: string;
  macroStrip: string;
  title: string;
  highlightedText: string;
  description: string;
  ctaText: string;
  ctaLink: string;
  initial: string; // Fallback initial
  image: string; // Slide image
}

export const HERO_SLIDES: HeroSlide[] = [
  {
    id: "slide-1",
    macroStrip: "BIS HALLMARKED · 18K ROSE GOLD · IGI CERTIFIED DIAMONDS",
    title: "Crafted Brilliance.",
    highlightedText: "Lotus Diamond Pendant.",
    description: "A mesmerizing lotus-motif pendant set with micro-pavé diamonds in 18K rose gold. Pure artisan craftsmanship for everyday elegance.",
    ctaText: "Shop Pendants",
    ctaLink: "/product/aurum-lotus-diamond-pendant",
    initial: "L",
    image: "https://images.unsplash.com/photo-1599643477877-530eb83abc8e?q=80&w=800",
  },
  {
    id: "slide-2",
    macroStrip: "950 PLATINUM · 0.50ct DIAMOND · LIFETIME EXCHANGE",
    title: "Timeless Elegance.",
    highlightedText: "Celestial Solitaire.",
    description: "A breathtaking solitaire ring featuring a brilliant-cut certified diamond in a classic six-prong platinum setting. For moments that last forever.",
    ctaText: "Shop Rings",
    ctaLink: "/product/aurum-celestial-solitaire-ring",
    initial: "C",
    image: "https://images.unsplash.com/photo-1605100804763-247f67b3557e?q=80&w=800",
  },
  {
    id: "slide-3",
    macroStrip: "18K WHITE GOLD · FLAT LINK CHAIN · ITALIAN DESIGN",
    title: "Modern Luxe.",
    highlightedText: "Milano Bracelet.",
    description: "An Italian-inspired flat-link chain bracelet in high-polish 18K white gold. Sleek, contemporary, and effortlessly versatile.",
    ctaText: "Shop Bracelets",
    ctaLink: "/product/aurum-milano-chain-bracelet",
    initial: "M",
    image: "https://images.unsplash.com/photo-1573408301185-9146fe634ad0?q=80&w=800",
  },
];
