-- AlterTable
ALTER TABLE "Product"
ADD COLUMN "pricingMode" TEXT NOT NULL DEFAULT 'live',
ADD COLUMN "profitPercent" DECIMAL(5,2) NOT NULL DEFAULT 7,
ADD COLUMN "taxPercent" DECIMAL(5,2) NOT NULL DEFAULT 10,
ADD COLUMN "lastComputedPrice" DECIMAL(18,2),
ADD COLUMN "lastPricedAt" TIMESTAMP(3);

-- Keep existing manual prices as fallback; enable live mode when weight exists.
UPDATE "Product"
SET "pricingMode" = CASE WHEN "netWeight" > 0 THEN 'live' ELSE 'manual' END;
