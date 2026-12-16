# Regression suite progress

Updated 20 November 2026. Continue automatically through verified checkpoints.
Implementation is **in progress**; no remaining external deferral is approved.
The [plan](../plan.md), [493-case map](../coverage.json), and
[earlier checkpoint log](implementation-checkpoints-through-2026-11-17.md)
are the durable handoff. Historical September results remain separate.

## Current checkpoint

- `qa:check` validates **493 IDs: 217 mapped, 182 partial, 94 pending**.
  A mapped assertion can still report a confirmed product failure. Partial and
  pending cases retain implementation work or exact unresolved prerequisites.
- Product baselines remain frontend `4c381a8`, backend `9cb433d`, docs `66ea85e`;
  reports record the working-tree changes. Automation is uncommitted across
  the owning repositories. Application fixes and deployment remain separate.
- Native PostgreSQL 17, production Liquibase, Java 17, Node 22, loopback HTTPS,
  pinned Playwright/Chromium, captured synthetic mail and local S3Mock work.
  Every completed stack reports cleanup; secrets/raw captures are temporary.

## Latest verified work

- **B1:** two fresh configurations executed 160 checks: 159 passes and the
  exact QA-001 verification-transport known failure. Disabled-role mode took
  499.6 seconds; explicitly enabled development-role mode took 140.5 seconds.
  Normal registration/correction, Settings persistence, real CSRF rejection
  and recovery, onboarding/save retry, social editing and role-menu changes
  passed. [B1 results](../evidence/b1-navigation-profile-role-switch-verified.json)
- Controlled Nominatim lookup and HTTP/network retry passed three real-browser
  journeys with persisted city/country. Native-location grant/deny remains
  unavailable because the current UI exposes no such action. Expanded
  onboarding field boundaries passed on a fresh stack.
  [Location](../evidence/b1-location-keyboard-verified.json) ·
  [Boundaries](../evidence/b1-onboarding-boundaries-verified.json)
- **B4:** the 325-check authoring/provider checkpoint reported 322 passes,
  two exact QA-004 failures and one invalid free-Consultation test fixture.
  Fresh CAL-012 passed with valid pricing. All four fully authored Membership
  runtime checks passed with fake commerce enabled and a paid Course control.
  [B4 checkpoint](../evidence/b4-calendar-and-membership-checkpoint.json) ·
  [Membership runtime](../evidence/b4-membership-runtime-verified.json)
- **B6:** 22 HTTP checks passed. Browser autocomplete threshold/selection and
  search zero/error recovery passed across all catalogue roles. Corrected
  dismissal/retry passed four checks; Explore error/reload passed eight and
  empty responses passed four. Four deterministic cold-start controls reproduce
  only QA-005; the intended visibility assertion remains active alongside
  passing normal-navigation controls. BUG-013 remains separate.
  [API](../evidence/b6-discovery-api-verified.json) ·
  [Fault controls](../evidence/b6-explore-search-recovery-verified.json) ·
  [QA-005](../issues/QA-005.md)
- A fresh complete **66-check B6** run finished in 146.9 seconds: 58 passes,
  four BUG-013 and four QA-005 known failures, with no unexpected failures.
  [Complete B6 selection](../evidence/b6-complete-discovery-checkpoint.json)
- **B2:** all 41 current checks passed in 242.5 seconds, including twelve fresh
  Products covering four types and supported states, price/date labels, all
  visible filters and five sorts, empty states, retry and valid Preview menus.
  The shared builder consumes F0/F1 directly. The expanded 51-check run passed
  47 checks with four input-selector mismatches. The corrected Overview rerun
  passed all four types; stale-ID/error/empty-outline and cross-surface price
  checks passed in the initial run. Public cold reload remains separate.
  [Management](../evidence/b2-management-catalog-verified.json) ·
  [Overview and prices](../evidence/b2-overview-price-verified.json)
- **B5:** default orchestration passed 41 HTTP/controlled checks and retained
  the exact QA-002 Cart failure across all four commerce modes. Frontend
  startup was disabled; no browser-only result is implied.
  [Commerce mode verification](../evidence/b5-four-commerce-http-configurations-verified.json)
- The complete frontend suite passed **970 Jest tests** across 135 suites.
  Both frontend type checks passed. The latest complete backend suite passed
  **231 Maven tests**.
  [Jest](../evidence/frontend-complete-970-verified.json) ·
  [Maven](../evidence/backend-complete-231-verified.json) ·
  [Routing](../evidence/b1-management-route-contracts-jest.json) ·
  [Debounce](../evidence/b6-search-debounce-jest.json)
- The runner's deliberate-failure proof passed: the expected injected failure
  was keyed correctly, JSONL matched the final report, and all listeners and
  temporary state were removed. Docs typecheck and a disposable production
  build passed. [Runner proof](../evidence/runner-provider-journal-failure-proof.json)

- Creation validation/retry passed twelve fresh-stack checks across all four types;
  the focused creation guard suite passed eight tests. CAL-007 passed 32 checks,
  including actual Google 10-second deadlines and provider 500/non-JSON errors.
  [Creation](../evidence/b2-create-validation-retry-verified.json) ·
  [Guards](../evidence/b2-create-guards-jest.json) ·
  [Calendar errors](../evidence/b4-calendar-deadline-errors-verified.json)

