# ShopHub Mini

A practical frontend system design revision project built with Next.js, TypeScript, React, Tailwind CSS, TanStack Query and Zustand.

The goal is to understand how a real application is designed, structured and implemented — not just to build an e-commerce UI. Each module documents the design decisions, concepts covered and how they are applied in code.

## Project scenario

| Item | Assumption / constraint |
| --- | --- |
| Development time | 2 days |
| Team size | 3 developers (hypothetical) |
| Catalog size | 5,000 products (design target; currently 15 mock products) |
| Daily active users | 1,000 |
| Requests per user per day | 20 |
| Daily API requests | 20,000 |
| Average RPS | ~0.23 |
| Peak RPS | ~1.16 (5x average) |
| Deployment | Single application |
| Infrastructure budget | ₹0 |

These are design assumptions, not measured production traffic.

## Architecture

**Modular Monolith** — one application and one deployment, with business modules that own their data models, logic and public interfaces.

We chose this instead of Micro Frontends because the team is small, deployment is shared, and independent frontend builds would introduce unnecessary integration and operational complexity.

```text
src/
├── app/               # Routing, layout and HTTP API endpoints
├── features/
│   ├── products/      # Products domain and public interfaces
│   ├── cart/          # Guest cart domain and public interface
│   ├── checkout/      # Checkout form, validation and orchestration
│   └── orders/        # Order snapshots and receipt history
└── shared/            # Reusable hooks, providers and utilities
```

Rules:

- Keep feature-specific business logic inside its owning module.
- Keep generic, reusable utilities in Shared.
- Import other modules through their public entry points.
- Keep server-only logic separate from client-facing modules.
- Avoid circular dependencies and unnecessary coupling.

## Module roadmap

- [x] Products — catalog, search, filtering, pagination and optimization
- [x] Cart — client state, persistence and cart business rules
- [x] Checkout — validation and simulated order placement
- [x] Orders — demo receipt history

## Module 01 — Products

### What we built

- Browse products in a responsive product grid.
- Search products by name (case-insensitive).
- Filter products by category.
- Paginate results on the server.
- Display product images, prices and stock availability.
- Handle loading, error, retry, empty and success states.
- Reduce unnecessary requests using search debouncing and caching.
- Support cancellation of inactive in-flight queries.

### Module structure

```text
src/features/products/
├── api/
│   └── fetch-products.ts
├── components/
│   ├── product-catalog.tsx
│   ├── product-grid.tsx
│   └── product-card.tsx
├── hooks/
│   └── use-products.ts
├── model/
│   └── product.types.ts
├── server/
│   ├── mock-products.ts
│   ├── product-repository.ts
│   └── index.ts
└── index.ts
```

The tree shows the active catalog implementation. Earlier standalone search, filter, pagination and URL-parameter components/hooks also exist in the repository.

### How data flows

```mermaid
flowchart TD
    A[ProductCatalog: search and category] --> B[Debounced search]
    B --> C[ProductResults: pagination]
    C --> D[useProducts: TanStack Query]
    D -->|Cache miss or refetch| E[fetchProducts]
    E --> F[GET /api/products]
    F --> G[getProducts repository]
    G --> H[Mock product data]
    H --> G
    G --> F
    F --> E
    E --> D
    D -->|Data and query states| I[ProductGrid and ProductCard]
```

### Topics covered and practical implementation

