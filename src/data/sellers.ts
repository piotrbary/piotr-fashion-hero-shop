import type { Seller } from "@/types";

export const sellers: Seller[] = [
  {
    id: "s1", name: "UrbanEdge", slug: "urban-edge",
    description: "Streetwear essentials for the modern city. Bold designs, premium quality.",
    logo: "/images/sellers/urban-edge.svg", joinedYear: 2021, rating: 4.6,
    plan: "pro", tenureMonths: 60, orderCount: 450, status: "aktywny",
    returnRateByCategory: { buty: 7, akcesoria: 11, biżuteria: 9, sukienki: 14 },
  },
  {
    id: "s2", name: "Bella Donna", slug: "bella-donna",
    description: "Elegant women's fashion crafted with attention to every detail.",
    logo: "/images/sellers/bella-donna.svg", joinedYear: 2021, rating: 4.7,
    plan: "pro", tenureMonths: 60, orderCount: 380, status: "aktywny",
    returnRateByCategory: { sukienki: 16, akcesoria: 13, biżuteria: 8, buty: 10 },
  },
  {
    id: "s3", name: "SportPeak", slug: "sport-peak",
    description: "Performance athletic wear engineered for serious training.",
    logo: "/images/sellers/sport-peak.svg", joinedYear: 2022, rating: 4.5,
    plan: "grow", tenureMonths: 48, orderCount: 290, status: "aktywny",
    returnRateByCategory: { buty: 6, akcesoria: 9 },
  },
  {
    id: "s4", name: "Modna Szafa", slug: "modna-szafa",
    description: "Polska moda na co dzien. Solidne podstawy garderoby w przystepnych cenach.",
    logo: "/images/sellers/modna-szafa.svg", joinedYear: 2022, rating: 4.8,
    plan: "pro", tenureMonths: 48, orderCount: 215, status: "aktywny",
    returnRateByCategory: { sukienki: 17, akcesoria: 12, biżuteria: 10 },
  },
  {
    id: "s5", name: "Sneaker Lab", slug: "sneaker-lab",
    description: "Curated sneaker collection. Every pair hand-picked for style and comfort.",
    logo: "/images/sellers/sneaker-lab.svg", joinedYear: 2023, rating: 4.4,
    plan: "grow", tenureMonths: 36, orderCount: 178, status: "aktywny",
    returnRateByCategory: { buty: 8, akcesoria: 15 },
  },
  {
    id: "s6", name: "EcoThreads", slug: "eco-threads",
    description: "Sustainable fashion that doesn't compromise on style.",
    logo: "/images/sellers/eco-threads.svg", joinedYear: 2023, rating: 4.9,
    plan: "pro", tenureMonths: 36, orderCount: 145, status: "aktywny",
    returnRateByCategory: { sukienki: 14, buty: 9, akcesoria: 10 },
  },
  {
    id: "s7", name: "Classic Fit", slug: "classic-fit",
    description: "Smart casual menswear. Clean lines, quality fabrics, everyday elegance.",
    logo: "/images/sellers/classic-fit.svg", joinedYear: 2023, rating: 4.3,
    plan: "entry", tenureMonths: 36, orderCount: 98, status: "aktywny",
    returnRateByCategory: { buty: 11, akcesoria: 18 },
  },
  {
    id: "s8", name: "Marta Handmade", slug: "marta-handmade",
    description: "Recznie robione buty i akcesoria. Kazda para jest wyjatkowa.",
    logo: "/images/sellers/marta-handmade.svg", joinedYear: 2025, rating: 4.2,
    plan: "pro", tenureMonths: 12, orderCount: 45, status: "aktywny",
    returnRateByCategory: { buty: 15, biżuteria: 9 },
  },
  {
    id: "s9", name: "VintageFind", slug: "vintage-find",
    description: "Pre-loved fashion treasures. Unique pieces with stories to tell.",
    logo: "/images/sellers/vintage-find.svg", joinedYear: 2025, rating: 4.0,
    plan: "pro", tenureMonths: 12, orderCount: 38, status: "aktywny",
    returnRateByCategory: { sukienki: 19, akcesoria: 17 },
  },
  {
    id: "s10", name: "DropStyle", slug: "drop-style",
    description: "Trendy fashion at unbeatable prices. New drops every week.",
    logo: "/images/sellers/drop-style.svg", joinedYear: 2025, rating: 3.9,
    plan: "grow", tenureMonths: 12, orderCount: 25, status: "aktywny",
    returnRateByCategory: { buty: 13, sukienki: 22 },
  },
  {
    id: "s11", name: "Kasia Creates", slug: "kasia-creates",
    description: "Handcrafted accessories and jewelry. Designed in Warsaw, made with love.",
    logo: "/images/sellers/kasia-creates.svg", joinedYear: 2026, rating: 4.1,
    plan: "entry", tenureMonths: 6, orderCount: 12, status: "aktywny",
    returnRateByCategory: { biżuteria: 5, akcesoria: 8 },
  },
  {
    id: "s12", name: "FirstStep", slug: "first-step",
    description: "New on FashionHero. Casual basics for everyday wear.",
    logo: "/images/sellers/first-step.svg", joinedYear: 2026, rating: 0,
    plan: "entry", tenureMonths: 3, orderCount: 5, status: "aktywny",
    returnRateByCategory: { buty: 4 },
  },
  {
    id: "s13", name: "Zara Polska", slug: "zara-polska",
    description: "Trendy moda w polskich cenach. Kolekcje sezonowe co tydzień.",
    logo: "/images/sellers/zara-polska.svg", joinedYear: 2024, rating: 4.6,
    plan: "pro", tenureMonths: 24, orderCount: 320, status: "aktywny",
    returnRateByCategory: { sukienki: 15, buty: 8, akcesoria: 11, biżuteria: 7 },
  },
  {
    id: "s14", name: "LuxFashion", slug: "lux-fashion",
    description: "Premium luxury fashion. Exclusive collections for the discerning shopper.",
    logo: "/images/sellers/lux-fashion.svg", joinedYear: 2024, rating: 4.5,
    plan: "pro", tenureMonths: 18, orderCount: 95, status: "aktywny",
    returnRateByCategory: { biżuteria: 14, buty: 9, sukienki: 12 },
  },
  {
    id: "s15", name: "FreshWear", slug: "fresh-wear",
    description: "Świeże spojrzenie na codzienną modę. Wygoda spotyka styl.",
    logo: "/images/sellers/fresh-wear.svg", joinedYear: 2025, rating: 4.3,
    plan: "pro", tenureMonths: 11, orderCount: 35, status: "aktywny",
    returnRateByCategory: { buty: 10, sukienki: 18, akcesoria: 14 },
  },
];

const HIGH_THRESHOLD_CATEGORIES = ["biżuteria", "buty", "torebki", "sportswear"];

export function isVerifiedSeller(seller: Seller): boolean {
  if (seller.plan !== "pro") return false;
  if (seller.tenureMonths <= 10) return false;
  if (seller.orderCount <= 30) return false;
  if (seller.status !== "aktywny") return false;
  for (const [cat, rate] of Object.entries(seller.returnRateByCategory)) {
    const threshold = HIGH_THRESHOLD_CATEGORIES.includes(cat) ? 12 : 20;
    if (rate >= threshold) return false;
  }
  return true;
}

export function getSeller(slug: string): Seller | undefined {
  return sellers.find((s) => s.slug === slug);
}

export function getSellerById(id: string): Seller | undefined {
  return sellers.find((s) => s.id === id);
}

export function getAllSellers(): Seller[] {
  return sellers;
}