- The expanded B5 run executed 121 checks across four commerce modes. It
  recorded 119 passes, the QA-002 known failure and one test assumption about
  Admin access. A fresh three-role rerun verified no entitlement was granted
  under disabled commerce. The same checkpoint covers the 21/20 item
  boundary, Cart persistence, client guards and five error/retry paths.
  [Browser](../evidence/b5-cart-boundaries-verified.json) ·
  [Checkout guards](../evidence/b5-cart-guards-jest.json)

- Autosave now has verified coverage across all four Product types. The latest
  rerun verifies a confirmed Download file survives a shared edit, alongside
  the populated Course and thumbnails. Back and Preview wait for the write.
  A rejected Back save keeps the editor open with Retry saving; the historical
  Stay/Leave option remains an acceptance discrepancy. Membership POST, PUT
  and PATCH publication rejections passed for Draft and Hidden Products.
  [Autosave and publication](../evidence/b2-autosave-and-membership-publication-verified.json)
- Wishlist moves passed for User, Creator and Admin. Five stale Cart variations
  passed with real price and status changes, showing current server pricing,
  blocked Hidden/deleted purchases and recovery with corrected local entries.
  [Collections and server pricing](../evidence/b5-wishlist-and-stale-price-verified.json)

- Four focused browser checks passed for one-time and recurring pricing.
  Eight migrated PostgreSQL HTTP checks passed for Hidden lifecycle, including
  real grants, anonymous visibility and supported republish.
  [Pricing and lifecycle](../evidence/b2-pricing-and-hidden-lifecycle-verified.json)

- The fresh **87-check B2** batch passed in 139.0 seconds. Ready Download
  and Consultation publication passed with safe public metadata and actual
  entitled Download bytes. Course blank-name and Consultation malformed-time
  rejection/correction each passed a later focused HTTP run.
  [Product batch](../evidence/b2-current-product-batch-verified.json)
- Cart buyer switching and browser idempotency verification passed five checks.
  The same buyer key survives reload and reorder, then rotates after an item
  change or expiry.
  [Buyer and key checks](../evidence/b5-cart-identity-and-idempotency-verified.json)

- All 64 B2 HTTP checks passed. The Consultation matrix covers owner/Admin,
  Draft/Hidden, rollback and a corrected publish in one request. The browser
  also flushed the edited weekday before publishing. The two Wishlist move
  entry points both update the local collections.
  [Consultation](../evidence/b2-consultation-publication-matrix-verified.json) ·
  [Wishlist menu](../evidence/b5-wishlist-dropdown-verified.json)

- Collection menu verification passed six controls and found four reproducible
  high-count destination failures. Both low-count menus passed contrast and
  pointer navigation; the four QA-006 checks retain the real click assertion.
  [Menu results](../evidence/b5-collection-menu-verified.json) ·
  [QA-006](../issues/QA-006.md)

- Twelve signed-in storage recovery checks, four Wishlist toggle checks,
  twelve real Order replay checks and two published content protection checks
  passed. Guest storage and terminal variants remain explicit.
  [Collection and revalidation results](../evidence/b5-collections-and-real-order-replay-verified.json)

- Twenty-item Cart paid out through fake auto-success for all four buyer
  variations. Six checks including the two original pilot journeys passed.
  [Twenty-item results](../evidence/b5-twenty-paid-items-verified.json)

## Later B2 checkpoints

- Product API checks cover Admin cross-owner authoring, current prices,
  legacy full PUT, Course and Download readiness, typed reads and deletion
  protections. [Parsing and ownership](../evidence/b2-product-parsing-and-authorization-verified.json) ·
  [PUT and deletion](../evidence/b2-legacy-put-and-order-deletion-guards-verified.json) ·
  [Typed reads](../evidence/b2-typed-product-read-matrix-verified.json)
- Six Course lesson API checks cover type transitions, removal of incompatible
  fields and validation. The 201-check B2 batch passed in 238 seconds, with
  focused runs for ordering retry, Quiz cascades and normal lesson authoring.
  [Lesson API](../evidence/b2-course-lesson-api-verified.json) ·
  [Authoring](../evidence/b2-section-and-lesson-browser-checkpoint.json)
- Twelve focused nested navigation checks passed. The suite separately checks
  Lesson ordering, formatted Article storage and selection-only Video.
  [Nested and media](../evidence/b2-nested-autosave-and-lesson-media-verified.json)
- Sidebar navigation, section and lesson HTTP scope, legacy persistence and
  validation, and the Quiz wizard's contract with the dedicated learner API
  passed. [Legacy and sidebar](../evidence/b2-course-authoring-api-and-sidebar-verified.json) ·
  [Quiz wizard](../evidence/b2-quiz-wizard-and-dedicated-api-boundary-verified.json)

## Next work

1. Continue B2 authoring/autosave and browser Cart gaps, reusing verified
   lower-layer assertions where they prove the catalog requirements.
2. Continue discovery/presentation, remaining B1 security/navigation, B2
   authoring/lifecycle, files/media, Cart, local/accessibility and environment
   gaps. Use current code and the latest historical variations for each case.
3. At every checkpoint, run relevant tests, link sanitized evidence, reconcile
   coverage and continue independent work. Keep this log short; archive detail.
4. After independent work is complete, request one consolidated decision on
   external provider/deployment/CI gates, unsupported native variations and
   unresolved acceptance policies. No required variation is silently deferred.
