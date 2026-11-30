# Inventory Architecture — Diba Gold Gallery

**Status:** Conceptual. Single store; no multi-branch inventory.

## Design

- Track stock per product variant.
- Reservation during checkout (temporary hold).
- Release on payment failure/expiry.
- Final deduction on payment success.
- Audit log for all inventory changes.

## Rules

- Prevent overselling via atomic reservation checks.
- Reservation expiry window configurable.
- Failed/expired payments release reserved stock.
- Manual admin adjustments audited.
- Single store now; schema allows future multi-branch migration (branch_id nullable/optional with default store).