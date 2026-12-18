# Game-Arena / Nexus Gaming & Internet Café
## Frontend Development Roadmap & Source of Truth

**Purpose:** This document is the shared reference for developing the Game-Arena frontend. It is intended to keep both the developers and AI coding agents (including Trae and ChatGPT) aligned on the agreed scope, architecture, implementation sequence, constraints, and definition of done.

**Project rule:** When development becomes unclear, stop and return to this document before making architectural or scope decisions. Update the progress section whenever a milestone is completed or an agreed decision changes.

---

## 1. Project objective

Turn the existing Game-Arena frontend from a polished, mostly static prototype into a fully integrated gaming café platform.

The finished product must support three connected experiences:

1. **Public website** – visitors can understand the business, view services and tournaments, and begin using the platform.
2. **Customer portal** – registered customers can manage their profile, bookings, food orders, tournament registrations, teams, and notifications.
3. **Management portal** – authorised staff and administrators can operate the gaming venue and manage its business activities.

These experiences may share one Next.js application, component library, design system, and API client. They must still have distinct navigation, routes, permissions, and workflows.

The backend is the source of truth for business data, prices, payment states, permissions, and operational rules.

## 2. Existing project baseline

The frontend assessment identified the following baseline:

- Next.js 15 App Router, React 19, JavaScript/JSX, Tailwind CSS v4, Motion, and Lucide.
- Approximately 99 JSX components and five routes at the time of assessment.
- The public site and tournament experience have a substantial presentational UI, but most displayed business data comes from local fixtures.
- Authentication is the main existing live API integration. Registration, login, logout, and refresh helpers are present.
- A stations-availability endpoint was successfully probed, but the UI does not yet consume it.
- Booking, food-order, and tournament-registration forms currently simulate success rather than completing backend transactions.
- Payment helper and return-page code exists, but checkout initiation is not connected to the normal customer journeys.
- Customer account features and staff/admin operational screens are largely absent.
- The production build passed during the assessment. Automated test, lint, type-check, and CI coverage were not established in the assessment.

Treat this as the assessment baseline, not as a reason to rewrite the application. Re-check the current repository before changing anything, because implementation may have progressed since the assessment.

## 3. Non-negotiable infrastructure and integration constraints

The following are already configured and integrated. They are **not project deliverables** and must not be rebuilt as part of this roadmap:

- Cloudflare Tunnels.
- Port and tunnel configuration.
- Connectivity between the frontend and the Game-Arena backend.
- The existing Game-Arena backend integration.
- The Ape Payments integration.

Do not create milestones, tasks, or implementation plans to set up ports, create tunnels, or rebuild these integrations. If a deployment issue makes it necessary, verify the existing configuration and report the specific problem; do not redesign or replace it without explicit approval.

### Payment boundary

- The frontend communicates with the Game-Arena backend, not directly with the Ape Payments API.
- The Game-Arena backend creates/coordinates the payment session and returns a hosted `checkoutUrl`.
- The frontend redirects the browser to that hosted checkout URL.
- Never collect, process, or store card details in the frontend.
- Never expose payment secrets or call the payment provider's webhook from the browser.
- A successful browser redirect or return URL does **not** prove that a payment succeeded.
- Payment is considered successful only after the frontend re-reads the relevant payable resource and receives the backend-confirmed payment status, which is driven by verified payment processing/webhooks.

## 4. API and integration conventions

Use the existing frontend API client and the supplied Game-Arena API integration guide as the contract. Do not invent endpoints or response shapes.

Key conventions from the integration guide:

- API routes are under `/api/v1`.
- Roles are `CUSTOMER`, `STAFF`, and `ADMIN`.
- Access JWTs are short-lived and kept in memory only.
- Refresh tokens are held in the HTTP-only `ga_refresh_token` cookie and sent with `credentials: 'include'`.
- Refresh is single-use and rotated. Keep refresh single-flight and retry a failed authorised request only once after a 401.
- Create operations for bookings, food orders, and tournament registrations require an `Idempotency-Key`.
- Monetary values are integer minor units plus a currency. For example, `15000 ZAR` represents R150.00.
- Branch on `error.code`, not `error.message`.
- Collection responses use `{ data, meta }`.
- For payment, call the relevant Game-Arena checkout endpoint for the created resource, with no request body where specified by the API guide, then redirect to the returned `checkoutUrl`.
- After returning from hosted checkout, re-fetch the payable resource and inspect its `paymentStatus`. If it is still pending, poll gently according to the existing payment reconciliation design and API limits.

Before implementing a feature, inspect the API guide and current backend contract for the exact endpoint, payload, response, role requirement, and supported state transitions. If the backend does not support a requested operation, record that as a blocker instead of inventing a frontend-only substitute.

## 5. Development principles

1. **One milestone at a time.** Do not start the next milestone until the current one meets its acceptance criteria or the remaining blockers are explicitly recorded and accepted.
2. **No unnecessary rewrites.** Preserve the existing Next.js, React, Tailwind, component structure, API client, authentication approach, and payment helpers unless a concrete technical reason justifies a change.
3. **Backend is authoritative.** Do not recreate business rules, authoritative prices, booking availability, payment outcomes, order statuses, tournament eligibility, or permissions in the browser.
4. **No fake transaction success.** Remove simulated success paths from real customer transactions. Show success only after backend confirmation.
5. **Idempotent writes.** Use an `Idempotency-Key` for the create operations that require it. Prevent accidental duplicate submissions in the UI as well.
6. **Role-based access.** Hide or block restricted workflows appropriately in the UI, but never treat frontend checks as a replacement for backend authorisation.
7. **Respect existing conventions.** Use the existing API client, error handling, session helpers, design patterns, and component conventions.
8. **Keep components maintainable.** Follow the project's established single-responsibility and file-size rules. Prefer small, intention-revealing components over large files.
9. **Explicit states.** Every data-driven screen should handle loading, success, empty, and error states. Forms should provide validation and actionable error feedback.
10. **No silent scope changes.** Explain proposed scope or architecture changes and get agreement before implementing them.
11. **Verify each change.** Run relevant checks and report what was actually tested. Do not claim an endpoint, role, or workflow works unless it has been verified.
12. **Keep this document current.** Update milestone status, decisions, and known blockers as work progresses.

## 6. Milestone roadmap

### Milestone 1 — Stabilise the existing integration foundation

**Goal:** Make the existing API, authentication, and payment primitives reliable before connecting the customer transaction journeys.

**Scope:**
- Review and stabilise the existing API client and standard error handling.
- Verify access-token memory handling, refresh-cookie behaviour, single-flight refresh, and one-time retry after 401.
- Correct logout/session-state inconsistencies and avoid unnecessary session refresh behaviour where appropriate.
- Review payment-return session restoration and reconciliation helpers.
- Correct known payment helper defects, including polling behaviour around 429 responses and handling of unknown/pending outcomes.
- Ensure pending payment state can be cleared safely and does not become stale.
- Ensure create-request helpers can send idempotency keys where required.
- Remove or isolate any helper behaviour that could present an unverified transaction as successful.

**Out of scope:** Completing the booking, food-order, or tournament-registration user journeys. Those are implemented in Milestones 3–5, including their checkout initiation.

**Acceptance criteria:**
- Authentication behaviour is consistent across login, refresh, authorised requests, and logout.
- Access tokens are not persisted in browser storage.
- Refresh remains single-flight and follows the API contract.
- Payment return handling does not trust the redirect as proof of payment.
- Payment reconciliation has bounded, understandable pending/error behaviour and respects rate limits.
- Idempotency can be supplied to the relevant create operations.
- Relevant tests or repeatable verification steps pass.
- No port, tunnel, or infrastructure rebuild work has been introduced.

### Milestone 2 — Connect the public website to live data

**Goal:** Replace fixture-driven public business information with backend data where the API supports it.

**Scope:**
- Connect gaming stations and availability to the real API.
- Connect food catalogue, categories, and product information to the real API.
- Replace hardcoded business data with backend data where supported.
- Retain static editorial content where it is genuinely content rather than operational data.
- Add loading, error, and empty states.
- Format monetary values consistently in ZAR using the API's minor-unit convention.
- Preserve the existing visual design unless usability requires a change.

**Acceptance criteria:**
- Public station and food information is sourced from the backend where supported.
- Availability shown to customers comes from the backend, not local fixtures.
- Screens handle loading, empty, and failed requests.
- No fixture data is accidentally presented as live business data.
- The public experience remains responsive and visually consistent.

### Milestone 3 — Implement gaming station bookings

**Goal:** Allow a customer to select a station and time, create a real booking, and complete payment through hosted checkout.

**Scope:**
- Build the station/date/time selection journey using live availability.
- Validate selections against backend availability and rules.
- Create bookings through the documented backend endpoint.
- Include the required `Idempotency-Key`.
- Initiate checkout through the Game-Arena backend and redirect to its returned hosted `checkoutUrl`.
- Reconcile payment by re-fetching the booking and checking its backend-confirmed payment status.
- Show clear pending, paid, failed, and actionable error states based on supported backend states.
- Add booking confirmation and, where supported, customer booking history and cancellation.

**Acceptance criteria:**
- A customer can complete a booking using real backend data.
- Duplicate submissions do not create duplicate bookings.
- The frontend never marks a booking as paid based only on a return URL.
- Booking/payment status displayed is based on backend responses.
- Unsupported cancellation or history behaviour is documented rather than simulated.

**Backend dependency (recorded 2026-12-08):** every station currently returns `hourlyRateMinor: null`, so `POST /api/v1/bookings` is answered with `409 BOOKING_STATION_RATE_NOT_CONFIGURED`. The frontend is fully implemented against the documented contract, but no station can be booked online until at least one station has a valid backend rate; until then M3 is functionally implemented but **not end-to-end verified**, and the frontend must not re-submit a request already known to be blocked by this gap. Booking history *is* supported (`GET /api/v1/bookings?page&pageSize`) and is therefore implemented, not documented as unsupported.

**Payment dependency (verified 2026-12-08):** `GET /health` on the configured backend returns `checks.payments: "not_configured"`; per the integration guide §8.10 this means **every checkout returns `503 PAYMENT_PROVIDER_NOT_CONFIGURED`** on this deployment. Hosted payment therefore cannot complete here even once a station rate exists, so a real end-to-end booking/payment test is impossible until Ape Payments credentials are configured on the backend. The frontend already handles this honestly (`PAYMENT_PROVIDER_NOT_CONFIGURED` → "Online payment is not configured yet — please pay at the desk") rather than fabricating a payment.

### Milestone 4 — Implement food and beverage ordering

**Goal:** Allow customers to place real food and beverage orders.

**Scope:**
- Load products and categories from the backend.
- Implement cart behaviour, quantities, and order review.
- Support collection or delivery to a gaming station only as allowed by the backend contract.
- Associate an order with a valid booking if required by backend rules.
- Create the order through the documented endpoint with an `Idempotency-Key`.
- Connect the order to hosted checkout where payment is required.
- Reconcile payment from the backend.
- Add order history and status tracking where supported.

**Acceptance criteria:**
- Product, price, and availability information is backend-driven.
- Orders are created through the real API and are not simulated.
- Duplicate submissions are handled safely.
- Payment status is verified through the backend.
- Order status shown to the customer reflects backend state.

#### Phase 1 audit findings (2026-12-08) — implementation not started

**Verified backend contract** (from the live `/docs-json`, cross-checked against the integration guide §8.4, §8.5, §9, §10):

| Method & path | Access | Notes |
| --- | --- | --- |
| `GET /api/v1/products` | public | `page`/`pageSize` (≤100)/`categoryId`/`search` (≤160); published + available + in-stock only; returns `{ data, meta }` |
| `GET /api/v1/products/{id}` | public | `404 PRODUCT_NOT_FOUND` |
| `GET /api/v1/product-categories` | public | active categories; `GET /{id}` → `404 PRODUCT_CATEGORY_NOT_FOUND` |
| `GET /api/v1/food-orders` | owner | `page`/`pageSize`/`status` |
| `POST /api/v1/food-orders` | owner | throttle 60; **`Idempotency-Key` required**; `201`; body `{ items: [{ productId, quantity }], fulfilmentMethod, bookingId? }` |
| `GET /api/v1/food-orders/{id}` | owner | not-yours → `404` |
| `POST /api/v1/food-orders/{id}/cancel` | owner | throttle 60; optional `{ reason ≤500 }`; `200`; only `PENDING`/`CONFIRMED` |
| `POST /api/v1/food-orders/{id}/checkout` | owner | throttle 20; **no body**; `200` → `PaymentCheckoutResponseDto` (`payableType: FOOD_ORDER`) |

**Response shapes:** `ProductResponseDto { id, categoryId, name, description, imageUrl, priceMinor, currency, createdAt, updatedAt }` (no stock or publish state — the public menu only ever sees sellable items). `FoodOrderResponseDto { id, reference, customerId, bookingId|null, stationId|null, fulfilmentMethod, status, paymentStatus, currency, totalMinor, items[{ id, productId, productName, unitPriceMinor, currency, quantity, lineTotalMinor, createdAt }], cancelledAt, cancellationReason, createdAt, updatedAt }`.

**Enums:** `FoodOrderStatus: PENDING → CONFIRMED → PREPARING → READY → COMPLETED`; `CANCELLED` only from `PENDING`/`CONFIRMED`. `FulfilmentMethod: COUNTER_COLLECTION | STATION_DELIVERY`. `PaymentStatus` is shared with bookings and **has no `FAILED`**. `PayableType` includes `FOOD_ORDER`.

**Error codes:** `FOOD_ORDER_EMPTY`, `FOOD_ORDER_DUPLICATE_PRODUCT`, `FOOD_ORDER_INVALID_QUANTITY`, `FOOD_ORDER_TOO_MANY_ITEMS`, `FOOD_ORDER_TOTAL_TOO_LARGE`, `FOOD_ORDER_CURRENCY_UNSUPPORTED`, `FOOD_ORDER_BOOKING_REQUIRED`, `FOOD_ORDER_BOOKING_NOT_DELIVERABLE`, `FOOD_ORDER_NOT_FOUND`, `FOOD_ORDER_NOT_CANCELLABLE`, `FOOD_ORDER_STATUS_CHANGED`, `FOOD_ORDER_STATUS_TRANSITION_INVALID`, `INSUFFICIENT_STOCK`, `PRODUCT_NOT_FOUND`, `PRODUCT_CATEGORY_NOT_FOUND`, plus the shared `PAYMENT_*` codes and `IDEMPOTENCY_KEY_CONFLICT`.

**Workflow:** ordering requires authentication (bearer). An order may stand alone as a counter collection; `bookingId` is required **only** for `STATION_DELIVERY` (and the linked booking must be deliverable). Multiple products per order are allowed, each line `{ productId, quantity }`, with no duplicate products. **The backend prices and snapshots everything** — no price, name or total is accepted; stock is validated server-side (`INSUFFICIENT_STOCK`). Payment is **not** required before the order is accepted: the order is created `PENDING`/`UNPAID` and payment is optional via `POST /food-orders/{id}/checkout`, reconciled by re-reading the order's `paymentStatus`. Customers retrieve orders via `GET /food-orders` (paginated) and `GET /food-orders/{id}`, with `status` moving only by staff action.

**Confirmed blockers:** none for order creation. The only payment blocker is the deployment-wide one already recorded for M3 — `GET /health` → `checks.payments: "not_configured"`, so `POST /food-orders/{id}/checkout` would answer `503 PAYMENT_PROVIDER_NOT_CONFIGURED`. Thin catalogue data (2 products; 2 of 4 categories empty; all `imageUrl` null) limits what can be demonstrated but does not block implementation. **No cancellation-refund policy has been defined**, so cancellation should be built as a service function only.

**Proposed M4 implementation scope (pending authorisation):**
1. Extend `src/lib/api/catalogApi.js` (or add `src/lib/api/menuApi.js`) with `listProductCategories`, `listProducts({ categoryId, page, pageSize, search })`, and `getProduct(id)`; add `src/lib/api/foodOrdersApi.js` with `createFoodOrder`, `getFoodOrder`, `listMyFoodOrders({ page, pageSize, status })`, `startFoodOrderCheckout`, and `cancelFoodOrder` **as a service function only**.
2. Make the menu render live products: `SnacksDrinksSection` keeps its live category filter and gains a product grid; `MenuItemCard` is reworked to live fields (`priceMinor` + `currency` via `formatCurrency`, `imageUrl` with an honest placeholder since the live catalogue has no images) and wired in; `MenuCategoryFilter` is reused unchanged.
3. Replace the simulated `OrderFoodModal` with a real flow: product picker with quantities, fulfilment choice (counter collection, or station delivery when a signed-in customer has a deliverable booking), review showing the backend-calculated total, submission via `POST /api/v1/food-orders` with one `Idempotency-Key` per intent, auth gate, submit disabled in flight, and error handling by `FOOD_ORDER_*` / `INSUFFICIENT_STOCK` / `401` / `429` codes.
4. Reuse the existing hosted-checkout helpers (`startCheckout`, pending-payment store, `PaymentRecovery`, `readPayableSettlement`) for `FOOD_ORDER` and reconcile from the order's `paymentStatus`; never treat the return URL as payment.
5. Add order history and status display at a customer route mirroring `/bookings` (order reference, items, fulfilment, total, **order status and payment status shown separately**), plus navbar entry points.
6. Delete the now-dead simulation components and the `MENU_ITEMS` fixture once the live menu renders (retaining nothing that can be mistaken for live data).

**M4 acceptance criteria (as already recorded above, to be assessed against the delivery):** product, price and availability are backend-driven; orders are created through the real API and never simulated; duplicate submissions do not create duplicate orders; payment status is verified through the backend; displayed order status reflects backend state. Order creation can be verified end to end once implemented; **payment inside an order cannot be verified on this deployment until Ape Payments is configured** (same blocker as M3), so M4 will be reported the same way: functionally implemented with a documented payment blocker.

#### Phase 2 implementation (2026-12-08) — implemented, **not end-to-end verified**

**API layer.** New `src/lib/api/foodOrdersApi.js`: `createFoodOrder({ items, fulfilmentMethod, bookingId?, idempotencyKey })` → `POST /api/v1/food-orders` with an `Idempotency-Key` and a body of **only** `{ items: [{ productId, quantity }], fulfilmentMethod, bookingId? }` (no price, name or total is ever sent); `getFoodOrder(id)` → `GET /food-orders/{id}`; `listMyFoodOrders({ page, pageSize, status? })` → `GET /food-orders`; `startFoodOrderCheckout(id)` → `POST /food-orders/{id}/checkout` (delegates to the shared `startCheckout` with `payableType: FOOD_ORDER`, so `resolvePayablePath` and the pending-payment store work unchanged); `cancelFoodOrder({ orderId, reason? })` → `POST /food-orders/{id}/cancel`, **service function only — no customer-facing cancellation UI**. `src/lib/api/catalogApi.js` gained `search` on `listProducts` and a `getProduct(id)`, and its stale "responds with HTTP 500" comment was corrected.

**Live catalogue (§2).** `SnacksDrinksSection` is now `'use client'` and renders live `GET /api/v1/products` through `MenuProductGrid` alongside the existing live `MenuCategoryFilter` and `GET /api/v1/product-categories`. `MenuItemCard` was reworked to live fields: `formatCurrency(priceMinor, currency)` for price and a local `ProductImage` that renders an `UtensilsCrossed` + "NEXUS Café" placeholder when `imageUrl` is `null` (no Unsplash reuse, no invented images), plus an "ADD TO CART" action. No fabricated stock counts; no mock products remain. The old "Catalogue temporarily unavailable" notice is gone.

**Cart and ordering (§3).** Cart state lives in `src/lib/order/useCart.js`, deliberately separate from presentation: it merges duplicate product ids, clamps quantity to 1–99, supports add / increase / decrease / remove / clear, and computes a **display-only** "Estimated total" (`subtotalMinor`) that is never submitted. Presentation is decomposed into `CartLineItem`, `MenuCartBar` (sticky summary, hidden when empty), `FoodOrderReview`, `FoodOrderReviewNotes`, `FoodOrderFulfilmentOptions` and `FoodOrderSubmitButton`, hosted by `FoodOrderModal`. Only `{ productId, quantity }` pairs reach the API; empty carts and invalid quantities cannot be submitted.

**Fulfilment (§4).** `COUNTER_COLLECTION` always works with no booking. `STATION_DELIVERY` is rendered only when a signed-in customer has a booking that `isBookingDeliverable` narrows to (id + stationId + `CONFIRMED`); the backend remains the authority, no station id is invented, and a linked-booking rejection is surfaced as a readable message via `describeFoodOrderError`.

**Auth and submission (§5).** Menu browsing stays public; submission is gated on the existing session (`onRequireAuth` opens the existing auth modal). `useFoodOrderSubmission` owns one `Idempotency-Key` per distinct order intent — keyed on a JSON signature of `{ items, fulfilmentMethod, bookingId }` — reused on retry and regenerated when that signature changes, with an `inFlightRef` lock so duplicate clicks cannot double-submit; the submit button is disabled while in flight. Errors are handled by `error.code` in `src/lib/order/foodOrderErrors.js`, covering `FOOD_ORDER_EMPTY`, `FOOD_ORDER_DUPLICATE_PRODUCT`, `FOOD_ORDER_INVALID_QUANTITY`, `FOOD_ORDER_TOO_MANY_ITEMS`, `INSUFFICIENT_STOCK`, `PRODUCT_NOT_FOUND`, `FOOD_ORDER_BOOKING_REQUIRED`, `FOOD_ORDER_BOOKING_NOT_DELIVERABLE`, `IDEMPOTENCY_KEY_CONFLICT`, `401` and `429` (with `details.retryAfterSeconds`). Stock/quantity failures set `reviewCart` so the customer is sent back to review rather than shown a confirmation. No confirmation is rendered unless the backend returned a created order.

**Confirmation and payment (§6).** `FoodOrderConfirmation` shows only backend values: `reference`, each `quantity × productName` with `lineTotalMinor`, backend `totalMinor`, fulfilment method, and **order status and payment status as separate rows** (`src/lib/order/foodOrderStatus.js`; payment labels reuse the shared `describePaymentStatus`, which has no `FAILED`). `FoodOrderPaymentActions` reuses the existing hosted-checkout infrastructure, redirects to the returned `checkoutUrl`, never calls Ape Payments, never touches card data, and never treats the return URL as payment. `503 PAYMENT_PROVIDER_NOT_CONFIGURED` and the other `PAYMENT_*` codes are surfaced honestly, and an "Pay at the counter" fallback is offered — **a successfully created order is preserved and the customer is never told the order failed**. Order creation does not depend on payment configuration.

**Order history (§7).** `src/app/orders/page.jsx` mirrors `/bookings` and renders `GET /api/v1/food-orders?page&pageSize` through `OrderHistory` (+ `OrderHistoryCard`, `OrderHistoryPagination`, `OrderHistorySignInPrompt`): reference, date, items, total, fulfilment method, order status and payment status, with pagination, loading, error, empty and unauthenticated states. An "Orders" entry was added to `AccountMenu` (desktop) and `MobileMenu` (mobile). No cancellation action is exposed.

**Simulation removed (§8).** `OrderFoodModal.jsx`, `OrderFoodForm.jsx` and `OrderConfirmation.jsx` were deleted, along with the `MENU_ITEMS` fixture and the `MenuItem` typedef, after `Grep` confirmed no remaining references (the new components use distinct names, e.g. `FoodOrderModal` / `FoodOrderConfirmation`).

**Verification performed (2026-12-08):** `npm run build` passes (exit 0, 9 routes incl. `/orders` at 2.86 kB). Live read-only probes: `GET /api/v1/products?pageSize=100` → 200, `meta.total: 2` (`Salt & Vinegar Chips 125g` 1800 ZAR, `Energade Sports Drink 500ml` 2500 ZAR, both `imageUrl: null`); `GET /api/v1/product-categories` → 200, 4 active categories. Same-origin proxy: `/api/v1/products` → 200; `/api/v1/food-orders` (unauthenticated) → `401 UNAUTHENTICATED`. Pages `/`, `/orders`, `/bookings` → 200. Static checks: no `OrderFoodModal` / `OrderFoodForm` / `OrderConfirmation` / `MENU_ITEMS` / `MenuItem` references remain, and no `images.unsplash.com` reference exists in the menu/product code (remaining Unsplash URLs are only in unrelated hero/gallery/tournament/contact sections). All new and modified files are ≤100 lines (largest: `FoodOrderFulfilmentOptions.jsx` 96, `MobileMenu.jsx` 95, `FoodOrderReview.jsx` 95).

**Not verified (end-to-end):** order creation, idempotency replay, `INSUFFICIENT_STOCK`, order history with a real order, and checkout-error preservation were **not exercised against the live backend**, because doing so requires an authenticated customer session and the brief directs that no unnecessary test orders be created. They are verified by inspection only. **Payment inside an order remains unverifiable on this deployment** while `/health` reports `checks.payments: "not_configured"` (same blocker as M3). Accordingly **M4 is functionally implemented but NOT end-to-end verified.**

### Milestone 5 — Implement the tournament platform

**Goal:** Replace fixture-driven tournament interactions with real tournament data and supported registration workflows.

**Scope:**
- Load tournament listings, details, capacity, dates, and status from the backend.
- Implement individual or team registration according to backend support.
- Include the required `Idempotency-Key` for registration creation.
- Connect registration checkout and payment reconciliation where applicable.
- Add registration history and withdrawal/cancellation only where supported.
- Connect results, leaderboards, brackets, prize information, and live information only to documented backend capabilities.
- Clearly distinguish unavailable or not-yet-supported tournament features from live features.

**Acceptance criteria:**
- Tournament listings and details use live API data where supported.
- Registration is a real backend transaction.
- Duplicate registrations are prevented or safely handled according to backend rules.
- Payment is reconciled using backend-confirmed state.
- Results and competition data are never invented or presented as live without a source.

#### Phase 1 audit findings (2026-12-08) — implementation not started

Audit only; no application files were changed. Verified against the live OpenAPI document (`GET /docs-json`, 299 KB) and read-only probes. **No registration, withdraw, checkout or result write was performed.**

**Existing frontend tournament functionality.** Two live surfaces share one fixture:

- **Home page section** — `HomeView` → `TournamentSection` (71 lines) renders `TOURNAMENTS` (a 4-item mock fixture) as one `FeaturedTournamentBanner` plus a grid of `TournamentCard`. Card data is wholly fixture-shaped: `title`/`game`/`prizePool` (string `'R5,000'`), `date`/`time`, `entryFee` (string `'R100 / Player'`), `slotsLeft`/`totalSlots` (a fabricated "SLOTS FILLED" progress bar), `format` (e.g. `'Double Elimination (BO3)'`) and an Unsplash `image`.
- **Dedicated hub route** — `/tournaments` → `TournamentPage` (64 lines) with five tabs: `tournaments` (same mock grid), `leaderboard` (`LeaderboardTable` over `LEADERBOARD_ENTRIES`), `brackets` (`BracketViewer` over `BRACKET_DATA_BY_SIZE`), `prizes` (`PrizeBreakdownCard` over `PRIZE_DISTRIBUTIONS`), `rules` (`TournamentRulesPanel`, static prose). Tab counts are baked from the fixture: `TournamentTabNav` shows `TOURNAMENTS (${TOURNAMENTS.length})`.
- **Navigation** — `Navbar`/`DesktopNav`/`MobileMenu` link `Tournaments` to the home `#tournaments` anchor and route to `/tournaments` via `onOpenTournamentPage`. There is **no** tournament route besides the hub, and **no** customer entries route.
- **Simulated interaction** — `TournamentRegisterModal` → `TournamentRegistrationForm` collects gamertag / team name / email / WhatsApp through `RegistrationField`, `preventDefault()`s, and sets `isSubmitted`; `RegistrationSuccessPanel` then fabricates a random pass: `BRACKET PASS #NX-TRN-{Math.floor(1000 + Math.random() * 9000)}` and the claim "SPOT RESERVED!" / "has been confirmed". **No API call, no auth, no persisted reference.**
- **Fabricated competition data** — `BracketData.jsx` (4 hardcoded brackets with invented teams, seeds, scores and a "live" match), `LeaderboardTable`/`LeaderboardRow`/`LeaderboardFilters` (mock rankings, wins/losses, cash earnings), `PrizeBreakdownCard` (`PRIZE_DISTRIBUTIONS`: percentages, cash values, perks), `LiveBroadcastBanner`/`LiveStreamPanel`/`LiveChatPanel`, `TournamentHubHeader` ("R16,800 MONTHLY PRIZE POOLS", "Track live brackets").
- **Reusable** — `TournamentTabNav` (tab styling), `RegistrationField`, `TournamentCardMedia`, `MatchDetailsModal`, `SectionStateMessage`, `useApiResource`, `formatCurrency`, the payments stack and the whole `/bookings` + `/orders` page pattern. No tournament API service exists. All tournament files are ≤100 lines (largest: `LeaderboardRow.jsx` 96, `TournamentRegistrationForm.jsx` 84).

**Verified backend contract (customer-facing).** Nothing is invented; there is **no bracket, match, live-score, public-participant, leaderboard or prize endpoint** anywhere in the spec.

| Method | Path | Auth | Inputs | Success | Documented errors |
|---|---|---|---|---|---|
| GET | `/api/v1/tournaments` | **public** | `page`, `pageSize` (≤100), `status`, `type` | 200 `PaginatedTournamentResponseDto` | 400 `VALIDATION_FAILED` |
| GET | `/api/v1/tournaments/{id}` | **public** | — | 200 `TournamentResponseDto` | 404 `TOURNAMENT_NOT_FOUND` |
| GET | `/api/v1/tournaments/{id}/results` | **public** | `page`, `pageSize` | 200 `PaginatedTournamentResultResponseDto` | 400 `VALIDATION_FAILED`, 404 `TOURNAMENT_NOT_FOUND` |
| GET | `/api/v1/tournament-registrations` | bearer | `page`, `pageSize`, `status` | 200 `PaginatedTournamentRegistrationResponseDto` | 400, 401 `UNAUTHENTICATED`, 429 `RATE_LIMITED` |
| POST | `/api/v1/tournament-registrations` | bearer | header `Idempotency-Key` (**required**, 8–128), body `CreateTournamentRegistrationDto` | 201 `TournamentRegistrationResponseDto` | 400 `VALIDATION_FAILED`/`IDEMPOTENCY_KEY_REQUIRED`/`IDEMPOTENCY_KEY_INVALID`/`TOURNAMENT_REGISTRATION_SHAPE_INVALID`/`TOURNAMENT_TEAM_*`; 401; 403 `TOURNAMENT_TEAM_*`; 404 `TOURNAMENT_NOT_FOUND`/`TOURNAMENT_ENTRANT_*`; 409 `TOURNAMENT_NOT_ACCEPTING_REGISTRATIONS`/`TOURNAMENT_REGISTRATION_WINDOW_CLOSED`/`TOURNAMENT_CAPACITY_REACHED`/`TOURNAMENT_CAPACITY_BELOW_RESERVED`/`TOURNAMENT_ALREADY_ENTERED`/`IDEMPOTENCY_KEY_CONFLICT`; 429 |
| GET | `/api/v1/tournament-registrations/{id}` | bearer | — | 200 `TournamentRegistrationResponseDto` | 401; 404 `TOURNAMENT_REGISTRATION_NOT_FOUND`; 429 |
| POST | `/api/v1/tournament-registrations/{id}/withdraw` | bearer | body `CancelRegistrationDto` (`reason?`) | 200 `TournamentRegistrationResponseDto` | 401; 404; 409 `TOURNAMENT_REGISTRATION_STATUS_TRANSITION_INVALID`/`TOURNAMENT_REGISTRATION_NOT_WITHDRAWABLE`/`TOURNAMENT_ALREADY_ENTERED`; 429 |
| POST | `/api/v1/tournament-registrations/{id}/checkout` | bearer | **no body** | 200 `PaymentCheckoutResponseDto` | 401; 404; 409 `PAYMENT_PAYABLE_NOT_PAYABLE` (i.e. a **free** tournament)/`PAYMENT_PAYABLE_NOT_ELIGIBLE`/`PAYMENT_ALREADY_SETTLED`/`PAYMENT_CURRENCY_UNSUPPORTED`/`PAYMENT_PROVIDER_REJECTED`; 429; **503 `PAYMENT_PROVIDER_NOT_CONFIGURED`** |

Staff/administrative (Janitor scope, **not** customer functionality): `/api/v1/staff/tournaments` (list/create/get/patch), `/api/v1/staff/tournaments/{id}/status` (lifecycle), `.../registrations` (+ per-entry status), `.../results` (record/correct/delete standings), `.../report`, and `/api/v1/staff/reports/tournaments`. `GET /api/v1/staff/*` returns 403 for customers; drafts are invisible to customers by design (`TOURNAMENT_NOT_FOUND` for a draft).

