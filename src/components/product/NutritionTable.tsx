import { ProductNutrition } from "@/types";

interface NutritionTableProps {
  nutrition: ProductNutrition;
}

export default function NutritionTable({ nutrition }: NutritionTableProps) {
  // Map rows semantically to jewellery specifications
  const specs = [
    { label: "Metal Type", value: nutrition.servingSize },
    { label: "Purity / Karat", value: typeof nutrition.servingsPerContainer === "number" ? `${nutrition.servingsPerContainer}K` : nutrition.servingsPerContainer },
    { label: "Gemstone", value: nutrition.protein },
    { label: "Setting Style", value: nutrition.calories },
    { label: "Weight", value: nutrition.carbs },
    { label: "Certification", value: nutrition.fat },
  ];

  return (
    <div className="rounded-lg border border-steel/15 bg-white p-5 w-full max-w-sm font-mono text-ink">
      <div className="border-b-4 border-ink pb-2 text-left">
        <h3 className="font-display font-bold text-lg tracking-tight leading-none uppercase">
          Product Specifications
        </h3>
        <p className="text-[9px] text-steel mt-1 leading-none uppercase tracking-wider">
          Aurum Handcrafted Jewellery
        </p>
      </div>

      {/* Specification rows */}
      <div className="flex flex-col pt-2">
        {specs.map((spec) => (
          <div
            key={spec.label}
            className="border-b border-steel/10 py-3 text-xs flex flex-col sm:flex-row sm:justify-between items-start sm:items-center gap-1 text-left"
          >
            <span className="font-bold text-steel uppercase text-[10px]">
              {spec.label}
            </span>
            <span className="font-semibold text-ink sm:text-right">
              {spec.value}
            </span>
          </div>
        ))}
      </div>

      {/* Craftsmanship Note */}
      <div className="pt-4 text-[9px] text-steel text-left leading-relaxed font-sans select-none">
        All Aurum jewellery is individually inspected for hallmark authenticity, gemstone grading, and finishing quality before dispatch.
      </div>
    </div>
  );
}
