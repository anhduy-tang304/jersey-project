// Central source of truth for collection routing and metadata.
// Keep slugs in sync with product.category values saved from Admin.
export const COLLECTIONS = {
  classic: {
    slug: "classic",
    title: "Classic",
    description:
      "Retro kits, iconic legends, and heritage football shirts from the golden eras.",
  },
  "current-season": {
    slug: "current-season",
    title: "Current Season",
    description:
      "Latest season drops, new club releases, and official fan-favorite editions.",
  },
  clearance: {
    slug: "clearance",
    title: "Clearance",
    description: "Final markdowns, outlet picks, and value deals on selected shirts.",
  },
};

export const COLLECTION_OPTIONS = Object.values(COLLECTIONS).map((item) => ({
  value: item.slug,
  label: item.title,
}));
