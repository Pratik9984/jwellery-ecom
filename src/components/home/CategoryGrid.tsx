import Link from "next/link";
import { CATEGORIES } from "@/constants/categories";

const CATEGORY_IMAGES: Record<string, string> = {
  rings: "https://images.unsplash.com/photo-1605100804763-247f67b3557e?q=80&w=300",
  necklaces: "https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?q=80&w=300",
  bracelets: "https://images.unsplash.com/photo-1573408301185-9146fe634ad0?q=80&w=300",
  earrings: "https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?q=80&w=300",
  pendants: "https://images.unsplash.com/photo-1599643477877-530eb83abc8e?q=80&w=300",
};

export default function CategoryGrid() {
  return (
    <section className="px-4 py-16 bg-bone border-b border-steel/15">
      <div className="mx-auto max-w-7xl">
        <div className="text-left max-w-xl mb-10">
          <span className="text-[10px] font-mono tracking-widest text-steel uppercase font-bold bg-white px-2.5 py-1 rounded-sm border border-steel/10">
            Collections
          </span>
          <h2 className="font-display text-3xl font-semibold text-ink md:text-4xl mt-3 select-none">
            Shop by Category
          </h2>
          <p className="mt-2 text-sm text-steel leading-relaxed">
            Explore our collections of handcrafted jewellery categorized by type and occasion.
          </p>
        </div>

        {/* Horizontal scroll track on mobile, 5-col grid on desktop */}
        <div className="flex overflow-x-auto gap-4 pb-4 snap-x snap-mandatory scrollbar-none -mx-4 px-4 sm:grid sm:mx-0 sm:px-0 sm:grid-cols-3 md:grid-cols-5 select-none">
          {CATEGORIES.map((cat) => (
            <Link
              key={cat.slug}
              href={`/category/${cat.slug}`}
              className="group flex flex-col items-center justify-center rounded-xl border border-steel/15 bg-white p-6 text-center transition-all duration-300 hover:border-ink hover:shadow-xs snap-center shrink-0 w-[145px] sm:w-auto"
            >
              {/* Jewellery thumbnail image in a clean round frame */}
              <div className="h-16 w-16 rounded-full overflow-hidden mb-4 border border-steel/15 group-hover:border-ink transition-all duration-300 relative shadow-xxs">
                <img
                  src={CATEGORY_IMAGES[cat.slug] || "https://images.unsplash.com/photo-1605100804763-247f67b3557e?q=80&w=200"}
                  alt={cat.name}
                  className="h-full w-full object-cover group-hover:scale-110 transition-transform duration-500"
                  loading="lazy"
                />
              </div>

              <span className="text-xs font-mono font-bold tracking-widest uppercase text-ink group-hover:underline decoration-1 underline-offset-4">
                {cat.name}
              </span>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
