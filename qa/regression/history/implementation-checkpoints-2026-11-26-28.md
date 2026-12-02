# Regression checkpoints, 26–28 November 2026

- The latest B6 run covers discovery, Product roles and prices, Storefront
  preview and save behavior, and private Product Preview across supported
  lifecycle states. Chromium's local clipboard, provider boundaries and live
  deployment use distinct evidence. QA-007 records the Product that returns
  to loading at session resolution. QA-008 records paid Products without a
  thumbnail that stay out of Cart across three roles.
  [B6 results](../evidence/b6-expanded-presentation-verified.json) ·
  [QA-007](../issues/QA-007.md) · [QA-008](../issues/QA-008.md)

- Latest full local results are saved for [Jest](../evidence/frontend-complete-991-verified.json)
  and [Maven](../evidence/backend-complete-238-verified.json).

- The focused B1 runs verified issued refresh cookies, backing token rotation
  and expiry, authenticated and Guest CSRF behavior, and exact profile field
  limits across User, Creator and Admin. The expired refresh fixture uses a
  fixed past database timestamp independent of the host time zone.
  [Security and profile results](../evidence/b1-security-and-profile-nov26-verified.json)

- B1 restored the original navigation matrix and verified it alongside the
  new cases. The four configurations verify production and development
  routes, sign-in validation, protected route startup, role homes and
  management shells. The legacy onboarding defect requires the real role-home
  fallback after a successful profile read. Canonical onboarding remains a
  passing control. [B1 results](../evidence/b1-four-configurations-nov28-verified.json) ·
  [QA-010](../issues/QA-010.md)

- B6 verifies private builder access across five sessions, including a second
  Creator, and rejects invalid configuration without a partial save. Landing
  checks cover native description input, visibility across supported lifecycle
  states, and the Creator owner and Admin Preview fallbacks. Public Landing
  verification for a Published Membership still needs a supported fixture.
  [Storefront configuration results](../evidence/b6-storefront-config-nov26-verified.json) ·
  [Builder, Landing and Preview results](../evidence/b6-storefront-role-and-landing-nov26-verified.json)

- B8 verifies all eight marketing routes at two viewport sizes for each of the
  four roles, both FAQ pages, and accessible keyboard Search. The focused
  mobile run verifies both management destinations at 375, 480 and 768 CSS
  pixels. Long-name account overflow is reported separately from navigation.
  [Marketing and Search results](../evidence/b8-marketing-and-search-nov26-verified.json) ·
  [Navigation and notification results](../evidence/b8-navigation-and-notifications-nov27-verified.json) ·
  [QA-009](../issues/QA-009.md)

- Sales Filters, Sales Order and mobile Storefront customization verify
  the actual Drawer keyboard and pointer lifecycle. Browser Back opens the
  stacked Sales Drawers with distinct accessible titles. The empty-body
  component check keeps focus on its Close button.
  [B8 browser results](../evidence/b8-expanded-batch-nov28-verified.json) ·
  [Drawer component results](../evidence/b8-drawer-component-nov28-verified.json)

- Already-published workspaces remain editable without an active publication
  control. The readiness matrix verifies backend feedback, real corrections and
  retries, including a section correction followed immediately by a tab change.
  Price survives management and preview reloads. Cold public reload reproduces
  QA-007 for Course, Download and Consultation after a successful Product read.
  [Publication and price results](../evidence/b2-publication-controls-and-reload-nov27-verified.json)

