# Database Design — Diba Gold Gallery (Conceptual)

**Status:** Conceptual schema. No Prisma/migrations yet. Decimal for money/weight.

## Entities & Key Fields

- **User**: id, phone (unique), name, email (optional), role, created_at, updated_at.
- **Address**: id, user_id, title, recipient, phone, province, city, street, postal_code, is_default.
- **Category**: id, parent_id (nullable), name, slug (unique), sort_order, is_active.
- **Collection**: id, name, slug (unique), description, image, is_active.
- **Product**: id, category_id, name, slug (unique), description, karat, weight_gram (Decimal), is_active, created_at.
- **ProductVariant**: id, product_id, name, sku (unique), gold_color, size, stock (int), is_active.
- **ProductImage**: id, product_id, url, alt, sort_order.
- **CollectionProduct**: collection_id, product_id, sort_order (composite PK).
- **GoldPrice**: id, karat, price_per_gram (Decimal), source, recorded_at.
- **PricingRule**: id, name, version, making_charge_type, making_charge_value (Decimal), profit_type, profit_value (Decimal), tax_rate (Decimal), rounding_mode, rounding_precision, is_active, effective_from, effective_to.
- **PriceQuote**: id, product_variant_id, gold_price_id, pricing_rule_id, gold_cost, making_charge, profit, other_costs, tax, total, valid_until, created_at.
- **Inventory**: id, product_variant_id (unique), quantity (int), reserved (int), updated_at.
- **Cart**: id, user_id (nullable), session_id (nullable), created_at, updated_at.
- **CartItem**: id, cart_id, product_variant_id, quantity, price_quote_id.
- **Wishlist**: id, user_id.
- **WishlistItem**: id, wishlist_id, product_id (unique per wishlist).
- **Order**: id, user_id, status, subtotal, tax, shipping_cost, total, currency, price_snapshot_ref, created_at, updated_at.
- **OrderItem**: id, order_id, product_variant_id, quantity, unit_price (Decimal), weight_gram (Decimal), making_charge, profit, tax, other_costs, final_amount, pricing_rule_version, calculation_timestamp.
- **Payment**: id, order_id, provider, status, amount (Decimal), idempotency_key (unique), gateway_ref, created_at, updated_at.
- **Shipping**: id, order_id, method, cost (Decimal), tracking_number, status, estimated_delivery.
- **BlogCategory**: id, name, slug (unique).
- **BlogPost**: id, category_id, author_id, title, slug (unique), content, excerpt, cover_image, status, published_at, created_at, updated_at.
- **Review**: id, product_id, user_id, rating (1-5), comment, status, created_at.
- **AdminRole**: id, user_id, role.
- **AuditLog**: id, actor_id, action, entity_type, entity_id, diff (json), created_at.
- **StoreSetting**: id, key (unique), value (json), updated_at.

## Relationships

- User 1..* Address.
- Category self-referential (parent).
- Product *..1 Category; 1..* ProductVariant; 1..* ProductImage.
- Collection *..* Product via CollectionProduct.
- ProductVariant 1..1 Inventory.
- Cart 1..* CartItem; CartItem *..1 ProductVariant, *..1 PriceQuote.
- Wishlist 1..* WishlistItem; WishlistItem *..1 Product.
- Order 1..* OrderItem; Order 1..* Payment; Order 1..1 Shipping.
- GoldPrice, PricingRule referenced by PriceQuote and OrderItem snapshot.

## Constraints & Indexes

- Unique: User.phone, Category.slug, Product.slug, ProductVariant.sku, BlogPost.slug, Payment.idempotency_key, StoreSetting.key.
- Indexes: Product.category_id, ProductVariant.product_id, Order.user_id, Order.status, Payment.order_id, GoldPrice.karat+recorded_at, PriceQuote.created_at.
- Deletion policies: soft delete for Product/Category (is_active); cascade for join tables; restrict deletion of referenced GoldPrice/PricingRule.

## Validation Rules

- Weight and money as Decimal with defined precision.
- Rating 1–5.
- Stock non-negative.
- Reserved <= quantity.