| Concept | How we applied it | Why it matters |
| --- | --- | --- |
| Functional and non-functional requirements | Defined catalog features, latency, responsive UI and reliability goals | Clarifies scope and quality expectations |
| Capacity estimation | Estimated request volume, average and peak RPS, storage and transfer | Guides architecture choices |
| Modular Monolith | Feature-based folders and one deployment | Reduces operational complexity |
| Module ownership and encapsulation | Products owns its types and repository; shared utilities remain generic | Improves maintainability |
| Public interfaces | `products/index.ts` and `products/server/index.ts` | Separates public exports from internal implementation |
| TypeScript data contracts | `Product`, `ProductQueryParams`, `ProductResponse` | Consistent request and response shapes |
| Repository pattern | `getProducts()` filters and paginates the mock data | Separates data access from HTTP handling |
| REST API and validation | `GET /api/products` validates page and limit | Rejects invalid requests |
| Server-side search and pagination | `filter()`, `includes()`, `slice()` | Reduces response size and rendering |
| Async programming | `fetchProducts()` uses async/await, Promise and URLSearchParams | Keeps API logic outside the UI |
| Server state management | `useProducts()` uses TanStack Query | Handles caching, fetching and errors |
| Query keys | `["products", params]` | Separates cached results by search, category and page |
| Debouncing | Generic `useDebounce()` with a 500 ms delay | Reduces requests during continuous typing |
| Request cancellation | TanStack Query passes an AbortSignal into fetch | Can stop unnecessary pending client requests |
| React state and composition | Catalog, results, grid and card components | Separates responsibilities |
| Pagination reset | ProductResults key changes when search or category changes | Resets the local page to 1 |
| UI states | Loading, error with retry, empty, success and background updates | Improves reliability and user feedback |
| Image optimization | Five 600 × 600 compressed JPEGs and Next.js Image | Reduces asset transfer and improves layout stability |
| Accessibility | Semantic markup, labels, status messages and focus styles | Supports keyboard and assistive technology users |
| Money representation | Prices stored as integer paise and formatted using Intl.NumberFormat | Avoids unnecessary decimal currency arithmetic |

### API contract

```http
GET /api/products?search=keyboard&category=electronics&page=1&limit=20
```

| Parameter | Default | Description |
| --- | --- | --- |
| search | Empty | Optional product name search |
| category | Empty | Optional category filter |
| page | 1 | Positive integer |
| limit | 20 | Integer between 1 and 100 |

Response fields: `products`, `total`, `page`, `limit`, `totalPages`.

Invalid page or limit returns HTTP 400.

### Search optimization

1. The input updates immediately as the user types.
2. A 500 ms debounce waits until typing pauses before updating the search query.
3. A new search or category resets pagination through the ProductResults component key.
4. TanStack Query checks the cache for the matching query key.
5. Requests are made when data needs fetching; an inactive pending query can be aborted through its signal.

| Query setting | Value |
| --- | --- |
| staleTime | 60 seconds |
| gcTime | 5 minutes for inactive queries |
| retry | 1 |
| refetchOnWindowFocus | false |

Debouncing reduces requests before they start; caching reuses fetched data; cancellation can abort pending requests. A slow typist can still trigger multiple searches.

### Architecture and implementation revision

- Local UI state: search, category and pagination.
- Server state: product API responses managed by TanStack Query.
- Data source: in-memory mock array, not a production database.
- Search and filter run before pagination.
- Prices and stock are server-owned data; currency is formatted at the UI boundary.
- The repository can later switch to a database without requiring ProductCard changes if the public data contract remains compatible.

### Current limitations

- 15 mock products rather than a real 5,000-product database.
- Search uses linear array filtering, not a database index.
- Performance targets have not been verified by load testing.
- API response types are compile-time contracts, not runtime schema validation.
- Module boundaries are conventions rather than enforced import rules.
- Full automated application testing, authentication, durable server-side order persistence and real payments remain outside the completed demo scope.

## Module 02 — Cart

### What we built

- Add products to a guest cart from the Products module.
- Increase quantity when an existing product is added again.
- Prevent adding unavailable products or exceeding the last known stock.
- Increase, decrease, remove and clear cart items.
- Show a synchronized cart count in the application header.
- Calculate item subtotals and the cart subtotal in integer paise.
- Restore saved cart items after a page refresh using LocalStorage.
- Render hydration-aware loading, empty and populated cart states.
- Display a responsive cart list and order summary on `/cart`.

### Module structure

