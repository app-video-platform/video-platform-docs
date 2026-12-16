# Regression suite progress

Updated 2 December 2026. Local batch verification and the hosted pull request
pilot are complete. The hosted full matrix and the open assertions remain
tracked in the [consolidated deferral review](deferrals.md).

- The validator accounts for **493 IDs with 399 mapped and 94 partial**.
  Each ID has at least one verified local assertion. Mapped cases can
  include a confirmed product failure. The
  [coverage map](coverage.json) links specific assertions to the latest
  applicable verified results. It also reconciles 5,129 historical attempts,
  5,025 latest results and three unrun placeholders.
- Baseline revisions are frontend `4c381a8`, backend `9cb433d` and docs
  `66ea85e`. Reports record the working-tree state. The suite uses Java 17,
  Node 22, disposable PostgreSQL 17, production Liquibase, loopback HTTPS,
  chromium, captured synthetic mail and S3Mock.
- The [plan](plan.md) contains runner and fixture commands, ownership, batch
  estimates and completion criteria. Historical runs and exact variations
  are tracked under [checkpoint history](history/implementation-checkpoints-through-2026-11-17.md)
  and [20 November evidence](history/implementation-checkpoints-2026-11-20.md).

## Latest verified checkpoints

| Area | Result |
| --- | --- |
| Application suites | Whole suites passed 993 Jest tests across 138 suites and 238 Maven tests with loopback access. Frontend application and QA typechecks and docs typecheck and disposable build passed. [Jest evidence](evidence/frontend-complete-993-verified.json) |
| Pilot and B1 | The latest pilot recorded 43 passes and five known failures in 69.7 seconds. B1 recorded 215 passes and 32 known failures across five fresh configurations in 390.5 seconds. Both completed without unexpected failures. [Pilot](evidence/pilot-clean-stack-nov28-verified.json) · [B1](evidence/b1-isolated-matrix-nov28-verified.json) |
| B2 Products | The latest full B2 run recorded 293 passes and three known failures in 426.4 seconds across the primary and Membership mock build configurations. Three cold public reload checks reproduce QA-007. [B2 evidence](evidence/b2-isolated-matrix-nov28-verified.json) |
| B3 storage | All 134 checks passed across three fresh stacks in 247.2 seconds, including actual byte preservation on denied deletion and the two configured media limit profiles. [B3 evidence](evidence/b3-isolated-matrix-nov28-verified.json) |
| B4 provider boundaries | Two fresh configurations recorded 345 passes and two QA-004 failures in 703.5 seconds. All 10 focused Calendar popup checks passed, including native per-site denial and retry for both providers and roles. [B4 evidence](evidence/b4-isolated-matrix-nov28-verified.json) · [Calendar popup evidence](evidence/b4-calendar-native-permission-nov28-verified.json) |
| B5 commerce | Five fresh configurations recorded 196 passes and eight known failures in 408.4 seconds. The reproduced failures cover Cart and Wishlist menu destinations and Explore Cart ingress. [B5 evidence](evidence/b5-isolated-matrix-nov28-verified.json) |
| B6 discovery and presentation | The initial attempt exposed eight test failures caused by a shared Creator biography. Independent Creator fixtures and a whole-word matcher resolved them. The full rerun recorded 253 passes and 27 known failures in 462.2 seconds. [Initial attempt](evidence/b6-shared-creator-fixture-first-attempt-nov28.json) · [B6 rerun](evidence/b6-isolated-matrix-nov28-verified.json) |
| B7 reporting | Two commerce configurations recorded 87 passes and one known failure in 196.0 seconds. The Admin UI failed to show the guarded deletion rejection. The existing-token permission policy remains a separate decision. [B7 evidence](evidence/b7-isolated-matrix-nov28-verified.json) |
| B8 and B9 | B8 recorded 213 passes and five known failures in 464.1 seconds, including the Marketing overlap at native zoom. B9 passed all 25 local checks in 77.9 seconds. [B8 evidence](evidence/b8-isolated-matrix-nov28-verified.json) · [B9 evidence](evidence/b9-isolated-matrix-nov28-verified.json) |
| CI | The hosted pilot passed on Ubuntu 24.04 in 2 minutes 42 seconds including setup. It recorded 43 passes, five known failures, and zero unexpected failures. [Hosted pilot](https://github.com/app-video-platform/video-platform-ui/actions/runs/46855687987) |

The [26–28 November checkpoint history](history/implementation-checkpoints-2026-11-26-28.md) records earlier focused results and recovery notes.

The latest passing batch selections covered 24 fresh stacks. They recorded
1,804 passes, 83 reproduced known-failure checks, and zero unexpected
failures. The original `--batch all` command exited with the B6 fixture
failure and still ran B7–B9. The combined report uses the clean B6 rerun for
the final totals and retains the first attempt separately.
[Local matrix report](evidence/local-matrix-nov28.json)

## Native zoom and keyboard follow-up

- The runner failure probe reproduced the keyed NAV-002 deliberate assertion
  failure, preserved the other three passes and completed stack cleanup.
  [Runner failure probe](evidence/p0-deliberate-failure-nov28-verified.json)

- Six UX-006 keyboard checks passed in 40.4 seconds. They verify supported
  role-specific triggers and document current focus behavior on Arrow keys,
  Home, End and Escape. The intended focus policy still needs a decision.
  [Dropdown evidence](evidence/b8-dropdown-keyboard-focus-nov28-verified.json)

- UX-015 recorded 14 passes and one known failure in 95.8 seconds. Native zoom checks exercise
  keyboard activation across marketing, authentication, Search, Products,
  Storefront, Cart and Library Courses, including the sign-in link on the
  verified-email screen. Eight UX-017 checks passed in 49.7
  seconds, including Product list loading, error and Retry in both motion
  modes. Its polite loading region currently has no text.
  [Zoom actions](evidence/b8-native-zoom-reflow-nov28-verified.json) ·
  [Product status](evidence/b8-product-status-recovery-nov28-verified.json)

- Both LOCAL-009 browser checks passed in 37.1 seconds. Course and Download
  open and cancel every importer by keyboard with Companion traffic blocked.
  Local video marker and Download byte transfer evidence is reused. Actual
  remote selection needs the authorized Companion procedure.
  [Picker evidence](evidence/b8-uploader-importers-nov28-verified.json)

- ENV-002 now has a local Jest check for the checked-in docs rewrite
  precedence and placeholder target. The separate deployed probe still
  needs an authorized frontend with provisioned documentation.
  [Hosting configuration](evidence/b9-docs-hosting-config-nov28-verified.json)

- Twenty-two reused mappings now point to exact passing Jest or Maven
  results. The validator requires a structured record for every automated
  assertion.

- The interactive F0 fixture passed startup and cleanup verification. A
  native zoom review verified visible Password and Library Courses focus
  indicators and found a Marketing overlap. Automation reproduced it on
  direct load and reload. The manual stack and screenshots were removed.
  [Local manual evidence](evidence/b8-manual-native-focus-nov28-verified.json) · [QA-015](issues/QA-015.md)

- Twenty-eight UX-014 checks passed, including four new owner and Admin
  variations for keyboard lesson and gallery ordering. Reopened workspaces
  preserve the saved order. [Keyboard ordering](evidence/b8-lesson-and-gallery-keyboard-order-nov28-verified.json)
- Native Chromium zoom passed the public route matrix and Customer and
  Analytics reporting checks. A disposable profile applied 200% via the
  browser and verified viewport, pixel ratio and pinch scale independently.
  Native speech and qualitative readability remain open.
  [Public routes](evidence/b8-native-zoom-public-routes-nov28-verified.json) ·
  [Reporting](evidence/b8-native-zoom-reporting-nov28-verified.json) ·
  [Media](evidence/b8-native-zoom-media-accessibility-nov28-verified.json)

- The focused form run recorded 30 passes and one known failure. Onboarding
  Bio, Tagline and Website correction and native Membership Video and
  Resource selection pass by keyboard. The Contact checkbox name change
  remains QA-014, while all eight Contact consent interaction checks pass.
  [Forms](evidence/b8-membership-onboarding-and-contact-accessibility-nov28-verified.json) ·
  [Consent sequence](evidence/b8-contact-consent-keyboard-sequence-nov28-verified.json)

- The validator now requires issue reproductions and explicit outstanding
  work for partial rows. The ACCESS-002 first-enrollment race remains partial
  because its response policy needs a decision. The verified concurrency and
  persistence checks remain linked. Use `npm run qa:check -- --open` for the
  current prerequisites and manual procedures.

## Pending decisions

The [consolidated review](deferrals.md) records the 94 open cases, exact
prerequisites, and available local evidence. It includes native accessibility,
deployed providers and hosting, unsupported fixtures, and product acceptance.
The full hosted matrix can run manually once the workflow is on the default
branch. Completion requires full hosted verification or an explicit scope decision, and
approval for each required deferral.