**Key DTOs.** `TournamentResponseDto`: `id`, `reference`, `name`, `description?`, `gameTitle`, `type`, `status`, `startsAt`, `endsAt?`, `registrationOpensAt?`, `registrationClosesAt?`, `capacity`, `reservedCount`, `placesRemaining`, `entryFeeMinor`, `currency`, `rules?`, `minimumAge?`, `minimumTeamSize?`, `maximumTeamSize?`, `publishedAt?`, `cancelledAt?`, `cancellationReason?`, `completedAt?`, timestamps. `CreateTournamentRegistrationDto`: `tournamentId` (uuid, required), `teamId` (uuid, optional — required shape for a `TEAM` tournament). `TournamentRegistrationResponseDto`: `id`, `reference`, `tournamentId`, `tournamentReference`, `tournamentName`, `tournamentStatus`, `tournamentStartsAt`, `tournamentType`, `customerId`, `teamId?`, `teamName?`, `status`, `paymentStatus`, `amountMinor`, `currency`, `registeredByUserId?`, `expiresAt?`, `confirmedAt?`, `cancelledAt?`, `cancellationReason?`, `rejectionReason?`, `participants[]` (`{ id, userId, displayName, gamingUsername?, role }`), timestamps. `TournamentResultResponseDto` (standings): `id`, `tournamentId`, `registrationId`, `registrationReference`, `tournamentType`, `teamId?`, `teamName?`, `participants[]`, `placement`, `score?`, `notes?`, `recordedByUserId`, timestamps. `Paginated*` wrap `{ data, meta: { page, pageSize, total, totalPages } }`. `PaymentCheckoutResponseDto`: `payableType`, `payableId`, `paymentAttemptId`, `externalReference`, `attemptNumber`, `status`, `amountMinor`, `currency`, `checkoutUrl`.

**Enums.** Tournament `status`: `DRAFT`, `PUBLISHED`, `REGISTRATION_OPEN`, `REGISTRATION_CLOSED`, `IN_PROGRESS`, `COMPLETED`, `CANCELLED`. Tournament `type`: `INDIVIDUAL`, `TEAM`. Registration `status`: `PENDING_PAYMENT`, `CONFIRMED`, `CANCELLED`, `REJECTED`, `EXPIRED`. Shared `paymentStatus`: `UNPAID`, `PAID`, `PARTIALLY_REFUNDED`, `REFUNDED` (**no `FAILED`**). Participant `role`: `CAPTAIN`, `MEMBER`, `SOLO`.

**Customer workflow (verified against the prose contract).** Browsing is **public**. Registration **requires authentication** and is **individual for `INDIVIDUAL` tournaments, captain-submitted team for `TEAM` tournaments** — decided by the tournament's own `type`, not the client. The fee is **snapshotted from the tournament**, so the client never sends an amount; a **free** tournament (`entryFeeMinor: 0`) is **confirmed immediately**, a paid entry waits as `PENDING_PAYMENT` holding its place until a signed Ape webhook flips `paymentStatus` to `PAID` (which moves it to `CONFIRMED`); the place is released if the reservation window lapses. A second live entry for the same person/team is refused by the database, so a retry with a new key cannot double-enter, and a retry with the **same** key returns the same entry. **Capacity** limits are real (`capacity`/`reservedCount`/`placesRemaining`, `TOURNAMENT_CAPACITY_REACHED`). Customers see their own entries at `GET /api/v1/tournament-registrations` and can **withdraw**; they cannot manage tournaments, confirm/reject entries, or record standings — that is staff-only. **Standings are available publicly but only for `COMPLETED` tournaments** and are **staff-recorded** (the API has no bracket/match model to derive them).

**Available live tournament data.** `GET /api/v1/tournaments` returns `{"data":[],"meta":{"page":1,"pageSize":100,"total":0,"totalPages":0}}`; every `status` and `type` filter returns `total: 0`, and an unknown-id results probe returns 404. The backend therefore holds **no published, draft, upcoming, active or completed tournaments, and no registrations, participants, brackets, matches or results**. This is a **data limitation, not a frontend blocker**: the read paths and the whole registration flow can be built and exercised against real 4xx/409 responses today.

**Mock functionality that must be replaced.** `TOURNAMENTS`, `LEADERBOARD_ENTRIES`, `PRIZE_DISTRIBUTIONS` fixtures; `BracketData.jsx` and every `Bracket*`/`Match*` view; `LiveBroadcastBanner`/`LiveStreamPanel`/`LiveChatPanel`; `TournamentCard`/`TournamentCardMedia`/`FeaturedTournamentBanner` field mapping (`prizePool`, `slotsLeft`, `entryFee`, `format`, Unsplash `image`); the simulated `TournamentRegisterModal`/`TournamentRegistrationForm`/`RegistrationSuccessPanel`; `TournamentTabNav` fixture count; the `Tournament`, `TournamentTeam`, `TournamentMatch`, `LeaderboardEntry` and `PrizeDistribution` typedefs.

**Backend dependencies and genuine blockers.** (a) **No bracket/match/leaderboard/prize API** — these tabs have no source and must be removed or clearly marked unavailable, never fed by fixtures. (b) **No live tournament or registration data** — the UI must render honest empty states; end-to-end registration cannot be demonstrated until staff publish a tournament. (c) **`TEAM` registration needs the captain's teams**, exposed only by `/api/v1/teams` (create/list/invite/transfer), for which **no frontend service or UI exists** — a real dependency if team tournaments are in scope. (d) **`GET /health` reports `checks.payments: "not_configured"`** (B2, shared with M3/M4), so `POST /tournament-registrations/{id}/checkout` returns **503 `PAYMENT_PROVIDER_NOT_CONFIGURED`** here; **a free tournament is unaffected** because it is confirmed without checkout. (e) **Unknowns to confirm during implementation:** whether `registrationOpensAt`/`registrationClosesAt` null means "no window", and whether `POST /tournament-registrations` auto-confirms when `entryFeeMinor` is `0` (the prose says it does; it cannot be exercised without a published tournament).

**Recommended M5 implementation scope.** Reuse the M3/M4 pattern end to end.
1. **API service** — `src/lib/api/tournamentsApi.js`: `listTournaments({page,pageSize,status,type})`, `getTournament(id)`, `listTournamentResults(id,{page,pageSize})` (all public), `registerForTournament({tournamentId,teamId,idempotencyKey})`, `listMyRegistrations({page,pageSize,status})`, `getMyRegistration(id)`, `withdrawRegistration({registrationId,reason})`, `startRegistrationCheckout(id)` (delegate to the shared `startCheckout` with `payableType: TOURNAMENT_REGISTRATION` — `resolvePayablePath` **already maps it** to `tournament-registrations`).
2. **Live hub** — replace the fixture grid with `GET /api/v1/tournaments`, keeping `TournamentCardMedia` and the card layout but mapping to `name`/`gameTitle`/`type`/`status`/`startsAt` + `formatCurrency(entryFeeMinor, currency)` + `placesRemaining`/`capacity`; reuse `SectionStateMessage` for loading/empty/error. **Remove** the leaderboard, brackets, prizes and live-broadcast tabs (no API), replacing them with a clearly-labelled "not available" note rather than fixtures; keep **RULES** using backend `rules` when present.
3. **Registration** — auth-gated (existing `onRequireAuth`/auth modal); submit only `{ tournamentId }` for `INDIVIDUAL` and `{ tournamentId, teamId }` for `TEAM`; one `Idempotency-Key` per intent reused on retry; (**decision needed:** expose team tournaments only once a teams capability exists — otherwise support `INDIVIDUAL` first and treat team entry as a follow-up). Map errors by `error.code` (`TOURNAMENT_NOT_ACCEPTING_REGISTRATIONS`, `TOURNAMENT_REGISTRATION_WINDOW_CLOSED`, `TOURNAMENT_CAPACITY_REACHED`, `TOURNAMENT_ALREADY_ENTERED`, `TOURNAMENT_REGISTRATION_SHAPE_INVALID`, `TOURNAMENT_TEAM_*`, `TOURNAMENT_ENTRANT_*`, `IDEMPOTENCY_KEY_CONFLICT`, `401`, `429`).
4. **Confirmation & payment** — show the real `reference`, tournament, `amountMinor`, and **registration status and payment status separately**; **free entry → "You're in", no checkout**; paid entry → hosted checkout via `startRegistrationCheckout`, reconciling through the existing `PaymentSuccessPoller`/`PaymentRecovery` (already type-agnostic), never reading `UNPAID` as failure.
5. **My entries** — `src/app/my-tournaments/page.jsx` (or reuse the hub) listing `GET /api/v1/tournament-registrations` with status/payment status, pagination, empty/error/loading, plus **withdraw** where the backend allows (`TOURNAMENT_REGISTRATION_NOT_WITHDRAWABLE` surfaced); standings only via `GET /api/v1/tournaments/{id}/results` for `COMPLETED` tournaments.
6. **Remove** the mock fixtures/typedefs and the bracket/leaderboard/prize/live components once unreferenced.

**Acceptance criteria (M5).** Listings, details, capacity, dates, entry fee and status are backend-driven; registration is a real authenticated `POST /api/v1/tournament-registrations` with an `Idempotency-Key` and no client-sent amount; free entries confirm without checkout and paid entries reconcile from backend `paymentStatus`; duplicate entries are handled via backend rules; `withdraw` is offered only where the backend supports it; **no bracket, match, score, participant, leaderboard or prize data is displayed without an API source**; empty states are honest when the backend holds no tournaments.

**Files likely created/modified/removed.** Create: `src/lib/api/tournamentsApi.js`, `src/lib/tournament/` (status + error + eligibility helpers), `src/components/tournament/` (list, card, detail, registration, confirmation, payment actions, history, pagination), plus an entries route. Modify: `TournamentSection`, `TournamentPage`/`TournamentTabNav`, `TournamentCard`/`TournamentCardMedia`, `TournamentHubHeader`, `TournamentRegisterModal`/`TournamentRegistrationForm`/`RegistrationSuccessPanel`, `HomeView`/`app/page.jsx`, `AccountMenu`/`MobileMenu` nav, `types.js`. Remove: `BracketData.jsx`, all `Bracket*`/`Match*`/`Live*` components, `Leaderboard*`, `PrizeBreakdownCard`, `PrizePool`, `FeaturedTournamentBanner` (or rework), and the `TOURNAMENTS`/`LEADERBOARD_ENTRIES`/`PRIZE_DISTRIBUTIONS` fixtures.

#### Phase 2 implementation (2026-12-08) — implemented, **not end-to-end verified**

**API layer (§1).** New `src/lib/api/tournamentsApi.js` (62 lines) exposes exactly the seven required functions plus a checkout delegate: `listTournaments({ page, pageSize, status, type })`, `getTournament(id)` and `getTournamentResults(id, { page, pageSize })` (all public); `listMyTournamentRegistrations({ page, pageSize, status })` and `getTournamentRegistration(id)` (bearer); `createTournamentRegistration({ tournamentId, teamId, idempotencyKey })` → `POST /api/v1/tournament-registrations` with the required `Idempotency-Key` header and a body of **only** `{ tournamentId, teamId? }` — **no amount, fee or price is ever sent**, because the backend snapshots the entry fee from the tournament; and `withdrawTournamentRegistration({ registrationId, reason? })` → `POST /api/v1/tournament-registrations/{id}/withdraw`. `startRegistrationCheckout(id)` delegates to the shared `startCheckout` with `payableType: 'TOURNAMENT_REGISTRATION'` (`resolvePayablePath` already maps it), so the M3/M4 hosted-checkout and pending-payment stack works unchanged.

**Live hub (§2).** The fixture grid is gone. `TournamentPage` now renders `TournamentHubHeader` + `TournamentList`, which reads public `GET /api/v1/tournaments` through `useApiResource` (with `TournamentFilters` for the supported `status`/`type` filters and `TournamentPagination`) and maps only backend fields: `name`, `gameTitle`, `type`, `status`, `startsAt`/`endsAt`, `capacity`, `placesRemaining` and `formatCurrency(entryFeeMinor, currency)`. `TournamentCard`/`TournamentCardMedia` show an honest image placeholder when the backend supplies no image (no Unsplash or stock fabrication) and no longer render `prizePool`, `slotsLeft` or a fabricated slots-filled bar. The home page `TournamentSection` reads the same public listing live (3 cards) with loading / error + retry / empty states via `SectionStateMessage`. Because the backend currently holds **zero** tournaments, every surface renders the honest empty state ("No tournaments published yet") rather than mock events.

**Registration workflow (§3).** Browsing stays public; entering is gated on the existing session (`TournamentSignInPrompt` → `onRequireAuth`). `TournamentEntryActions` submits only `{ tournamentId }` for an `INDIVIDUAL` tournament and `{ tournamentId, teamId }` for a `TEAM` one, deciding by the tournament's own `type`. One `Idempotency-Key` is held per intent (`useRegistrationIntent`, keyed `${tournament.id}:${teamId|'INDIVIDUAL'}`) and reused on retry, regenerated when the intent changes, with the button disabled in flight. `TEAM` entry uses the documented customer teams capability: `listMyTeams` (`GET /api/v1/teams`, new `src/lib/api/teamsApi.js`) is narrowed by the documented `captainUserId` to the active teams the caller captains (`TournamentTeamSelect`), and the entry is disabled until one is chosen — **no team id is ever fabricated**, and a customer who captains no team is told so. Errors are mapped by `error.code` in `src/lib/tournament/tournamentErrors.js`, covering `TOURNAMENT_NOT_ACCEPTING_REGISTRATIONS`, `TOURNAMENT_REGISTRATION_WINDOW_CLOSED`, `TOURNAMENT_CAPACITY_REACHED`, `TOURNAMENT_ALREADY_ENTERED`, `TOURNAMENT_REGISTRATION_SHAPE_INVALID`, the `TOURNAMENT_TEAM_*` / `TOURNAMENT_ENTRANT_*` codes, `IDEMPOTENCY_KEY_CONFLICT`, `401` and `429`. `TournamentEntryNotice` + `src/lib/tournament/tournamentEligibility.js` explain any tournament state that is not `REGISTRATION_OPEN` (not-open-yet / closed / full / in-progress / completed / cancelled) instead of offering an action the backend would refuse.

**Free and paid registration (§4).** The backend owns the fee, so nothing is calculated client-side. The panel swaps to the backend's own `TournamentRegistrationResponseDto` (`TournamentRegistrationResult`): the real `reference`, `tournamentName`, `amountMinor` via `formatCurrency`, and **registration status and payment status shown as separate rows**. A free (`entryFeeMinor: 0`) entry is shown confirmed with **no checkout**; a paid entry that still owes money renders `TournamentPaymentAction`, which reuses `startCheckout`, redirects to the backend `checkoutUrl`, calls no payment API directly, handles no card data, and never treats the return URL as payment — state is reconciled by re-reading the registration's `paymentStatus` (a `503 PAYMENT_PROVIDER_NOT_CONFIGURED` keeps the entry intact and shows an honest "online payment unavailable" explanation, never a registration failure).

**My tournaments (§5).** `src/app/my-tournaments/page.jsx` mirrors `/bookings`/`/orders` and renders `GET /api/v1/tournament-registrations?page&pageSize` through `RegistrationHistory` (+ `RegistrationHistoryCard`, `RegistrationHistorySignInPrompt`, `TournamentPagination`): tournament name (linked to `/tournaments/{id}`), registration `reference`, registration date, start date, type, optional team, and **registration status and payment status as separate rows**, with pagination, loading, error, empty and unauthenticated states. A "My Tournaments" entry was added to `AccountMenu` (desktop) and `MobileMenu` (mobile).

**Withdrawal (§6).** `RegistrationWithdrawAction` is rendered only when `canWithdrawRegistration` (live status `PENDING_PAYMENT`/`CONFIRMED` **and** a non-staff-only tournament status) allows it, and it is a **two-step confirmation** (`WITHDRAW ENTRY` → `CONFIRM WITHDRAWAL` / `KEEP ENTRY`) before `POST …/{id}/withdraw`. The returned status is surfaced; the copy promises **no refund** and invents no cancellation policy, and the list reloads from the backend after a withdrawal.

**Results (§7).** Standings are shown only where the backend supports them — `TournamentResults` calls public `GET /api/v1/tournaments/{id}/results` and is rendered on a tournament's own page **only for a `COMPLETED` tournament**; `TournamentResultRow` shows the staff-recorded `placement`, `registrationReference`, display name and optional `score`/`notes`. An empty list shows an honest "no final standings recorded yet" state. No bracket, match, score or leaderboard data is invented anywhere.

**Unsupported competition functionality removed (§8).** 27 `src/components/tournaments/` files were deleted — all `Bracket*` (incl. `BracketData`), `Match*`, `Live*`, `Leaderboard*`, `Prize*`, `FeaturedTournamentBanner`, `TournamentTabNav`, `TournamentRulesPanel`, `TournamentRegisterModal`, `TournamentRegistrationForm`, `RegistrationSuccessPanel`, `RegistrationField`, `GameSelector`, `LayoutModeToggle` and `BracketSizeSelector` — and the `TOURNAMENTS`, `LEADERBOARD_ENTRIES` and `PRIZE_DISTRIBUTIONS` fixtures plus the `Tournament`, `TournamentTeam`, `TournamentMatch`, `LeaderboardEntry` and `PrizeDistribution` typedefs were removed from `src/data/mockData.js` and `src/types.js`. `Grep` confirms no remaining references; the hub is now tournaments + per-tournament results, and entries live under My Tournaments — no tab implies functionality the backend does not have.

**Verification performed (2026-12-08).** `npm run build` passes (exit 0, 10 routes incl. `/my-tournaments` 4.95 kB, `/tournaments` 4.21 kB and the dynamic `ƒ /tournaments/[id]` 7.22 kB; shared JS 103 kB). Read-only live probes: `GET /health` → `{"status":"ok","checks":{"database":"up","payments":"not_configured"}}`; `GET /api/v1/tournaments?page=1&pageSize=100` → `200 {"data":[],"meta":{"page":1,"pageSize":100,"total":0,"totalPages":0}}`; `GET /api/v1/tournaments/{uuid}` → `404 TOURNAMENT_NOT_FOUND`; `.../results` → `404`; `GET /api/v1/tournament-registrations` and `GET /api/v1/teams` anonymously → `401 UNAUTHENTICATED`. Dev-server smoke test: `/`, `/tournaments`, `/tournaments/{uuid}` and `/my-tournaments` all return `200`, with the honest empty state rendering and no fabricated tournament string. Static checks: no `Bracket*` / `Leaderboard*` / `Prize*` / `Live*` / `Match*` / `FeaturedTournament*` / `TournamentTabNav` / `TournamentRegisterModal` / `TournamentRegistrationForm` / `TOURNAMENTS` / `LEADERBOARD_ENTRIES` / `PRIZE_DISTRIBUTIONS` reference remains (the only residual `R5,000`/`shoutcaster` strings are unrelated hero/gallery copy). All new and modified files are ≤100 lines (largest: `MobileMenu.jsx` 96, `TournamentEntryActions.jsx` 95).

**§10 checklist status.** Verified by build + read-only probes: (1) `npm run build`; (3) tournament detail; (4) filtering and empty states; (5) authentication gates (`401` on the entries/teams reads, plus the sign-in prompt); (14) unsupported mock competition features removed; (15) no fabricated tournament or registration data remains. Verified by **inspection only** (no published tournament and no authenticated customer session, and the brief forbids creating unnecessary registrations or payments): (2) live tournament listing renders real rows; (6) individual registration request construction; (7) idempotency handling; (8) free registration does not initiate checkout; (9) paid registration uses the hosted checkout flow; (10) payment reconciliation from backend registration data; (11) registration history with a real entry; (12) withdrawal handling against a live registration; (13) completed-tournament results.

**Not verified (end-to-end) / outstanding dependencies.** **M5 is functionally implemented but NOT end-to-end verified.** (a) The backend holds **no published tournament** (`total: 0`), so no listing, detail, registration, withdrawal or result can be exercised against live data — a **data limitation, not a code defect**; every surface renders an honest empty state. (b) **`/health` reports `checks.payments: "not_configured"`** (blocker **B2**, shared with M3/M4), so a paid entry's `POST …/{id}/checkout` returns `503 PAYMENT_PROVIDER_NOT_CONFIGURED` here (a **free** entry is unaffected, because it never checks out). (c) `TEAM` entry depends on the customer teams capability (`GET /api/v1/teams`); the service and filtering exist, but no team registration can be demonstrated in a deployment with no published tournament. **M5 must not be marked fully verified until a published tournament exists, payments are configured, and a real registration/payment/withdrawal transaction succeeds.**

### Milestone 6 — Build the customer account and community experience

**Goal:** Give customers a secure area to manage their relationship with the gaming café.

**Scope:**
- Customer profile and profile editing where supported.
- Protected customer routes and customer-specific navigation.
- Booking, food-order, and tournament-registration history.
- Teams, membership, and invitations where supported.
- Customer notifications, including relevant tournament/team events.
- Clear unauthenticated, loading, empty, and error states.

**Acceptance criteria:**
- Customer-only pages require an authenticated customer session.
- Customers can only see their own records, as enforced by the backend.
- The frontend handles expired sessions and access failures predictably.
- Every implemented feature maps to a documented backend capability.

#### Phase 1 audit findings (2026-12-08) — implementation not started

Audit only; no application files were changed. Verified against the live OpenAPI document (`GET /docs-json`, 299 KB) and read-only probes. **No customer record was created and no profile was modified.**

**Existing frontend account and authentication functionality.** Authentication is fully real (the only complete live integration in the app), but there is **no profile, account-settings or notifications surface at all**.

- **Provider & session.** `AuthProvider` (`src/lib/auth/AuthProvider.jsx`) wraps every route in `src/app/layout.jsx` and exposes `{ user, status, login, register, logout, ensureSession }`; `status` is `loading`/`authenticated`/`anonymous`. `useAuth` throws outside the provider. On mount `loadExistingSession()` calls `refreshSession()` and resolves to `authenticated`, or (on failure) clears the token and resolves to `anonymous`.
- **Auth API.** `src/lib/auth/authApi.js`: `loginWithPassword` → `POST /auth/login`, `registerCustomer` → `POST /auth/register`, `logoutSession` → `POST /auth/logout` (clears the access token in a `finally`). Each stores `session.accessToken` and returns `session.user`.
- **Forms.** `AuthModal` toggles `LoginForm`/`RegisterForm`; `useAuthSubmission` centralises the loading flag, `code`-driven error branching and `VALIDATION_FAILED.details.fields` extraction. The register form collects **only** `displayName`, `email`, `password` (min 12) although the backend also accepts optional `phone`, `dateOfBirth` and `gamingUsername`.
- **Navigation.** `AccountMenu` (desktop) shows `displayName ?? email` and links to `/bookings`, `/orders`, `/my-tournaments`, plus a sign-out button; the mobile top bar (`NavbarActions`) shows only a sign-in icon, and the `MobileMenu` drawer carries the same three history links. **There is no account/profile/settings entry anywhere.**
- **Routes.** The app has `/`, `/tournaments`, `/tournaments/[id]`, `/bookings`, `/orders`, `/my-tournaments`, `/payment/success` and `/payment/failed`. **No `/account`, `/profile`, `/settings` or `/notifications` route exists**, and no component references a profile, avatar, password change, email verification or dashboard.

**Verified backend account contract.** Confirmed against the OpenAPI document and anonymous probes. Every customer endpoint is **bearer-authenticated**; `/health` → 200 with `checks.payments: "not_configured"`; `/api/v1/customers/me`, `/api/v1/notifications` and `/api/v1/auth/me` all → `401 UNAUTHENTICATED` anonymously.

| Method | Path | Auth | Inputs | Success | Documented errors |
|---|---|---|---|---|---|
| POST | `/api/v1/auth/register` | public | `RegisterCustomerDto` (`email`, `password` 12–128, `displayName` 2–120, `phone?` ≤32, `dateOfBirth?` date, `gamingUsername?` 3–60) | 201 `SessionResponseDto` (+ refresh cookie) | 400 `VALIDATION_FAILED`, 409 `EMAIL_ALREADY_REGISTERED`, 429 `RATE_LIMITED` |
| POST | `/api/v1/auth/login` | public | `LoginDto` (`email`, `password`) | 200 `SessionResponseDto` (+ cookie) | 400, 401 `AUTH_INVALID_CREDENTIALS`, 403 `AUTH_ACCOUNT_SUSPENDED`, 429 |
| POST | `/api/v1/auth/logout` | **public / idempotent** | — | 204 (revokes the cookie session) | 429 |
| POST | `/api/v1/auth/refresh` | cookie `ga_refresh_token` | — | 200 `SessionResponseDto` (rotates the cookie) | 401 `AUTH_REFRESH_TOKEN_INVALID`, 429 |
| GET | `/api/v1/auth/me` | bearer | — | 200 `AuthenticatedUserDto` | 401 `UNAUTHENTICATED` |
| GET | `/api/v1/customers/me` | bearer | — | 200 `CustomerProfileResponseDto` | 401 |
| PATCH | `/api/v1/customers/me` | bearer | `UpdateCustomerProfileDto` (`displayName?`, `phone?`, `dateOfBirth?`, `gamingUsername?`) | 200 `CustomerProfileResponseDto` | 400 `VALIDATION_FAILED`, 401 |
| GET | `/api/v1/notifications` | bearer | `page`, `pageSize` (≤100) | 200 `PaginatedNotificationResponseDto` | 400, 401 |
| POST | `/api/v1/notifications/{id}/read` | bearer | — | 200 `NotificationResponseDto` | 401, 404 `NOTIFICATION_NOT_FOUND`, 409 `NOTIFICATION_NOT_MARKABLE` (broadcast) |
| POST | `/api/v1/notifications/read-all` | bearer | — | 200 `MarkAllNotificationsReadResponseDto` (`markedRead`) | 401 |

Customer teams (bearer, for the community scope): `GET`/`POST /api/v1/teams`, `GET`/`PATCH /api/v1/teams/{id}`, `POST …/{id}/disband`, `GET`/`POST …/{id}/invitations`, `POST …/{id}/invitations/{invitationId}/cancel`, `DELETE …/{id}/members/{userId}`, `POST …/{id}/leave`, `POST …/{id}/transfer-captaincy`, `GET /api/v1/teams/invitations`, `POST /api/v1/teams/invitations/{invitationId}/respond`.

**Endpoints that do NOT exist** (and must not be built): password change or reset, email verification, phone verification, account recovery, customer self-service account deletion/deactivation (`/staff/customers/{id}/suspend|reactivate` are staff-only), profile-image upload, and customer preferences. The spec supports none of them.

**Customer data model and editable fields.** `CustomerProfileResponseDto`: `id`, `email`, `displayName`, `phone`, `dateOfBirth`, `gamingUsername`, `role`, `status`, `createdAt`, `updatedAt` (all required). Editable through `PATCH /customers/me`: **`displayName`** (2–120), **`phone`** (≤32, nullable), **`dateOfBirth`** (`YYYY-MM-DD`, date only, nullable), **`gamingUsername`** (3–60, nullable). Read-only: `id`, `email`, `role` (`CUSTOMER`/`STAFF`/`ADMIN`), `status` (`ACTIVE`/`SUSPENDED`), `createdAt`, `updatedAt`. PATCH semantics: an **omitted** field is left unchanged and an **explicit `null`** clears an optional field; **email, role and status cannot be changed here** and unknown fields are rejected. Changing email is therefore impossible (so no verification flow is needed); **no profile image and no preferences are persisted**. `AuthenticatedUserDto` (the session `user`) is only `id`/`email`/`displayName`/`role`/`status` — the richer profile must be read from `/customers/me`. `NotificationResponseDto`: `id`, `type` (10 tournament/team values), `resourceType`, `resourceId?`, `title`, `body`, `broadcast`, `readAt` (always `null` for a broadcast), `createdAt`.

**Existing history integration.** `/bookings` → `BookingHistory`, `/orders` → `OrderHistory`, `/my-tournaments` → `RegistrationHistory`; each pairs a card, a pagination control and a sign-in prompt, and each already handles loading/error/empty/unauthenticated. There is **no payment-history page** and no aggregated payment endpoint — payment status is per-payable (booking/order/registration), so an account area should surface those statuses from the existing pages rather than invent a payment ledger. A new account area should **link** these three pages, not duplicate them.

**Security and session findings.** The access token is **memory-only** (`tokenStore`, never persisted) and short-lived (`expiresIn` 900 s); the refresh token is an **HttpOnly cookie** (`ga_refresh_token`, scoped to `/api/v1/auth`, single-use and rotated on every refresh, and never returned by any endpoint). `client.js` attaches the bearer token and, on a `401` for a non-`/auth/*` path, performs **one** refresh and replays the request with the same body and `Idempotency-Key`. Expired sessions resolve to `anonymous` and protected pages show a sign-in prompt (client-side gating — there is **no middleware**). Logout calls `POST /auth/logout` (unauthenticated, idempotent, 204) and always clears the token and state; the access token itself stays valid until it expires, by design. **Multi-tab note:** the access token is per-tab memory, but the refresh cookie is shared and single-use, so two tabs refreshing at the same moment can have the second receive `401 AUTH_REFRESH_TOKEN_INVALID` and drop to anonymous — an existing behaviour to be aware of, not changed in this audit.

**Missing or simulated functionality.** Nothing in the account area is **simulated** — authentication is fully real. The gaps are **omissions**: profile viewing/editing, notifications and team management all have **working backend endpoints and no frontend**. The register form omits three optional fields the backend accepts. No fabricated account data, passwords or profile fixtures exist anywhere.

**Genuine blockers and non-blocking dependencies.** No blocker for the recommended scope — `/customers/me` and the notification endpoints are live. **B2** (`checks.payments: "not_configured"`) does not affect profile or notifications, but it does mean any account-area payment display can only ever show backend `paymentStatus`, never a completed payment. **Demonstration limitation:** exercising profile editing and notifications end to end needs a **real authenticated customer account**; the brief forbids creating one, so those paths are verified by inspection and anonymous probes only. The **teams/invitations** capability is real but broad and should be a later slice.

**Recommended M6 implementation scope.**
1. **Profile API service** — `src/lib/api/customersApi.js`: `getMyProfile()` → `GET /customers/me`, `updateMyProfile({ displayName?, phone?, dateOfBirth?, gamingUsername? })` → `PATCH /customers/me`, sending only the fields that changed (and allowing an explicit `null` to clear an optional field).
2. **Account area** — `src/app/account/page.jsx`: read `GET /customers/me`, show **email/role/status read-only** and present an edit form for exactly the four mutable fields, mapping `error.code` (`VALIDATION_FAILED` → per-field messages, `401`, `429`); display the **backend's** returned profile after a save, never a client-side guess.
3. **Account navigation** — add an **Account / Profile** entry to `AccountMenu` (desktop) and `MobileMenu` (mobile), plus a compact account section header.
4. **Account overview** — an account landing that **links** the existing `/bookings`, `/orders` and `/my-tournaments` pages (and shows the session identity) rather than duplicating their history components.
5. **Notifications** — `src/lib/api/notificationsApi.js` (`listNotifications({ page, pageSize })`, `markNotificationRead(id)`, `markAllNotificationsRead()`) plus a notifications list that distinguishes **broadcasts** (rendered as announcements, no read state) from personal messages, with per-item and mark-all read and honest empty/loading/error states.
6. **Defer** team management (create/invite/respond/leave/disband) to a later slice, and optionally enrich `RegisterForm` with `phone`/`dateOfBirth`/`gamingUsername`.
7. **Do not build** anything the API lacks: password change/reset, email or phone verification, account deletion/deactivation, profile images, preferences.

**M6 acceptance criteria (as recorded above, to be assessed against the delivery).** Profile data is read from `GET /customers/me`; edits persist through `PATCH /customers/me` and the UI shows the **backend's** returned profile; only `displayName`/`phone`/`dateOfBirth`/`gamingUsername` are editable while `email`/`role`/`status` are read-only; customer-only routes require a session and a `401` shows a sign-in prompt; notifications use the documented endpoints and broadcasts are presented as announcements; **no invented fields, password/verification/deletion features or profile images**; files stay ≤100 lines.

**Files likely created/modified/removed.** Create: `src/lib/api/customersApi.js`, `src/lib/api/notificationsApi.js`, `src/app/account/page.jsx` (and likely `src/app/account/notifications/page.jsx`), `src/components/account/` (profile header / edit form / field / read-only summary, account sections and nav, notification list / row / sign-in prompt), plus small helpers under `src/lib/account/` if error mapping is needed. Modify: `src/components/auth/AccountMenu.jsx` and `src/components/navbar/MobileMenu.jsx` (account entry), optionally `src/components/auth/RegisterForm.jsx`, and `src/types.js` (add `CustomerProfile` / `Notification` typedefs). Remove: nothing — there is no mock account data to delete.

**Phase 2 implementation (2026-12-08) — delivered; NOT end-to-end verified.**