```text
src/features/cart/
├── components/
│   ├── add-to-cart-button.tsx
│   ├── cart-count.tsx
│   ├── cart-hydration.tsx
│   ├── cart-item.tsx
│   ├── cart-summary.tsx
│   └── cart-view.tsx
├── hooks/
│   └── use-cart-hydrated.ts
├── model/
│   ├── cart.types.ts
│   ├── cart.store.ts
│   └── cart.selectors.ts
└── index.ts
```

The App layer owns `src/app/cart/page.tsx` and connects the header to the Cart module through its public interface.

### How data flows

```mermaid
flowchart TD
    A[Products: ProductCard] --> B[Cart public interface]
    B --> C[AddToCartButton]
    C --> D[Zustand cart actions]
    E[CartItemRow controls] --> D
    D --> F[Cart items: single source of truth]
    F --> G[Selectors: count and subtotal]
    G --> H[Header CartCount]
    G --> I[CartSummary]
    F --> J[CartView and CartItemRow]
    F --> K[Persist middleware]
    K --> L[LocalStorage]
    M[RootLayout: CartHydration] --> N[Rehydrate saved items]
    L --> N
    N --> F
```

### Topics covered and practical implementation

| Concept | How we applied it | Why it matters |
| --- | --- | --- |
| Requirements and business rules | Defined adding, removing, stock limits, quantity changes and persistence | Keeps cart behavior predictable |
| Local vs global vs server state | Local UI state uses React, guest cart uses Zustand, products API uses TanStack Query | Selects the appropriate state owner and tool |
| Single Source of Truth | One Zustand store owns the guest cart items | Keeps header, cart rows and summary consistent |
| TypeScript data modeling | `CartItem`, `CartState`, `CartActions`, `CartStore` | Separates stored data from operations |
| Utility and intersection types | `Omit<CartItem, "quantity">` and `CartState & CartActions` | Creates reusable, strongly typed contracts |
| Zustand actions | `addItem()`, `removeItem()`, `increaseQuantity()`, `decreaseQuantity()`, `clearCart()` | Centralizes cart business logic |
| Immutable updates | Array spread, object spread, `find()`, `map()`, `filter()` | Avoids direct mutation of existing state |
| Derived state | `selectCartItemCount()` and `selectCartTotal()` use `reduce()` | Avoids maintaining duplicate calculated values |
| Selective subscriptions | Components select only their required state or actions | Reduces unnecessary store-driven renders |
| Persistence | Zustand `persist` middleware saves only items under `shophub-cart` | Preserves guest cart data across refreshes |
| Hydration and rehydration | `skipHydration`, `CartHydration` and `rehydrate()` | Aligns the initial server and client state |
| External store subscriptions | `useCartHydrated()` uses `useSyncExternalStore` with hydration lifecycle callbacks | Prevents cart controls from running before normal restoration completes |
| Cross-module communication | ProductCard passes an `AddCartItem` object to Cart's exported button | Maintains module ownership without importing Cart internals |
| Component composition | CartView composes CartItemRow and CartSummary | Keeps UI responsibilities separate |
| Conditional rendering | Loading, empty and populated cart states | Avoids misleading empty states while restoring |
| Accessibility and responsiveness | Button labels, live regions, disabled controls and responsive layout | Improves usability across devices |
| Money representation | Store prices and calculate subtotals in integer paise; format at display time | Keeps pricing calculations consistent |

### Cart business rules

| Action | Behavior |
| --- | --- |
| Add a new available product | Insert a new item with quantity 1 |
| Add an existing product | Increment quantity within the supplied stock limit |
| Add an out-of-stock product | Leave the cart unchanged |
| Increase quantity | Respect the cart item's last known stock |
| Decrease quantity | Keep quantity at a minimum of 1 |
| Remove item | Remove only the matching product ID |
| Clear cart | Reset the items array |

### Architecture and implementation revision

- Cart owns its data and actions; Products exposes product information and invokes Cart's public UI component.
- The header and cart page subscribe to the same store instead of maintaining independent cart copies.
- Product prices and inventory in the browser are snapshots, not authoritative transaction data.
- The cart does not reserve inventory or require a server request for each quantity change in this MVP.
- Cart subtotal and total quantity are derived from items rather than separately persisted.
- The checkout boundary must revalidate prices, quantity and availability against server-owned data.

