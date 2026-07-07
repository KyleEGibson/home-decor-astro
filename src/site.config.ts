export interface NavLink {
  label: string;
  href: string;
}

export interface CategoryTile {
  name: string;
  href: string;
  image: string;
}

export const siteConfig = {
  // Placeholder brand name — easy to rename later (just this file + favicon).
  brandName: "Room & Order",
  brandWords: ["Room", "&", "Order"] as [string, string, string],
  tagline: "Independent Home Décor & Organization Reviews",
  heroHeadline: "Furniture and storage worth your money, reviewed honestly",
  description:
    "Editorial reviews and buying guides for home décor, furniture, and organization products — ranked by real durability and value, not sponsorships.",
  domain: "https://roomandorder.example.com",

  googleFontsUrl:
    "https://fonts.googleapis.com/css2?family=Fraunces:opsz,wght@9..144,500;9..144,600&family=Inter:wght@400;500;600;700&display=swap",

  navLinks: [
    { label: "Home", href: "/" },
    { label: "Living Room", href: "/category/living-room/" },
    { label: "Bedroom", href: "/category/bedroom/" },
    { label: "Kitchen", href: "/category/kitchen/" },
    { label: "Bathroom", href: "/category/bathroom/" },
    { label: "Home Office", href: "/category/home-office/" },
    { label: "Organization", href: "/category/organization/" },
    { label: "Apartment Living", href: "/category/apartment-living/" },
    { label: "Storage", href: "/category/storage/" },
    { label: "Decor", href: "/category/decor/" },
    { label: "Buying Guides", href: "/guides/" },
  ] as NavLink[],

  footerExploreLinks: [
    { label: "Living Room", href: "/category/living-room/" },
    { label: "Bedroom", href: "/category/bedroom/" },
    { label: "Kitchen", href: "/category/kitchen/" },
    { label: "Organization", href: "/category/organization/" },
    { label: "Decor", href: "/category/decor/" },
    { label: "All Reviews", href: "/reviews/" },
    { label: "Buying Guides", href: "/guides/" },
    { label: "Best Of Lists", href: "/best-of/" },
  ] as NavLink[],

  homepageCategories: [
    { name: "Living Room", href: "/category/living-room/", image: "/images/category-living-room.jpg" },
    { name: "Bedroom", href: "/category/bedroom/", image: "/images/category-bedroom.jpg" },
    { name: "Kitchen", href: "/category/kitchen/", image: "/images/category-kitchen.jpg" },
    { name: "Organization", href: "/category/organization/", image: "/images/category-organization.jpg" },
  ] as CategoryTile[],

  categoryTaxonomy: {
    "Living Room": ["Sofas & Seating", "Coffee Tables", "Rugs", "Lighting", "Decor Accents"],
    "Bedroom": ["Mattresses", "Bedding", "Closet Organizers", "Nightstands", "Bedroom Storage"],
    "Kitchen": ["Pantry Containers", "Kitchen Organization", "Cookware Storage", "Small Appliances"],
    "Bathroom": ["Bathroom Storage", "Shower Organization", "Towels & Linens"],
    "Home Office": ["Standing Desks", "Office Chairs", "Desk Organization", "Cable Management"],
    "Organization": ["Storage Bins", "Closet Systems", "Shelving", "Label Systems"],
    "Apartment Living": ["Space-Saving Furniture", "Apartment Furniture", "Small-Space Solutions"],
    "Storage": ["Shoe Storage", "Under-Bed Storage", "Garage Storage", "Seasonal Storage"],
    "Decor": ["Wall Decor", "Shelf Decor", "Mirrors", "Candles & Accents"],
  } as Record<string, string[]>,

  hasAffiliateProgram: true,
};
