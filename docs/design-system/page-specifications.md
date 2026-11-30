# Page Specifications — Diba Gold Gallery

**Status:** Phase 4 UX specification (documentation only).

## Common Layout
- Header: top bar (gold price, phone), logo, search, wishlist, cart, account; mega menu.
- Footer: links, support, social, copyright.
- RTL Persian; responsive.

## 1. Homepage
- Purpose: Brand showcase, category entry, promotions, trending products.
- Target: All visitors.
- Layout: Hero banner; category tiles; featured collections; promotion/best-seller sections; new arrivals; trust/support.
- Components: Hero carousel, category grid, product carousel, collection cards, newsletter (optional).
- Interactions: navigate to categories/products/collections; search.
- Loading: skeletons for product grids.
- Empty: fallback static categories.
- Mobile: stacked sections, horizontal scroll carousels.
- SEO: title/meta, Organization schema, canonical.
- Related: category listing, product detail, collections.

## 2. Product Listing
- Purpose: Browse/filter/sort products by category.
- Target: Shoppers.
- Layout: breadcrumb, title, count, filter drawer/panel, sort, product grid, pagination.
- Components: Breadcrumb, FilterPanel (price range, subcategory checkboxes), SortSelect, ProductCard, Pagination.
- Interactions: apply/reset filters, sort, paginate, open product.
- Loading: skeleton grid.
- Empty: "no results" + trending suggestions.
- Error: retry.
- Mobile: filter bottom sheet; 2-column grid.
- SEO: canonical; filters noindex; pagination links.
- Related: product detail, search.

## 3. Product Detail
- Purpose: Present jewelry product with weight/karat/price and purchase.
- Target: Shoppers.
- Layout: gallery; title; price block; variant selector; specs; size guide; add to cart; shipping info; description; related products.
- Components: ImageGallery, VariantSelector, PriceBlock, SpecsList, SizeGuideModal, AddToCartButton, ShippingInfo, RelatedProducts.
- Interactions: select variant, view gallery, add to cart, open size guide.
- Loading: skeleton.
- Error: product not found.
- Mobile: stacked; sticky add-to-cart bar.
- SEO: Product schema, canonical.
- Related: listing, cart.

### Jewelry-Specific Price Display
- Show: gold purity (karat), net gold weight (after stone deduction), making charge, current gold price, other costs, final calculated price, price validity timestamp.
- If price changed since page load: show notice and refresh.
- Price breakdown expandable.

## 4. Search Results
- Purpose: Display search matches.
- Target: Shoppers.
- Layout: search bar, results grid, empty state with trending.
- Components: SearchInput, ProductCard, EmptyState.
- Mobile: full-width search.
- SEO: noindex for query pages (optional).

## 5. Cart
- Purpose: Review selected items and proceed.
- Target: Shoppers.
- Layout: item list (image, name, variant, qty, price), summary (subtotal, shipping, total), actions.
- Components: CartItemRow, QuantitySelector, CartSummary, EmptyCartState.
- Interactions: update qty, remove, proceed to checkout.
- Empty: trending searches/products.
- Mobile: stacked items.
- SEO: noindex.

## 6. Checkout
- Purpose: Complete purchase.
- Target: Shoppers.
- Layout: steps: shipping info, address, shipping method, payment, review/confirm.
- Components: StepIndicator, AddressForm, ShippingMethodSelector, PaymentMethodSelector, OrderSummary.
- Interactions: validate, submit, redirect to gateway.
- Loading: processing state.
- Error: validation + payment failure.
- Mobile: single column.
- SEO: noindex.

## 7. Customer Account (Dashboard)
- Purpose: Manage profile, addresses, orders, wishlist.
- Target: Logged-in customers.
- Layout: sidebar/nav + content area.
- Sections: profile, addresses, orders list, order detail, wishlist.
- Components: ProfileForm, AddressCard, OrderTable, OrderStatusTimeline, WishlistGrid.
- Mobile: tabbed navigation.
- SEO: noindex.

## 8. Wishlist
- Purpose: Saved products.
- Target: Logged-in customers.
- Layout: product grid with remove action.
- Empty: suggestions.
- Mobile: 2-column.

## 9. Blog
- Purpose: Content/SEO.
- Target: All visitors.
- Layout: post list/grid, categories, post detail with content.
- Components: BlogCard, CategoryFilter, RichTextContent.
- Mobile: single column.
- SEO: article schema, canonical.

## 10. Admin Dashboard
- Purpose: Manage catalog, orders, customers, content, settings.
- Target: Admins.
- Layout: sidebar + data tables/forms.
- Sections: products, orders, customers, blog, pricing, inventory, settings.
- Components: DataTable, Forms, StatusBadges, Charts (optional).
- Mobile: responsive but desktop-first.
- SEO: noindex (auth-gated).