### Current limitations

- Guest cart is tied to the browser and origin; there is no account or cross-device synchronization.
- Persisted data does not have runtime schema validation or explicit corrupted-storage recovery. Failed hydration may leave controls in their loading state.
- Saved product price and stock may become stale. Checkout must not trust them.
- Delivery charges, tax, discounts and real payments are outside this module.
- Proceed to checkout links to `/checkout`; purchased quantities are removed after confirmed order placement.
- Code has been statically reviewed; automated CI results and independent runtime verification are not available for this commit.

## Module 03 — Checkout

### What we built

- Guest checkout with contact details, shipping address, and simulated payment or COD.
- React Hook Form and Zod for input validation; inferred TypeScript contracts.
- Hydration-aware cart summary, derived pricing and empty state.
- Server-owned price and stock validation with `POST /api/checkout` for quotes.
- TanStack Query mutation and server error handling for order submission through `POST /api/orders`.
- Reject a changed total rather than silently charging a different amount.
- Reuse an idempotency key for an identical retry within the mounted checkout form.

| Concept | Practical implementation |
| --- | --- |
| Runtime validation | Compose Zod schemas and infer TypeScript types |
| UI, API and service boundaries | Form → mutation → route → checkout service |
| Trust boundary | Send IDs and quantities; recompute server prices and stock |
| HTTP contracts | 200 for validation/replay, 201 for creation, 400/409/500 for failures |
| Error handling | Field errors, pending submission state, server errors and retry |

## Module 04 — Orders

### What we built

- Confirm demo orders, generate UUIDs and snapshot product prices and quantities.
- Store order attempts in a single-process in-memory repository.
- Validate the entire stock batch before deduction; compensate for ordinary save failures.
- Return a receipt without contact or address details.
- Remove purchased cart quantities after successful confirmation and invalidate the Products query.
- Display recent receipts on `/orders`, stored only in the current browser (up to 100).

```mermaid
flowchart TD
    A[Checkout form] --> B[usePlaceOrder mutation]
    B --> C[POST /api/orders]
    C --> D[Checkout service]
    D --> E[Products repository: validate and deduct stock]
    D --> F[Orders service and repository]
    F --> G[Order receipt]
    G --> H[Browser receipt history]
    G --> I[Remove purchased quantities]
    G --> J[Invalidate Products query]
    H --> K[My Orders]
```

| Concept | Practical implementation |
| --- | --- |
| Order snapshot | Save item names, unit price, quantity and totals at purchase time |
| Repository and service layers | Separate storage operations from business coordination |
| Idempotency | Identical successful attempt returns the same order ID |
| Data minimization | Receipt has no customer PII |
| Persistence and hydration | Browser-local receipt history; server snapshot until hydration |
| Inventory and consistency | Batch validation, synchronous demo deduction and rollback on ordinary save failure |

### Demo limitations

This is a learning application, not a live store. No actual payments, delivery, authentication, durable database or cross-device history are implemented. In-memory stock, orders and idempotency reset on process restart and are not shared by deployment instances. Browser receipts are historical snapshots, not authoritative server records. Retries after refresh or a new key are not guaranteed idempotent. A production flow requires database transactions, durable scoped idempotency, authenticated or capability-scoped history and payment integration. Use only fictional customer details.

See [SHOPHUB_ORDERS_SETUP.md](SHOPHUB_ORDERS_SETUP.md) for the final test checklist.

## Getting started

```bash
pnpm install
pnpm dev
```

Open http://localhost:3000/products.

Run the available project checks:

```bash
pnpm lint
pnpm exec tsc --noEmit
pnpm build
```

## Learning workflow

For each module: define requirements → design data and boundaries → implement one step at a time → review code → test behavior → revise the concepts → document the result.

Next: return to the system design curriculum after local end-to-end validation.