Delivered:
- **Profile API** — `src/lib/api/customersApi.js`: `getMyProfile()` → `GET /customers/me`; `updateMyProfile(payload)` → `PATCH /customers/me`. The payload builder (`src/lib/account/profileForm.js`) sends **only changed fields**: an emptied optional becomes an explicit `null` (clear) and an untouched field is omitted (unchanged); `email`/`role`/`status`/`id` are never sent.
- **Account overview** — `src/app/account/page.jsx` shows display name, email, phone, gaming username, role, status and "member since" (when present) from the **backend** profile (`AccountIdentityCard`), an edit form (`ProfileEditForm`) and links to the existing `/account/notifications`, `/bookings`, `/orders` and `/my-tournaments` pages (`AccountLinks`) — the histories are **linked, not duplicated**.
- **Profile editing** — `ProfileEditForm` + `useProfileEdit` + `ProfileField`: client validation before submit (`validateProfileForm` mirrors 2–120 / ≤32 / 3–60), field-level errors, `error.code` branching (`VALIDATION_FAILED` → per-field via `ApiError.fieldErrors`, `401`, `429`), submit disabled while in flight, and the displayed profile is re-seeded from the **backend's** PATCH response. `email`, `role` and `status` are shown read-only and are absent from the form; cleared optional fields send `null`.
- **Notifications API** — `src/lib/api/notificationsApi.js`: `listNotifications({page,pageSize})`, `markNotificationAsRead(id)`, `markAllNotificationsAsRead()`. No unread-count endpoint was invented.
- **Notification centre** — `src/app/account/notifications/page.jsx` + `NotificationList` + `NotificationRow` + `useNotifications`: read/unread comes solely from the backend `readAt`; `broadcast === true` rows are shown as **Announcements** and are never offered a read action (`409 NOTIFICATION_NOT_MARKABLE` mapped in `notificationErrors.js`); per-item and mark-all read; server pagination; loading/error/empty states; **no fabricated notifications and no unread badge** (the list response carries no aggregate unread count).
- **Navigation** — `AccountMenu` (desktop) and `MobileMenu` (mobile) gain **Account** and **Notifications** entries alongside the existing Bookings / Orders / Tournaments and Sign out.
- **Registration** — `RegisterForm` now exposes the contract's optional `phone`, `dateOfBirth` and `gamingUsername` (via `RegisterOptionalFields`); blank optionals are omitted from the request, so registration is unchanged when they are left empty and no auth behaviour changed.

Verification performed:
- `npm run build` — **passes**, exit 0, 12 routes including `/account` (4.21 kB) and `/account/notifications` (3.35 kB); lint and type-check clean.
- Live **read-only** probes (production `next start` on `localhost:3000`): `/account`, `/account/notifications`, `/bookings`, `/orders`, `/my-tournaments` → **200**; anonymous same-origin proxy calls to `GET /api/v1/customers/me`, `GET /api/v1/notifications` and `POST /api/v1/notifications/read-all` → **401 `UNAUTHENTICATED`**, so the protected pages fall through to the existing sign-in prompt.
- Code inspection confirms: profile and notification reads/writes use only the documented endpoints and fields; `email`/`role`/`status` are read-only and never submitted; optional fields clear via explicit `null`; broadcasts carry no read action; no mock or fabricated account/notification data exists; every new or changed file is ≤100 lines.

**NOT verified (cannot be, under the brief):** the authenticated end-to-end flows — profile save, clear-optional, `VALIDATION_FAILED` field errors, and notification read / mark-all / pagination against real data — plus the register-form optional fields. All of these require a **real authenticated customer account**, which the brief forbids creating ("Do not create customer records or perform unnecessary live profile writes"), so they are **verified by inspection only**. **M6 must not be marked fully verified until an authenticated customer exercises the profile and notification flows.**

### Milestone 7 — Build the staff operations portal

**Goal:** Give authorised staff the tools required to operate day-to-day venue activities.

**Scope:**
- Staff-specific navigation and protected routes.
- Station management and operational availability.
- Booking management and supported booking status updates.
- Food-order management and kitchen/order queue views.
- Product and category management.
- Inventory and stock adjustments.
- Tournament and registration management, including results where supported.
- Clear operational feedback for successful and failed actions.

**Acceptance criteria:**
- Staff routes and actions are restricted to authorised roles.
- Staff workflows use real backend operations.
- The UI reflects backend state and permissions.
- Operational updates are auditable where the backend provides audit records.
- No customer-facing route accidentally exposes staff functionality.

**Phase 1 audit findings (2026-12-08) — audit only; implementation NOT started.**

*Existing frontend functionality.* There is none. All ten routes are customer-facing (`/`, `/tournaments`, `/tournaments/[id]`, `/account`, `/account/notifications`, `/bookings`, `/orders`, `/my-tournaments`, `/payment/success`, `/payment/failed`). There is no staff dashboard, no admin navigation or layout, no protected staff route, and **no role-based access control anywhere** — a repository-wide search for `role === 'STAFF'|'ADMIN'` (or any `isStaff`/`isAdmin`/`requireRole` guard) finds nothing. The authenticated user object does carry `role` (`CUSTOMER|STAFF|ADMIN`) and `status` (`ACTIVE|SUSPENDED`), and `AccountIdentityCard` renders their labels, but role is display-only. Staff booking, food-order, tournament, station, customer, announcement and reporting surfaces are all absent. The reusable account-scoped pattern is `useApiResource` returning `401 UNAUTHENTICATED` → a per-page `*SignInPrompt`, which a staff portal can reuse unchanged.

*Verified staff / administrative API surface* (34 `/api/v1/staff/*` paths, 11 `/api/v1/catalogue/*` paths, plus the staff write operations on `/api/v1/stations`; all `bearer` JWT). **Authorization is established from endpoint descriptions, not names**, because the OpenAPI document carries no explicit scopes:

| Area | Endpoints | Required role (from descriptions) |
|---|---|---|
| Reporting | `GET /staff/reports/{dashboard,stations,stations/utilisation,bookings,food-sales,inventory,payments,payments/attempts,customers,tournaments}` | STAFF or ADMIN — "venue reports are readable by staff and administrators only" |
| Customers | `GET /staff/customers`, `GET /staff/customers/{id}`, `POST /staff/customers/{id}/suspend`, `POST /staff/customers/{id}/reactivate` | STAFF or ADMIN — "a staff member administers customers; an administrator may administer a privileged account" |
| Customers (privileged) | `PATCH /staff/customers/{id}/role` | **ADMIN only** — "**Administrator-only**" |
| Audit | `GET /staff/audit-logs` | **ADMIN only** — "readable only by an administrator… reading the record… is a separate permission" |
| Bookings | `POST /staff/bookings/{id}/status` | STAFF — venue-wide operation (summary "(staff)"; 403 body is a generic `FORBIDDEN`) |
| Food orders | `GET /staff/food-orders`, `GET /staff/food-orders/{id}`, `PATCH /staff/food-orders/{id}/status` | STAFF — "Every order in the venue" (summary "(staff)"; 403 body generic) |
| Stations | `POST /stations`, `PATCH /stations/{id}`, `DELETE /stations/{id}` | STAFF or ADMIN — "Requires an authenticated `STAFF` or `ADMIN` account" |
| Catalogue / stock | `GET/POST/PATCH/DELETE /catalogue/categories…`, `activate`/`deactivate`, `GET/POST/PATCH /catalogue/products…`, `publish`/`unpublish`, `PATCH …/availability`, `POST …/stock-adjustments`, `GET …/stock-movements` | STAFF — includes unpublished/unavailable items (summary "(staff)"; 403 body generic) |
| Tournaments | `GET/POST /staff/tournaments`, `GET/PATCH /staff/tournaments/{id}`, `POST …/status`, `GET/POST …/registrations`, `POST …/registrations/{registrationId}/status`, `GET/POST …/results`, `PATCH/DELETE …/results/{resultId}`, `GET …/report` | STAFF — "Every tournament in the venue, drafts included" (summary "(staff)") |
| Teams (staff) | `GET/POST /staff/teams`, `GET/PATCH /staff/teams/{id}`, `POST …/disband`, `POST …/members`, `DELETE …/members/{userId}`, `POST …/transfer-captaincy` | STAFF |

Roles = `CUSTOMER | STAFF | ADMIN`; status = `ACTIVE | SUSPENDED`. Privileged accounts are themselves protected: suspend/reactivate/role accept only customer targets (`403 USER_NOT_A_CUSTOMER`), a role change cannot target the caller (`409 USER_SELF_ROLE_CHANGE`) and rejects a no-op (`409 USER_ROLE_UNCHANGED`). Because role and status are read from the database on **every** request (not from the token), a suspension takes effect immediately — so the frontend must not cache a permission and must not infer one from an endpoint name.

*Verified status machines / payloads.* Bookings: `POST /staff/bookings/{id}/status` accepts `PENDING → CONFIRMED|CANCELLED` and `CONFIRMED → COMPLETED|NO_SHOW|CANCELLED` (else `409 BOOKING_STATUS_TRANSITION_INVALID`; same-status `409 BOOKING_STATUS_UNCHANGED`), with optional `reason` used only for `CANCELLED`; `paymentStatus` is never changed and no refund is issued. Food orders: `PATCH /staff/food-orders/{id}/status` accepts `PENDING → CONFIRMED → PREPARING → READY → COMPLETED`, with `CANCELLED` reachable from `PENDING`/`CONFIRMED` only (else `409 FOOD_ORDER_STATUS_TRANSITION_INVALID`); `PREPARING` deducts managed stock in the same transaction. Tournaments: `POST /staff/tournaments/{id}/status` accepts the documented chain `DRAFT→PUBLISHED→REGISTRATION_OPEN→REGISTRATION_CLOSED→IN_PROGRESS→COMPLETED`; anything may move to `CANCELLED`; `COMPLETED`/`CANCELLED` are terminal; optional `cancellationReason`. Registrations: `POST …/registrations/{registrationId}/status` accepts `CONFIRMED|REJECTED|CANCELLED` (`reason` kept only for the latter two). Results: `POST …/results` requires `{ registrationId, placement }` (+ optional `score`, `notes`). Stations: `status` ∈ `AVAILABLE|IN_USE|MAINTENANCE|OUT_OF_SERVICE`, and a station is bookable online only when `hourlyRateMinor` (integer minor units) is set — the server refuses to invent a price. Stock: `POST …/stock-adjustments` requires a non-zero signed `delta`, a `reason` (`STOCK_RECEIVED|WASTAGE|STOCK_COUNT_CORRECTION|RETURNED_TO_SUPPLIER|ORDER_PREPARATION|OTHER`) and an optional `note`. Writes return `400/401/403/404/409` (creates `201`), so every staff UI must branch on `error.code`/`statusCode`.

*Operational workflows the backend actually supports.* (1) List incoming food orders (`GET /staff/food-orders`, filter by `status`) and advance them `PENDING→CONFIRMED→PREPARING→READY→COMPLETED`. (2) List bookings and move `CONFIRMED→COMPLETED/NO_SHOW`, or cancel with a reason. (3) Create/edit stations, change operational status, and set `hourlyRateMinor` to make a station online-bookable. (4) Take a tournament from draft through publication, registration, progress and completion; confirm/reject entries; record and correct standings. (5) Manage the product catalogue, publish/unpublish and toggle availability, and adjust stock with an audited reason. (6) Read the venue reports. (7) An administrator suspends/reactivates accounts, changes roles, and reads the append-only audit trail. There is **no** backend route for a kitchen display board beyond the order status machine, no refund path, and no manual POS.

*Missing functionality and genuine blockers.* (a) **No STAFF/ADMIN test account is available to this project**, so authenticated staff flows cannot be verified end to end; anonymous read-only probes confirm the routes exist and are protected (`GET /staff/reports/dashboard`, `/staff/customers`, `/staff/food-orders`, `/staff/tournaments`, `/staff/audit-logs` and `/catalogue/products` → `401 UNAUTHENTICATED`; `/api/v1/stations` → `200`). (b) **B2 stands:** `/health` reports `checks.payments: "not_configured"`, so money figures in the payment/all reports are backend values that may read as incomplete on this deployment (the reports themselves state refunds are unsupported because no refund path exists). (c) Test data is thin (`GET /tournaments` → `total: 0`; 2 products), which limits demonstration but **must not block** building the screens. (d) There is **no staff-facing notification/announcement endpoint** — notifications are readable by their owner and broadcasts are created through the backend, not a documented staff API — so a "broadcast announcements" screen is **out of scope until an endpoint exists**.

*Recommended M7 scope (proposed — not started).* Deliver a **focused staff operations portal** and defer the rest to M8:
- **M7 core:** a staff-only route group (e.g. `/staff`) with a role guard built on the existing `AuthProvider`/`useApiResource` pattern (no second auth system), staff navigation, and an operations dashboard from `GET /staff/reports/dashboard`.
- **M7 booking operations:** booking list + detail + supported status transitions.
- **M7 food-order operations:** order queue + detail + status advance.
- **M7 station management:** list/create/edit, operational status, and `hourlyRateMinor` configuration.
- **M7 tournament administration:** create/edit, lifecycle/publish, registration decisions, results entry.
- **Defer to M8:** customer management (suspend/reactivate/role), the audit trail, catalogue/stock administration, teams administration, and the fuller report suite — these are administration/BI, matching M8's stated scope, and keeping them out prevents M7 becoming an oversized dashboard.

*Acceptance criteria (proposed).* Staff routes are reachable only by an authenticated `STAFF`/`ADMIN` account and otherwise show an honest "staff access required" state; every staff action uses a verified endpoint and reflects the backend's returned state; write failures are surfaced by `error.code`/`statusCode`; no customer route exposes staff functionality; the frontend never infers a permission from an endpoint name; all files ≤100 lines; `npm run build` passes.

*Files likely created / modified.* Created: `src/app/staff/layout.jsx` + `src/app/staff/page.jsx` (and `bookings`, `food-orders`, `stations`, `tournaments` sub-routes), `src/lib/api/staffApi.js` (report/booking/order/station/tournament admin calls), a staff role-guard component, and `src/components/staff/**` presentation. Modified: `src/components/SiteShell.jsx` and the navigation components to expose staff entries only to staff accounts, plus this roadmap/tracker. Removed: nothing anticipated — no customer functionality is replaced.

**Phase 2 implementation (2026-12-09) — implemented; verification is INSPECTION-ONLY.**

*Delivered.* A staff-only route group and the first operational management portal, built entirely on the existing API client, `AuthProvider`, `useApiResource`, error and formatting utilities — no second authentication system, no backend change, no mock operational data.

- **`src/lib/api/staffApi.js`** is a single import point that re-exports five per-area services under `src/lib/api/staff/`: `reportOps`, `bookingOps`, `foodOrderOps`, `stationOps` and `tournamentOps` (with `staffQuery` for query/id encoding). Every call uses the existing `apiRequest` and only verified endpoints.
- **Booking-endpoint limitation (per the brief).** The verified contract documents exactly one staff booking endpoint, `POST /api/v1/staff/bookings/{id}/status`. **No `GET /api/v1/staff/bookings` is documented**, so no booking-list request is made and the customer endpoint `GET /api/v1/bookings` is deliberately **not** substituted. The limitation is recorded in the API module comment and surfaced in the UI itself by `BookingListUnavailableNotice`; booking operations therefore provide the status console only.
- **Routes.** `/staff` (dashboard), `/staff/bookings`, `/staff/food-orders`, `/staff/stations`, `/staff/tournaments`, behind a shared `src/app/staff/layout.jsx` that reuses `SiteShell` (so an anonymous visitor gets the existing auth modal) and a `StaffPortal` gate.
- **Roles.** `src/lib/staff/staffAccess.js` holds the explicit per-area allowed roles from the verified contract: dashboard and stations = `STAFF | ADMIN`; bookings, food orders and tournaments = `STAFF` only, because the contract documents STAFF there and **ADMIN is not assumed to inherit it**. `useStaffAccess(area)` resolves `loading | anonymous | suspended | forbidden | granted` from the live authenticated user on every render — nothing is cached independently of that user. Behaviour: anonymous → the existing sign-in prompt; signed-in CUSTOMER → "Staff access required"; SUSPENDED → "Account suspended"; STAFF/ADMIN → only their permitted areas. These are presentation guards; the backend remains authoritative and every protected request handles `401`/`403` by `error.code`.
- **Dashboard.** `DashboardReport` renders only `GET /api/v1/staff/reports/dashboard`. Nothing is defaulted to zero and no figure is invented: scalars become stat cards, rate fields a percentage meter, `*Minor` fields are labelled as minor units, and money maps are listed **per currency with an explicit "never combined into one total" footer**. An empty report shows an honest empty state, and the dashboard links to the operational sections.
- **Food orders.** Operational queue from `GET /api/v1/staff/food-orders` with status + fulfilment filters and pagination, plus `GET /api/v1/staff/food-orders/{id}` detail and `PATCH …/status`. Only the documented transitions are offered (`PENDING→CONFIRMED→PREPARING→READY→COMPLETED`; `CANCELLED` from `PENDING`/`CONFIRMED` only). Order status and payment status are always two separate badges, totals are the backend's own values, and **no frontend stock deduction exists** — entering `PREPARING` is labelled as a backend deduction that cannot be reversed here. After every transition the list is re-read from the backend; an invalid transition or `INSUFFICIENT_STOCK` leaves the confirmation open with the backend message.
- **Stations.** Live listing (`GET /stations`, read uncached so a post-write refresh is live), create/edit (`POST /stations`, `PATCH /stations/{id}`), operational status changes, and delete behind an explicit confirmation. `hourlyRateMinor` is entered and submitted in **whole minor units** — no major-unit arithmetic exists — and a station is presented as online-bookable only when the backend flag is set **and** the rate is positive; a flagged station with no rate reads "Flagged but no rate — not eligible".
- **Tournaments.** Listing (drafts included), create/edit, a detail panel with the documented lifecycle actions (`DRAFT→PUBLISHED→REGISTRATION_OPEN→REGISTRATION_CLOSED→IN_PROGRESS→COMPLETED`; `CANCELLED` from any non-terminal state; `COMPLETED`/`CANCELLED` terminal and stated as closed), registration management (confirm/reject/cancel with a reason where required), standing recording (`{ registrationId, placement }` plus optional `score`/`notes`) and the per-tournament report. No bracket or live-score feature is invented, and a tournament with no entries or no results shows an honest empty state.
- **Shared interface.** `StaffNav` lists only the areas the role may open; `AccountMenu` and `MobileAccountLinks` expose a staff entry only to a non-suspended STAFF/ADMIN; every route uses `StaffPageHeader`, `SectionStateMessage`, `StatusBadge`, `StaffPagination`, and a two-step `ConfirmAction` before consequential writes, with a refused write leaving the error visible.

*Verification (inspection-only).* `npm run build` exits 0; the route table lists 16 routes including the five new `/staff*` routes (`/staff` 3.67 kB, `/staff/bookings` 2.67 kB, `/staff/food-orders` 5.77 kB, `/staff/stations` 5.79 kB, `/staff/tournaments` 8.64 kB), and every customer route is unchanged. Code inspection confirms the role matrix above, the honest loading/empty/error states, `401`/`403` handling by `error.code` in `src/lib/staff/staffErrors.js`, no mock operational data anywhere under `src/app/staff` or `src/components/staff`, no frontend stock deduction, and every file ≤100 lines — the only repository file over the limit remains the pre-existing `src/data/mockData.js` (229 lines).

*Not verified — blocked, not merely untested.* The Cloudflare tunnel (`…trycloudflare.com`) and the local backend both returned `000` throughout this session, the OpenAPI document is not reachable, and **no STAFF or ADMIN test account is available**. Consequently no authenticated staff workflow was exercised: dashboard figures, the booking status operation, food-order listing/transitions/stock refusal, station create/edit/delete, and tournament lifecycle/registration/results are **verified by inspection only**. Per the brief ("Do not create, modify or delete production records merely to demonstrate functionality"), no record was created, changed or deleted. **M7 is implemented but not end-to-end verified, and must not be marked fully verified until a real STAFF account exercises these flows against a reachable backend.**

### Milestone 8 — Build the administration and business intelligence portal

**Goal:** Provide administrators with business oversight and higher-privilege management capabilities.

**Scope:**
- Admin-only navigation and protected routes.
- Customer management, including suspension/reactivation where supported.
- Role management only where the backend explicitly permits it.
- Reports for bookings, station utilisation, food sales, inventory, payments, customers, and tournaments where supported.
- Audit-log viewing.
- Useful filters, date ranges, summaries, and export options only where the API supports them.

**Acceptance criteria:**
- Admin capabilities are restricted to the ADMIN role.
- Reports are based on backend data and clearly communicate their scope.
- Sensitive administrative actions require appropriate confirmation and display backend results.
- Audit information is read from the backend rather than fabricated by the frontend.

**Phase 1 audit findings (2026-12-09) — audit only; implementation NOT started.**

*Evidence basis and its limits.* **No M8 endpoint was re-verified live this session.** The Cloudflare tunnel (`…trycloudflare.com`) returned `000` and the local same-origin proxy returned `500` for `/api/v1/docs-json` and a staff route; the OpenAPI document is not reachable and **no STAFF or ADMIN test account exists**. Every contract statement below is therefore recorded from the previously verified **M7 Phase 1** contract (itself derived from the live `docs-json`) and corroborated by the existing frontend services (`catalogApi.js`, `teamsApi.js`, `customersApi.js`), and is explicitly marked where the M7 record did not capture a detail — nothing is inferred. No production write was performed. This is an audit only: **no application code was modified.**

*Existing frontend surface.* There is no M8 UI. A repository-wide search finds no audit-log, catalogue/stock-administration, staff-customer-administration or staff-team-administration code: the only catalogue usage is the customer-facing read in `catalogApi.js` (consumed by the menu), and the only role-gated pages are the M7 `/staff` group. `staffAccess.js` `ACCESS_ROLES` covers dashboard/stations/bookings/foodOrders/tournaments only — the customer, catalogue, team and audit areas have **no** access entry yet.

**1. Verified customer administration API contract.**

| Operation | Endpoint | Role (from contract) |
|---|---|---|
| List / search | `GET /staff/customers` | STAFF or ADMIN — "a staff member administers customers; an administrator may administer a privileged account" |
| Detail | `GET /staff/customers/{id}` | STAFF or ADMIN |
| Suspend | `POST /staff/customers/{id}/suspend` | STAFF or ADMIN |
| Reactivate | `POST /staff/customers/{id}/reactivate` | STAFF or ADMIN |
| Change role | `PATCH /staff/customers/{id}/role` | **ADMIN only** — "**Administrator-only**" |

- **Safeguards (verified).** Suspend/reactivate/role accept only customer targets (`403 USER_NOT_A_CUSTOMER`); a role change cannot target the caller (`409 USER_SELF_ROLE_CHANGE`) and rejects a no-op (`409 USER_ROLE_UNCHANGED`). Role and status are re-read from the database on **every** request, so a suspension takes effect immediately.
- **Not captured / unverified (CLOSED 2026-12-09).** The M7 record did not preserve the role-change request payload, the staff list/detail response DTO, the list pagination/search fields or the full error-code set. All were recovered from the live document in the contract-verification pass below: the role-change body is `ChangeCustomerRoleDto { role: CUSTOMER|STAFF|ADMIN }`; the list/detail DTOs are `PaginatedCustomerProfileResponseDto`/`CustomerProfileResponseDto` (identical field set to the self-profile `CustomerProfileResponseDto`, plus `PaginationMetaDto`); the list query is `page/pageSize/status/role/search`; and the extra `409` codes are `USER_ALREADY_SUSPENDED`/`USER_NOT_SUSPENDED`.

**2. Verified catalogue and inventory API contract.**

| Area | Endpoints | Role (from contract) |
|---|---|---|
| Categories | `GET/POST/PATCH/DELETE /catalogue/categories…`, `…/activate`, `…/deactivate` | STAFF or ADMIN — staff catalogue includes unpublished/unavailable items |
| Products | `GET/POST/PATCH /catalogue/products…`, `…/publish`, `…/unpublish` | STAFF or ADMIN |
| Availability | `PATCH …/availability` | STAFF or ADMIN |
| Stock adjustment | `POST …/stock-adjustments` | STAFF or ADMIN |
| Stock history | `GET …/stock-movements` | STAFF or ADMIN |

*(Role column corrected 2026-12-09 — see the contract-verification pass below: `info.description` documents `/catalogue` as "require `STAFF` or `ADMIN`".)*

- **Stock adjustment (verified).** Requires a **non-zero signed `delta`**, a `reason` ∈ `STOCK_RECEIVED | WASTAGE | STOCK_COUNT_CORRECTION | RETURNED_TO_SUPPLIER | ORDER_PREPARATION | OTHER`, and an optional `note`. **Stock is not set directly** — it moves by signed adjustments, so the UI must submit a delta + reason, never an absolute quantity.
- **Public shape (verified, M4).** `ProductResponseDto` = `id, categoryId, name, description, imageUrl, priceMinor, currency, createdAt, updatedAt` — **no stock and no publish state**. The customer menu only ever receives published, available, in-stock products; the fuller staff shape was not separately recorded.
- **Not captured / unverified (CLOSED 2026-12-09).** The M7 record did not preserve the exact create/update DTO field lists, the editable-field set, the availability payload, the list pagination/filters or the `stock-movements` response shape. All of these were recovered from the live document in the contract-verification pass below: `CreateProductCategoryDto`/`UpdateProductCategoryDto`, `CreateProductDto`/`UpdateProductDto` (publication, availability and stock are **not** accepted by the product patch), `ChangeProductAvailabilityDto`, `AdjustStockDto` and `ManagedProductResponseDto`/`StockMovementResponseDto`. Stock is still never set directly — only via signed adjustments.
- **Effect on the customer menu / food-order workflow (verified via M4/M7).** Admin changes propagate to the customer surface because both read the same backend: publish/unpublish and availability toggles change what `GET /api/v1/products` returns (the customer grid), and stock movements are what back `INSUFFICIENT_STOCK` on order creation and the `PREPARING` stock deduction in the food-order workflow. The frontend performs **no** stock deduction of its own.

**3. Verified team administration API contract.**

| Operation | Endpoint | Role |
|---|---|---|
| List / create | `GET/POST /staff/teams` | STAFF |
| Detail / update | `GET/PATCH /staff/teams/{id}` | STAFF |
| Disband | `POST /staff/teams/{id}/disband` | STAFF |
| Add member | `POST /staff/teams/{id}/members` | STAFF |
| Remove member | `DELETE /staff/teams/{id}/members/{userId}` | STAFF |
| Transfer captaincy | `POST /staff/teams/{id}/transfer-captaincy` | STAFF |

- **Relationship to customer team registration (verified).** The customer set is `GET/POST /api/v1/teams`, `GET/PATCH …/{id}`, `…/{id}/disband`, `…/{id}/invitations` (+ cancel/respond), `DELETE …/{id}/members/{userId}`, `…/{id}/leave`, `…/{id}/transfer-captaincy`, `GET /api/v1/teams/invitations`. A team tournament is entered by the team's **captain** (the `CAPTAIN` row of `members`), and the backend refuses a non-captain team with `TOURNAMENT_TEAM_FORBIDDEN`. Staff team administration therefore operates on the same team records the customer tournament-registration flow consumes.
- **Not captured / unverified (CLOSED 2026-12-09).** The M7 record did not preserve the membership rules, capacity limits, captain-count/last-member rules or role permissions. The contract-verification pass below resolves them: staff member-add **skips the customer consent/invite step**; the **captain cannot be removed** (`409 TEAM_CAPTAIN_MUST_TRANSFER`); captaincy transfer must target an existing non-captain member; and **no capacity limit is documented** — the frontend must not impose one.

**4. Verified audit-log API contract.**

- **Endpoint:** `GET /staff/audit-logs` — **ADMIN only** ("readable only by an administrator… reading the record… is a separate permission").
- **Immutability:** the audit trail is described as **append-only** and **no create/update/delete audit route is documented**, so the interface is read-only; the frontend must never offer a mutation and must render records exactly as returned.
- **Not captured / unverified (CLOSED 2026-12-09).** The M7 record did not preserve the filters, pagination, response structure or event-detail fields. The contract-verification pass below resolves them: query `page/pageSize/from/to/action/resourceType/resourceId/actorUserId/requestId` (default window = last 30 days, max 366 days), a 19-value `action` enum and a 10-value `resourceType` enum, and `AuditLogResponseDto { id, actorUserId, actorRole, actorLabel, action, resourceType, resourceId, before, after, createdAt, requestId }`; `429 RATE_LIMITED` is documented.

