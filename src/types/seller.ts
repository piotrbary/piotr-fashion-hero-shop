export type SellerPlan = "entry" | "grow" | "pro" | null;

export interface Seller {
  id: string;
  name: string;
  slug: string;
  description: string;
  logo: string;
  joinedYear: number;
  rating: number;
  // seller panel fields
  plan: SellerPlan;
  tenureMonths: number;
  orderCount: number;
  returnRateByCategory: Record<string, number>;
  status: "aktywny" | "nieaktywny";
}
