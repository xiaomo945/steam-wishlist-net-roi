/**
 * steam-wishlist-net-roi
 * Zero-dependency ESM calculator estimating Steam Week-1 and Year-1 net revenue
 * after launch discount, regional pricing/refund haircut, and Valve's 30% cut.
 * MIT License
 */

export function calculateSteamWishlistRoi({
  wishlists,
  unitPriceUsd,
  launchDiscountPct = 10,
  week1ConversionPct = 15,
  year1Multiplier = 2.6,
  regionalRefundHaircutPct = 30,
  steamCutPct = 30,
  adSpendUsd = 0,
}) {
  if (!Number.isFinite(wishlists) || wishlists < 0) throw new RangeError('wishlists must be >= 0');
  if (!Number.isFinite(unitPriceUsd) || unitPriceUsd < 0) throw new RangeError('unitPriceUsd must be >= 0');

  const effectivePrice = unitPriceUsd * (1 - launchDiscountPct / 100);
  const week1Units = wishlists * (week1ConversionPct / 100);
  const week1Gross = week1Units * effectivePrice;
  const afterHaircutFactor = 1 - regionalRefundHaircutPct / 100;
  const afterSteamFactor = 1 - steamCutPct / 100;

  const week1NetAfterSteam30 = week1Gross * afterHaircutFactor * afterSteamFactor;
  const year1NetAfterSteam30 = week1NetAfterSteam30 * year1Multiplier;
  const netValuePerWishlist = wishlists > 0 ? year1NetAfterSteam30 / wishlists : 0;
  const week1NetPerWishlist = wishlists > 0 ? week1NetAfterSteam30 / wishlists : 0;
  const breakEvenWishlists = netValuePerWishlist > 0 ? Math.ceil(adSpendUsd / netValuePerWishlist) : 0;
  const netProfitAfterAdSpend = year1NetAfterSteam30 - adSpendUsd;

  const round2 = n => Math.round(n * 100) / 100;
  return {
    effectivePrice: round2(effectivePrice),
    week1Units: Math.round(week1Units),
    week1Gross: round2(week1Gross),
    week1NetAfterSteam30: round2(week1NetAfterSteam30),
    year1NetAfterSteam30: round2(year1NetAfterSteam30),
    week1NetPerWishlist: round2(week1NetPerWishlist),
    netValuePerWishlist: round2(netValuePerWishlist),
    breakEvenWishlists,
    netProfitAfterAdSpend: round2(netProfitAfterAdSpend),
  };
}