**5. Booking-list backend dependency (re-checked, then runtime-confirmed).** The verified contract documents exactly one staff booking endpoint, `POST /api/v1/staff/bookings/{id}/status`; **no `GET /api/v1/staff/bookings` (or any staff booking list) exists in the document**, and the 2026-12-09 runtime probe confirms `GET /api/v1/staff/bookings` → **`404 NOT_FOUND`**. The customer `GET /api/v1/bookings` (a customer's own history) is **not** a valid substitute and is deliberately not used for staff purposes. The dependency remains **documented and non-blocking**: booking status operations take a booking id/reference supplied by the operator (as M7 already ships), and no booking-list UI is planned until a staff endpoint exists.

**6. Exact permissions matrix.**

| M8 operation | Endpoint(s) | Required role | Basis |
|---|---|---|---|
| Customer list / detail | `GET /staff/customers`, `/…/{id}` | STAFF or ADMIN | contract description |
| Suspend / reactivate | `POST /staff/customers/{id}/suspend\|reactivate` | STAFF or ADMIN | contract description |
| Change customer role | `PATCH /staff/customers/{id}/role` | **ADMIN only** | "Administrator-only" |
| Read audit logs | `GET /staff/audit-logs` | **ADMIN only** | "readable only by an administrator" |
| Categories (list/create/update/delete/activate/deactivate) | `/catalogue/categories…` | STAFF or ADMIN *(corrected 2026-12-09)* | `info.description`: "require `STAFF` or `ADMIN`" |
| Products (list/create/update/publish/unpublish) | `/catalogue/products…` | STAFF or ADMIN *(corrected 2026-12-09)* | as above |
| Availability / stock adjustments / movements | `…/availability`, `…/stock-adjustments`, `…/stock-movements` | STAFF or ADMIN *(corrected 2026-12-09)* | as above |
| Teams (list/create/detail/update/disband/members/transfer) | `/staff/teams…` | STAFF (documented); **ADMIN not confirmed** | contract description; no ADMIN statement |

Rules enforced in the frontend **as presentation only** (the backend is authoritative): a suspended account is refused everywhere; **an ADMIN is never assumed to inherit a STAFF-only capability** — the matrix lists ADMIN only where the backend documents STAFF **or** ADMIN. Permissions are resolved from the live authenticated user on every render (`resolveStaffAccess`) and never cached independently of that user; every refusal is surfaced by `error.code`/`statusCode`, never by message. M8 gains new `ACCESS_ROLES` entries — verified 2026-12-09: `customers: ['STAFF','ADMIN']`, `catalogue: ['STAFF','ADMIN']` (corrected from `['STAFF']`), `teams: ['STAFF']`, `audit: ['ADMIN']`.

**7. Relationship with existing customer-facing functionality.** M8 admin actions write the same records the customer experience reads, so changes are visible without new customer code: publish/availability/stock changes affect the live menu (`GET /api/v1/products`) and the food-order stock checks; suspending a customer takes effect immediately (role/status are re-read per request), so that customer's authenticated requests begin failing on the next call; staff team changes operate on the teams the tournament-registration flow consumes. **No customer route is modified and no customer component is replaced** — the staff surfaces are additive under `/staff`.

**8. Missing backend functionality and blockers (vs connectivity/test-data limits).**
- **Genuine backend gaps (not fixable in the frontend):** no staff booking-list endpoint (§5); no staff announcement/broadcast endpoint (notifications are owner-readable only — recorded in M7); no refund path.
- **Verification blocker:** **no STAFF/ADMIN test account**, so no authenticated admin/catalogue/team/audit flow can be exercised end to end (inspection-only).
- **Connectivity (RESOLVED 2026-12-09):** the backend tunnel and the OpenAPI document were unreachable when this audit was written; both were subsequently reached, `docs-json` was read, and every M8 contract below-gap was closed (see the contract-verification pass). No connectivity limitation remains.
- **Test-data limits (do not block building):** thin catalogue/team/booking data limits demonstration only.

**9. Recommended M8 implementation scope (proposed — not started).**
- **M8 core / admin gate:** extend the existing `ACCESS_ROLES`/`visibleStaffNavItems`/`StaffPortal` mechanism with the customer/catalogue/team/audit areas — no second auth system, no second role model.
- **Customer administration:** list/search + detail + suspend/reactivate (STAFF/ADMIN) behind a two-step `ConfirmAction`; role change (ADMIN only) shown only to an ADMIN, with `USER_NOT_A_CUSTOMER`, `USER_SELF_ROLE_CHANGE` and `USER_ROLE_UNCHANGED` surfaced by code.
- **Catalogue management:** category and product list/create/update/delete, activate/deactivate, publish/unpublish and availability — forms built only after the editable-field set is confirmed.
- **Inventory management:** stock adjustments as signed delta + reason (never absolute quantity) and a read-only stock-movement history.
- **Team administration:** `GET/POST/PATCH /staff/teams…`, disband, member add/remove and transfer captaincy — membership/capacity rules only if confirmed.
- **Audit logs:** ADMIN-only read-only viewer; filters/pagination only once the actual query contract is confirmed.
- **Reusable M7 primitives (reuse, do not rebuild):** `apiRequest`/`ApiError`/`fieldErrors`; `useApiResource`; `useStaffAccess`/`resolveStaffAccess`/`ACCESS_ROLES`/`staffNav`; `useStaffMutation`; `describeStaffError`/`isUnauthenticatedError`/`isForbiddenError`; `StaffPortal`/`StaffNav`/`StaffPageHeader`/`StaffAreaDenied`; `StaffPagination`; `StatusBadge`/`StatusAction`/`ConfirmAction`; `StaffField`/`staffFormFields`/`staffStyles`; `ReportEntry`/`ReportCards`/`reportPresentation` and the `reportOps` `REPORT_PATHS` (`inventory`, `customers`, `payments`) for BI summaries; and the per-area `src/lib/api/staff/*` modules behind the `staffApi.js` re-export point.

**10. Acceptance criteria (proposed).** Admin/BI routes reachable only by the role the backend documents (audit and role change = ADMIN; customer suspend/reactivate and catalogue/teams per the matrix), otherwise an honest "access required" state; every action uses a verified endpoint and reflects the backend's returned state; sensitive actions require confirmation and display the backend result; role-change and suspension safeguards surfaced by `error.code`; audit records rendered read-only from the backend; no customer route or component changed; the frontend never infers a permission from an endpoint name and never caches one; the catalogue/stock contract (signed-delta adjustments, editable-field set) confirmed against `docs-json` **before** forms are built; all files ≤100 lines; `npm run build` passes.

*Files likely created / modified.* **Created:** `src/lib/api/staff/{customerOps,catalogueOps,teamOps,auditOps}.js`; `src/app/staff/{customers,catalogue,teams,audit}/page.jsx`; `src/components/staff/{customers,catalogue,teams,audit}/**` presentation. **Modified:** `src/lib/staff/staffAccess.js` (new `ACCESS_ROLES` entries), `src/lib/staff/staffNav.js` (new nav items), `src/lib/api/staffApi.js` (re-exports), and this roadmap/tracker. **Removed:** nothing anticipated — no customer functionality is replaced.

**Contract-verification pass (2026-12-09) — COMPLETED against the live OpenAPI document; still audit only; no application-code changes.**

*Source and method.* The backend was reachable this session (`GET /health` → `200`; `GET /api/v1/products` → `200`). The brief named `/api/v1/docs-json`, but that path returns **`404 NOT_FOUND`** on this backend; the OpenAPI document is served at the **root `GET /docs-json`** (`200 application/json`, `openapi 3.0.0`, title *Game-Arena Esports Centre API*, **90 paths**). Every contract below is read directly from that document (`components.securitySchemes.bearer` = `http`/`bearer`/JWT); nothing is inferred from an endpoint name. The document also carries the API's own conventions in `info.description` (venue timezone, minor-unit money, idempotency requirements, role model). No write was performed.

*Re-confirmed 2026-12-09 (connectivity restored).* Once the same-origin proxy was repaired — `.env.local` `API_PROXY_TARGET` corrected to the backend tunnel (`https://transactions-badge-sunset-low.trycloudflare.com`) and the stale `next dev` restarted — the pass was re-run end to end: the document re-fetched **byte-identical** (299 382 bytes, 90 paths), every M8 path / DTO / enum below re-matched (`ChangeCustomerRoleDto{role}`, `AdjustStockDto{delta,reason,note}`, `AuditLogResponseDto`, no `GET /api/v1/staff/bookings`), and the anonymous probes re-run **through the working proxy** (`http://localhost:3000/api/v1/*`) with identical results. This confirms the verification was not an artefact of the earlier direct-tunnel path. No application code was changed; only connectivity configuration was repaired.

*Runtime probes (anonymous, read-only).* `GET /api/v1/products` → `200` and `GET /api/v1/product-categories` → `200` (public); `GET /api/v1/catalogue/products`, `/catalogue/categories`, `/staff/customers`, `/staff/customers/{uuid}`, `/staff/teams`, `/staff/audit-logs`, `/staff/reports/bookings` → **`401 UNAUTHENTICATED`**; **`GET /api/v1/staff/bookings` → `404 NOT_FOUND`** ("Cannot GET /api/v1/staff/bookings").

**§1 Customer administration (verified).**

| Operation | Endpoint | Permissions |
|---|---|---|
| List / search | `GET /api/v1/staff/customers` | STAFF or ADMIN |
| Detail | `GET /api/v1/staff/customers/{id}` | STAFF or ADMIN |
| Suspend | `POST /api/v1/staff/customers/{id}/suspend` | STAFF or ADMIN |
| Reactivate | `POST /api/v1/staff/customers/{id}/reactivate` | STAFF or ADMIN |
| Change role | `PATCH /api/v1/staff/customers/{id}/role` | **ADMIN only** |

- **List query:** `page`, `pageSize` (max 100), `status` ∈ `ACTIVE|SUSPENDED`, `role` ∈ `CUSTOMER|STAFF|ADMIN`, `search` (case-insensitive substring of `email` **or** `displayName`). `200 → PaginatedCustomerProfileResponseDto { data, meta }`. Errors `400 VALIDATION_FAILED`, `401`, `403 USER_NOT_A_CUSTOMER`.
- **Suspend / reactivate:** **no request body**; `200`; `409 USER_ALREADY_SUSPENDED` / `409 USER_NOT_SUSPENDED`; both recorded in the audit trail.
- **Role change:** body **`ChangeCustomerRoleDto { role: CUSTOMER|STAFF|ADMIN }`** (required). **Administrator-only** — a non-admin caller gets a generic `403 FORBIDDEN`. `409 USER_ROLE_UNCHANGED` (no-op) and `409 USER_SELF_ROLE_CHANGE` (cannot target the caller). The endpoint **cannot** change an e-mail address, a password or a profile. Recorded with the previous and new role.
- **`CustomerProfileResponseDto`** = `id`(uuid), `email`, `displayName`, `phone`(nullable), `dateOfBirth`(date, nullable), `gamingUsername`(nullable), `role`, `status`, `createdAt`, `updatedAt`.
- **`PaginationMetaDto`** = `page`, `pageSize`, `total`, `totalPages` (all required numbers).

**§2 Catalogue and inventory (verified) — ROLE CORRECTION vs the M7 record.**

The document's `info.description` states the `/catalogue` "Catalogue Management" endpoints **"require `STAFF` or `ADMIN`"** — i.e. the M7 record's "STAFF (documented); **ADMIN not confirmed**" is **corrected to "STAFF or ADMIN"** for category, product, availability and stock operations. (The `/staff/teams` descriptions say "(staff)"; the document gives **no** equivalent ADMIN statement for teams, so the M7 "ADMIN not confirmed" is **retained** there.)

| Area | Endpoints | Key contract |
|---|---|---|
| Categories | `GET`, `POST /catalogue/categories`; `PATCH`, `DELETE /catalogue/categories/{id}`; `POST …/activate`; `POST …/deactivate` | List query `page,pageSize,search,isActive(boolean)`, includes inactive. Create body `{ name(req), description(nullable) }` → `201`; names trimmed/whitespace-collapsed, unique case-insensitively; new categories active. `409 PRODUCT_CATEGORY_NAME_ALREADY_EXISTS`. Patch body `{ name?, description? }` (partial). Delete `204`; `409 PRODUCT_CATEGORY_IN_USE` while it still contains products. |
| Products | `GET`, `POST /catalogue/products`; `GET`, `PATCH /catalogue/products/{id}`; `POST …/publish`; `POST …/unpublish`; `PATCH …/availability` | List query `page,pageSize,categoryId,search,status(UNPUBLISHED|PUBLISHED),availability(AVAILABLE|UNAVAILABLE)`. Create body `{ categoryId(req,uuid), name(req), description(nullable), imageUrl(uri,nullable), priceMinor(req,integer minor units), currency(uppercase, defaults venue), inventoryManaged(boolean), lowStockThreshold(nullable) }` → `201`. New products are **unpublished, unavailable and untracked**. Patch body = the same field set, all optional — **publication, availability and stock are NOT accepted here**. `PATCH …/availability` body `{ availability: AVAILABLE|UNAVAILABLE }`. |
| Stock adjustment | `POST /catalogue/products/{id}/stock-adjustments` | Body `{ delta(req, signed non-zero), reason(req, enum), note(nullable) }` → **`201 StockAdjustmentResponseDto { product, movement }`**; atomic/conditional so stock never goes negative. `409 INVENTORY_NOT_MANAGED`, `409 INSUFFICIENT_STOCK`. |
| Stock history | `GET /catalogue/products/{id}/stock-movements` | Query `page,pageSize,reason`. Append-only ledger, newest first → `PaginatedStockMovementResponseDto`. |

- **`ManagedProductResponseDto`** = `id, categoryId, name, description, imageUrl, priceMinor, currency, status(UNPUBLISHED|PUBLISHED), availability(AVAILABLE|UNAVAILABLE), inventoryManaged, stockQuantity, lowStockThreshold(nullable; `null` ≠ `0`), lowStock(computed), publiclyListed(computed = `PUBLISHED && AVAILABLE && (inventoryManaged ? stockQuantity > 0 : true)`), createdAt, updatedAt`. Stock is **read-only** on this DTO — it moves only through stock adjustments.
- **`StockMovementResponseDto`** = `id, productId, delta, quantityAfter, reason(enum), performedByUserId(nullable), note(nullable), createdAt`.
- **Public menu unchanged:** `GET /api/v1/product-categories` (active only) and `GET /api/v1/products` (published + available + in-stock only), both `security: null`; `ProductResponseDto` carries **no** stock or publish state.

**§3 Staff teams (verified).**

Descriptions say "(staff)"; **ADMIN inheritance is not explicitly documented** (unlike catalogue).

| Operation | Endpoint | Key contract |
|---|---|---|
| List | `GET /staff/teams` | Query `page,pageSize,status(ACTIVE|DISBANDED),captainUserId`; every team incl. disbanded, newest first → `PaginatedTeamResponseDto`. |
| Create | `POST /staff/teams` | Body `{ captainUserId(req,uuid), name(req), description(nullable) }` → `201`. `404 TEAM_USER_NOT_FOUND`; `409 TEAM_NAME_TAKEN` (unique among that captain's teams, case-insensitive), `409 TEAM_USER_NOT_ELIGIBLE` (suspended). |
| Detail / update | `GET`, `PATCH /staff/teams/{id}` | Patch body `{ name?, description? }`; status cannot be set here. `409 TEAM_NAME_TAKEN`, `409 TEAM_NOT_ACTIVE`. |
| Disband | `POST …/disband` | Terminal; nothing deleted. |
| Add member | `POST …/members` | Body `{ userId(req,uuid) }` → `201`; skips the customer consent step (staff-only). `409 TEAM_MEMBER_ALREADY_EXISTS`. |
| Remove member | `DELETE …/members/{userId}` | `409 TEAM_CAPTAIN_MUST_TRANSFER` (the captain cannot be removed). |
| Transfer captaincy | `POST …/transfer-captaincy` | Body `{ userId(req, current member, not the current captain) }`. `409 TEAM_CAPTAIN_MUST_BE_MEMBER`, `409 TEAM_CAPTAIN_UNCHANGED`, `409 TEAM_NOT_ACTIVE`. |

- **`TeamResponseDto`** = `id(uuid), reference(PROVISIONAL/display-only), name, description(nullable), status(ACTIVE|DISBANDED — server-set; disbanded is terminal), captainUserId(uuid), members(array, captain first), createdAt, updatedAt`.
- **`TeamMemberResponseDto`** = `userId, displayName, gamingUsername(nullable), role(CAPTAIN|MEMBER), joinedAt`.
- **No capacity limit is documented** — the Phase 1 "capacity unverified" gap resolves to **"none documented"**; the frontend must not impose one.

**§4 Audit logs (verified).**

- **Endpoint:** `GET /api/v1/staff/audit-logs` — **ADMIN only** (`403 FORBIDDEN`; "readable only by an administrator. Staff may perform audited actions; reading the record of them is a separate permission").
- **Query:** `page`, `pageSize`, `from`(YYYY-MM-DD, venue-local, default 30 days back), `to`(YYYY-MM-DD, default today; **window ≤ 366 days**), `action`(enum of 19), `resourceType`(enum of 10), `resourceId`, `actorUserId`, `requestId`. `200 → PaginatedAuditLogResponseDto`.
- **Errors:** `400 VALIDATION_FAILED`, `401`, `403 FORBIDDEN`, **`429 RATE_LIMITED`** (with `details.retryAfterSeconds`). Append-only; **no create/update/delete route** — the viewer is strictly read-only.
- **`action` enum (19):** `USER_ROLE_CHANGED, USER_SUSPENDED, USER_REACTIVATED, BOOKING_STATUS_CHANGED, FOOD_ORDER_STATUS_CHANGED, INVENTORY_ADJUSTED, TOURNAMENT_STATUS_CHANGED, REGISTRATION_CREATED, REGISTRATION_STATUS_CHANGED, TOURNAMENT_RESULT_RECORDED, TOURNAMENT_RESULT_CORRECTED, TOURNAMENT_RESULT_REMOVED, TEAM_CREATED, TEAM_UPDATED, TEAM_DISBANDED, TEAM_MEMBER_ADDED, TEAM_MEMBER_REMOVED, TEAM_CAPTAINCY_TRANSFERRED, ADMIN_PANEL_MUTATION`.
- **`resourceType` enum (10):** `user, booking, food-order, product, product-category, station, tournament, tournament-registration, tournament-result, team`.
- **`AuditLogResponseDto`** = `id, actorUserId(nullable), actorRole(nullable), actorLabel(nullable), action(enum), resourceType(string), resourceId(nullable), before(nullable), after(nullable), createdAt, requestId(nullable)`.

**§5 Staff booking-list — runtime-confirmed absent (dependency retained).**

A full path scan of every `booking` route in the document returns only `GET,POST /api/v1/bookings`, `GET /api/v1/bookings/{id}`, `POST …/cancel`, `POST …/checkout`, **`POST /api/v1/staff/bookings/{id}/status`**, and `GET /api/v1/staff/reports/bookings`. There is **no** staff booking-list endpoint, and the runtime probe confirms `GET /api/v1/staff/bookings` → **`404 NOT_FOUND`**. The customer `GET /api/v1/bookings` is **not** a valid substitute and is deliberately not used. The dependency is unchanged and non-blocking: status changes take an operator-supplied booking id/reference, exactly as M7 ships. (For reference, `POST /api/v1/staff/bookings/{id}/status` body = `{ status(req, enum PENDING|CONFIRMED|CANCELLED|COMPLETED|NO_SHOW), reason(free-text, used only as the cancellation reason) }` → `200 BookingResponseDto`; `404 BOOKING_NOT_FOUND`; `409 BOOKING_STATUS_TRANSITION_INVALID` / `BOOKING_STATUS_UNCHANGED`; cancelling releases the station; `paymentStatus` is never changed and no refund is raised.)

**Differences from the M7 contract.**

1. **Catalogue role corrected:** `/catalogue/…` is documented **`STAFF` or `ADMIN`** in `info.description` — the M7 record held "STAFF (documented); ADMIN not confirmed". The permissions matrix (§6) and `ACCESS_ROLES.catalogue` are updated to `['STAFF','ADMIN']` accordingly.
2. **Catalogue/stock DTOs and filters now exact** (previously "not captured"): the create/update field sets, the `publiclyListed`/`lowStock` computed fields, the product-list filters, the availability body, and `AdjustStockDto`/`StockAdjustmentResponseDto`.
3. **Customer-admin DTOs/filters/errors now exact:** `ChangeCustomerRoleDto`, `PaginatedCustomerProfileResponseDto`, the `page/pageSize/status/role/search` query, and the `409 USER_ALREADY_SUSPENDED` / `409 USER_NOT_SUSPENDED` codes (M7 recorded only the three safeguards).
4. **Team rules now exact:** `CreateTeamForCustomerDto` / `UpdateTeamDto` / `AddTeamMemberDto` / `TransferCaptaincyDto`, the team-list filters, and the full `409` set — including that **no capacity limit exists**.
5. **Audit-log contract now exact:** filters, the 366-day window, `429 RATE_LIMITED`, the two enums and `AuditLogResponseDto` (M7 recorded only the endpoint + ADMIN-only).
6. **Docs path corrected:** the OpenAPI document is at **`/docs-json`** (root), not `/api/v1/docs-json` (which 404s). Recorded so future passes fetch the right URL.
7. **Booking-list absence now runtime-confirmed** (was "documented absent"); the decision not to substitute the customer endpoint stands.

**Remaining gaps.** Every previously recorded M8 **contract** gap is now closed. The outstanding items are **not** contract gaps:
- **No STAFF/ADMIN test account** — so **no authenticated M8 flow has been exercised**; role enforcement, the audit trail's real rows, stock adjustments and catalogue writes are verified from the document and by anonymous `401` probes only, not by an authenticated round-trip. This is the sole genuine limit on *end-to-end* verification and is a test-data limitation, not an implementation blocker.
- **`B2` deployment limitation** — `/health` reports `checks.payments: "not_configured"`; unrelated to M8 admin writes but noted for completeness.
- **Thin test data** — few products/categories/teams limits demonstration, not building.

**Readiness recommendation.** **M8 is ready for Phase 2 implementation.** Every M8 contract the brief asked for is now verified against the live OpenAPI document — exact method, path, permissions, request payload, response DTO, pagination, filters and business constraints — and the one correction to the M7 record (catalogue = STAFF **or** ADMIN) is recorded. The preserved decisions hold: role change stays ADMIN-only; ADMIN is never assumed to inherit a STAFF-only capability (teams remain "ADMIN not confirmed"); stock moves only via signed `delta` adjustments; audit logs stay read-only; no customer booking endpoint is substituted for the missing staff booking-list; no infrastructure, tunnel, port or backend code was changed. Implementation may proceed against this contract, with authenticated end-to-end verification deferred until a STAFF/ADMIN test account is available — the frontend must still gate every M8 surface on the live role and surface refusals by `error.code`. **No application-code change was made during this pass.**

**Phase 2 implementation (2026-12-09) — all five administration areas DELIVERED; `npm run build` exit 0; authenticated verification OUTSTANDING.**

*Scope implemented.* Customer administration (`/staff/customers`), catalogue administration (`/staff/catalogue`, including categories, products and a per-product inventory panel), team administration (`/staff/teams`), and the audit-log viewer (`/staff/audit`), plus their access-control and navigation wiring. Everything is built against the verified contract above — no endpoint, field, status or business rule was invented, and no mock data was added. The M7 architecture is extended, not replaced.

*Access control.* `src/lib/staff/staffAccess.js` gains four `ACCESS_ROLES` entries — `customers: [STAFF, ADMIN]`, `catalogue: [STAFF, ADMIN]`, `teams: [STAFF]`, `audit: [ADMIN]` — and an `ACTION_ROLES` map whose `customerRoleChange: [ADMIN]` gates the role change separately from the customer area. `src/lib/staff/staffNav.js` lists the four new areas and, as before, hides any area the role may not open, so **ADMIN does not inherit the STAFF-only teams area** and a STAFF account never sees the ADMIN-only audit area. Each new route resolves `useStaffAccess(area)` and renders `StaffAreaDenied` when the role is not allowed; the backend remains the final authority and every request still surfaces `401`/`403` by `error.code`.

*Customer administration.* `StaffCustomerManager` (server-filtered/paged `GET /staff/customers` with `page/pageSize/status/role/search`), `StaffCustomerDetail` (re-reads `GET /staff/customers/{id}`) and `StaffCustomerActions` — suspend/reactivate behind `ConfirmAction` (no request body) and an ADMIN-only `CustomerRoleForm` that submits exactly `ChangeCustomerRoleDto { role }`. STAFF never renders the role control, and the caller's own account is refused in the UI as well as by `USER_SELF_ROLE_CHANGE`. The codes `USER_NOT_A_CUSTOMER`, `USER_SELF_ROLE_CHANGE`, `USER_ROLE_UNCHANGED`, `USER_ALREADY_SUSPENDED` and `USER_NOT_SUSPENDED` are mapped in `staffErrors.js` and shown verbatim.

*Catalogue and inventory.* `StaffCategoryManager`/`StaffCategoryForm`/`StaffCategoryActions` cover list/create/edit and the dedicated activate/deactivate/delete writes (`PRODUCT_CATEGORY_NAME_ALREADY_EXISTS`, `PRODUCT_CATEGORY_IN_USE` surfaced). `StaffProductManager`/`StaffProductForm` send only the documented `CreateProductDto`/`UpdateProductDto` fields — **publication, availability and stock are never part of create/update** — and the create form states that a new product is unpublished, unavailable and untracked. Publish/unpublish and availability each use their own endpoint. Inventory lives in the product detail panel: `StockAdjustmentForm` submits exactly `AdjustStockDto { delta, reason, note? }` (signed and non-zero; zero refused locally too), handles the `201 StockAdjustmentResponseDto { product, movement }` response in `StockAdjustmentResult`, shows the balance the backend reported (never a client-computed figure), and lists the append-only history from `GET …/stock-movements`. `INVENTORY_NOT_MANAGED` and `INSUFFICIENT_STOCK` are displayed when refused.

*Team administration (STAFF-only).* `StaffTeamManager` (server-filtered/paged `GET /staff/teams`), create for an existing customer (`CreateTeamForCustomerDto { captainUserId, name, description }`), edit (`UpdateTeamDto { name, description }`), terminal `disband`, roster view, add/remove member (`AddTeamMemberDto { userId }`) and transfer-captaincy (`TransferCaptaincyDto { userId }`). Captaincy safeguards are preserved: the captain's own row offers no remove/transfer, and `TEAM_CAPTAIN_MUST_TRANSFER` (with `TEAM_CAPTAIN_MUST_BE_MEMBER`/`TEAM_CAPTAIN_UNCHANGED`, `TEAM_NAME_TAKEN`, `TEAM_USER_NOT_FOUND`/`TEAM_USER_NOT_ELIGIBLE`, `TEAM_MEMBER_ALREADY_EXISTS`, `TEAM_NOT_ACTIVE`) are mapped. **No member-consent flow is implemented** (staff add members directly) and **no capacity limit is imposed** (none is documented).

*Audit logs (ADMIN-only, read-only).* `StaffAuditManager` reads `GET /staff/audit-logs` with the documented filters `page/pageSize/from/to/action/resourceType/resourceId/actorUserId/requestId`. `auditVocabulary.js` carries the document's own 19-action and 10-resource-type enums (used only to label and filter — no event type is invented); `auditQuery.js` enforces the **≤366-day window** in the browser before a request is sent; `StaffAuditStates` reports a **`429 RATE_LIMITED`** as its own state and withholds retry on `401`/`403`. `AuditLogResponseDto.before`/`after` are rendered exactly as returned. There is no create, edit or delete path.

*New files (each ≤100 lines).* Routes `src/app/staff/{customers,catalogue,teams,audit}/page.jsx`; shared `src/components/staff/StaffListStates.jsx`; customer components `StaffCustomer{Manager,Filters,Row,Actions,Detail}.jsx` + `CustomerRoleForm.jsx`; catalogue components `StaffCatalogueManager.jsx`, `StaffCategory{Manager,Filters,Row,Actions,Form}.jsx`, `StaffProduct{Manager,Filters,Row,Form,Fields,List,Actions,Detail,Inventory}.jsx`, `StockAdjustment{Form,Result}.jsx`, `StockMovement{Ledger,Row}.jsx`; team components `StaffTeam{Manager,Filters,Form,Row,List,Detail,Actions,Members,MemberRow}.jsx` + `StaffAddMemberForm.jsx`; audit components `StaffAudit{Manager,Filters,Row,States}.jsx`; API ops `src/lib/api/staff/{customerOps,catalogueOps,inventoryOps,teamOps,auditOps}.js`; helpers `src/lib/staff/{customerPresentation,cataloguePresentation,categoryForm,productForm,teamPresentation,teamForm,auditVocabulary,auditQuery}.js` and `src/lib/format/dateTime.js`.

*Modified files.* `src/lib/staff/staffAccess.js` (`ACCESS_ROLES` + `ACTION_ROLES`), `src/lib/staff/staffNav.js` (four nav entries), `src/lib/staff/staffErrors.js` (all M8 codes + `isRateLimitedError`), `src/lib/api/staffApi.js` (re-exports the five new op modules).

*Build and verification.* `npm run build` (production) exits 0 — "Compiled successfully in 14.1s", 21/21 static pages generated, with the four new routes present (`/staff/customers` 6.39 kB, `/staff/catalogue` 7.43 kB, `/staff/teams` 4.27 kB, `/staff/audit` 5.35 kB). Code inspection confirms: every API call matches the verified contract; role restrictions are applied per area and per action; mutation payloads match the documented DTOs (`ChangeCustomerRoleDto`, `CreateProductCategoryDto`, `CreateProductDto`/`UpdateProductDto`, `AdjustStockDto`, `CreateTeamForCustomerDto`/`UpdateTeamDto`/`AddTeamMemberDto`/`TransferCaptaincyDto`); error responses are surfaced by `error.code` without pretending success; **no mock data was added** (the only repository file over the 100-line limit remains the pre-existing customer-facing `src/data/mockData.js`); and every new/modified file is ≤100 lines. The production build required stopping a running `next dev` first, because dev and build share `.next/`.

*Deviations and backend limitations.* No backend code, payment configuration, tunnel, port or proxy setting was touched. The **staff booking-list endpoint remains absent** (`GET /api/v1/staff/bookings` → `404`) and the customer `/bookings` endpoint is deliberately **not** substituted, so no booking-list UI is added here. No undocumented behaviour was relied on.

*Outstanding — authenticated verification.* There is still **no STAFF/ADMIN test account**, so **no authenticated M8 flow has been exercised**: the customer list/detail/suspend/reactivate/role change, every catalogue and stock write, every team operation, and the live audit rows are verified by **build + code inspection + the existing anonymous `401` probes only**, not by an authenticated round-trip. This is a test-data limitation, not an implementation blocker. M8 implementation is complete (all five areas built and the build passes); **end-to-end verification must be performed once a STAFF and an ADMIN test account are available.**

### Milestone 9 — Operational Readiness & Integration Audit (Phase 1)

**Status:** Phase 1 audit **complete (2026-12-11) — AUDIT ONLY; no application code was modified.** Phase 1 was approved, and **M9 Phase 2 — Operational Readiness Improvements is now implemented (2026-12-11; see "Milestone 9 — Operational Readiness Improvements (Phase 2)" immediately below).** The original "quality assurance and hardening" objectives below are retained and folded into the Phase 2 scope proposed here (§M9.6).

This audit reviews the whole frontend as one integrated platform: eight journeys, their routes, endpoints, data dependencies, states, permissions, limitations and verification status, plus the cross-module couplings between them. It reflects the code as it stands after M8 Phase 2. No production write was performed: no booking, order, registration, payment, customer or staff record was created or changed.

**M9.1 — Verification-status legend**

- **Implemented** — the journey's code exists and `npm run build` passes.
- **Inspected** — verified by read-only source review (this pass).
- **Read-only tested** — exercised with anonymous, non-mutating requests (public `GET`s returning `200`; protected routes returning `401`) in this or an earlier milestone. This pass itself issued no live requests.
- **Authenticated tested** — exercised with a real signed-in CUSTOMER/STAFF/ADMIN session. **None achieved.**
- **Fully end-to-end verified** — the complete user-visible transaction, including provider payment settlement, demonstrated against the deployed backend. **None achieved.**

**Nothing in the application has been authenticated-tested or fully end-to-end verified**, because no STAFF/ADMIN test account exists and the payment provider is unconfigured.

**M9.2 — Integrated journey inventory**

**1. Public website & live catalogue** — Implemented · Inspected · Read-only tested · *not* authenticated/E2E.
- *Routes:* `/` (home), `/tournaments`, `/tournaments/[id]` — public, no auth. Home = `HomeView` blending live sections with static marketing sections.
- *Endpoints:* `GET /stations`, `GET /stations/availability?date=` (venue date, Africa/Johannesburg), `GET /product-categories`, `GET /products`, `GET /tournaments?page&pageSize`.
- *Data dependencies:* shares `stationsApi`/`catalogApi`/`tournamentsApi` with the booking, ordering and tournament journeys; station `hourlyRateMinor` + `onlineBookable` are the booking-eligibility inputs.
- *States:* every live section renders loading / error(+retry) / empty / success via `SectionStateMessage`; a failed `/stations` request is evicted from the module cache so a reload retries.
- *Auth/permissions:* none.
- *Limitations:* marketing fixtures remain live-looking — `HERO_SLIDES`, `SERVICES`, `PRICING_PLANS`, `GALLERY_ITEMS`, `TESTIMONIALS`, `FAQS` (`src/data/mockData.js`) plus hardcoded feature pillars and contact details. The **contact form fakes success** (`QuickMessageForm` sets a sent flag with no API call) — a simulated success. Pricing plans (R30/R80/R180/R150) are fixtures that do not reflect the (unconfigured) station rates, and no station price is shown because every `hourlyRateMinor` is `null`.

**2. Authentication & customer account** — Implemented · Inspected · Read-only tested · *not* authenticated-tested.
- *Routes:* `/account`, `/account/notifications` (+ a sign-in/register modal, not a route).
- *Endpoints:* `POST /auth/login|register|logout|refresh`; `GET|PATCH /customers/me`; `GET /notifications`, `POST /notifications/{id}/read`, `POST /notifications/read-all`. (`/auth/me` is not used; the session user comes inline from login/register/refresh.)
- *Data dependencies:* the session `user` (`role`/`status`) drives every staff-nav and access decision and is re-read by the backend on every request; the richer profile is `/customers/me`.
- *States:* loading / error(+retry) / `401 → *SignInPrompt` / empty / success; profile edit adds saving, field-level `VALIDATION_FAILED`, success and "no changes" states.
- *Auth/permissions:* any authenticated account; anonymous users get a sign-in prompt. The gate is soft (applied at the data layer, no route redirect).
- *Limitations:* no password change/reset, email/phone verification, account deletion or avatar endpoint exists; PATCH sends changed fields only, with explicit `null` to clear an optional; broadcasts are read-only announcements (`409 NOTIFICATION_NOT_MARKABLE`).

**3. Gaming station bookings** — Implemented · Inspected · Read-only tested · *not* authenticated-tested · **blocked (B1)**.
- *Routes:* the booking modal (from `/` and the station directory) plus history at `/bookings`.
- *Flow:* pick an eligible station → venue date + duration (derived from `minBookingMinutes`/`maxBookingMinutes`) + start slot → `POST /bookings { stationId, startAt, endAt }` with an `Idempotency-Key` (one per intent, reused on retry, regenerated on change) → confirmation → optional `POST /bookings/{id}/checkout`.
- *Endpoints:* `GET /stations`, `GET /stations/availability`, `POST /bookings`, `GET /bookings/{id}`, `GET /bookings?page&pageSize`, `POST /bookings/{id}/checkout`; `POST /bookings/{id}/cancel` (service-only, not in the UI).
- *Data dependencies:* shares `/stations` with the public catalogue and staff station admin; `endAt` is computed client-side from the selected duration (never from a slot's `end`); no amount is ever sent — the backend snapshots the price.
- *States:* selector, availability, submission and confirmation each have loading/error/empty/success; `BOOKING_INTERVAL_UNAVAILABLE` clears the slot and reloads availability; zero bookable stations shows an amber banner.
- *Auth/permissions:* creation requires a signed-in customer (`ensureSession()` first); browsing is public; history is account-scoped with `401 → sign-in prompt`.
- *Limitations:* every station rate is `null`, so creation returns `409 BOOKING_STATION_RATE_NOT_CONFIGURED` and ineligible stations read "BOOK AT THE DESK"; cancellation is not exposed; there is no `/bookings/[id]` detail page.

**4. Food & drinks ordering** — Implemented · Inspected · Read-only tested · *not* authenticated-tested · **payment blocked (B2)**.
- *Routes:* the cart/order modal (from `/`) plus history at `/orders`.
- *Flow:* browse the live menu → add to cart (display-only estimate) → choose fulfilment (`COUNTER_COLLECTION`, or `STATION_DELIVERY` gated on a deliverable booking) → `POST /food-orders { items:[{productId,quantity}], fulfilmentMethod, bookingId? }` with idempotency + an in-flight lock → confirmation → optional checkout.
- *Endpoints:* `GET /products`, `GET /product-categories`, `POST /food-orders`, `GET /food-orders/{id}`, `GET /food-orders?page&pageSize`, `POST /food-orders/{id}/checkout`, `GET /bookings` (delivery), `POST /food-orders/{id}/cancel` (service-only).
- *Data dependencies:* the same `/products` feeds the public menu, this journey and staff catalogue administration; delivery depends on the bookings journey; stock is entirely backend-owned.
- *States:* full loading/error/empty/success across the menu grid, cart, review, confirmation and history; `INSUFFICIENT_STOCK`/`PRODUCT_NOT_FOUND`/`FOOD_ORDER_INVALID_QUANTITY` keep the cart intact for review.
- *Auth/permissions:* submission, history and delivery require a signed-in customer; browsing is public.
- *Limitations:* checkout is blocked by B2; no customer cancellation UI; the cart is in-memory only; the delivery dropdown reads only the first 20 bookings; no customer order-detail page.

**5. Tournament discovery & registration** — Implemented · Inspected · Read-only tested · *not* authenticated-tested · **thin data + payment blocked**.
- *Routes:* `/tournaments`, `/tournaments/[id]`, `/my-tournaments`, plus the home teaser.
- *Flow:* browse published tournaments + filters → detail (rules; standings only when `COMPLETED`) → register INDIVIDUAL (`{ tournamentId }`) or TEAM (`{ tournamentId, teamId }` from `GET /teams` filtered by `captainUserId`) with an `Idempotency-Key` → a free entry confirms immediately, a paid entry holds its place + checkout → history with a two-step withdrawal.
- *Endpoints:* `GET /tournaments`, `GET /tournaments/{id}`, `GET /tournaments/{id}/results`, `GET /tournament-registrations`, `GET /tournament-registrations/{id}`, `POST /tournament-registrations`, `POST /tournament-registrations/{id}/withdraw`, `…/checkout`, `GET /teams`.
- *Data dependencies:* the teams journey is shared with staff team admin and this registration path (D4); entry status and payment status are always shown separately.
- *States:* full loading/error/empty/success on listing, detail (`404 → "not found"`), registration, results and history.
- *Auth/permissions:* browsing is public; registration/withdrawal/history require a signed-in customer; team entry requires the caller to captain the team (backend-enforced `TOURNAMENT_TEAM_FORBIDDEN`).
- *Limitations:* `GET /tournaments` returns `total: 0`, so every surface is empty; paid entry is blocked by B2; brackets/live scores/leaderboards/prizes are absent by design (no endpoint exists).

**6. Customer history (bookings / orders / tournaments)** — Implemented · Inspected · Read-only tested · *not* authenticated-tested.
- *Routes:* `/bookings`, `/orders`, `/my-tournaments`.
- *Flow:* one pattern — an account-scoped paginated list; `401 UNAUTHENTICATED` resolves to a per-surface sign-in prompt; otherwise loading / error(+retry) / empty / success.
- *Endpoints:* `GET /bookings`, `GET /food-orders`, `GET /tournament-registrations`; booking history also reads `GET /stations` to name stations.
- *Data dependencies:* reuses each domain's presentation helpers (status/payment labels, fulfilment, references).
- *Verification:* anonymous 401s observed in earlier milestones; no records exist, so the populated state is unexercised.
- *Limitations:* no detail pages; the only customer-side cancellation surface is tournament withdrawal.

**7. Staff dashboard & administration** — Implemented · build-verified · Inspected · **no authenticated test** · *not* E2E.
- *Routes:* `/staff` and `/staff/{bookings,food-orders,stations,tournaments,customers,catalogue,teams,audit}`.
- *Flow:* `StaffPortal` gates on STAFF/ADMIN (loading / anonymous / suspended / forbidden / granted); the nav is filtered per role; each area re-checks its own allowed roles and renders `StaffAreaDenied` otherwise; every mutation goes through `useStaffMutation` — no optimistic UI, buttons disabled in flight, backend confirmation required.
- *Endpoints:* `GET /staff/reports/dashboard` (+ documented report paths); `POST /staff/bookings/{id}/status`; `/staff/food-orders*`; `/stations*`; `/staff/tournaments*`; `/staff/customers*` (suspend/reactivate/role); `/catalogue/*` (categories; products; publish/unpublish; availability; `…/stock-adjustments` and `…/stock-movements`); `/staff/teams*`; `/staff/audit-logs`.
- *Data dependencies:* staff **catalogue/availability/stock** writes drive the customer menu and ordering; staff **station rates** drive booking eligibility; staff **teams** drive tournament team registration; customer **suspend** drives whether the account is refused.
- *States:* shared `StaffListStates` plus per-area loading/error/empty/success; the audit area adds a dedicated `429 RATE_LIMITED` state; destructive actions are confirmed first.
- *Auth/permissions:* dashboard & stations = STAFF+ADMIN; bookings, food orders, tournaments, **teams = STAFF only**; customers & catalogue = STAFF+ADMIN (role change **ADMIN only**, gated by `ACTION_ROLES.customerRoleChange`); audit = **ADMIN only**. **ADMIN is never assumed to inherit STAFF.**
- *Limitations:* no staff booking-list endpoint exists (the operator supplies the booking id); no STAFF/ADMIN test account; no mock data.

**8. Payment initiation, return & reconciliation** — Implemented · Inspected · **unreachable in this deployment (B2)**.
- *Routes:* none for initiation (it starts from the booking/order/registration UIs); return pages `/payment/success`, `/payment/failed`.
- *Flow:* `startCheckout({ payableType, payableId })` → `POST /{resource}/{id}/checkout` → persist `{ payableType, payableId, paymentAttemptId }` to `sessionStorage` → redirect to `checkoutUrl`. On return, `ensureSession()` runs first (the access token is memory-only and does not survive the full-page redirect), then the payable is re-read and polled until settled.
- *Endpoints:* `POST /bookings|food-orders|tournament-registrations/{id}/checkout`; the payable `GET …/{id}` (the settlement source — never a payment-attempt lookup); `POST /auth/refresh`.
- *Data dependencies:* shared by all three payables through `resolvePayablePath`; settlement is read from the payable's own `paymentStatus`.
- *States:* success page — confirming / paid / error / no-pending / unauthenticated; failed page — confirming / paid / unsettled / unknown / unauthenticated / error; the poll backs off on `429` using `details.retryAfterSeconds`; pending state is cleared **only** on a settled outcome; a retry that hits `409 PAYMENT_ALREADY_SETTLED` is rendered as paid.
- *Auth/permissions:* the return pages are reachable anonymously, but reconciliation needs a restored session, otherwise an "unauthenticated" state is shown.
- *Limitations:* every checkout returns `503 PAYMENT_PROVIDER_NOT_CONFIGURED`, so no `checkoutUrl` is ever returned and the return pages cannot be exercised here.

**M9.3 — Cross-module dependencies and consistency findings**

- **D1 — Product availability/publish ⇒ customer catalogue & ordering.** Staff writes `PATCH /catalogue/products/{id}/availability` (`AVAILABLE`/`UNAVAILABLE`) and `POST …/publish|unpublish`; the public `GET /products` returns only published, available, in-stock rows. **Consistent by design** — a customer never sees a product the staff side has withdrawn. *Unverified end-to-end*: needs an authenticated STAFF session to withdraw a product and a customer view to confirm it disappears (no test account).
- **D2 — Inventory adjustments & order preparation ⇒ stock.** Stock moves only through signed `POST /catalogue/products/{id}/stock-adjustments` and, in the same backend transaction, when a staff order advances into `PREPARING`. The frontend never computes stock: the staff catalogue shows the backend `stockQuantity`, and the customer list only ever shows in-stock items. **Consistent by design; no client-side balance simulation anywhere.**
- **D3 — Suspended customers ⇒ access where the backend requires it.** Staff suspend via `POST /staff/customers/{id}/suspend`. The staff portal treats `SUSPENDED` as its own access outcome. Customer-facing surfaces apply a *soft* gate — they render and rely on the backend to refuse (no local suspension check), which keeps the backend authoritative. **Consistent by design** — but "a suspended customer is actually refused" is **unverified** (needs an authenticated suspended session).
- **D4 — Staff team changes ⇒ customer tournament registration.** These are the same teams consumed by tournament registration. Staff disband/member/transfer operations change the roster the customer entry path reads from `GET /teams` (filtered by `captainUserId`); the backend answers `TOURNAMENT_TEAM_NOT_ACTIVE` for a disbanded team, `TOURNAMENT_TEAM_FORBIDDEN` for a non-captain and `TOURNAMENT_TEAM_SIZE_INVALID` for a roster outside the tournament's size. **Consistent by design; identity relationship unverified** (the customer `/teams` and staff `/staff/teams` services are distinct calls against what the contract says is the same entity).
- **D5 — Payment return handling never treats a redirect as proof.** Confirmed in code: the success page calls `ensureSession()` and then polls the payable (`pollUntilSettled` → `readPayableSettlement` → `GET …/{id}`), reading only the backend `paymentStatus`; the failed page re-reads once; pending state is cleared only on a settled outcome and a settled retry maps `409 PAYMENT_ALREADY_SETTLED` to paid. **Consistent and correct by inspection; not exercised because B2 prevents a redirect.**

*Additional couplings recorded:* the station `hourlyRateMinor`/`onlineBookable` flags are shared by the public catalogue, booking eligibility and staff station admin — so the M3 blocker (B1) is removable from the staff side; `/products` is shared by the public menu, ordering and staff catalogue.

**M9.4 — Known blockers and limitations (global)**

- **B1 — Station hourly rates unconfigured.** `hourlyRateMinor` is `null` on every station, so no station is online-bookable and booking creation returns `409 BOOKING_STATION_RATE_NOT_CONFIGURED`. *Removable via staff station admin (`PATCH /stations/{id}`) once a real rate is decided.*
- **B2 — Payment provider not configured.** `/health` reports `checks.payments: "not_configured"`, so every checkout returns `503 PAYMENT_PROVIDER_NOT_CONFIGURED`; no hosted checkout and no return-page reconciliation can occur on this deployment. *Infrastructure/config, not frontend.*
- **B3 — No staff booking-list endpoint.** The only staff booking operation is `POST /staff/bookings/{id}/status`; the customer `/bookings` endpoint is deliberately not substituted, so the operator must supply the booking id. *Backend dependency retained.*
- **B4 — No STAFF/ADMIN test account.** Every authenticated customer-, staff- and payment flow is unexercised. *Test-data limitation, not an implementation blocker.*
- **B5 — Thin data.** No published tournament and only a couple of sellable products, so most populated states cannot be observed.
- **B6 — Simulated success on the public contact form.** `QuickMessageForm` reports success with no backend call — the one place the UI claims something happened that the backend never confirmed.
- **B7 — Live-looking marketing fixtures.** Pricing, services, gallery, testimonials, FAQ, hero and feature claims are static; the pricing plans in particular can contradict the (unconfigured) live rates.

**M9.5 — Proposed M9 Phase 2 scope, prioritised by operational risk**

- **P0 — Make the platform transactable and verifiable.** (a) Provision STAFF and ADMIN test accounts; (b) configure the payment provider; (c) configure at least one station rate; (d) publish at least one tournament. Then run and record the full authenticated journeys end to end. This unblocks B1, B2, B4 and B5 and is the highest-risk gap.
- **P1 — Remove the integrity defect (B6).** Wire the contact form to a real endpoint if one exists, or relabel it so it never claims a message was sent. Confirm no other surface simulates success.
- **P2 — Verify the cross-module couplings (D1–D5)** with the accounts from P0, and fix any inconsistency found.
- **P3 — Reconcile live-looking fixtures (B7)** with real data or clearly mark them as illustrative; resolve the pricing/rate contradiction.
- **P4 — Staff booking-list dependency (B3).** Track the backend endpoint; keep the customer endpoint unsubstituted until it exists.
- **P5 — Hardening/QA carried over from the original M9** (the section below): automated tests for helpers and workflows, accessibility, error boundaries, performance, dependency cleanup, plus the outstanding policy decisions (customer cancellation UI, refund policy).

**M9.6 — Acceptance criteria (M9 Phase 2)**

1. STAFF and ADMIN test accounts exist; every authenticated customer and staff journey is exercised end to end and recorded with evidence.
2. The payment provider is configured (or formally declared out of scope) and at least one booking, one food order and one paid tournament registration settle through the provider, with the return page reconciling from backend `paymentStatus` — never from the redirect.
3. At least one station has a configured `hourlyRateMinor`; booking creation and the `BOOKING_INTERVAL_UNAVAILABLE` path are demonstrated.
4. At least one tournament is published; INDIVIDUAL and TEAM registration — including the captain-only and disbanded-team refusals — are demonstrated.
5. Cross-module checks (D1–D5) pass: a withdrawn/unpublished product disappears from the customer menu; a signed stock adjustment moves the reported balance and a `PREPARING` order deducts managed stock; a suspended customer is refused by authenticated endpoints; a disbanded team cannot be entered; the payment return never reports paid without a backend `paymentStatus` of `PAID`.
6. B6 is resolved (or explicitly deferred with rationale), and no other simulated-success path remains.
7. `npm run build` passes; no file exceeds the 100-line limit; no mock data enters any live path.
8. Every remaining limitation is recorded with an owner/decision, and the roadmap status reflects the verified state.

**M9.7 — Operational-readiness assessment and recommendation**

The frontend is **feature-complete and internally consistent**: every journey is implemented, every mutation is backend-confirmed, idempotency and duplicate-submission guards are in place, error handling branches on `error.code`, and the frontend never computes an authoritative price, stock balance or payment state. On the strength of inspection, the integrated design is sound.

It is **not yet operationally ready to transact**, and readiness is gated almost entirely by *config/data*, not by frontend defects: payments are unconfigured (B2), no station has a rate (B1), there is no published tournament (B5), and nothing authenticated has been exercised (B4). One genuine frontend integrity defect exists (B6, the simulated contact-form success), alongside live-looking marketing fixtures (B7).

**Recommendation — next priorities, in order:** (1) provision the STAFF/ADMIN test accounts and configure payments, one station rate and one published tournament, then run the authenticated end-to-end verification (P0); (2) fix the contact-form integrity defect and sweep for any other simulated success (P1); (3) verify the five cross-module couplings end to end (P2); (4) reconcile the marketing fixtures and pricing with real data (P3). Implementation of Phase 2 should not begin until this audit is reviewed and approved.

### Milestone 9 — Operational Readiness Improvements (Phase 2)

**Status:** **Implementation complete (2026-12-11) — `npm run build` passes (21/21 routes, exit 0). No authenticated or end-to-end verification was performed; no production write was made.** Phase 2 delivered the three approved workstreams against the Phase 1 findings. **This is an implementation-complete statement, not an operational-readiness or end-to-end statement** — see "Remaining blockers" below.

Scope executed exactly as approved (Workstreams 1–3). No endpoint, DTO, payload field, status or business rule was invented; backend code, tunnels, ports, proxy/hosting and payment infrastructure were untouched; backend production business data and accounts were not changed.

**Workstream 1 — P1: Transaction integrity**

- **B6 (the only confirmed frontend simulated success) is fixed.** `QuickMessageForm` previously ran `preventDefault()` and set a local `sent` flag, then rendered "MESSAGE TRANSMITTED!" — a success the backend never confirmed. **Findings:** there is **no documented backend contact/message/enquiry endpoint anywhere in the repo** (no OpenAPI/spec file; a search for `contact`/`enquiry`/`message` submission paths found only static UI). Because no supported endpoint exists, the "no endpoint" branch was taken: **all simulated success was removed**; the component is now a presentational panel that states plainly that online message submission is not available yet, and routes the visitor to the three **already-real** channels on the page (WhatsApp deep-link, `tel:`, `mailto:` — the same numbers/address as `ContactInfoCards`/`FloatingWhatsApp`). **No endpoint, payload or backend behaviour was invented.** The missing capability is recorded as **B8** below.
- **Application-wide integrity sweep.** Every form, button, action and interactive element across the customer and staff experiences was inspected and classified 1–5. Findings and dispositions:
  - **1 — Genuine backend-persisted operations** (all customer and staff mutations): booking creation, food-order creation, tournament registration/withdrawal, checkout initiation, profile PATCH, notification read/mark-all, and every `/staff/*` write — each posts to a documented endpoint and reports success only after the backend response (`useStaffMutation` / in-flight locks / idempotency). **No change required.**
  - **2 — Legitimate local UI interactions** (kept, untouched): gallery category filter, FAQ accordion open state, testimonial carousel index, hero auto-advance, modal open/close, lightbox, cart add/increase/decrease/remove (unsubmitted), product/station selection, form field state, in-page anchor nav, "back to top". **No change required.**
  - **3 — Simulated/misleading success:** exactly one — `QuickMessageForm` (fixed above). **No other instance remains.**
  - **4 — Unimplemented / non-functional affordances (fixed):** (a) `ServiceCard` rendered an "Explore Service" affordance whose `onSelectService` was never wired by `ServicesGrid` — removed; the card is now purely informational. (b) `LocationMapCard`'s "GET DIRECTIONS" pointed at the generic `https://maps.google.com` homepage — now a real venue-query maps link. (c) `FooterBrandColumn` rendered social icons with `href="#"` placeholders — removed (no verified social URLs exist), with the brand mark retained.
  - **5 — Backend-dependent functionality (unchanged, honestly surfaced):** staff booking-list (B3, no endpoint), payment checkout (B2), station-rate-dependent booking (B1), unpublished tournament catalogue (B5) — each already shows an honest state, no change required.
  - **Verified clean:** no `href="#"`, `window.alert`, hardcoded "Success"/"Transmitted" strings, fabricated transaction ids, fake loading, or mock data remain in any live path (see "Verification" below).

**Workstream 2 — P2: cross-module consistency (D1–D5)**

All five dependencies were inspected in code. **No frontend defect was found in any of them; all five are consistent by design and correctly delegate authority to the backend.** No code change was required. Each remains **unverified end-to-end** (needs an authenticated session / configured payment) — recorded, not claimed:

- **D1 — Product publication/availability ⇒ public catalogue & ordering. Consistent.** Staff write publication/availability/stock through their own dedicated endpoints (`POST …/publish|unpublish`, `PATCH …/availability`); the public `listProducts` reads `GET /products`, which the contract states returns only published, available, in-stock rows. `catalogApi.listProducts`/`getProduct` do not request or fabricate any stock or publish flag. Nothing in the customer menu or ordering flow can surface a withdrawn product. *Authenticated verification outstanding (STAFF account).*
- **D2 — Inventory & food-order preparation ⇒ backend stock. Consistent; no client-side stock is ever computed.** `adjustStock` sends only a signed `{ delta, reason, note? }` and the new balance is read from the returned `StockAdjustmentResponseDto.product.stockQuantity` (`StaffProductInventory`/`StockAdjustmentResult` explicitly state "reported by the backend"); order preparation advances via `PATCH /staff/food-orders/{id}/status` and the contract deducts managed stock server-side in the same transaction — `foodOrderOps` documents that the frontend never deducts stock. No component maintains an authoritative balance.
- **D3 — Suspended customers ⇒ access. Consistent; the backend stays authoritative.** `resolveStaffAccess` returns a distinct `suspended` outcome for staff areas, and customer-facing surfaces apply only a *soft* gate (they render and let the backend refuse) — no frontend-only gate is treated as proof of revocation. The account view shows the profile's backend `status` (`AccountIdentityCard`). Suspend/reactivate are backend writes confirmed before the UI updates (`StaffCustomerActions`). *Authenticated verification outstanding (suspended session).*
- **D4 — Staff team management ⇒ customer tournament registration. Consistent; same entity, permissions preserved.** `teamOps` (`/staff/teams*`) and `teamsApi.listMyTeams` (`/teams`) are the distinct calls the contract defines for what it states is the same team entity; the customer registration path selects only teams the caller captains (`captainUserId` filter), and the captain/membership rule is preserved (no client-side ownership rule invented). Refusals are backend codes (`TOURNAMENT_TEAM_FORBIDDEN`, `TOURNAMENT_TEAM_NOT_ACTIVE`, `TEAM_CAPTAIN_MUST_TRANSFER`). *Identity relationship unverified end-to-end.*
- **D5 — Payment settlement reconciliation. Consistent and correct; a redirect is never proof of payment.** The `/payment/success` and `/payment/failed` pages call `ensureSession()` first (the access token is memory-only and does not survive the provider redirect), then read the payable's **own** `paymentStatus` via `readPayableSettlement` → `GET …/{id}` and poll with `pollUntilSettled`; pending state clears only on a settled outcome, and a settled retry maps `409 PAYMENT_ALREADY_SETTLED` to paid. URL parameters and the browser return are never treated as evidence. Payment recovery, polling, session refresh and idempotency are unchanged. *(Supersedes the Phase 1 line "confirmed in code" with a full re-read; no change made.)*

*Additional coupling retained:* station `hourlyRateMinor`/`onlineBookable` are shared by the public catalogue, booking eligibility and staff station admin (B1).

**Workstream 3 — P3: marketing content integrity (B7)**

Live-looking marketing content was reviewed against verified business information and backend configuration. Fabricated or unverifiable claims were removed, de-claimed, or clearly labelled illustrative; **no price, service, testimonial, operating hour or hardware spec was invented, and no legitimate editorial content was removed unnecessarily.** **Marketing pricing can no longer contradict backend rates: the fabricated pricing plans are gone and the section now renders the live station rates.**

- **Pricing (headline contradiction resolved).** The hardcoded `PRICING_PLANS` (R30/R80/R180/R150) and the "STUDENT & CLAN DISCOUNT — automatic 15% bonus game time" fixture were **removed**, together with the `CLAIM {plan}` action (which only opened the booking modal). `PricingCards` is now `'use client'`, fetches `listStations()`, groups rates by station type via the new `stationRates.groupStationRates` (pure grouping — it never derives or computes a price), and renders `StationRateCard` per type using `formatCurrency`. Because every `hourlyRateMinor` is currently `null`, the UI honestly shows "Hourly rate not published yet" — so **B1 remains accurate and no price is displayed or implied**. `PricingSection` takes no props and its copy states the rates are shown live from the booking system; the removed student-discount claim is replaced by a neutral "clan & group bookings" banner (anchor only).
- **Services.** `SERVICES` was moved out of `mockData.js` and de-claimed (removed "RTX 4070/4090", "240Hz", "65\" 4K OLED", "4K 120 FPS", "1Gbps Fiber", "Weekly Prizes"); entries now describe the venue categories the platform actually supports. The dead "Explore Service" affordance was removed (Workstream 1).
- **Hero.** `HERO_SLIDES` was extracted and de-claimed (no "RTX 4090", "10Gbps", "240Hz", "R5,000 WEEKEND POOL", named game list, or "delivered to your rig"); `HeroCallToAction`'s feature bullets were replaced with platform-supported facts (live station availability, secure hosted checkout, bookings saved to your account). The `HeroHeading` "GAME. PLAY. WIN." headline is retained as editorial.
- **Gallery.** `GALLERY_ITEMS` was extracted and captions de-claimed (no "RTX 4080", "Shure mics", "LG OLED"). `GalleryHeader` now shows a visible disclosure that the imagery is illustrative stock photography, not photographs of the venue (matching the data-module comment).
- **Testimonials.** `TESTIMONIALS` is retained as legitimate editorial content but is now explicitly labelled: `TestimonialSlider` shows "Illustrative sample feedback, not verified customer reviews." Review text still contains venue *features* (e.g. "Streamer Pod", "240Hz monitors") that are not verified — recorded as a remaining unverified-content note; the visible disclosure prevents them being read as verified statements about the live venue.
- **FAQs.** `FAQS` was rewritten to platform-supported behaviour only (removed "200+ pre-installed titles", named games, "Steam/Epic/Battle.net accounts ready", "rent out our VIP Booths", "PC screen app", "deliver directly to your gaming desk").
- **Unverifiable business details kept unchanged (and recorded as unverified, not "verified"):** the venue address, "open 24/7" hours, and the phone/email in `ContactInfoCards`/`FooterContactColumn`. No verified alternative source exists, so changing them would invent business information. `LocationMapCard`'s unverified "PARKING AVAILABLE ON SITE"/"Secure 24/7 underground parking" claim was replaced with a neutral label (removed, not re-worded), and `FooterBrandColumn`'s blurb dropped the unverified hardware/catering claims.

**Files — created / modified / removed (Phase 2)**

- **Created:** `src/data/heroSlides.js`, `src/data/services.js`, `src/data/galleryItems.js`, `src/data/testimonials.js`, `src/data/faqs.js` (focused replacements for the oversized fixture), `src/lib/pricing/stationRates.js`, `src/components/pricing/StationRateCard.jsx`.
- **Modified:** `src/components/contact/QuickMessageForm.jsx` (rewritten), `src/components/services/ServiceCard.jsx` (rewritten), `src/components/contact/LocationMapCard.jsx`, `src/components/footer/FooterBrandColumn.jsx` (rewritten), `src/components/pricing/PricingCards.jsx` (rewritten), `src/components/pricing/PricingSection.jsx` (rewritten), `src/components/hero/HeroCallToAction.jsx`, `src/components/gallery/GalleryHeader.jsx`, `src/components/testimonials/TestimonialSlider.jsx`, `src/HomeView.jsx`, and the five importer paths `src/components/hero/{HeroSlider,HeroContent}.jsx`, `src/components/services/ServicesGrid.jsx`, `src/components/gallery/GallerySection.jsx`, `src/components/testimonials/TestimonialSlider.jsx`, `src/components/faq/FAQAccordion.jsx`.
- **Removed:** `src/data/mockData.js` — the only file over the 100-line limit (229 lines); it became orphaned once all importers were repointed to the focused modules.

**Verification (Phase 2) — evidence levels stated honestly**

- **Code inspection:** all modified files read back; every modified API interaction checked against its documented contract (`/stations`, `/products`, `/catalogue/*`, `/staff/food-orders/*`, `/staff/teams*`, `/teams`, payable `GET …/{id}`); role checks and error handling re-read (`staffAccess`/`useStaffMutation`/`ApiError.code`); no mock data in any live workflow.
- **Build verification:** `npm run build` **passes — exit 0, Next.js 15.5.28, 21/21 static pages generated** (same route set as before Phase 2).
- **Simulated-success search:** grep for `TRANSMITTED`, `setFormSent`, `simulat`, `mock`, `href="#"`, `alert(`, and success `setTimeout`s returns **no live simulated-success path** (remaining `placeholder` hits are HTML input placeholders; the only `setTimeout` is the legitimate `pollUntilSettled` delay; the only "mock"/"placeholder" hits are comments documenting honest behaviour).
- **File-length rule:** every `src/**/*.{js,jsx}` file is **≤ 100 lines** (three files sit exactly at 100; the previous 229-line offender is deleted).
- **Read-only backend verification:** **none performed this pass** (no live request was issued).
- **Authenticated testing / full end-to-end testing:** **NOT performed** (no STAFF/ADMIN/customer session; payment provider unconfigured). Not claimed.
- No booking, food order, tournament registration, payment, or customer/staff mutation was created.

**Remaining frontend defects / limitations**

- **B8 (new) — no backend contact/message endpoint.** The public site cannot accept online enquiries; `QuickMessageForm` now says so honestly and points to the real channels. *Backend capability, not a frontend defect.*
- **Unverified marketing *feature* wording** inside otherwise-disclosed sample testimonials (e.g. "Streamer Pod", "240Hz monitors") — disclosed as illustrative; a future content pass could neutralise the feature nouns.
- **Unverifiable business details** (address, 24/7 hours, phone/email) — kept, recorded as unverified.

**Outstanding operational dependencies (unchanged — NOT frontend tasks; NOT resolved)**

- **B1** at least one station `hourlyRateMinor` must be configured; **B2** payment provider must be configured; **B4** STAFF and ADMIN test accounts must be provisioned; **B5** at least one tournament must be published. **B3** (no staff booking-list endpoint) and **B8** (no contact endpoint) remain backend dependencies. None of these was resolved in Phase 2, and none was claimed to be.

**Deviations from the approved scope**

- None material. Within Workstream 1.1 the "no supported endpoint" branch was taken because no documented contact endpoint exists. Within Workstream 3 the pricing section was re-implemented as **live backend station rates** (the minimum change that removes the contradiction without inventing prices); `mockData.js` was deleted and split into focused modules to satisfy the 100-line rule. No other scope was added.

### Operational Enablement & End-to-End Verification (pre-M10 planning)

**Status:** **AUDIT & PLANNING ONLY (2026-12-11). No application-code change, no backend-code change, no infrastructure/payment change and no production write.** This section prepares and coordinates operational verification of the platform. **No test has been executed** and **operational readiness is NOT achieved.** It is returned for review and approval before any execution. Owner decisions recorded in **OE.0** (the current backend is the confirmed **development test environment**; **production deployment is deferred**; controlled development testing may proceed once test-data and mutation permissions are approved; **payments are not assumed safe**; no production writes or real-money transactions).

The plan is derived from the as-built frontend and the contracts recorded in "Milestone 9 — Operational Readiness & Integration Audit (Phase 1)". No endpoint, field, status or business rule is invented.

**OE.0 — Confirmed decisions (owner, 2026-12-11)**

The platform owner has confirmed the following. They change the *environment* assumption for this phase only; **production readiness and production deployment remain separate and deferred.**

1. **The current backend is the intended development test environment.** It is a development environment, **not** production, and it is the target for development-environment verification.
2. **Production deployment and production configuration are deferred.** Nothing in this section claims production readiness; production setup happens later.
3. **Controlled development-environment testing may proceed once (a) the test-data set and (b) mutation permissions are approved.** Until both approvals exist, mutation cases stay `Blocked`.
4. **The development environment is NOT automatically safe for payment testing.** Development status does not imply that payments are safe to exercise.
5. **Payment testing additionally requires** confirmed provider identity, sandbox mode, sandbox credentials **and** callback/notification configuration — all four, before any checkout test.
6. **STAFF, ADMIN and dedicated CUSTOMER test accounts remain outstanding** (B4 open).
7. **Station hourly-rate configuration remains subject to business approval** (B1 open).
8. **Test tournament data and the cleanup policy remain outstanding** (B5 and the cleanup policy open).
9. **No production writes and no real-money transactions are permitted** — unchanged and absolute.

**Phase-scope note:** this phase verifies the platform **in a development environment**. Development-environment verification (evidence classes 1–4) is **not** production readiness. **Operational/production readiness is NOT achieved by this phase** and remains governed by the separate criteria in OE.8.

**OE.1 — Operational prerequisites assessment**

| ID | What needs to happen | Responsibility | Evidence that it is resolved | Tests blocked until resolved | Safe alternative (no invented functionality) |
|---|---|---|---|---|---|
| **B1** | At least one gaming station must have a real `hourlyRateMinor` configured (business decision on the price, then set via staff station admin `PATCH /stations/{id}` or by the backend owner). | **Business configuration** (the price); **frontend** only applies it through the existing station admin form. | A read-only `GET /stations` shows ≥1 station with a non-null integer `hourlyRateMinor`; the station reports `onlineBookable` true; a booking can be created. | B-03, B-04, B-06, B-07 (rate path), C-04 (delivery needs a booking) and any staff station-rate test F-04. | Browse stations/availability and the honest "BOOK AT THE DESK" / "Hourly rate not published yet" states (read-only). Do not fabricate a rate. |
| **B2** | Payment provider must be configured (sandbox first) so `POST …/{id}/checkout` returns a `checkoutUrl` instead of `503 PAYMENT_PROVIDER_NOT_CONFIGURED`. | **Infrastructure / payment-provider configuration** (credentials, callback/notify URL, sandbox mode). **Not frontend or backend code.** | `/health` reports payments configured; a checkout returns a hosted `checkoutUrl`; a sandbox payment settles and the payable's `paymentStatus` becomes `PAID`. | E-01…E-09 (all), plus every "optional checkout" leg of B-04/C-03/D-03/D-04. | Exercise the pre-checkout states only: creation without payment, and the honest `503` "online payment unavailable — pay at the counter" message. Do not treat a redirect as payment. |
| **B3** | A staff booking-list endpoint (`GET /staff/bookings`) does not exist. Backend engineering to add it **if the venue needs an operator booking queue**. | **Backend engineering** (product gap). **Frontend** must not substitute `GET /bookings`. | The endpoint is documented in the API contract and returns the venue's bookings; then a staff booking surface is built. | F staff booking-queue verification (no such surface exists). Booking status changes (`POST /staff/bookings/{id}/status`) still testable with an operator-supplied id. | Change a booking's status using an operator-supplied booking id/reference (the documented operation). The customer `/bookings` endpoint stays unsubstituted. |
| **B4** | STAFF and ADMIN test accounts must be provisioned, plus at least one CUSTOMER test account, a second CUSTOMER account for team/captain scenarios, and one suspendable test CUSTOMER. | **Business configuration / access provisioning** (account creation + role assignment); **testing** owns the test-data set. | Each approved account can sign in; `/customers/me` returns the expected `role`/`status`; STAFF/ADMIN reach `/staff*`. | A-08, all of **F** and **G**, and the staff legs of B-07 (status), C-08, D-06, and H-03/H-04/H-05. | None for the authenticated journeys. Unauthenticated/read-only surfaces and the anonymous `401`/`403` gates remain testable. |
| **B5** | At least one suitable tournament must be published (and, for the full path, one that reaches `COMPLETED` for results). | **Business configuration** (publish real event data). | `GET /tournaments` returns ≥1 entry with a live status; its detail page loads; registration is accepted. | D-01…D-08 (populated states and the whole registration/results path). | The browse/detail code paths and honest empty states remain testable (currently `total: 0`). Do not invent a tournament, fee or capacity rule. |
| **B8** | No backend contact/message endpoint exists, so the public site cannot accept online enquiries. Backend engineering to add it **if** online enquiries are a business requirement. | **Backend engineering** (product gap); **product/business** decides the requirement. | A documented contact/message endpoint exists; `QuickMessageForm` can be reconnected to it. | No verification test is blocked — the frontend now states the capability is unavailable and routes to the real channels. | The honest "submission unavailable" panel plus WhatsApp/phone/email — already shipped; no invented POST. |

**OE.2 — Test execution standards**

Every test case uses this record shape:

| Field | Description |
|---|---|
| Test ID | Unique identifier (journey letter + number, e.g. `B-04`). |
| Journey | A–H (customer, booking, food, tournament, payment, staff, admin, cross-module). |
| Preconditions | Required account, configuration or data. |
| Steps | Exact actions to perform. |
| Expected frontend result | What the user should see. |
| Expected backend result | Expected persisted state / response. |
| Evidence | API response, UI result or relevant log. |
| Status | `Blocked` / `Not Run` / `Pass` / `Fail`. |
| Defect reference | Link to any discovered issue. |

**Evidence classifications (each result is labelled with the highest level actually reached):**

1. **Code inspected** — read-only source review.
2. **Read-only backend tested** — non-mutating live requests (public `GET`s → `200`; protected routes → `401`/`403`).
3. **Authenticated operation tested** — a real signed-in session performs one operation and the backend response is checked.
4. **End-to-end journey tested** — the complete user-visible transaction, including provider settlement where applicable, is demonstrated against the backend.
5. **Business acceptance confirmed** — the venue/business signs off that the outcome matches operational expectations.

**Pass rules:** a case passes only when the **expected backend result** is observed (persisted state / response body), not merely because the UI looks correct. A UI that shows success without a corresponding backend record is a **Fail** (misleading-success defect). Every mutation case must record the created record id and its cleanup outcome.

**OE.3 — End-to-end test matrix**

Legend: Status is planned as `Not Run` unless the row lists a blocking dependency. `Class` = target evidence level (1–5). `—` = no defect yet.

**A. Customer registration and authentication**

| ID | Journey | Preconditions | Steps | Expected frontend | Expected backend | Evidence | Class | Status | Defect |
|---|---|---|---|---|---|---|---|---|---|
| A-01 | Customer | Approved throwaway email | Register via the sign-in/register modal | Account created; signed in | `POST /auth/register` → created customer (`role CUSTOMER`, `status ACTIVE`) | Response body + record id | 3 | Not Run | — |
| A-02 | Customer | Test customer | Sign in, then sign out | Session starts, then clears | `POST /auth/login` → session; `POST /auth/logout` → 204 | Responses | 3 | Not Run | — |
| A-03 | Customer | Signed-in session | Force a session refresh (let the access token lapse, trigger a call) | Seamless re-auth, no misleading "signed in" | `POST /auth/refresh` → new session; cookie honoured same-site | Responses | 3 | Not Run | — |
| A-04 | Customer | Anonymous | Open a protected route (`/account`) | Sign-in prompt, not a fake success | Protected `GET` → `401 UNAUTHENTICATED` | Response | 2 | Not Run | — |
| A-05 | Customer | Signed-in customer | View `/account` | Profile from backend | `GET /customers/me` → profile | Response | 3 | Not Run | — |
| A-06 | Customer | Signed-in customer | Edit a field; empty an optional; submit an invalid value | Only changed fields sent; `VALIDATION_FAILED` shown honestly | `PATCH /customers/me` success + `400 VALIDATION_FAILED` path | Responses | 3 | Not Run | — |
| A-07 | Customer | Signed-in customer with a notification | Open `/account/notifications`; mark one read; mark all read | Read/unread from backend `readAt`; broadcasts non-markable | `GET /notifications`, `POST /notifications/{id}/read`, `POST /notifications/read-all` | Responses | 3 | Not Run | — |
| A-08 | Customer | A suspended test customer | Sign in as the suspended customer; attempt a protected operation | Honest restriction; backend refuses | Backend refuses the protected operation while `status SUSPENDED` | Responses | 3 | **Blocked (B4)** | — |

**B. Gaming station booking**

| ID | Journey | Preconditions | Steps | Expected frontend | Expected backend | Evidence | Class | Status | Defect |
|---|---|---|---|---|---|---|---|---|---|
| B-01 | Booking | None | View the station directory | Live station list | `GET /stations` → 200 | Response | 2 | Not Run | — |
| B-02 | Booking | None | Pick a date/duration | Slots from availability; reasons surfaced | `GET /stations/availability?date=` → slots | Response | 2 | Not Run | — |
| B-03 | Booking | **B1** (≥1 `hourlyRateMinor`) | Select an eligible station | Station bookable online | Station has `onlineBookable` true + valid rate | Response | 3 | **Blocked (B1)** | — |
| B-04 | Booking | B1; signed-in customer | Select duration + slot; create booking | Confirmation with backend `reference`; no client price | `POST /bookings { stationId, startAt, endAt }` + `Idempotency-Key` → booking | Response + id | 3 | **Blocked (B1)** | — |
| B-05 | Booking | B-04 done | Open `/bookings` | New booking listed | `GET /bookings` → contains the booking | Response | 3 | **Blocked (B1)** | — |
| B-06 | Booking | B-04 done | Compare shown amount/status with backend | Amount = backend snapshot; status ≠ payment | `GET /bookings/{id}` → `amountMinor`, `status`, `paymentStatus` separate | Response | 4 | **Blocked (B1)** | — |
| B-07 | Booking | B1 | Force overlapping slot / unavailable station / invalid rate | Honest codes; availability reloads | `409 BOOKING_INTERVAL_UNAVAILABLE`, `409 BOOKING_STATION_RATE_NOT_CONFIGURED` | Responses | 3 | **Blocked (B1)** | — |
| B-08 | Booking | — | Confirm payment does not auto-confirm the booking | Booking stays separate from payment state | `status` unchanged by payment alone (confirmation is a staff action) | Responses | 4 | **Blocked (B1/B2)** | — |

**C. Food and drinks ordering**

| ID | Journey | Preconditions | Steps | Expected frontend | Expected backend | Evidence | Class | Status | Defect |
|---|---|---|---|---|---|---|---|---|---|
| C-01 | Food | Products exist | Browse the menu | Live products + categories; honest empty state | `GET /products`, `GET /product-categories` → 200 | Responses | 2 | Not Run | — |
| C-02 | Food | Product in stock | Add to cart / change / remove | Local cart updates; estimated total labelled display-only | No backend call (local UI) | UI | 2 | Not Run | — |
| C-03 | Food | Signed-in customer | Choose counter collection; submit | Confirmation with backend `reference` + backend total | `POST /food-orders { items, fulfilmentMethod }` + idempotency → order | Response + id | 3 | Not Run | — |
| C-04 | Food | B1 + a `CONFIRMED` deliverable booking | Choose station delivery; submit | Delivery offered only for an eligible booking | `POST /food-orders { …, bookingId }` accepted | Response | 3 | **Blocked (B1)** | — |
| C-05 | Food | C-03 done | Re-read the order | Price snapshot matches backend | `GET /food-orders/{id}` → items + backend snapshot | Response | 4 | Not Run | — |
| C-06 | Food | C-03 done | Open `/orders` | Order listed | `GET /food-orders` → contains the order | Response | 3 | Not Run | — |
| C-07 | Food | A product with low stock / set unavailable | Order beyond stock; order an unavailable product | Cart preserved; honest error | `409 INSUFFICIENT_STOCK`, `404/409 PRODUCT_NOT_FOUND` | Responses | 3 | **Blocked (B4 to set stock)** | — |
| C-08 | Food | B4 (STAFF) | Advance the order through its lifecycle | Each transition reflected only after backend accepts | `PATCH /staff/food-orders/{id}/status`; `PREPARING` deducts stock | Responses | 4 | **Blocked (B4)** | — |

**D. Tournament registration**

| ID | Journey | Preconditions | Steps | Expected frontend | Expected backend | Evidence | Class | Status | Defect |
|---|---|---|---|---|---|---|---|---|---|
| D-01 | Tournament | B5 | Browse `/tournaments` | ≥1 tournament listed | `GET /tournaments` → non-empty | Response | 2/3 | **Blocked (B5)** | — |
| D-02 | Tournament | B5 | Open a detail page | Rules; standings only if `COMPLETED` | `GET /tournaments/{id}` → 200 | Response | 3 | **Blocked (B5)** | — |
| D-03 | Tournament | B5; signed-in customer | Register INDIVIDUAL | Confirmation; free skips checkout | `POST /tournament-registrations { tournamentId }` → registration | Response + id | 3 | **Blocked (B5)** | — |
| D-04 | Tournament | B5; captain customer + team | Register TEAM | Only captained teams offered | `POST /tournament-registrations { tournamentId, teamId }` accepted | Response | 3 | **Blocked (B5, B4)** | — |
| D-05 | Tournament | D-03 done | Re-read registration | Status from backend | `GET /tournament-registrations/{id}` | Response | 3 | **Blocked (B5)** | — |
| D-06 | Tournament | B5 | Register twice; non-captain team; wrong roster size; closed window | Honest refusals | `TOURNAMENT_ALREADY_ENTERED`, `TOURNAMENT_TEAM_FORBIDDEN`, `TOURNAMENT_TEAM_SIZE_INVALID`, `…WINDOW_CLOSED` | Responses | 3 | **Blocked (B5, B4)** | — |
| D-07 | Tournament | A live entry | Withdraw (two-step) | Withdraw only while allowed; no refund promise | `POST /tournament-registrations/{id}/withdraw` | Response | 3 | **Blocked (B5)** | — |
| D-08 | Tournament | A `COMPLETED` tournament | View results | Standings only for `COMPLETED` | `GET /tournaments/{id}/results` | Response | 3 | **Blocked (B5)** | — |

**E. Payment lifecycle**

| ID | Journey | Preconditions | Steps | Expected frontend | Expected backend | Evidence | Class | Status | Defect |
|---|---|---|---|---|---|---|---|---|---|
| E-01 | Payment | **B2** (sandbox); an eligible payable | Start checkout | Redirect to hosted checkout | `POST /{resource}/{id}/checkout` → `checkoutUrl` | Response | 3 | **Blocked (B2)** | — |
| E-02 | Payment | E-01 done | Inspect the returned URL | Hosted provider page (sandbox) | Provider session created | UI | 3 | **Blocked (B2)** | — |
| E-03 | Payment | Sandbox test payment methods only | Complete a sandbox payment | Provider confirms | Provider sandbox settles | Provider UI | 4 | **Blocked (B2)** | — |
| E-04 | Payment | E-03 done | Return to `/payment/success` | Confirming → settled; session restored | `POST /auth/refresh` then payable re-read | UI + responses | 4 | **Blocked (B2)** | — |
| E-05 | Payment | Return page open | Re-fetch the payable | Reads the payable itself | `GET …/{id}` → payable | Response | 4 | **Blocked (B2)** | — |
| E-06 | Payment | E-05 done | Verify settlement from `paymentStatus` | "Paid" only when backend says `PAID` | `paymentStatus` = `PAID`/`SUCCEEDED`/`COMPLETE` | Response | 4 | **Blocked (B2)** | — |
| E-07 | Payment | A deliberately delayed settlement | Observe pending, then settled | Pending → settled without a false "paid" | `paymentStatus` transitions; poll backs off on `429` | Responses | 4 | **Blocked (B2)** | — |
| E-08 | Payment | `/payment/failed` after an unsettled payable | Trigger retry/recovery | Re-reads state; no double charge | `409 PAYMENT_ALREADY_SETTLED` mapped to paid; `409 PAYMENT_PAYABLE_NOT_PAYABLE` for free entries | Responses | 4 | **Blocked (B2)** | — |
| E-09 | Payment | Already-settled payable | Attempt a second checkout | Rendered as paid, not an error | `409 PAYMENT_ALREADY_SETTLED` | Response | 4 | **Blocked (B2)** | — |
| E-10 | Payment | Any return page | Verify a redirect never proves payment | Only the payable `paymentStatus` decides | No status change from the redirect alone | Inspection + response | 1/4 | Not Run | — |

**F. STAFF operations**

| ID | Journey | Preconditions | Steps | Expected frontend | Expected backend | Evidence | Class | Status | Defect |
|---|---|---|---|---|---|---|---|---|---|
| F-01 | Staff | **B4** STAFF account | Sign in; open `/staff` | Dashboard, not forbidden | `GET /staff/reports/dashboard` → 200 | Response | 3 | **Blocked (B4)** | — |
| F-02 | Staff | B4 | View available reports | Per-currency figures, nothing summed/invented | Documented report paths | Responses | 3 | **Blocked (B4)** | — |
| F-03 | Staff | B4 + a live order | Advance a food-order status | Transition only after backend accepts | `PATCH /staff/food-orders/{id}/status` | Response | 3 | **Blocked (B4)** | — |
| F-04 | Staff | B4 | Create/edit a station; set `hourlyRateMinor` | Rate saved in minor units; eligibility updates | `POST/PATCH /stations` | Response | 3/4 | **Blocked (B4)** → resolves **B1** | — |
| F-05 | Staff | B4 | Create/edit a tournament; team operations | Staff team changes persist | `/staff/tournaments*`, `/staff/teams*` | Responses | 3 | **Blocked (B4)** | — |
| F-06 | Staff | B4 + a test customer | Suspend then reactivate the customer | Backend state reflected | `POST /staff/customers/{id}/suspend|reactivate` | Response | 3 | **Blocked (B4)** | — |
| F-07 | Staff | B4 | Publish/withdraw a product; change availability; adjust stock | Backend `stockQuantity` shown, never computed | `/catalogue/*`, `…/availability`, `…/stock-adjustments` | Responses | 3/4 | **Blocked (B4)** | — |
| F-08 | Staff | B4 (STAFF) | Attempt an ADMIN-only action (role change, audit) | Denied honestly | `403 FORBIDDEN` | Response | 3 | **Blocked (B4)** | — |
| F-09 | Staff | Booking id known | Change a booking status via operator-supplied id | Status updated | `POST /staff/bookings/{id}/status` | Response | 3 | **Blocked (B4, B1)** | — |

**G. ADMIN operations**

| ID | Journey | Preconditions | Steps | Expected frontend | Expected backend | Evidence | Class | Status | Defect |
|---|---|---|---|---|---|---|---|---|---|
| G-01 | Admin | **B4** ADMIN account | Sign in; open `/staff` | Admin areas visible | Dashboard 200 | Response | 3 | **Blocked (B4)** | — |
| G-02 | Admin | B4 | Customer administration list/detail | Backend customer data | `GET /staff/customers`, `/{id}` | Responses | 3 | **Blocked (B4)** | — |
| G-03 | Admin | B4 + a test customer | Change a customer role | ADMIN-only enforced; self-change refused | `PATCH /staff/customers/{id}/role` | Response | 3 | **Blocked (B4)** | — |
| G-04 | Admin | B4 | Open `/staff/audit`; apply filters | Read-only audit rows | `GET /staff/audit-logs` | Response | 3 | **Blocked (B4)** | — |
| G-05 | Admin | B4 | Attempt an operation the contract reserves | Correctly allowed/denied | Per documented roles | Responses | 3 | **Blocked (B4)** | — |
| G-06 | Admin | B4 (ADMIN) | Attempt STAFF-only team management | Denied unless the backend permits | `403` (ADMIN not assumed to inherit STAFF) | Response | 3 | **Blocked (B4)** | — |

**H. Cross-module consistency**

| ID | Journey | Preconditions | Steps | Expected frontend | Expected backend | Evidence | Class | Status | Defect |
|---|---|---|---|---|---|---|---|---|---|
| H-01 | Cross | B4 | Unpublish/mark a product unavailable, then view the customer menu | Product disappears | Public `GET /products` excludes it (D1) | Responses | 4 | **Blocked (B4)** | — |
| H-02 | Cross | B4 | Adjust stock so an item is out of stock, then try to order | Order refused honestly | `409 INSUFFICIENT_STOCK` (D2) | Responses | 4 | **Blocked (B4)** | — |
| H-03 | Cross | B4 + a live order | Set an order to `PREPARING`; re-read product stock | Stock reflects backend deduction | Server-side deduction in the same transaction (D2) | Responses | 4 | **Blocked (B4)** | — |
| H-04 | Cross | B4 + suspended customer | Attempt a protected op as the suspended customer | Refused by the backend | Backend authorization outcome (D3) | Responses | 4 | **Blocked (B4)** | — |
| H-05 | Cross | B4 + B5 + captain team | Disband/alter a team, then attempt tournament entry | Entry refused/changed | `TOURNAMENT_TEAM_NOT_ACTIVE` etc. (D4) | Responses | 4 | **Blocked (B4, B5)** | — |
| H-06 | Cross | B2 + a settled payable | Settle a payment; re-open the customer payable | Status shows paid from backend | Payable `paymentStatus` = `PAID` (D5) | Responses | 4 | **Blocked (B2)** | — |
| H-07 | Cross | B1 + B2 | Pay a booking; observe status vs payment | Status and payment shown separately | `status` independent of `paymentStatus` | Responses | 4 | **Blocked (B1, B2)** | — |

**OE.4 — Test environment and safety**

**Environment finding (from the repository, read-only):** the frontend proxies `/api/v1/*` to `API_PROXY_TARGET`, whose recorded value is a **Cloudflare quick tunnel** (`https://transactions-badge-sunset-low.trycloudflare.com`). Quick tunnels rotate their hostname on restart, so no stable hostname is guaranteed. `NEXT_PUBLIC_API_URL` is blank (same-origin proxy). `.env.example` contains an empty `PAYFAST_NOTIFY_URL`, and the payment landing layout is commented as "PayFast", while M10 refers to "Ape Payments".

**Environment status (owner-confirmed, 2026-12-11):** the owner confirms the current backend **is the intended development test environment and is not in production** (OE.0). This **resolves the "is there a safe target?" question at the development level** — controlled development-environment testing may proceed, but **only once the test-data set and mutation permissions are approved** (OE.0 decision 3). Two cautions still apply: (a) **development status does not make payments safe** — payment testing separately requires confirmed provider identity, sandbox mode, sandbox credentials and callback/notification configuration (OE.0 decisions 4–5); and (b) production deployment/configuration is deferred, so **this phase verifies the development environment only and does not establish production readiness** (OE.8).

**Safety rules (mandatory before any mutation test):**

1. **Target confirmed as the development environment (2026-12-11).** The owner confirms the current backend is the development test environment, not production. Mutation testing may proceed **only after** the test-data set and mutation permissions are approved (OE.0 decision 3). If production credentials or a production target are ever used, **no mutation test may proceed**.
2. **Approved accounts:** only the provisioned test accounts (B4) plus the throwaway CUSTOMER/team/captain accounts created for testing. No real customer or staff account may be used.
3. **Test records:** every created booking/order/registration must be identifiable (test naming or a dedicated test customer) and its id recorded with the case result.
4. **Payment sandbox:** payments run **only** against the provider's approved sandbox; **never real card details and never real-money transactions**.
5. **Cleanup/rollback:** cancellation/withdrawal where the contract supports it; otherwise records remain as test artefacts and are listed for the owner. No destructive production deletion.
6. **Blast radius:** Customer suspension, role changes, stock adjustments and product publication/availability changes affect shared data — perform them against **test records only**, and reverse them within the session.
7. **No production writes** are performed by this planning task, and none may be performed until the owner approves the environment and the test-data set.

**Per-mutation cleanup note:** each mutation case in OE.3 must record (a) the record id created, (b) whether cancellation/withdrawal/reversal is supported, and (c) the actual cleanup outcome. Cases whose effects cannot be reversed must be explicitly listed for owner attention.

**OE.5 — Operational dependency & ownership register**

| Item | Required action | Owner category | Evidence required | Blocking impact |
|---|---|---|---|---|
| B1 station rate | Decide a real hourly rate and configure it | **Business configuration** (price) → **Frontend** applies it via station admin | ≥1 station with valid `hourlyRateMinor`; a booking succeeds | Blocks B-03/B-04/B-06/B-07/B-08, C-04, H-07 |
| B2 payment provider | Configure provider (sandbox) + notify/callback URL | **Infrastructure / payment-provider configuration** | Checkout returns `checkoutUrl`; sandbox settlement → `PAID` | Blocks all of E, H-06, H-07 |
| B3 staff booking list | Add `GET /staff/bookings` **(only if the venue needs it)** | **Backend engineering** (product gap) | Documented endpoint; then a staff surface | Blocks the (non-existent) staff booking-queue verification only |
| B4 test accounts | Provision STAFF, ADMIN and test CUSTOMER accounts (incl. team/captain + suspendable) | **Business configuration / access provisioning** + **Testing** | Accounts sign in; roles/status correct | Blocks A-08, all of F and G, and the staff legs of B/C/D/H |
| B5 published tournament | Publish ≥1 suitable tournament (and one reaching `COMPLETED` for results) | **Business configuration** | `GET /tournaments` non-empty; registration accepted | Blocks all of D, H-05 |
| B8 contact endpoint | Add a contact/message endpoint **(only if online enquiries are required)** | **Backend engineering** (product gap); **product** decides requirement | Documented endpoint | Blocks no test; the honest unavailable state already ships |
| Development test environment | Confirm a safe, non-production target | **Infrastructure** | Owner confirms the current backend is the **development test environment, not production** (2026-12-11) | **Resolved** — clears the "no safe target" concern at the development level; production deployment is deferred |
| Test-data set + mutation permissions | Approve which records are test records, what cleanup is permitted, and authorise mutations | **Testing / business acceptance** (owner) | Written approval of the test-data set **and** mutation permissions | Blocks **every mutation case** (OE.0 decision 3); prerequisites for all of A-01/A-02/A-05…A-08, B-04…B-08, C-03…C-08, D-03…D-08, E-03…E-09, F, G, H |
| Payment-testing prerequisites | Confirm provider identity **and** sandbox mode **and** sandbox credentials **and** callback/notification configuration | **Infrastructure / payment-provider configuration** (owner) | All four confirmed; a sandbox checkout completes | Blocks E-03…E-09; dev status alone does **not** clear this (OE.0 decisions 4–5) |

**Ownership split:** *Frontend work* — none outstanding (M9 Phase 2 complete); the frontend only consumes these once configured. *Backend engineering* — B3, B8. *Business configuration* — B1 rate, B5 tournament, B4 accounts. *Infrastructure/payment-provider configuration* — B2, payment-testing prerequisites, provider identity (the development test environment is already confirmed). *Testing & business acceptance* — the test-data set, mutation permissions, cleanup policy and level-5 sign-off. **Production deployment/configuration is deferred and is out of scope for this phase.**

**OE.6 — Known backend limitations (unchanged, carried forward)**

- No `GET /staff/bookings` (B3); no contact/message endpoint (B8); no password reset / email or phone verification / account deletion (M6 findings); no bracket/match/leaderboard/prize endpoints (M5 findings); no aggregated payments endpoint; broadcasts are not markable-read (`409 NOTIFICATION_NOT_MARKABLE`); `GET /tournaments` currently `total: 0` (B5); payments not configured (B2); every station `hourlyRateMinor` currently `null` (B1). None of these is a frontend defect.

**OE.7 — Recommended execution sequence**

1. **Prerequisites (no tests):** the development test environment is **confirmed** (OE.0); still required — approve the **test-data set and mutation permissions**; provision B4 accounts; confirm the payment-testing prerequisites (provider identity + sandbox + credentials + callback config); decide and configure the B1 rate; publish the B5 tournament; and approve the cleanup policy. **Production deployment remains deferred.**
2. **Read-only baseline (Class 1–2):** A-04, B-01, B-02, C-01, C-02, E-10 (inspection), plus anonymous `401`/`403` gates. No mutations.
3. **Customer authentication (Class 3):** A-01…A-07, then A-08 (needs B4 + a suspended test customer).
4. **Staff then admin (Class 3–4):** F-01…F-09 (F-04 resolves B1), then G-01…G-06.
5. **Customer transactions (Class 3–4):** B-03…B-08 once B1 is set; C-03…C-08; D-03…D-08 once B5 is published.
6. **Payment lifecycle (Class 4):** E-01…E-09 against the sandbox.
7. **Cross-module consistency (Class 4):** H-01…H-07 last, because they depend on the staff/admin, transaction and payment steps.
8. **Business acceptance (Class 5):** the venue reviews the recorded journeys and signs off.

Rule: never advance to the next step until the previous step's expected backend results are recorded.

**OE.8 — Readiness criteria for Milestone 10**

**Note (development vs production):** this phase verifies the platform **in the development environment**. Recording development-environment evidence (classes 1–5) **does not by itself establish production readiness** — production deployment and production configuration are deferred (OE.0 decisions 1–2). Milestone 10 covers the production-readiness step, including the deferred production configuration, and may start only when **all** hold:

1. The **development test environment** is confirmed (✓ 2026-12-11) and every mutation case ran under approved test-data/mutation permissions; **or** production configuration is complete and the platform is explicitly declared ready for a controlled production pilot with owner sign-off.
2. B4 accounts exist and every authenticated customer/staff/admin journey (A–D, F, G) has recorded **Class 3–4** evidence.
3. B1 is configured; a booking is created and its amount/status verified against the backend without assuming payment confirms it.
4. B5 is published (with a `COMPLETED` event for results) and the registration/withdrawal/eligibility paths pass.
5. B2 is configured; at least one booking, one food order and one paid registration settle through the sandbox, and the return page reconciles from backend `paymentStatus` — never the redirect (E-10).
6. All H cross-module checks pass with backend-persisted state.
7. Every mutation test's records are accounted for and cleanup is recorded; no production data was affected.
8. The venue records **Class 5 business acceptance** for the customer and staff journeys.
9. `npm run build` still passes and no new frontend defects were found during testing (or any found are fixed and re-tested).
10. The roadmap reflects the verified state, and outstanding items (B3, B8) are recorded with an owner decision.

**OE.9 — Actions required from the platform owner (manual, cannot be performed by this agent)**

These block execution. Each is followed by why the test exists. **The environment question is now resolved** (the current backend is the confirmed development test environment — OE.0); the items below remain.

1. **Approve the test-data set and authorise mutation testing** in the development environment. *Why:* every booking/order/registration/suspension test writes data; without explicit approval of what may be created and mutated, none may run (OE.0 decision 3).
2. **Provision STAFF, ADMIN, and test CUSTOMER accounts** (plus a second customer/team-captain and one suspendable customer). *Why:* the staff (F) and admin (G) journeys, cross-module checks (H) and suspended-customer test (A-08) cannot be exercised without them.
3. **Confirm the payment-testing prerequisites:** provider identity, **sandbox mode**, sandbox credentials and the notify/callback configuration. *Why:* the payment lifecycle (E) is blocked by `503 PAYMENT_PROVIDER_NOT_CONFIGURED`; dev-environment status does **not** make payments safe (OE.0 decisions 4–5), so all four must be confirmed before any checkout test.
4. **Decide and configure at least one station `hourlyRateMinor`** (subject to business approval). *Why:* booking creation (B) is blocked by `409 BOOKING_STATION_RATE_NOT_CONFIGURED`, and the rate also demonstrates that marketing pricing matches the backend.
5. **Publish at least one tournament** (ideally one that can reach `COMPLETED`). *Why:* the entire tournament journey (D) and the team/tournament cross-check (H-05) are empty while `total: 0`.
6. **Approve the cleanup policy** (how test records are reversed or retained). *Why:* suspension, role changes, stock adjustments and publication changes touch shared data; approval defines what may be created and removed.
7. **Confirm provider identity (PayFast vs "Ape Payments").** *Why:* the repo and roadmap use both names; the correct sandbox endpoint must be confirmed before any checkout test.

### Milestone 9 — Quality assurance and hardening

**Goal:** Improve reliability, accessibility, security, and maintainability across the complete application.

**Scope:**
- Unit and integration tests for core helpers and workflows.
- End-to-end tests for registration/login, booking, food ordering, tournament registration, and payment return/reconciliation.
- Tests for refresh races, idempotency, duplicate submissions, role restrictions, and error states.
- Responsive layout checks across relevant screen sizes.
- Accessibility review: keyboard navigation, labels, focus management, modal behaviour, contrast, and semantic structure.
- Error boundaries and consistent loading/empty/error states.
- Performance review, including image optimisation and avoidable client-side work.
- Dependency cleanup and removal of obsolete starter/template artefacts.
- Establish and run lint, formatting, test, and build checks; add CI only in line with the repository's existing setup and agreed deployment process.

**Acceptance criteria:**
- Critical customer and staff workflows have repeatable automated coverage.
- No known critical permission or payment-state defects remain.
- Accessibility and responsive checks have been performed and material issues addressed.
- Build and agreed quality checks pass.
- Remaining known issues are documented with severity and next action.

### Milestone 10 — Production readiness and handover

**Goal:** Validate the completed application in its intended production environment and prepare it for operation.

**Scope:**
- Review production environment variables and deployment configuration.
- Verify the already-configured frontend-to-backend connectivity and existing Cloudflare Tunnel setup; do not rebuild ports or tunnels.
- Verify existing Ape Payments checkout and return configuration without replacing the integration.
- Verify cookie behaviour, authentication, and payment reconciliation in the deployed environment.
- Run production build and smoke tests for public, customer, staff, and admin journeys.
- Review logging, monitoring, and operational error visibility where available.
- Review SEO, metadata, and public page readiness.
- Prepare handover notes covering key workflows, configuration ownership, known limitations, and support procedures.

**Acceptance criteria:**
- The production build succeeds.
- Critical workflows pass deployed smoke tests.
- Existing backend and payment integrations work in the target environment.
- No tunnel/port rebuild has been performed as part of this milestone.
- Known limitations and operational handover information are documented.

---

## 7. Suggested application organisation

The exact folder structure must follow the repository's existing conventions. The conceptual separation should remain clear:

- **Public experience:** landing page, services, stations, pricing, food menu, tournaments, contact and other public information.
- **Customer experience:** account, profile, bookings, orders, tournament registrations, teams, invitations and notifications.
- **Management experience:** staff operations and admin/business intelligence.

Shared capabilities should be reused rather than duplicated:

- API client and endpoint services.
- Authentication/session management.
- Payment checkout and reconciliation helpers.
- Shared UI components and design tokens.
- Shared validation and formatting utilities.

Do not create a second API client or a second payment integration for a new portal. Do not assume a suggested folder or route structure is mandatory; inspect the repository first and make the smallest coherent change.

## 8. Known issues to keep visible

These were identified in the frontend assessment and should be addressed in the appropriate milestone, not all at once:

- Most public and tournament business data is fixture-driven.
- Booking, food-order, and tournament-registration forms simulate successful submissions. **Booking is real (M3). Food ordering is now real (M4 Phase 2, 2026-12-08):** the fabricated `OrderFoodModal`/`OrderFoodForm`/`OrderConfirmation`, the hardcoded station dropdown and the "ORDER DISPATCHED" confirmation were deleted and replaced by a live catalogue + cart + `POST /api/v1/food-orders` journey. **Tournament registration is still simulated (M5 Phase 1 audit, 2026-12-08):** `TournamentRegisterModal` never calls the API and `RegistrationSuccessPanel` fabricates a random `BRACKET PASS #NX-TRN-####`; the `brackets`, `leaderboard`, `prizes` and live-broadcast surfaces are 100% fixture-driven (`BracketData.jsx`, `LEADERBOARD_ENTRIES`, `PRIZE_DISTRIBUTIONS`) and the backend exposes **no** endpoint for any of them.
- Checkout initiation is not connected to the normal transaction journeys.
- Payment return/reconciliation code has defects and needs stabilisation.
- Logout can leave UI session state inconsistent if the API call fails.
- Anonymous session refresh behaviour may generate an unnecessary initial 401.
- There are no complete customer, staff, or admin portal workflows.
- No established automated test/lint/type-check/CI coverage was identified.
- Loading, error, and not-found handling is incomplete.
- Accessibility, image optimisation, dependency cleanup, and starter artefact cleanup need attention.
- The assessment noted a build-time API proxy target in the Next.js route manifest pointing at a temporary Cloudflare hostname. Treat this as a configuration verification item only if it is still relevant in the current deployment. It is **not** permission to rebuild or reconfigure the existing tunnels.

Reconfirm each issue against the current code before acting. Some may already have been fixed.

## 9. How to execute a milestone

For every milestone, use this working sequence:

1. Read this roadmap and identify the active milestone and its acceptance criteria.
2. Inspect the current code and the relevant API documentation before editing.
3. Write a short implementation plan listing the files/components/services likely to change and the exact backend endpoints involved.
4. Identify missing backend capabilities or unclear contracts before writing workaround code.
5. Implement only the agreed milestone scope.
6. Run the most relevant tests and checks. Verify the actual API behaviour where appropriate.
7. Review the diff for regressions, duplicated logic, fake data, security issues, and scope creep.
8. Report the outcome and update the progress log below.
9. Do not begin the next milestone until the current milestone is accepted or its remaining blockers are explicitly carried forward.

### Required milestone completion report

At the end of each milestone, record:

- **Milestone:** number and name.
- **Status:** complete / in progress / blocked.
- **Files changed:** important files and a short explanation.
- **Features delivered:** user-visible behaviour completed.
- **API endpoints used:** exact methods and paths.
- **Verification:** commands, tests, manual scenarios, and actual results.
- **Outstanding issues:** defects, backend gaps, or deferred scope.
- **Acceptance criteria:** pass/fail for each criterion.
- **Next step:** the next agreed task only.

## 10. AI coding-agent instructions (Trae / ChatGPT)

When an AI agent is asked to work on this project:

- Read this roadmap before making changes.
- Read the relevant existing source files and API documentation; do not rely on assumptions from earlier chat messages alone.
- Confirm the active milestone and do not implement work from later milestones unless explicitly requested.
- Preserve existing architecture and visual design unless the task requires a justified change.
- Do not rebuild Cloudflare Tunnels, ports, backend connectivity, or Ape Payments integration.
- Do not invent endpoints, payloads, fields, statuses, permissions, or business rules.
- Do not replace real API data with mock data to make a workflow appear complete.
- Do not leave random/simulated success in production transaction flows.
- Never infer payment success from a browser redirect.
- Use idempotency keys for the documented create operations.
- Keep secrets and card data out of the browser.
- Explain blockers and assumptions before implementing a workaround.
- Keep changes focused, maintainable, and consistent with repository rules.
- Run relevant checks and state exactly what passed and what did not.
- Update this roadmap's progress log and decision log when a milestone or agreed project decision changes.

If the repository's current state conflicts with this roadmap, do not silently choose one. Describe the discrepancy and ask for a decision when it changes scope or architecture.

---

## 11. Progress tracker

Update this table as work proceeds. Do not mark a milestone complete until its acceptance criteria have been checked.

| Milestone | Description | Status | Notes / blockers |
|---|---|---|---|
| 1 | Stabilise integration foundation | Complete | Six foundation fixes applied: logout now always clears client session state; stale pending-payment state is cleared only on a settled outcome; an unrecognised payable outcome no longer spins indefinitely; 429s are waited out instead of consuming a polling attempt; `ensureSession` has a stable identity so payment polling is not torn down mid-flight; an idempotency-key generator was added alongside the existing transport support. See §12 for the decisions. Verification: `npm run build` passes and live auth probes pass; no automated tests exist (deferred by agreement). The payment reconciliation helpers are verified by inspection only — the payment journey has no UI entry point until M3–M5. |
| 2 | Connect public website to live data | Complete (one backend dependency carried forward) | Public **Gaming Stations** now renders live `GET /api/v1/stations` (20 stations: 12 PC, 6 CONSOLE, 1 SIM_RACING, 1 VR) with today's slot counts from `GET /api/v1/stations/availability?date=` shown as a concept **separate** from operational status. The **food** filter renders live `GET /api/v1/product-categories`. Shared modules added: `src/lib/format/currency.js`, `src/lib/api/useApiResource.js`, `src/lib/api/stationsApi.js`, `src/lib/api/catalogApi.js`, plus `components/ui/SectionStateMessage.jsx` and `components/stations/stationPresentation.js`. Loading / empty / error states wired for every live section. Removed the misleading "48+ RTX Battle Rigs" stat banner values, the hardcoded R35–R60 booking estimates, the "check live rate" behaviour, and the dead `TOURNAMENTS_BRACKET` / misleading `STATS` fixtures. **Backend dependency (partly resolved 2026-12-08):** `GET /api/v1/products` **now returns HTTP 200** — 2 sellable products across 4 categories (see the M4 Phase 1 audit) — so this endpoint is no longer broken; the M2 food section rendered live categories only, and the live product grid was delivered in M4 Phase 2. `/api/v1/pricing-plans` remains 404 and `hourlyRateMinor` is `null` for all stations, so no station price is displayed. Verification: `npm run build` passes (7 routes, exit 0); live same-origin proxy probes through `localhost:3001` return 200 for stations / availability / product-categories and a handled 500 for products; `formatCurrency(15000)` → `R150.00`. Human desktop/mobile visual pass recommended (not machine-verified — no browser automation in the repo). |
| 3 | Gaming station bookings | Functionally implemented — **not end-to-end verified** (blocked by backend station-rate and payment-configuration gaps) | The simulated booking flow has been replaced with a real Game-Arena workflow. **Selection:** `StationSelector` is driven by live `GET /api/v1/stations` and lets a customer browse every station; a station is offered for online booking only when `status === AVAILABLE`, `onlineBookable === true` **and** a valid `hourlyRateMinor` exists (`getStationBookingEligibility`), and an ineligible station explains why ("BOOK AT THE DESK"). **Availability:** `TimeSelector` is driven by `GET /api/v1/stations/availability` with the venue timezone `Africa/Johannesburg`; durations are derived from each station's `minBookingMinutes`/`maxBookingMinutes` (the old hardcoded `[1,2,3,5]` options are gone); a slot's `end` is never treated as the booking end — `endAt` is computed from the selected duration, and ISO timestamps carry an explicit `+02:00` offset. Availability reasons (`STATION_NOT_OPERATIONAL`, `ONLINE_BOOKING_DISABLED`, `DURATION_NOT_SUPPORTED`, `SLOT_IN_PAST`, `INSUFFICIENT_TIME_BEFORE_CLOSING`, `ALREADY_BOOKED`) are surfaced. **Creation:** `POST /api/v1/bookings` with `{ stationId, startAt, endAt }` and an `Idempotency-Key` (`createIdempotencyKey`) — one key per logical intent, reused on retry, regenerated when the station/date/time/duration changes; no price is sent (the backend calculates and snapshots it); submit is disabled while in flight; `409 BOOKING_INTERVAL_UNAVAILABLE` refreshes availability and asks for another slot; `409 BOOKING_STATION_RATE_NOT_CONFIGURED`, `401` and `429` are handled by error code. **Payment:** `POST /api/v1/bookings/{id}/checkout` → redirect to the returned `checkoutUrl`; the outcome is reconciled from the backend `paymentStatus` after return (a return URL never proves payment, and `status: CONFIRMED` is never treated as payment). `PaymentRecovery` now fetches the booking first, treats `PAID`/`409 PAYMENT_ALREADY_SETTLED` as settled, never reads `UNPAID` as failure ("Payment not yet confirmed"), and runs no automatic retry loop. **Confirmation & history:** the fabricated `NX-RIG` code is deleted; the real backend `reference` is shown with **booking status and payment status displayed separately**; customer history is `GET /api/v1/bookings?page&pageSize` at `/bookings`. **Blocker (B1):** every station returns `hourlyRateMinor: null`, so booking creation fails with `409 BOOKING_STATION_RATE_NOT_CONFIGURED`; a station without a rate is shown as "BOOK AT THE DESK" and the form suppresses re-submitting a request already known to be blocked. **Blocker (B2, verified):** `GET /health` reports `checks.payments: "not_configured"` → every checkout returns `503 PAYMENT_PROVIDER_NOT_CONFIGURED`, so hosted payment cannot complete on this deployment even once a rate exists; the UI surfaces that code honestly. Verification: `npm run build` passes (8 routes incl. `/bookings`, exit 0); live read-only probes — `GET /api/v1/stations` → 20 stations, `hourlyRateMinor` set on 0/20, `onlineBookable` true on 19/20; `GET /api/v1/stations/availability?date=2026-12-08&durationMinutes=120` → `slotMinutes 60` (a slot's `end` is start + 60, not start + duration), reasons `SLOT_IN_PAST` / `INSUFFICIENT_TIME_BEFORE_CLOSING` observed; `GET /health` → `checks.payments: "not_configured"`. **This milestone must not be marked fully verified until at least one station has a valid backend rate, payments are configured, and a real booking/payment transaction succeeds.** |
| 4 | Food and beverage ordering | **Functionally implemented — not end-to-end verified** (order creation and payment unverified; payment blocked deployment-wide) | Phase 2 implementation complete (see §6 "Phase 2 implementation"). **API:** new `src/lib/api/foodOrdersApi.js` (`createFoodOrder` with `Idempotency-Key` + body of only `{ items:[{productId,quantity}], fulfilmentMethod, bookingId? }`, `getFoodOrder`, `listMyFoodOrders`, `startFoodOrderCheckout` via the shared `startCheckout`/`resolvePayablePath` for `FOOD_ORDER`, and `cancelFoodOrder` as a **service function only**); `catalogApi.js` gained `search` + `getProduct`. **Catalogue:** `SnacksDrinksSection` now renders live `GET /api/v1/products` in `MenuProductGrid` with live `GET /api/v1/product-categories`; `MenuItemCard` uses `formatCurrency(priceMinor, currency)` and an honest no-image placeholder when `imageUrl` is `null` (no Unsplash reuse, no stock fabrication). **Cart/ordering:** state in `useCart` (duplicate-merge, 1–99 clamp, add/increase/decrease/remove/clear, display-only estimated subtotal never submitted); presentation in `CartLineItem` / `MenuCartBar` / `FoodOrderReview`(+`ReviewNotes`) / `FoodOrderFulfilmentOptions` / `FoodOrderSubmitButton` / `FoodOrderModal`. **Fulfilment:** `COUNTER_COLLECTION` needs no booking; `STATION_DELIVERY` shown only for a signed-in customer whose booking `isBookingDeliverable` accepts, backend authoritative. **Auth/submission:** browsing public, submission gated on the existing session; one `Idempotency-Key` per intent (signature `{items,fulfilmentMethod,bookingId}`) reused on retry / regenerated on change, in-flight lock, submit disabled while pending; errors by `error.code` for all `FOOD_ORDER_*` / `INSUFFICIENT_STOCK` / `PRODUCT_NOT_FOUND` / `IDEMPOTENCY_KEY_CONFLICT` / `401` / `429`; no confirmation unless the backend created the order. **Confirmation/payment:** real `reference`/items/**backend** total/fulfilment/order+payment status (separate); hosted checkout reused, checkout errors preserve the created order and show an honest "online payment unavailable — pay at the counter" message. **History:** `/orders` from `GET /api/v1/food-orders?page&pageSize`, plus desktop/mobile "Orders" nav; no customer cancellation UI. **Removed:** simulated `OrderFoodModal`/`OrderFoodForm`/`OrderConfirmation`, the `MENU_ITEMS` fixture and the `MenuItem` typedef. **Verified:** `npm run build` passes (exit 0, 9 routes incl. `/orders`); live `GET /api/v1/products` → 200 (`meta.total: 2`, all `imageUrl: null`), `GET /api/v1/product-categories` → 200 (4 categories); proxy `/api/v1/products` → 200 and `/api/v1/food-orders` unauth → `401 UNAUTHENTICATED`; `/`, `/orders`, `/bookings` → 200; no mock-product or fabricated-confirmation references remain; all files ≤100 lines. **NOT verified (end-to-end):** real order creation, idempotency replay, `INSUFFICIENT_STOCK`, order history with a real order, and checkout-error preservation — require an authenticated session and would create test orders, which the brief disallows; inspection-only. **Blocker (B2, unchanged):** `/health` reports `checks.payments: "not_configured"`, so `POST /food-orders/{id}/checkout` returns `503 PAYMENT_PROVIDER_NOT_CONFIGURED` here. **This milestone must not be marked fully verified until a real authenticated order is created and payments are configured.** |
| 5 | Tournament platform | **Functionally implemented — not end-to-end verified** (no published tournament; payment blocked deployment-wide) | Phase 2 implementation complete (see §6 "Phase 2 implementation"). **API:** new `src/lib/api/tournamentsApi.js` — `listTournaments` / `getTournament` / `getTournamentResults` (public), `listMyTournamentRegistrations` / `getTournamentRegistration` (bearer), `createTournamentRegistration` (`Idempotency-Key` **required**; body `{ tournamentId, teamId? }`, **never an amount**), `withdrawTournamentRegistration`; `startRegistrationCheckout` delegates to the shared `startCheckout` with `payableType: TOURNAMENT_REGISTRATION`. **Hub:** live public listing with `status`/`type` filters, real `capacity`/`placesRemaining`/`formatCurrency(entryFeeMinor)` and honest image placeholders; the home `TournamentSection` is live too and every surface shows an honest empty state. **Registration:** auth-gated; `INDIVIDUAL` submits `tournamentId` only; `TEAM` selects a team the caller captains (`GET /api/v1/teams` via new `teamsApi.js`, filtered by the documented `captainUserId`) — **no fabricated team id**; one `Idempotency-Key` per intent; errors by `error.code` (`TOURNAMENT_CAPACITY_REACHED`, `TOURNAMENT_ALREADY_ENTERED`, `TOURNAMENT_NOT_ACCEPTING_REGISTRATIONS`, `TOURNAMENT_REGISTRATION_WINDOW_CLOSED`, `IDEMPOTENCY_KEY_CONFLICT`, `401`, `429`…). **Free vs paid:** the backend owns the fee; a free entry confirms with **no checkout**; a paid entry reuses the hosted checkout and reconciles from the registration's `paymentStatus` (registration status and payment status shown separately; `UNPAID` never read as failure; `503 PAYMENT_PROVIDER_NOT_CONFIGURED` preserves the entry and is explained honestly). **History/withdraw:** `/my-tournaments` mirrors `/bookings`/`/orders` with desktop + mobile nav; withdrawal is a two-step confirmation offered only while `canWithdrawRegistration` holds, with **no refund promise**. **Results:** shown only for `COMPLETED` tournaments via public `GET /tournaments/{id}/results`. **Removed:** 27 tournament components (`Bracket*`/`Match*`/`Live*`/`Leaderboard*`/`Prize*`/`FeaturedTournamentBanner`/`TournamentTabNav`/`TournamentRegisterModal`/`TournamentRegistrationForm`/`RegistrationSuccessPanel`…) plus the `TOURNAMENTS`/`LEADERBOARD_ENTRIES`/`PRIZE_DISTRIBUTIONS` fixtures and 5 typedefs. **Verified:** `npm run build` exit 0 (10 routes incl. `/my-tournaments` 4.95 kB, `ƒ /tournaments/[id]` 7.22 kB); live `GET /api/v1/tournaments` → `total: 0`; `/tournament-registrations` and `/teams` unauth → `401 UNAUTHENTICATED`; `/`, `/tournaments`, `/tournaments/[id]`, `/my-tournaments` → 200; no mock-competition references remain; all files ≤100 lines. **NOT verified (end-to-end):** listing/detail/registration/withdrawal/results against real data — the backend has **no published tournament**, and paid checkout is blocked by **B2** (`/health` → `checks.payments: "not_configured"`). **This milestone must not be marked fully verified until a tournament is published, payments are configured, and a real registration/payment/withdrawal succeeds.** |
| 6 | Customer account and community | Phase 2 implemented — **not end-to-end verified** (needs a real authenticated customer) | **Phase 2 delivered (2026-12-08).** Profile API (`customersApi.js`: `GET`/`PATCH /customers/me`), account overview (`/account`) and editing (`ProfileEditForm`/`useProfileEdit`, only the four mutable fields; **changed fields only**, explicit `null` to clear, `email`/`role`/`status` read-only), notifications API + centre (`/account/notifications`: per-item and mark-all read, broadcasts shown as announcements, server pagination, honest empty/loading/error), Account + Notifications entries in desktop/mobile nav, and optional `phone`/`dateOfBirth`/`gamingUsername` on registration. **Verified:** `npm run build` exit 0 (12 routes incl. `/account`, `/account/notifications`); live read-only probes — `/account`, `/account/notifications`, `/bookings`, `/orders`, `/my-tournaments` → 200, anonymous `GET /api/v1/customers/me`, `GET /api/v1/notifications`, `POST /api/v1/notifications/read-all` → `401 UNAUTHENTICATED`; all files ≤100 lines. **NOT verified:** authenticated profile save / clear-optional / `VALIDATION_FAILED` and notification read / mark-all / pagination — require a real customer account, which the brief forbids creating (inspection only). **Not a blocker:** `/customers/me` and notifications are live; **B2** (`payments: "not_configured"`) only limits any payment display. Phase 1 audit context retained below. |
| 6 (Phase 1 audit — retained) | Customer account and community (audit) | Phase 1 audit complete | **Customer-account contract verified** (read-only): bearer `GET /api/v1/customers/me` + `PATCH /api/v1/customers/me` (profile), bearer `GET /api/v1/notifications` + `POST /api/v1/notifications/{id}/read` + `POST /api/v1/notifications/read-all`, and the bearer teams/invitations set. Auth (`/auth/register|login|logout|refresh|me`) is unchanged and fully real. **`CustomerProfileResponseDto`** = `id`, `email`, `displayName`, `phone`, `dateOfBirth`, `gamingUsername`, `role`, `status`, `createdAt`, `updatedAt`; **only `displayName`/`phone`/`dateOfBirth`/`gamingUsername` are editable** (PATCH: omitted = unchanged, explicit `null` clears optional), while **`email`/`role`/`status` are read-only** and unknown fields are rejected. **No** password change/reset, email/phone verification, account deletion, profile image or preferences endpoint exists. **Not a blocker:** `/customers/me` and notifications are live; end-to-end verification needs a real authenticated customer (not created) and **B2** (`payments: "not_configured"`) limits any payment display to backend `paymentStatus`. |
| 7 | Staff operations portal | Phase 2 implemented — **not end-to-end verified** (no STAFF/ADMIN test account; backend unreachable) | **Phase 2 delivered (2026-12-09).** Staff route group `/staff` (+ `bookings`, `food-orders`, `stations`, `tournaments`) behind a shared `SiteShell`/`StaffPortal` gate; `staffApi.js` re-exports five per-area services (`reportOps`, `bookingOps`, `foodOrderOps`, `stationOps`, `tournamentOps`); explicit per-area allowed roles (dashboard + stations = STAFF/ADMIN; bookings, food orders, tournaments = STAFF only — **ADMIN is not assumed to inherit**), resolved from the live user per render with `loading/anonymous/suspended/forbidden/granted` states, plus `401`/`403` handled by `error.code`; dashboard from `GET /staff/reports/dashboard` (per-currency money, never summed; nothing invented); food-order queue/detail/status transitions with backend-owned stock deduction; station list/create/edit/status/delete with `hourlyRateMinor` in **minor units** and an eligibility rule of flag **and** positive rate; tournament listing/create/edit/lifecycle/registrations/results/report with `COMPLETED`/`CANCELLED` terminal; staff nav hidden from customers and from suspended accounts. **Booking list is not implemented and not faked:** the contract documents only `POST /staff/bookings/{id}/status` — no `GET /staff/bookings` — so the customer `GET /bookings` endpoint is not substituted and the limitation is stated in the UI. **Verified:** `npm run build` exit 0 (16 routes incl. the five `/staff*`); customer routes unchanged; no mock operational data; no frontend stock deduction; all files ≤100 lines (only the pre-existing `src/data/mockData.js` exceeds). **NOT verified:** every authenticated staff workflow — the tunnel and local backend both returned `000` and no STAFF/ADMIN account exists, so verification is **inspection-only**; no production record was created, changed or deleted. **M7 must not be marked fully verified until a real STAFF account exercises the flows against a reachable backend.** Full detail in the M7 Phase 2 section above. |
| 7 (Phase 1 audit — retained) | Staff and administration (audit) | Phase 1 audit complete | Audit only (read-only); no application code was modified. Verified: zero staff/admin frontend surface (no staff dashboard, admin nav/layout, protected staff route or RBAC); reuse pattern is `useApiResource` + per-page `401 → *SignInPrompt`. Role model established from descriptions: `CUSTOMER\|STAFF\|ADMIN` (+ `ACTIVE\|SUSPENDED`); reports and `/staff/customers` list/get/suspend/reactivate = STAFF/ADMIN; `/staff/customers/{id}/role` and `/staff/audit-logs` = ADMIN-only; privileged accounts protected (`403 USER_NOT_A_CUSTOMER`, `409 USER_SELF_ROLE_CHANGE`, `409 USER_ROLE_UNCHANGED`). Verified status machines for bookings, food orders, tournaments, registrations, stations and stock. Anonymous probes: staff/catalogue routes → `401 UNAUTHENTICATED`; `/api/v1/stations` → `200`. Blockers: no STAFF/ADMIN test account (authenticated flows unverifiable); **B2** `payments: "not_configured"`; thin test data; **no staff announcement endpoint** (broadcast UI out of scope). |
| 8 | Administration and business intelligence | **Phase 2 implemented — `npm run build` passes; not end-to-end verified** (no STAFF/ADMIN test account) | **Phase 2 delivered (2026-12-09).** All five administration areas built against the verified contract and wired into the existing `staffAccess.js`/`staffNav.js`/`staffApi.js` architecture: **customer admin** `/staff/customers` (list/detail/suspend/reactivate = STAFF/ADMIN; role change = **ADMIN-only**, `ChangeCustomerRoleDto { role }`, self-change refused, the five `USER_*` codes surfaced); **catalogue** `/staff/catalogue` (categories list/create/edit/activate/deactivate/delete honouring `PRODUCT_CATEGORY_NAME_ALREADY_EXISTS`/`PRODUCT_CATEGORY_IN_USE`; products list/create/view/edit/publish/unpublish/availability, with `UpdateProductDto` carrying **no** publication/availability/stock and new products created unpublished/unavailable/untracked) = STAFF/ADMIN; **inventory** (signed non-zero `AdjustStockDto { delta, reason, note? }` → `201 StockAdjustmentResponseDto { product, movement }`, balance always as the backend reports it, append-only ledger filtered/paged, `INVENTORY_NOT_MANAGED`/`INSUFFICIENT_STOCK` surfaced); **teams** `/staff/teams` = **STAFF-only** (list/create/edit/disband/members/remove/transfer-captaincy; `TEAM_CAPTAIN_MUST_TRANSFER` and the full `409` set preserved; **no capacity limit** and **no consent flow** invented); **audit** `/staff/audit` = **ADMIN-only, read-only** (filters `page/pageSize/from/to/action/resourceType/resourceId/actorUserId/requestId`, ≤366-day window enforced client-side, `429 RATE_LIMITED` handled, document's 19-action/10-resource-type enums; no create/edit/delete). `ACCESS_ROLES` extended (`customers`/`catalogue` STAFF+ADMIN, `teams` STAFF, `audit` ADMIN) with `ACTION_ROLES.customerRoleChange = [ADMIN]`; **ADMIN is not assumed to inherit STAFF**. **Verified:** `npm run build` exit 0 (21/21 pages; `/staff/customers` 6.39 kB, `/staff/catalogue` 7.43 kB, `/staff/teams` 4.27 kB, `/staff/audit` 5.35 kB); contract/DTO/role/error/no-mock inspection; all new/modified files ≤100 lines. **NOT verified:** every authenticated M8 flow — **no STAFF/ADMIN test account exists**, so verification is build + inspection + anonymous `401` probes only. **Outstanding: end-to-end verification once STAFF and ADMIN test accounts are available.** Prior contract-verification pass (2026-12-09), retained: **every M8 contract verified against the live OpenAPI document** (`GET /docs-json`; the brief's `/api/v1/docs-json` returns `404`): **customer admin** — `GET /staff/customers` (query `page/pageSize/status/role/search`), `/…/{id}`, `POST …/suspend\|reactivate` (no body) = STAFF/ADMIN; `PATCH …/{id}/role` body `ChangeCustomerRoleDto { role }` = **ADMIN-only** — errors `403 USER_NOT_A_CUSTOMER`, `403 FORBIDDEN`, `409 USER_SELF_ROLE_CHANGE`, `409 USER_ROLE_UNCHANGED`, `409 USER_ALREADY_SUSPENDED`, `409 USER_NOT_SUSPENDED`; **catalogue/stock** — `/catalogue/categories|products…` (+activate/deactivate/publish/unpublish), `PATCH …/availability`, `POST …/stock-adjustments` (non-zero signed `delta` + `reason` + optional `note`; `201 StockAdjustmentResponseDto { product, movement }`; `409 INVENTORY_NOT_MANAGED`/`INSUFFICIENT_STOCK`), `GET …/stock-movements` = **STAFF or ADMIN** (corrected from the M7 "STAFF, ADMIN unconfirmed" — `info.description` says "require STAFF or ADMIN"); product `PATCH` accepts no publication/availability/stock; **staff teams** — `/staff/teams…` (+disband/members/transfer-captaincy) = STAFF (ADMIN not documented); **audit logs** — `GET /staff/audit-logs` = **ADMIN-only**, read-only, filters `page/pageSize/from/to/action/resourceType/resourceId/actorUserId/requestId` (≤366-day window), `429 RATE_LIMITED`. **Staff booking-list: no endpoint in the document; runtime-confirmed `GET /api/v1/staff/bookings` → `404 NOT_FOUND`** (dependency retained; customer `/bookings` deliberately not substituted). **Remaining (non-contract) blocker:** no STAFF/ADMIN test account, so no authenticated M8 flow is exercised (anonymous `401` probes only) — test-data limit, not an implementation blocker. **M8 is READY for Phase 2 implementation** against this verified contract. Verified `ACCESS_ROLES`: customers STAFF/ADMIN, catalogue **STAFF/ADMIN**, teams STAFF, audit ADMIN. Full detail in the M8 section above. |
| 9 | Operational readiness & integration audit; QA and hardening | **Phase 2 implemented (2026-12-11); `npm run build` passes; not authenticated/end-to-end verified** | **Phase 2 — Operational Readiness Improvements delivered** (see §6 "Milestone 9 — Operational Readiness Improvements (Phase 2)"). **W1 (P1)** — fixed the one confirmed simulated success (**B6**): `QuickMessageForm` no longer fakes a sent message; with no documented contact endpoint (new blocker **B8**) it states submission is unavailable and routes to the real WhatsApp/phone/email channels. Integrity sweep classified every interactive element 1–5 and fixed the classification-4 defects (`ServiceCard` dead "Explore Service"; `LocationMapCard` generic maps link; `FooterBrandColumn` `href="#"` social placeholders); no other simulated success, `href="#"`, fake loading, fabricated id or mock data remains in a live path. **W2 (P2/D1–D5)** — inspected all five couplings: **no frontend defect found**; all consistent by design (published-only public `/products`; stock only via signed `delta` and server-side deduction on `PREPARING`; `suspended` outcome + soft customer gate with the backend authoritative; same team entity with the captain filter preserved; return pages reconcile the payable's own `paymentStatus`, never the redirect). Authentication-dependent verification recorded as outstanding. **W3 (P3/B7)** — removed the fabricated `PRICING_PLANS` and discount fixture and made the pricing section render **live station rates** (`groupStationRates` → "Hourly rate not published yet" while B1 stands), de-claimed hero/services/gallery/testimonials/FAQ, added visible "illustrative" disclosures to the gallery and testimonials, and removed the unverified parking/social/hardware claims. Split the 229-line `mockData.js` into five focused `src/data/*` modules (then deleted it). **Verified:** `npm run build` exit 0 (21/21 pages); no simulated-success pattern remains; every `src` file ≤100 lines; API interactions re-checked against their contracts; **no authenticated/E2E test performed and no production write made.** Prior Phase 1 audit detail retained below. |
| 9 (Phase 1 audit — retained) | Operational readiness & integration audit | Phase 1 audit complete (audit-only, 2026-12-11) | Integrated operational-readiness audit of all eight journeys written into §6 "Milestone 9 — Operational Readiness & Integration Audit (Phase 1)" (§M9.1–M9.7): verification legend; the eight-journey inventory (public catalogue, authentication/account, bookings, food ordering, tournaments, customer history, staff portal, payments) with routes/endpoints/dependencies/states/permissions/limitations; cross-module couplings **D1–D5**; blockers **B1–B7**; risk-prioritised Phase 2 scope **P0–P5**; and eight acceptance criteria. No application code was modified and no production write was performed. **Nothing is authenticated-tested or end-to-end verified** (no STAFF/ADMIN account, payments unconfigured). Deployment blockers: **B1** station rates unconfigured, **B2** payment provider unconfigured, **B4** no STAFF/ADMIN test account, **B5** thin data; one genuine frontend integrity defect **B6** (simulated contact-form success) and live-looking fixtures **B7**. |
| 9 (Operational Enablement & E2E verification — planning) | Operational enablement & end-to-end verification | **Planning complete (2026-12-11) — AUDIT & PLANNING ONLY; no test executed; operational readiness NOT achieved** | Full plan written into §6 "Operational Enablement & End-to-End Verification (pre-M10 planning)" (§OE.1–OE.9): **prerequisites assessment** for B1/B2/B3/B4/B5/B8 (what must happen, responsibility, evidence, tests blocked, safe alternative); a **64-case end-to-end test matrix** across journeys A–H (customer auth 8, booking 8, food 8, tournament 8, payment 10, staff 9, admin 6, cross-module 7) using the mandatory 9-field record shape and the 5-level evidence classification, with a pass rule that requires the **expected backend result** (not merely a correct-looking UI); **test execution standards**; **test environment & safety** (the frontend targets a rotating **Cloudflare quick tunnel**; the owner **confirms this backend is the development test environment and is not in production** — so controlled development testing may proceed once test-data/mutation permissions are approved, but **payments are not assumed safe** and production is deferred; provider identity PayFast vs "Ape Payments" unconfirmed); an **operational dependency & ownership register** split into frontend / backend engineering / business configuration / infrastructure-payment / testing-business-acceptance; **known backend limitations** (B3, B8, no password reset/verification/account deletion, no bracket/leaderboard/prize endpoints, broadcasts non-markable, `total: 0` tournaments); a **recommended execution sequence** (prerequisites → read-only baseline → customer auth → staff/admin → customer transactions → payments → cross-module → business acceptance); **Milestone 10 readiness criteria** (10 conditions); and the **manual owner actions** that still block execution (test-data set + mutation permissions, B4 accounts, payment-testing prerequisites, B1 rate, B5 tournament, cleanup policy, provider identity). No application/backend/infrastructure change and no production write. **Owner decisions recorded (OE.0, 2026-12-11):** the current backend is the confirmed **development test environment** (not production); **production deployment/configuration is deferred**; controlled development-environment testing may proceed once the **test-data set and mutation permissions** are approved; the dev environment is **not** assumed safe for payments (provider identity + sandbox mode + sandbox credentials + callback config still required); STAFF/ADMIN/test CUSTOMER accounts, the station rate, tournament data and the cleanup policy remain outstanding; **no production writes or real-money transactions permitted**. **Development-environment verification is kept separate from production readiness.** Awaiting review and approval before execution. |
| 10 | Production readiness and handover | Not started | |

**Current active milestone:** Pre-M10 — Operational Enablement & End-to-End Verification (**planning complete 2026-12-11; awaiting review/approval; no test executed and operational readiness NOT achieved**)
**Current task:** Operational Enablement & End-to-End Verification — **PLANNING COMPLETE + OWNER DECISIONS RECORDED (2026-12-11; audit & planning only).** §6 "Operational Enablement & End-to-End Verification (pre-M10 planning)" (§OE.0–OE.9) now holds the owner-confirmed decisions (**OE.0**: the current backend is the **development test environment**; production is deferred; controlled development testing may proceed once the test-data set and mutation permissions are approved; payments are **not** assumed safe; no production writes/real-money transactions); the prerequisites assessment for **B1/B2/B3/B4/B5/B8**; the **64-case end-to-end test matrix** (journeys A–H) with the execution standards and 5-level evidence classification; the **test-environment & safety** findings; the **operational dependency & ownership register**; the **known backend limitations**; the **recommended execution sequence**; the **Milestone 10 readiness criteria**; and the **manual owner actions** that still block execution (test-data + mutation approval, B4 accounts, payment-testing prerequisites, B1 rate, B5 tournament, cleanup policy, provider identity). **No application/backend/infrastructure change and no production write was made; no test was executed.** **Development-environment verification is kept separate from production readiness.** Prior task retained: M9 Phase 2 — Operational Readiness Improvements implementation complete (2026-12-11), `npm run build` exit 0.
**Last updated:** 2026-12-11

## 12. Decision log

Record decisions that affect architecture, scope, API usage, or sequencing. Include the date and reason so future work does not reopen settled decisions without cause.

| Date | Decision | Reason / impact |
|---|---|---|
| 2026-12-02 | Keep the existing Cloudflare Tunnels, ports, Game-Arena backend integration, and Ape Payments integration. | These are already configured and are not development tasks. |
| 2026-12-02 | Stabilise shared integration primitives before implementing the booking, food-order, and tournament-registration journeys. | Avoid mixing foundational fixes with full feature delivery. |
| 2026-12-02 | Separate public, customer, and management experiences while allowing shared application infrastructure. | Clearer navigation and access boundaries without an unnecessary rewrite. |
| 2026-12-02 | Treat a failed `/auth/logout` request as a completed logout on the client: clear session state in a `finally` block. | The backend logout is idempotent (returns 204 with or without a session) and the access token is already dropped, so keeping the UI signed in would only produce 401s. |
| 2026-12-02 | Clear stored pending-payment state only when reconciliation reports a settled (paid/failed) outcome; keep unresolved records for a later revisit. | Clearing on a mere page visit would let the failed page start a second checkout for an already-paid payable. |
| 2026-12-02 | Defer automated test infrastructure for M1 and verify with `npm run build` plus repeatable live probes of `/auth/me`, `/auth/refresh`, `/auth/logout`. | No test tooling exists in the repository and standing one up is outside M1 scope; the acceptance criterion allows repeatable verification steps. |
| 2026-12-02 | Implement the products API service (`listProducts`) but do not block M2 on the `GET /api/v1/products` HTTP 500; render live categories plus an honest "catalogue temporarily unavailable" state. | The failure is a backend defect, not a frontend one. The service is kept ready for when the endpoint is fixed, and no fixture product is ever presented as live. |
| 2026-12-02 | Show only backend-exposed station fields; do not fabricate GPU/CPU/RAM/monitor specs and do not display a station price while `hourlyRateMinor` is `null`. | The API exposes no hardware specs, and pricing is unsupported (no pricing-plans endpoint was verified), so displaying either would be misleading. |
| 2026-12-02 | Derive venue statistics only from backend station counts, each labelled with what it counts; remove the "48+ RTX Battle Rigs" claim. | The claim conflicted with live data (12 PC stations) and could not be sourced from the backend. |
| 2026-12-02 | Retain `GAMING_STATIONS` and `MENU_ITEMS` fixtures (annotated for M3/M4); remove only the dead `TOURNAMENTS_BRACKET` and the misleading `STATS` fixtures. | Later milestones still reference these fixtures; deleting them would break M3/M4 prematurely. |
| 2026-12-02 | Centralise ZAR formatting in `src/lib/format/currency.js`, accepting integer minor units and a currency code. | Backend amounts are minor units (`15000` → `R150.00`); a single formatter prevents re-introducing the treat-minor-units-as-rand defect. |
| 2026-12-08 | The backend is the sole pricing authority: the frontend never sends a price and never calculates one. `hourlyRateMinor` is used only as an online-booking eligibility signal, and a station with no configured rate is not advertised as bookable online. | `POST /api/v1/bookings` accepts only `{ stationId, startAt, endAt }` and calculates/snapshots the price server-side; sending or computing a price would duplicate that rule. Presenting a rate-less station as bookable would produce a guaranteed `409 BOOKING_STATION_RATE_NOT_CONFIGURED`. |
| 2026-12-08 | Remove the `GAMING_STATIONS` fixture from `src/data/mockData.js` (supersedes the 2026-12-02 retention decision). `MENU_ITEMS` is retained for M4. | M3 sources stations exclusively from `GET /api/v1/stations`; keeping an unused station fixture risks it being mistaken for live data. The food fixture is still needed by M4. |
| 2026-12-08 | Treat booking status and payment status as independent, and never treat `status === CONFIRMED` as proof of payment. A booking can remain `PENDING` after payment because confirmation is a staff action; "paid" means `paymentStatus: PAID`. | The backend exposes `status` and `paymentStatus` separately and settles payment only via the provider webhook, so conflating them would report an unearned success to the customer. |
| 2026-12-08 | Ship `cancelBooking` in `src/lib/api/bookingsApi.js` but do not expose cancellation in the customer UI, and document cancellation/refund behaviour rather than simulating it. | `POST /api/v1/bookings/{id}/cancel` is supported by the backend, but no cancellation deadline or refund policy has been defined, so offering it in the UI would invent a business rule. |
| 2026-12-08 | Harden `PaymentRecovery` to fetch the booking before offering a checkout retry, treat `PAID` and `409 PAYMENT_ALREADY_SETTLED` as settled, and never read `UNPAID` as a failed payment; no automatic retry loop. | A booking's `paymentStatus` never reports `FAILED`, so `UNPAID` only means "not yet confirmed"; offering a fresh checkout for an already-settled booking would risk a second payment. |
| 2026-12-08 | Keep the customer UI driven by the checkout response codes; surface `503 PAYMENT_PROVIDER_NOT_CONFIGURED` honestly rather than probing `/health` to pre-disable the Pay button. | The deployed backend currently reports `checks.payments: "not_configured"`, so every checkout returns `503`; the guide recommends disabling the Pay button in that case, but pre-probing `/health` is an additive capability not in M3 scope. Recorded here so it can be adopted deliberately if the guide's recommendation is wanted. |
| 2026-12-08 | Remove the `MENU_ITEMS` fixture (supersedes the 2026-12-02 retention decision) and keep `MenuItemCard` but rework it to live fields. | M4 sources products exclusively from `GET /api/v1/products`; keeping an unused fixture of fabricated products (string prices, Unsplash images) risks it being mistaken for live data. `MenuItemCard` is still needed for the live grid. |
| 2026-12-08 | Send only `{ items: [{ productId, quantity }], fulfilmentMethod, bookingId? }` on order creation; the cart's estimated subtotal stays display-only and is never submitted. | `POST /api/v1/food-orders` prices and snapshots everything server-side and rejects nothing else, so any client-computed total would be a duplicated (and possibly diverging) rule. The cart total is labelled "Estimated total" purely as UI feedback. |
| 2026-12-08 | Generate one `Idempotency-Key` per distinct order intent (keyed on a JSON signature of `{ items, fulfilmentMethod, bookingId }`), reuse it on retry and regenerate it when that signature changes; guard submission with an in-flight ref. | Matches the documented create contract and the M3 booking approach: a retry of the same intent must not create a second order, while a genuinely changed cart must not collide with the previous key. `IDEMPOTENCY_KEY_CONFLICT` is surfaced honestly. |
| 2026-12-08 | Offer `STATION_DELIVERY` only when a signed-in customer has a booking `isBookingDeliverable` accepts (id + stationId + `CONFIRMED`), and treat the backend as the authority; `COUNTER_COLLECTION` needs no booking. | The backend requires `bookingId` only for delivery and rejects non-deliverable bookings (`FOOD_ORDER_BOOKING_REQUIRED` / `FOOD_ORDER_BOOKING_NOT_DELIVERABLE`); inventing station identifiers or assuming eligibility would produce guaranteed `4xx`s. |
| 2026-12-08 | A successfully created order is preserved when checkout is unavailable; show "online payment is currently unavailable — pay at the counter" instead of a failure. | Order creation does not depend on payment configuration (the order is created `PENDING`/`UNPAID`); conflating a `503` checkout refusal with order failure would tell the customer a real order failed. The order reference is never rolled back. |
| 2026-12-08 | Ship `cancelFoodOrder` as a service function only and expose no customer-facing cancellation UI. | `POST /food-orders/{id}/cancel` is supported (`PENDING`/`CONFIRMED` only), but no cancellation/refund policy has been defined, so offering it would invent a business rule — the same reasoning as `cancelBooking` in M3. |
| 2026-12-08 | M5 will remove the `brackets`, `leaderboard`, `prizes` and live-broadcast surfaces rather than keep them, because the backend has no endpoint for any of them. | The verified OpenAPI document contains **no** bracket, match, live-score, public-participant, leaderboard or prize route; these surfaces are currently 100% fabricated (`BracketData.jsx`, `LEADERBOARD_ENTRIES`, `PRIZE_DISTRIBUTIONS`). Re-feeding them from a different fixture would present invented competition data as live, which the milestone explicitly forbids. |
| 2026-12-08 | M5 will register through `POST /api/v1/tournament-registrations` with `{ tournamentId, teamId? }` and an `Idempotency-Key`, and never send an amount; free tournaments skip checkout. | The entry fee is snapshotted server-side from the tournament, and the documented behaviour confirms a `entryFeeMinor: 0` tournament immediately (a paid one waits as `PENDING_PAYMENT`). `POST /{id}/checkout` on a free entry returns `409 PAYMENT_PAYABLE_NOT_PAYABLE`, so checkout must not be offered for zero-fee entries. |
| 2026-12-08 | Reuse the shared `startCheckout` for tournament checkout by passing `payableType: TOURNAMENT_REGISTRATION`, and treat the tournament `COMPLETED`-only standings route as the sole source of results. | `resolvePayablePath` already maps `TOURNAMENT_REGISTRATION → tournament-registrations`, so the M3/M4 checkout + `PaymentSuccessPoller`/`PaymentRecovery` stack applies unchanged; standings exist only via `GET /api/v1/tournaments/{id}/results` and only for `COMPLETED` tournaments, with no client-side derivation possible. |
| 2026-12-08 | Treat the empty tournament catalogue as a data limitation, not an implementation blocker; leave `TEAM` entry as a decision for M5 implementation. | `GET /api/v1/tournaments` returns `total: 0` for every status and type, so no end-to-end registration can be demonstrated until staff publish a tournament — but the read paths and the registration flow can be built and exercised against real `4xx`/`409` responses today. Team entry additionally requires the captain's teams from `/api/v1/teams`, which has no frontend service or UI yet. |
| 2026-12-08 | M5 registration submits only `{ tournamentId, teamId? }` with a required `Idempotency-Key`; the entry fee is never sent or calculated on the client. | `POST /api/v1/tournament-registrations` snapshots `amountMinor` from the tournament (`0` if free), so a client-sent fee would duplicate a backend rule; one key per intent (`useRegistrationIntent`) makes a retry return the same entry while a genuinely changed intent gets a new key. |
| 2026-12-08 | M5 offers `TEAM` registration using the caller's own teams from `GET /api/v1/teams`, filtered by the documented `captainUserId`, and disables the action when the caller captains none; no team id is ever fabricated (supersedes the "leave `TEAM` entry as a follow-up decision" note above). | The customer teams endpoint and its `TeamResponseDto` (including `captainUserId` — the `CAPTAIN` row of `members`) are available and suitable, so team selection is real; the backend refuses a non-captain team with `TOURNAMENT_TEAM_FORBIDDEN`, so inventing a team id would produce a guaranteed failure. |
| 2026-12-08 | M5 treats `UNPAID` as "not yet paid" (never `FAILED`) and reconciles a paid entry by re-reading the registration; a `503 PAYMENT_PROVIDER_NOT_CONFIGURED` on checkout preserves the registration and shows an honest "online payment unavailable" message. | The shared `paymentStatus` has no `FAILED`, and the entry is created independently of payment configuration, so conflating a checkout refusal with a registration failure would tell the customer a real entry failed. |
| 2026-12-08 | M5 exposes withdrawal as a two-step confirmation only while `canWithdrawRegistration` holds (live entry, non-staff-only tournament state), and promises no refund or cancellation policy. | `POST …/{id}/withdraw` is supported only for a live entry not in a staff-only tournament state; no cancellation/refund rule is defined anywhere, so stating one would invent a business rule — the same reasoning as `cancelBooking` (M3) and `cancelFoodOrder` (M4). |
| 2026-12-08 | M5 renders standings only for `COMPLETED` tournaments from `GET /api/v1/tournaments/{id}/results`, and removes every unsupported competition surface (brackets, matches, live scores, leaderboards, prizes, fabricated participant counts) rather than fixture-feeding them. | Standings are staff-recorded and only meaningful once a tournament is completed; the API has no bracket/match/leaderboard/prize model, so any such display would be fabricated data the milestone explicitly forbids. |
| 2026-12-08 | M6 profile editing is limited to exactly the fields `PATCH /api/v1/customers/me` accepts — `displayName`, `phone`, `dateOfBirth`, `gamingUsername` — while `email`, `role` and `status` are rendered read-only; an explicit `null` clears an optional field and unknown fields are never sent. | The API documents these as the only mutable fields ("e-mail, `role` and `status` cannot be changed here") and rejects unknown fields, so exposing anything else would produce a guaranteed `400`; an unchanged-email policy also means no verification flow is needed. |
| 2026-12-08 | M6 will not build password change/reset, email or phone verification, account recovery, customer account deletion/deactivation, profile images or preferences. | The verified OpenAPI document contains no endpoint for any of them (only staff-side `/staff/customers/{id}/suspend|reactivate`, which is not customer self-service); inventing them would fabricate capability the backend does not have. |
| 2026-12-08 | M6's account area links the existing `/bookings`, `/orders` and `/my-tournaments` pages rather than duplicating their history components, and creates no payment-history page. | Those three pages already render account-scoped history with loading/error/empty/unauthenticated states; payment status is per-payable (booking/order/registration) with no aggregated payments endpoint, so a separate ledger would be invented. |
| 2026-12-08 | M6 presents notifications using the documented read model: `broadcast` rows are shown as announcements (no read state; `readAt` always `null`; `409 NOTIFICATION_NOT_MARKABLE`), while personal messages support per-item and mark-all read. | The API gives shared announcements no per-customer read state and refuses to mark them read, so rendering them as unread items would misrepresent backend behaviour (the same reasoning the notification API itself documents). |
| 2026-12-08 | M6 defers customer team management (create, invite, respond, leave, disband, transfer captaincy) to a later slice, and treats it as a non-blocking dependency rather than part of the first account release. | The teams/invitations endpoints are verified and real, but they are a broad surface; the audit recommends delivering profile, account navigation and notifications first, keeping M6's first release focused. |
| 2026-12-08 | M6 profile editing sends **only the fields that changed** — an untouched field is omitted and an emptied optional is sent as an explicit `null` — and the form re-seeds from the backend's PATCH response; `email`/`role`/`status` are never submitted. | The PATCH contract applies only present fields (omitted = unchanged) and clears an optional on explicit `null`; sending the whole profile would risk overwriting a concurrent change, and email/role/status are read-only and rejected. Re-seeding from the response keeps the UI showing confirmed backend state, not a local guess. |
| 2026-12-08 | M6's notification centre derives read/unread solely from the backend `readAt`, presents `broadcast: true` rows as announcements with no read action, and adds **no unread-count badge**. | Broadcasts are shared rows with no per-customer read state (`readAt` always `null`; `409 NOTIFICATION_NOT_MARKABLE`), and `GET /notifications` returns only a page plus `meta.total` — there is no aggregate unread count, so a badge would have to be invented. Notifications are rendered only from backend data (no local generation). |
| 2026-12-08 | M6 exposes the optional `phone`, `dateOfBirth` and `gamingUsername` at registration via a dedicated `RegisterOptionalFields` component, omitting any left blank from the request. | `RegisterCustomerDto` documents all three as optional/nullable; omitting blanks keeps the request free of invalid empty values and leaves the existing authentication behaviour (and the still-required `email`/`password`/`displayName`) untouched. Splitting the fields out keeps `RegisterForm` within the 100-line limit. |
| 2026-12-08 | M6 is **not** marked fully verified, and the authenticated profile/notification flows are recorded as inspection-only. | Exercising profile save, clear-optional, `VALIDATION_FAILED`, notification read, mark-all and pagination end to end requires a real authenticated customer account, which the brief forbids creating ("Do not create customer records or perform unnecessary live profile writes"). Only build + anonymous read-only probes are machine-verified. |
| 2026-12-08 | M7 authorization is read from endpoint **descriptions**, not names, and the frontend will rely on the backend as the authority (never caching a permission). | The OpenAPI document carries no explicit scopes; the descriptions are the only source that states "venue reports are readable by staff and administrators only", "**Administrator-only**" (role change) and "the audit trail is readable only by an administrator". Role/status are re-read from the database on every request, so a cached client-side permission could disagree with the server. |
| 2026-12-08 | M7 is scoped to a **focused staff operations portal** (staff route group + role guard, dashboard, booking ops, food-order ops, station management, tournament administration); customer administration, the audit trail, catalogue/stock administration and teams administration are deferred to M8. | Those deferred items are administration/BI, which is M8's stated scope; keeping them out of M7 prevents the "oversized dashboard" the brief warns against and keeps the first staff release focused on day-to-day venue operations. |
| 2026-12-08 | M7 will reuse the existing `AuthProvider`/`useApiResource` session and the per-page `401 → *SignInPrompt` pattern; it introduces **no** second authentication system and does not modify the existing auth infrastructure. | The authenticated user object already carries `role`, and every account-scoped page already resolves a `401` to a sign-in prompt, so role-based navigation and staff route guarding need no new auth machinery. |
| 2026-12-08 | A staff "broadcast announcements" screen is **out of scope** for M7 because no staff-facing notification/announcement endpoint exists in the verified API. | Notifications are readable only by their owner and broadcasts are created through the backend, not a documented staff route; building the screen would require inventing an endpoint, which the brief forbids. |
| 2026-12-08 | M7's lack of a STAFF/ADMIN test account and thin operational test data are recorded as verification limitations, **not** implementation blockers. | Authenticated staff flows can only be inspected, so M7 screens must be built against the verified contract and can be tested manually once a staff account exists; missing test records must not stall frontend implementation. |
| 2026-12-08 | M7 Phase 1 is recorded as **audit only**; M7 implementation is **not** marked started and M7 is **not** marked complete. | The brief is explicit: "Update `GAME_ARENA_FRONTEND_ROADMAP.md` with audit findings and proposed scope only. Do not mark M7 implementation as started or complete." |
| 2026-12-09 | M8 extends the existing `ACCESS_ROLES`/`visibleStaffNavItems`/`StaffPortal` mechanism to the customer, catalogue, team and audit areas, and **reuses** the M7 primitives; it introduces **no** second authentication system or role model. | The brief requires reusing the existing API client, authentication provider, role guard and staff layout; M7 already provides the gate, navigation, pagination, form fields, confirmation and error mapping, so M8 only adds per-area allowed roles and presentation. |
| 2026-12-09 | M8 authorization is taken from the verified contract, and **ADMIN is never assumed to inherit a STAFF-only capability**: staff teams are listed as STAFF with ADMIN **unconfirmed** (no ADMIN statement in the document), while customer suspend/reactivate are STAFF/ADMIN and role change plus audit-log access are ADMIN-only. *(Superseded in part 2026-12-09 by the contract-verification pass: the `/catalogue` endpoints are explicitly documented "require `STAFF` or `ADMIN`", so catalogue is now STAFF **or** ADMIN — see the entry below. Teams remain "ADMIN not confirmed".)* | The contract documents ADMIN only where it is explicit ("Administrator-only", "readable only by an administrator", "require STAFF or ADMIN"); inferring ADMIN inheritance from an endpoint name would contradict the "do not infer permissions" rule and could offer an operation the backend refuses. |
| 2026-12-09 | M8 initially did **not** invent the payloads/DTOs/pagination/filters/error codes the M7 record did not preserve; they were recorded as a **verification gap** to be re-confirmed against `docs-json` before any admin form was built. *(Closed 2026-12-09: every gap was recovered from the live document — see the entry below.)* | The M7 Phase 1 record preserved the endpoints, roles, safeguards and the stock-adjustment payload but not the customer/role-change/catalogue/team/audit request and response shapes; fabricating them would violate "Do not invent data, permissions, API endpoints or business rules". |
| 2026-12-09 | The staff booking-list backend dependency is **retained and re-checked**; no `GET /staff/bookings` is documented, and the customer `GET /api/v1/bookings` is **not** substituted. | The brief states "Do not substitute the customer booking-history endpoint"; booking status operations therefore continue to take an operator-supplied id/reference, exactly as M7 ships, and the dependency is documented without blocking M8. |
| 2026-12-09 | M8 Phase 1 is recorded as **audit only**; M8 implementation is **not** marked started and M8 is **not** marked complete or verified (the later contract-verification pass verified the *contract*, not the implementation). | The brief is explicit: "Update `GAME_ARENA_FRONTEND_ROADMAP.md` with audit findings and proposed scope only. Do not mark M8 implementation as started or complete." No STAFF/ADMIN test account exists, so no authenticated M8 flow was exercised (anonymous `401` probes only). |
| 2026-12-09 | The focused M8 contract-verification pass **COMPLETED** against the live OpenAPI document (retrieved from **`GET /docs-json`**; the brief's `/api/v1/docs-json` returns `404`). **Every previously recorded M8 contract gap is closed**, one M7 correction is recorded, and **M8 is READY for Phase 2 implementation**. Correction: the `/catalogue` endpoints are documented "require `STAFF` or `ADMIN`", so proposed `ACCESS_ROLES.catalogue` becomes `['STAFF','ADMIN']`. Verified: `ChangeCustomerRoleDto` (ADMIN-only), `CreateProductDto`/`UpdateProductDto` (patch rejects publication/availability/stock), `AdjustStockDto`→`201 StockAdjustmentResponseDto`, team DTOs (no capacity limit), the audit-log filters/enums/`AuditLogResponseDto`/`429 RATE_LIMITED`, and **no staff booking-list endpoint** (runtime `404`). No application code was changed. | The brief asks to re-verify each M8 endpoint's method, path, permissions, payload, DTO, pagination, filters and constraints and to report differences and gaps; all are now established from the source document rather than inferred. The only remaining limit is the absence of a STAFF/ADMIN test account, which defers *end-to-end* verification but does not block implementation. No infrastructure, tunnel, port or backend code was modified. |
| 2026-12-09 | M8 Phase 2 keeps every contract verbatim rather than simplifying it: role changes go only through `PATCH /staff/customers/{id}/role` (body `{ role }`, **ADMIN-only**, self-change refused, the five `USER_*` codes surfaced); catalogue publication/availability/stock each stay on their own dedicated endpoint (`UpdateProductDto` carries none of them); stock changes are signed, non-zero `{ delta, reason, note? }` only; team management is **STAFF-only**; audit logs are **ADMIN-only, read-only**. | The brief states "Use the live, re-confirmed `/docs-json` contract… Do not re-invent or simplify API contracts", so the UI is shaped by the document's exact payloads, permissions and error codes rather than a convenient approximation. |
| 2026-12-09 | M8 Phase 2 does **not** compute an authoritative stock balance anywhere: the inventory panel displays `product.stockQuantity` exactly as the backend last returned it, and an adjustment is applied only by submitting a signed `delta` and re-reading the `StockAdjustmentResponseDto`. | The brief requires "Never set stock directly to an arbitrary quantity" and "Do not calculate or simulate the authoritative stock balance in the frontend"; a locally added delta could disagree with the server, so the server's returned product remains the only displayed balance. |
| 2026-12-09 | M8 Phase 2 extends `ACCESS_ROLES`/`ACTION_ROLES`/`staffNav` rather than replacing them, and treats **ADMIN as not inheriting STAFF**: customers/catalogue/inventory = STAFF+ADMIN, teams = **STAFF only**, audit = **ADMIN only**, and role change is guarded by `ACTION_ROLES.customerRoleChange = [ADMIN]` in addition to the area role. | The brief requires reusing the existing `staffAccess.js`/`staffNav.js`/`staffApi.js` architecture and explicitly says "Do not assume ADMIN inherits STAFF permissions"; the contract documents ADMIN only where it is explicit, so each area and action carries its own allowed-role check and the backend remains the final authority. |
| 2026-12-09 | M8 Phase 2 does **not** invent a team capacity limit or a member-consent flow: adding a member posts `{ userId }` with no capacity pre-check, and captaincy cannot be dropped — it must be transferred first (`TEAM_CAPTAIN_MUST_TRANSFER` preserved, the captain row offers no remove/transfer). | The verified contract exposes no capacity field and no invitation/consent step for staff team management, so inventing either would fabricate a business rule the brief forbids. |
| 2026-12-09 | M8 Phase 2 implements **no** audit create/edit/delete surface and no "export"/"retention" action; the audit view is a paged, filtered read with a client-side ≤366-day window check and explicit `429 RATE_LIMITED` handling. | The brief states the audit area "must be ADMIN-only and read-only" and to "Respect the documented maximum 366-day date range"; the contract documents only `GET /staff/audit-logs`, so any mutation surface would be invented. |
| 2026-12-09 | M8 Phase 2 is recorded as **implementation complete (`npm run build` exit 0)** while **authenticated end-to-end verification is explicitly OUTSTANDING**; no production record was created, changed or deleted. | The brief says "No new mock data or simulated success responses", "There is currently no STAFF/ADMIN test account… do not claim authenticated end-to-end verification", and "Only mark M8 implementation complete once all five areas have been implemented and the build passes." Build + inspection + anonymous gating satisfy implementation completeness; the five authenticated workflows remain unexercised. |
| 2026-12-11 | M9 Phase 1 is recorded as **AUDIT ONLY** — no application code was modified and **M9 Phase 2 implementation is NOT started** and must not begin until the audit is reviewed and approved. | The brief states "This is an audit-only task. Do not modify application code" and "Do not begin M9 Phase 2 implementation until the audit is reviewed and approved." The deliverable is the journey inventory, verification status, cross-module dependencies, blockers, proposed Phase 2 scope and acceptance criteria written into §6. |
| 2026-12-11 | M9 Phase 1 reuses the existing verification-status vocabulary (**Implemented → Inspected → Read-only tested → Authenticated tested → Fully end-to-end verified**) and records that **no journey reaches "authenticated tested" or "fully end-to-end verified"**: staff/admin flows are "implemented · inspect only" (no STAFF/ADMIN account) and payments are "unreachable in this deployment" (provider unconfigured). | The brief asks each journey to be classified by evidence level; the existing milestones already treat build + inspection + anonymous `401` probes as the ceiling, so the legend keeps that evidence honest and prevents an inspection being reported as a test. |
| 2026-12-11 | M9 Phase 1 identifies exactly **one genuine frontend integrity defect — B6** (the public contact form `QuickMessageForm` reports success with no backend call) and classifies the remaining readiness gaps as **config/data blockers**, not frontend defects. | The brief asks for "any known limitations or incomplete functionality"; the whole-client review found no client-computed price, stock balance or payment state (backend-confirmed mutations throughout), so the one simulated success stands out and the rest (B1 rates, B2 payments, B4 accounts, B5 thin data) are environment/config issues. |
| 2026-12-11 | M9 Phase 1 keeps the known constraints visible and does **not** invent backend capability: no staff booking-list endpoint exists (B3, customer `/bookings` deliberately not substituted), payments/tunnels/ports/proxy are untouched, and no production write (booking, order, registration, payment, customer or staff record) was performed. | The brief explicitly retains these constraints and forbids producing writes or substituting unrelated endpoints; the audit documents the dependencies rather than working around them. |
| 2026-12-11 | M9 Phase 2 Workstream 1 takes the **"no supported endpoint"** branch for the contact form: no documented contact/message/enquiry endpoint exists, so `QuickMessageForm` was converted to an honest "submission unavailable" panel with links to the real WhatsApp/phone/email channels rather than wiring the form to an invented endpoint. The missing capability is recorded as a new blocker **B8**. | The brief says to integrate a real endpoint *if one exists*, otherwise "Do not invent an endpoint, request payload or backend functionality"; the contact form was the single confirmed simulated success (B6), so removing the false success without inventing a POST is the only correct resolution. |
| 2026-12-11 | M9 Phase 2 Workstream 3 resolves the pricing/rate contradiction by **deleting the fabricated `PRICING_PLANS` and rendering live backend station rates** (`listStations` → `groupStationRates` → `StationRateCard`) instead of re-labelling the fixtures. Because every `hourlyRateMinor` is `null`, the section shows "Hourly rate not published yet" and never derives a price client-side. | The brief requires that "marketing pricing does not contradict the backend station rates" and forbids inventing prices; reading the same rate the booking system uses makes contradiction impossible while leaving blocker **B1** accurate and untouched. |
| 2026-12-11 | M9 Phase 2 marks the marketing fixtures **illustrative** where they are kept (gallery photography, sample testimonials) with a visible in-UI disclosure, and **removes or de-claims** fabricated specs/services/FAQ capability; unverifiable business details (address, 24/7 hours, phone/email) are kept and recorded as unverified rather than changed. | The brief allows content to be removed, clearly labelled illustrative, or replaced only with verified information; keeping-but-disclosing preserves legitimate editorial content while preventing customers being promised capability the business cannot provide, and altering unverifiable business facts would itself be inventing data. |
| 2026-12-11 | M9 Phase 2 Workstream 2 records **no frontend defect** in D1–D5 and makes **no code change** for them: all five already delegate authority to the backend (published-only `/products`; signed stock `delta` + server-side deduction; `suspended` outcome with a soft customer gate; the same team entity with the captain filter; payable `paymentStatus` rather than the redirect). Authenticated verification of each remains outstanding. | The brief instructs to "fix confirmed frontend defects" and "not introduce new business rules or invent missing functionality"; a re-read found the couplings already consistent, so the correct action is to record the finding and the verification gap, not to change working code. |
| 2026-12-11 | M9 Phase 2 records the milestone as **implementation complete** (`npm run build` exit 0, 21/21 pages) while keeping **operational readiness and end-to-end verification explicitly separate and outstanding**; no production write was made. | The brief requires implementation completion to be reported separately from operational readiness and end-to-end verification and forbids claiming authenticated/E2E verification without performing it; no STAFF/ADMIN account exists and the payment provider is unconfigured, so only build + inspection + pattern-search evidence is claimed. |
| 2026-12-11 | The Operational Enablement & End-to-End Verification phase is recorded as **PLANNING ONLY** — no test executed, no application/backend/infrastructure change, no production write, and **operational readiness explicitly NOT achieved**. The deliverable is the prerequisites assessment, the 64-case test matrix, the execution standards, the environment/safety findings, the ownership register and the recommended sequence, written into §6 (§OE.1–OE.9). | The brief states "Audit and planning only", forbids code/infrastructure changes and production writes, and says "Do not mark operational readiness as achieved"; the return is for review and approval before execution. |
| 2026-12-11 | The test plan **requires the expected backend result** for a pass and forbids passing on a correct-looking UI; a UI that reports success with no matching backend record is recorded as a **Fail** (misleading-success). Evidence is labelled 1–5 and no case may claim authenticated (3) or end-to-end (4) status unless actually performed. | The brief states "Do not mark a test as passed simply because the UI appears correct" and defines the five evidence classifications; the whole M9 programme has been careful to separate build/inspection from authenticated/E2E testing. |
| 2026-12-11 | The environment is recorded as **not confirmed safe for mutation testing**: the frontend proxies to a rotating **Cloudflare quick tunnel** with no dedicated staging evident, and the payment **provider identity is unconfirmed (PayFast vs "Ape Payments")**. Mutation tests are marked **Blocked** until the owner confirms a non-production target, the sandbox, and the test-data/cleanup policy; **no endpoint, DTO, status or business rule was invented** and no account/provider/rate/tournament was created. **(Superseded for the environment question 2026-12-11: the owner confirmed the target is the development environment — see below; the payment caution still stands.)** | The brief requires determining whether a dedicated test environment exists, forbids production writes and invented API surface, and asks for cleanup/rollback considerations for every mutation; without an approved safe target, executing mutations would risk real customer and business data. |
| 2026-12-11 | The plan surfaces **7 manual owner actions** that block execution (staging target; B4 STAFF/ADMIN/test-customer accounts; B2 sandbox configuration; B1 station rate; B5 published tournament; test-data & cleanup approval; provider identity) — each cannot be performed by the agent and is listed with the reason the corresponding test exists. | The brief asks that anything blocking execution be surfaced with instructions and rationale; these are business/infrastructure/backend tasks explicitly out of scope for the agent, and each gates a defined set of test cases. **(Updated 2026-12-11: the "staging target" item is resolved — the owner confirmed the development environment; see below.)** |
| 2026-12-11 | The owner confirms the **current backend is the development test environment, not production**; **production deployment and configuration are deferred**. This resolves the "is there a safe target?" concern **at the development level**, and controlled development-environment testing may proceed **once the test-data set and mutation permissions are approved**; all mutation cases remain `Blocked` until both approvals exist. | Without the owner's confirmation the target was unknown, and running mutations could have affected real data; development-environment verification is what this phase can legitimately perform, while production setup is explicitly later. |
| 2026-12-11 | **Development status does NOT make payments safe.** Payment testing still requires confirmation of **provider identity, sandbox mode, sandbox credentials and callback/notification configuration** — all four — before any checkout test; **no real card details and no real-money transactions** are permitted. | The brief says "Do not assume the development environment is automatically safe for payment testing" and lists the four payment prerequisites; the payment path invokes a third-party provider and remains `503 PAYMENT_PROVIDER_NOT_CONFIGURED` until configured. |
| 2026-12-11 | **Development-environment verification is kept separate from production readiness.** Recording evidence classes 1–5 against the development environment does **not** establish production readiness; production criteria remain in OE.8 and **operational readiness is NOT marked achieved.** The outstanding prerequisites (B4 accounts, B1 rate, B2/payment prerequisites, B5 tournament, cleanup policy, B3/B8 backend gaps) remain recorded as open. | The brief says "Keep production readiness separate from development-environment verification" and "Do not mark operational readiness as achieved"; no account, provider, rate, tournament or record was created. |

---

**Source documents:** Use the supplied Game-Arena API Frontend Integration Guide for endpoint and contract details, and the frontend codebase assessment report as the initial implementation baseline. This roadmap summarises the agreed development direction; it does not replace the API contract or a fresh inspection of the current repository.
