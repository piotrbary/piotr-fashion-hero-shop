export type CampaignStatus = "aktywna" | "wstrzymana" | "zaplanowana" | "zakończona";
export type CampaignGoal = "sprzedaż" | "zasięg" | "kliknięcia";
export type CampaignPlacement = "wyszukiwanie" | "kategorie" | "strona główna" | "lista produktów";

export interface Campaign {
  id: string;
  name: string;
  sellerId: string;
  productIds: string[];
  goal: CampaignGoal;
  status: CampaignStatus;
  placements: CampaignPlacement[];
  budget: number;
  spent: number;
  clicks: number;
  impressions: number;
  orders: number;
  revenue: number;
  returns: number;
  startDate: string;
  endDate: string;
  cpc: number;
  isPromoted: boolean;
}
