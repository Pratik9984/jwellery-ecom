export interface CategoryDefinition {
  id: string;
  name: string;
  slug: string;
  order: number;
}

export const CATEGORIES: CategoryDefinition[] = [
  { id: "rings", name: "Rings", slug: "rings", order: 1 },
  { id: "necklaces", name: "Necklaces", slug: "necklaces", order: 2 },
  { id: "bracelets", name: "Bracelets", slug: "bracelets", order: 3 },
  { id: "earrings", name: "Earrings", slug: "earrings", order: 4 },
  { id: "pendants", name: "Pendants", slug: "pendants", order: 5 },
] as const;

export const CATEGORY_MAP = new Map(
  CATEGORIES.map((cat) => [cat.slug, cat])
);