- The coverage validator now checks current Playwright discovery when invoked
  with `--discover`. It verified 1,648 names across the three build modes.
  The deployed environment procedures now link to local Search, Dashboard,
  captured registration mail and storage evidence where those checks overlap.
  [Deployed procedures](../manual.md#deployed-hosting-and-runtime) ·
  [Mail boundary results](../evidence/b9-registration-mail-provider-boundary-nov27-verified.json)

- [Product and Quiz HTTP results](../evidence/b2-http-product-deletion-and-quiz-verified.json),
  [Quiz repeat-submission checks](../evidence/b2-quiz-repeat-browser-verified.json),
  and [full B3 results](../evidence/b3-gallery-and-storage-recovery-nov26-verified.json)
  record fresh local execution and cleanup. The Quiz browser check verifies
  the Product response on reload, the visible Library entry and two distinct
  attempts in PostgreSQL. DISC-014 tracks the cold Product rendering defect.
  [Local B9 journeys](../evidence/b9-both-local-profiles-nov26-verified.json) include
  the Guest’s 403 Product response after hiding and the entitled buyer’s
  public-page rejection after opening their still-active Library entry.
  The suite verifies those outcomes separately from the stored purchase.

- [Thumbnail, promo and receipt expiry](../evidence/b3-thumbnail-promo-and-receipt-expiry-verified.json)
  records the actual local browser playback, generated thumbnail keys,
  replacement cleanup, advertised five-minute upload window and rejection of
  an expired application receipt.
  [The deployed upload procedure](../manual.md#file-012-deployed-upload-window-and-recovery)
  measures provider enforcement on the signed PUT independently.

- Focused evidence covers [B1 identity](../evidence/b1-current-four-configuration-checkpoint.json),
  [protected HTTP](../evidence/b1-protected-http-verified.json),
  [JWT filter behavior](../evidence/b1-jwt-filter-verified.json),
  [protected Order reads](../evidence/b5-order-authentication-verified.json),
  [five-mode commerce results](../evidence/b5-full-five-mode-current-verified.json),
  [checkout eligibility and transitions](../evidence/b5-checkout-eligibility-and-transitions-verified.json),
  [Library account isolation](../evidence/b5-access-lifecycle-and-account-switch-verified.json),
  [both mock builds](../evidence/b1-two-mock-flag-builds-verified.json),
  [Membership display builds](../evidence/b2-recurring-inspection-two-builds-verified.json),
  [controlled upload transport](../evidence/b1-mock-storage-transport-verified.json),
  [B8 browser results](../evidence/b8-full-current-verified.json),
  [B3 storage results](../evidence/b3-full-current-verified.json),
  [Download file selection](../evidence/b3-browser-download-selection-verified.json),
  [zero-byte media](../evidence/b3-browser-zero-byte-media-verified.json),
  [Landing role and validation matrix](../evidence/b6-landing-role-and-validation-verified.json),
  [Storefront visibility, ordering and pagination defect](../evidence/b6-storefront-order-and-pagination-verified.json),
  [query serialization](../evidence/b9-query-serialization-browser-verified.json),
  [fresh-browser persistence](../evidence/b9-browser-session-persistence-verified.json)
  and [Landing settings ownership](../evidence/b9-landing-ownership-verified.json).
  Run a focused case with `npm run qa:local -- --case ID`. Reports record both
  application revisions, per-check duration, wall time and cleanup time.

- HTTP and browser deletion both preserve the sibling Download file. The
  HTTP test distinguishes a new authorization from the continued existence
  of bytes at an already issued local URL. Unsupported Reviews methods
  preserve Product state. [Deletion and Reviews](../evidence/download-deletion-and-review-boundary-verified.json)

- B3 keeps simulated selection and fault behavior separate from real upload
  transport. B8 listeners verify unread state and preserve prior successes
  when a mutation fails. B9 tracks source configuration and query defaults
  separately from effective deployed settings.
  [Upload components](../evidence/b3-upload-component-boundaries-verified.json) ·
  [Promo service](../evidence/b3-promo-service-boundaries-verified.json) ·
  [Notification and transport](../evidence/b8-notifications-and-b3-upload-transport-verified.json) ·
  [Configuration](../evidence/b9-backend-feature-defaults-verified.json) ·
  [Queries](../evidence/b9-query-serialization-verified.json) ·
  [Concurrent persistence](../evidence/b9-concurrent-configuration-gallery-and-role-verified.json)

- Earlier B6 readiness attempts timed out before Playwright started. The
  full run succeeded after starting the local command with the host kept
  awake for its lifetime. Recorded startup failures establish no Product
  outcome.

## Focused verification on 28 November

- Google script availability passed six checks. The local cookie lifetime and
  browser expiry matrix passed across all three signed-in roles. The focused
  CORS run passed the loopback origin and HTTP method matrix.
  [Google](../evidence/b1-google-script-availability-nov28-verified.json) ·
  [Cookies](../evidence/b1-cookie-lifetime-browser-nov28-verified.json) ·
  [CORS](../evidence/b1-cors-methods-nov28-verified.json)
- Public routes recorded nine passes and 27 known failures across four roles.
  Search, Storefront and Guest Explore pass; signed-in Explore and cold Product
  retain QA-005 and QA-007. Membership still requires a supported Published
  fixture. The reused Explore cancellation observer passed its original
  regression matrix with eight passes and four expected product failures.
  [Public routes](../evidence/b1-public-routes-nov28-verified.json) ·
  [Explore recovery](../evidence/b6-explore-session-cancellation-nov28-verified.json)
- Storage and Calendar results include real byte readback and popup controls.
  [Storage](../evidence/b3-full-nov28-verified.json) ·
  [Calendar](../evidence/b4-calendar-native-popup-nov28-verified.json)
- Cart and discovery now cover actual ingress, blocked browser storage,
  protected Download bytes and Guest sign-in continuation. Explore reported
  eight passes and twelve known failures. Consultation summary acceptance has
  its own null-description reproduction.
  [Cart](../evidence/b5-cart-browser-ingress-and-storage-nov28-verified.json) ·
  [Discovery](../evidence/b6-discovery-enrollment-and-guest-cart-nov28-verified.json) ·
  [Explore](../evidence/b6-explore-real-collection-ingress-nov28-verified.json) ·
  [QA-011](../issues/QA-011.md)
- Marketing focus and hover passed for four roles. A separate clock-controlled
  carousel check reproduces motion under the reduced-motion preference.
  [Marketing](../evidence/b8-marketing-carousel-nov28-verified.json) ·
  [QA-012](../issues/QA-012.md)

- Eight focused accessibility checks passed. Public thumbnails, galleries and
  native video controls were tested across four roles. Sales and Library
  expose the tested text and status through a controlled outage and a real
  reload under both browser motion preferences. Native speech and zoom remain
  separately tracked. [Accessibility](../evidence/b8-media-and-status-accessibility-nov28-verified.json)

- Eight workspace checks passed across Creator owner and Admin, four Product
  types and three widths. Enter activates linked tabs and opens the file
  chooser. A price edited at the narrowest width persists after leaving the
  editor. [Responsive workspaces](../evidence/b8-workspace-responsive-nov28-verified.json)

- Four role checks passed across 320, 375, 768 and 1440 CSS pixels for
  representative marketplace, marketing and authentication controls. Browser
  zoom and qualitative readability remain open. [Public reflow](../evidence/b8-route-reflow-nov28-verified.json)

- Four sign-in and signup checks passed using only keyboard input. This
  verifies associated validation descriptions, the absence of writes for
  invalid forms, and successful correction through the real auth endpoints.
  [Form accessibility](../evidence/b8-form-keyboard-validation-nov28-verified.json)

- Google identity verification ran 22 frontend and 11 backend tests. The new
  service cases check missing and unverified payloads and repeated reuse of
  Local and Google identities. The controlled browser rejection confirms
  QA-013. The Guest returns to sign-in and the profile remains unauthorized.
  [Jest](../evidence/b1-google-callback-component-nov28-verified.json) ·
  [Maven](../evidence/b1-google-identity-verifier-boundary-nov28-verified.json) ·
  [Browser rejection](../evidence/b1-rejected-google-browser-callback-nov28-verified.json)

## Keyboard authoring and historical reconciliation

- Fresh focused runs passed 20 workspace checks and 25 form checks. They add
  keyboard creation and persisted ordering in Course and Download plus
  associated errors and keyboard correction in onboarding, Settings, Product
  Basics, Membership Posts and Contact.
  [Keyboard evidence](../evidence/b8-keyboard-authoring-and-forms-nov28-verified.json)
- Contact validation and consent have separate checks. Investigation
  confirmed that Space changes the checked state. A decorative tick changes
  the control’s accessible name, causing exact name lookup to lose the
  checked control. [QA-014](../issues/QA-014.md)
- Six status checks passed for Sales, Library and Cart across both browser
  motion preferences. Holding checkout verified its disabled state, and the
  controlled error restored the action without granting access.
  [Checkout status](../evidence/b8-checkout-status-accessibility-nov28-verified.json)
- `npm run qa:check -- --historical` found 5,129 historical attempts and
  5,025 latest results and three unrun placeholders. CSV and JSONL agree
  on all 5,129 attempt keys and statuses. Of 48
  historically incomplete cases, 10 are mapped and 38 remain partial.
  Of 33 assessed cases awaiting clarification, 18 are mapped and 15 remain
  partial. PROD-033 retains its historical failure and current verification.

- Sixteen MEDIA-015 checks passed in two fresh profiles with a lower and
  higher application limit. Owner and Admin checks compare browser and raw
  uploads for all three media surfaces and gallery counts. The deployed
  proxy and Spaces procedure remains open. [Configured media limits](../evidence/b3-configured-media-limits-nov28-verified.json)

- Four follow-up checks passed for Consultation saved availability and
  Membership Post creation and feed reordering. They use the same three
  widths for Creator owner and Admin.
  [Scheduling and Membership](../evidence/b8-responsive-scheduling-and-membership-nov28-verified.json)
