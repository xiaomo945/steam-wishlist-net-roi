# What is Steam Wishlist Net Revenue & Launch ROI Calculation?

Raw Steam wishlist counts overstate indie launch revenue unless you deduct launch-week discounts, regional pricing and refund haircuts (typically 25% to 35%), and Valve's 30% platform fee. This zero-dependency MIT JavaScript/TypeScript module implements the standard Week-1 and Year-1 net revenue model alongside break-even wishlist math, paired with the free client-side browser calculator and 30-second gameplay trailer checklist at [https://play.shouyou.me/tools/steam-wishlist-roi/](https://play.shouyou.me/tools/steam-wishlist-roi/).

## Usage (Node.js / ESM / TypeScript)

```js
import { calculateSteamWishlistRoi } from './index.mjs';

const result = calculateSteamWishlistRoi({
  wishlists: 10000,
  unitPriceUsd: 19.99,
  launchDiscountPct: 10,
  week1ConversionPct: 15,
  year1Multiplier: 2.6,
  regionalRefundHaircutPct: 30,
  adSpendUsd: 5000,
});

console.log(result);
```

## Formula Breakdown

| Metric | Formula |
|---|---|
| Effective Launch Price | `unitPriceUsd * (1 - launchDiscountPct / 100)` |
| Week-1 Gross Revenue | `wishlists * (week1ConversionPct / 100) * effectivePrice` |
| Week-1 Net (After Haircut & 30% Cut) | `week1Gross * (1 - regionalRefundHaircutPct / 100) * 0.70` |
| Year-1 Net Estimate | `week1NetAfterSteam30 * year1Multiplier` |
| Net Value per Wishlist | `year1NetAfterSteam30 / wishlists` |
| Break-Even Wishlists for Promo Spend | `Math.ceil(adSpendUsd / netValuePerWishlist)` |

## Interactive Browser Calculator & Indie Game Directory

- **Interactive Browser Calculator & 10-Point Trailer Checklist**: [https://play.shouyou.me/tools/steam-wishlist-roi/](https://play.shouyou.me/tools/steam-wishlist-roi/) (runs locally in browser RAM with zero signup)
- **Lightweight AI & Indie Game Directory**: [https://play.shouyou.me/en/](https://play.shouyou.me/en/)
- **AI Game-Dev Tools Index**: [https://play.shouyou.me/ai-game-tools/](https://play.shouyou.me/ai-game-tools/)
- **Game Developer Console (1-Click Google Sign-In)**: [https://play.shouyou.me/developers/](https://play.shouyou.me/developers/)

## Run Tests

```bash
npm test
```

## License

MIT
