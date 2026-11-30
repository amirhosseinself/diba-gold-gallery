# Gold Pricing Engine — Specification

**Status:** Conceptual design. No implementation yet.

## Goals

- Dynamic gold-based pricing.
- Centrally managed pricing rules.
- Precise decimal arithmetic (no floating point).
- Price breakdown for customers.
- Immutable price snapshot per order.
- Provider-independent gold price integration.

## Inputs

- Current gold price (per gram) for relevant karat (e.g., 18k).
- Gold price history.
- Product weight (grams).
- Making charge (percentage or fixed).
- Seller profit (percentage or fixed).
- Applicable taxes (configurable; no hardcoded legal tax formula).
- Additional costs (stones, accessories).
- Pricing rule version.
- Rounding configuration.

## Calculations (Decimal)

Let:
- goldPricePerGram (Decimal)
- weightGram (Decimal)
- goldCost = goldPricePerGram * weightGram
- makingCharge = apply rule (percentage of goldCost or fixed)
- profit = apply rule (percentage or fixed)
- otherCosts = sum of additional costs
- subtotal = goldCost + makingCharge + profit + otherCosts
- tax = apply configured tax rate to subtotal (or specified base)
- total = subtotal + tax
- rounding = apply configured rounding to total

All operations via decimal library (e.g., decimal.js / Prisma Decimal / PostgreSQL numeric).

## Gold Price Management

- Admin manual update.
- Future external provider integration via adapter interface.
- Store gold price history with timestamp and source.
- Price validity/expiration: quotes may expire; revalidate at checkout/payment.

## Price Quote

- Generate a PriceQuote with all components and rule version and timestamp.
- Quote has validity window.
- Cart item references quote; recompute/validate at checkout.

## Cart → Checkout → Payment Flow

1. Add to cart: create/refresh price quote; store quote reference and computed total.
2. Checkout: revalidate gold price and rules; if changed, update cart prices and notify user; require acknowledgment.
3. Payment initiation: recompute final payable amount server-side; compare with client; reject if mismatch/outdated.
4. Payment verification: verify paid amount equals server-computed amount; reject otherwise.
5. Order creation: store immutable price snapshot.

## Immutable Price Snapshot (per order item)

- goldPriceAtPurchase (Decimal)
- weightGram (Decimal)
- makingCharge (Decimal)
- profit (Decimal)
- tax (Decimal)
- otherCosts (Decimal)
- finalAmount (Decimal)
- pricingRuleVersion
- calculationTimestamp
- roundingConfig

## Handling Price Changes

- Never allow payment of outdated price without validation.
- If price changed after cart add, block checkout/payment until cart refreshed and user acknowledges.
- Server is source of truth for all amounts.

## Future Provider Integration

- Define GoldPriceProvider interface: getPrice(karat) -> { price, timestamp, source }.
- Implement ManualProvider now; ExternalProvider later without pricing engine changes.