# ShopHub Mini — Orders completion

## Install
1. Commit/back up current local changes. This overlay is based on the GitHub Checkout/Cart/Products implementation inspected before packaging.
2. Extract this archive into the project root, merging src and overwriting only the listed files. Existing checkout schema, quote endpoint, quote API function and useCheckout hook remain unchanged; the form now uses the separate order placement endpoint.
3. Run pnpm exec tsc --noEmit, pnpm build and pnpm dev.
4. Use synthetic customer information only. Select COD or simulated payment and press Place demo order. Verify HTTP 201 and My Orders.
5. Use the testing checklist below; then commit and push.

## Flow
Cart → React Hook Form + Zod → usePlaceOrder → POST /api/orders → Checkout placeOrder service → Products repository & Orders repository → public receipt → browser history → subtract purchased quantities from cart → invalidate products query → /orders.

## Status and error contract
201 creates an order; 200 replays an identical successful attempt with unchanged ID; 400 invalid JSON/request/key; 409 stale price, missing product, stock or conflicting idempotency key; 500 unexpected server error. Never return customer details or full shipping address in the response.

## Verification checklist
- Valid COD: receipt confirmed, payment pending, stock decremented, purchased quantities removed.
- Simulated payment: receipt shows simulated_paid; no funds charged.
- Invalid form: no request. Invalid API body: 400.
- Unknown or out-of-stock product: 409; no checkout success; cart stays.
- Changed client total: 409; price is calculated server-side.
- Same UUID and identical valid request sent twice: 201 then 200 with same receipt ID, only one stock deduction. Use DevTools copy as fetch on a successful request and replay unchanged. Same UUID with changed payload: 409.
- Refresh /orders: browser receipt remains (if localStorage available).
- Empty cart: checkout empty state.
- Server restart: inventory and idempotency/order map reset; existing local receipts are only historical demo snapshots.
- Mobile navigation and keyboard access.

## Learning topics
Module boundaries, public interfaces, data modeling, DTOs, order snapshots, service and repository layers, Map, UUID, HTTP status codes, Zod input/output validation, useMutation, derived state, cache invalidation, idempotency, optimistic display versus server confirmation, hydration, local persistence, failure handling and atomicity limits.

## Demo limitations
No database, authentication, real payment, shipment, or durable server-side order history. Server order/stock state and idempotency are only shared within one Node process. The synchronous flow checks stock for the whole batch, deducts once, and rolls back on ordinary save failure, but it is not a database transaction. Retries of identical submissions reuse a key while the form remains mounted; refreshing, losing the key, changing the payload or hitting another instance can create another order. Browser history holds only receipt snapshots, up to 100; do not share device data across users. No publicly enumerable server receipt endpoint. For production use authenticated/guest-token scoped history, a transactional database, durable idempotency with unique constraint, price confirmation, rate limits and real payment webhooks; never use this mock store for real customers.
