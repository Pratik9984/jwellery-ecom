import Link from "next/link";
import { Heart, Gem, Sparkles, Gift } from "lucide-react";

export default function ShopByGoal() {
  const styles = [
    {
      title: "Wedding",
      slug: "rings",
      description: "Exquisite engagement rings, wedding bands, and bridal sets crafted for life's most precious moments.",
      icon: Heart,
    },
    {
      title: "Everyday Glam",
      slug: "earrings",
      description: "Elegant studs, hoops, and drops designed for effortless daily wear from office to evening outings.",
      icon: Sparkles,
    },
    {
      title: "Statement Pieces",
      slug: "necklaces",
      description: "Bold necklaces and layered chains that command attention at galas, celebrations, and red-carpet events.",
      icon: Gem,
    },
    {
      title: "Gifting",
      slug: "pendants",
      description: "Meaningful pendants and delicate bracelets beautifully presented for birthdays, anniversaries, and festivals.",
      icon: Gift,
    },
  ];

  return (
    <section className="px-4 py-16 md:py-24 bg-white border-b border-steel/15">
      <div className="mx-auto max-w-7xl">
        <div className="text-center md:text-left max-w-xl mb-12">
          <span className="text-xs font-mono tracking-widest text-steel uppercase font-bold">
            Curated For You
          </span>
          <h2 className="font-display text-3xl font-semibold text-ink md:text-4xl mt-1">
            Shop by Occasion
          </h2>
          <p className="mt-2 text-sm text-steel leading-relaxed">
            Find the perfect jewellery piece for every occasion and aesthetic.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {styles.map((style) => {
            const Icon = style.icon;
            return (
              <Link
                key={style.slug}
                href={`/category/${style.slug}`}
                className="group flex flex-col justify-between rounded-lg border border-steel/15 bg-white p-6 transition-all duration-300 hover:-translate-y-1 hover:border-ink/50 hover:shadow-xs"
              >
                <div>
                  <div className="inline-flex h-12 w-12 items-center justify-center rounded-lg border bg-secondary text-ink border-steel/10 mb-6 transition-all duration-300 group-hover:scale-105">
                    <Icon className="h-5 w-5" />
                  </div>
                  <h3 className="text-lg font-medium text-ink group-hover:underline transition-colors mb-2">
                    {style.title}
                  </h3>
                  <p className="text-sm text-steel leading-relaxed mb-6">
                    {style.description}
                  </p>
                </div>
                <span className="text-xs font-mono font-medium text-steel group-hover:text-ink transition-colors flex items-center gap-1">
                  Explore Collection &rarr;
                </span>
              </Link>
            );
          })}
        </div>
      </div>
    </section>
  );
}
