export default function AboutPage() {
  return (
    <div className="min-h-screen bg-bone px-6 py-16 md:py-24 md:px-16 text-left">
      <div className="mx-auto max-w-2xl space-y-10">
        <div className="space-y-4">
          <span className="text-[10px] font-mono tracking-widest text-steel uppercase font-bold bg-white px-2.5 py-1 rounded-sm border border-steel/10">
            Our Story
          </span>
          <h1 className="font-display text-4xl font-semibold text-ink md:text-5xl tracking-tight">
            About <span className="underline decoration-2 underline-offset-4 decoration-steel/40">Aurum</span>
          </h1>
        </div>

        <div className="space-y-6 text-sm text-steel leading-relaxed">
          <p>
            Aurum was founded in 2026 with a singular purpose: to democratize luxury handcrafted jewellery. For decades, the jewellery industry has been dominated by legacy markups, retail commissions, and opaque pricing. We set out to break that cycle.
          </p>
          <p>
            By designing in-house, sourcing ethically, and shipping directly to collectors, we deliver premium jewellery crafted from BIS-hallmarked gold, IGI-certified diamonds, and precious gemstones — at honest, direct prices without retail intermediaries.
          </p>
        </div>

        <hr className="border-steel/15" />

        <div className="space-y-6">
          <h2 className="font-display text-xl font-bold text-ink">
            Crafted for the Modern Connoisseur
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 text-xs text-steel">
            <div className="space-y-2">
              <h3 className="font-bold text-ink uppercase tracking-wider font-mono text-[10px]">
                01 / Artisan Design
              </h3>
              <p className="leading-relaxed">
                Our design principles celebrate artistic heritage. We combine traditional Indian craftsmanship techniques like Kundan, Meenakari, and hand-setting with contemporary minimalist aesthetics for versatile, timeless pieces.
              </p>
            </div>
            <div className="space-y-2">
              <h3 className="font-bold text-ink uppercase tracking-wider font-mono text-[10px]">
                02 / Premium Materials
              </h3>
              <p className="leading-relaxed">
                Every piece is crafted from 18K or 22K BIS-hallmarked gold, paired with IGI/GIA-certified diamonds and ethically sourced gemstones. Backed by a Lifetime Exchange guarantee and Certificate of Authenticity.
              </p>
            </div>
          </div>
        </div>

        <hr className="border-steel/15" />

        <div className="pt-4 flex flex-col items-start gap-4">
          <span className="font-mono text-xs text-steel/70">
            BIS HALLMARKED &middot; LIFETIME EXCHANGE
          </span>
        </div>
      </div>
    </div>
  );
}
