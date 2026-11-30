# Payment Architecture — Diba Gold Gallery

**Status:** Conceptual. Gateway provider undecided.

## Design

- Provider-independent payment adapter (PaymentGateway interface).
- Support initiation, verification, callback (webhook), refund.
- Idempotent callbacks to prevent duplicate processing.
- Persist payment records with status: pending, successful, failed, refunded.
- Reconcile payment with order and inventory.

## Flow

1. Checkout creates order in "pending payment" state and reserves inventory.
2. Payment adapter initiates transaction with gateway; returns redirect/params.
3. Customer pays on gateway.
4. Gateway callback/webhook verifies signature and idempotency key.
5. Server verifies amount matches order total; updates payment/order status.
6. On success: confirm order, finalize inventory deduction.
7. On failure/expiry: release inventory reservation, mark order cancelled/failed.

## Security

- Verify gateway signatures.
- Idempotency keys per transaction.
- Server-side amount validation.
- No client-trusted amounts.

## Iran-Specific Considerations

- Iranian banking gateways; provider selection pending owner approval and evidence.
- Fallback manual workflows if gateway unavailable (documented later).