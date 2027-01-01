export interface SteamWishlistRoiInput {
  wishlists: number;
  unitPriceUsd: number;
  launchDiscountPct?: number;
  week1ConversionPct?: number;
  year1Multiplier?: number;
  regionalRefundHaircutPct?: number;
  steamCutPct?: number;
  adSpendUsd?: number;
}

export interface SteamWishlistRoiResult {
  effectivePrice: number;
  week1Units: number;
  week1Gross: number;
  week1NetAfterSteam30: number;
  year1NetAfterSteam30: number;
  week1NetPerWishlist: number;
  netValuePerWishlist: number;
  breakEvenWishlists: number;
  netProfitAfterAdSpend: number;
}

export function calculateSteamWishlistRoi(input: SteamWishlistRoiInput): SteamWishlistRoiResult;
