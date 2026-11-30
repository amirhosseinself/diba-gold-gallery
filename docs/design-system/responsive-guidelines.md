# Responsive Guidelines — Diba Gold Gallery

**Status:** Phase 5 specification.

## Breakpoints (Tailwind defaults)
- sm: 640px
- md: 768px
- lg: 1024px
- xl: 1280px
- 2xl: 1536px

## Mobile-First Strategy
- Design for mobile first; enhance for larger screens.
- Touch targets min 44px.
- Bottom sheets for filters/menus on mobile.
- Sticky add-to-cart bar on product detail.
- Horizontal scroll for carousels.
- 2-column product grids on mobile, 3–4 on desktop.

## Navigation
- Mobile: hamburger + drawer; mega menu collapses to accordion.
- Desktop: full mega menu on hover/click.

## Images
- Responsive srcset via next/image.
- Lazy loading below fold.

## Testing
- Test at 320, 375, 768, 1024, 1440 widths.