import assert from 'node:assert/strict';
import { calculateSteamWishlistRoi } from './index.mjs';

const res = calculateSteamWishlistRoi({
  wishlists: 10000,
  unitPriceUsd: 19.99,
  launchDiscountPct: 10,
  week1ConversionPct: 15,
  year1Multiplier: 2.6,
  regionalRefundHaircutPct: 30,
  adSpendUsd: 5000,
});

assert.equal(res.week1Units, 1500);
assert.ok(res.week1NetAfterSteam30 > 13000 && res.week1NetAfterSteam30 < 14000);
assert.ok(res.year1NetAfterSteam30 > 34000 && res.year1NetAfterSteam30 < 35000);
assert.ok(res.breakEvenWishlists > 1400 && res.breakEvenWishlists < 1500);
console.log('TEST_PASS:', JSON.stringify(res));
