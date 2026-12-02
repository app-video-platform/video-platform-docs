# Regression suite progress

## Baseline

The [September run](../../runs/2026-09-30-01/progress.md) assessed 445 of 493 cases.
Its outcomes and evidence are historical. This suite has its own coverage and
results. The planning baseline used UI `4c381a8`, backend `9cb433d`, and docs
`66ea85e`. Focused tests passed in Jest (51) and Maven (26).

- Coverage map initialized with all 493 IDs and unique B1–B9 assignments.
- Next checkpoint is P0 runner validation and F0 fixture preflight.

## P0 and F0 verified

- Native PostgreSQL 17.5 with production Liquibase, Java 17, loopback HTTPS, and
  pinned Chromium revision 1208. Docker was unavailable in the local session.
- Clean run passed 4/4 checks, including F0 and three catalog slices. Wall time
  was 18.1 seconds. The failure probe recorded precisely one intentional
  failure for NAV-002 and verified listener and temporary directory teardown.
  Its wall time was 19.2 seconds. [Sanitized results](../evidence/p0.json)
- Coverage map links the three verified slices. Docs typecheck and production
  build passed. Next checkpoint is P1.

## Pilot diagnostics and independent fixtures

- The 47-check pilot diagnostic had 40 passes, four exact BUG-013 failures,
  and three unexpected results. All four roles reproduced the same incorrect
  pagination metadata. A focused paid Cart rerun passed both journeys using
  Product data with persisted media. Verification-link replay is being
  checked on a production-mode UI bundle. [Pilot diagnostics](../evidence/pilot-diagnostics.json)
- F1 passed both checks using S3Mock 5.2.3 in a loopback JVM, with matching
  Download and thumbnail hashes. F2 passed both checks on the same migrated
  database schema. [Fixture results](../evidence/shared-fixtures.json)
- The first B1 run passed 51 of 52 checks. The single failure was the pilot
  signup locator, since corrected. [B1 results](../evidence/b1-first-run.json)
- Full existing suite validation passed with 925 Jest tests and 209 Maven
  tests. The backend suite used loopback access for its existing SDK transport
  test. The focused checkout suite also passed after adding the Admin grant
  preservation assertion.

## P1 verified

- Two fresh production-mode runs each executed 47 checks across all ten
  pilot cases, including F0. Each reported 42 passes and five known failures
  with no unexpected failures. The failures were four role variations of
  BUG-013 and one AUTH-006 verification UI failure. [Pilot results](../evidence/pilot-final.json)
  · [Verification finding](../issues/QA-001.md)
- End-to-end time was 64.1 and 66.2 seconds. Setup was 28.4 and 28.7 seconds
  with installed dependencies. The 40 browser checks took 26.9 and 28.0
  seconds of summed test time and seven HTTP checks took 3.3 and 3.5 seconds.
  The focused 51 Jest and 26 Maven baseline tests were reused as supporting
  verification and counted separately from the Playwright runs. [Updated estimates](../plan.md#estimates-after-p1)
- First B2 run passed all 15 checks. First B3 run passed all nine checks.
  The B5 runs passed 11 fake auto-success checks, one disabled-commerce
  check, and one fake-pending check. [B2](../evidence/b2-first-run.json)
  · [B3](../evidence/b3-first-run.json) · [B5](../evidence/b5-first-runs.json)

## Batch evidence and cross-feature journeys

- Linked verified B1, B4, B6, B7, B8, and B9 results. B4 passed 9 checks,
  B6 passed 7 and reproduced 4 BUG-013 failures, B7 passed 10, and B8 passed
  11. [B1](../evidence/b1-first-run.json) · [B4](../evidence/b4-first-run.json)
  · [B6](../evidence/b6-first-run.json) · [B7](../evidence/b7-verified.json)
  · [B8](../evidence/b8-first-run.json)
- Fresh B9 passed all 6 checks in 31.8 seconds. Paid Download checkout
  requested signed delivery in Chromium. The test fetched the fixture bytes
  from S3Mock without browser cookies and used public rediscovery after
  refund. Direct Product reload after refund remains unverified. The batch
  also passed Storefront visibility after hiding and immutable purchase
  snapshots after Product edits. [B9](../evidence/b9-verified.json)
- The first combined run passed 135 checks and reproduced 5 known failures
  in the main configuration. Fake-pending passed. The initial disabled pass
  failed at Explore setup in two new Cart cases. The corrected disabled
  matrix passed 9 checks, including eight User, Creator, Admin and Guest
  handoff enrollment journeys starting with a saved Cart. No monetary order
  was created. [First matrix](../evidence/local-matrix-first-run.json)
  · [Disabled rerun](../evidence/free-cart-verified.json)
- AUTH-001 passed with real signup and a captured SendGrid request. The
  persisted account was a disabled local User with onboarding incomplete.
  Live mailbox delivery is tracked separately. [Registration](../evidence/registration-verified.json)
- Reran 95 frontend tests in 14 suites and 78 backend tests in 11 suites,
  with no failures. The coverage map uses the report's exact test names and
  distinguishes controlled frontend state, H2 and filtered MockMvc from
  migrated PostgreSQL and Chromium. [Jest](../evidence/focused-frontend-reuse.json)
  · [Maven](../evidence/focused-backend-reuse.json)
- Added native accessibility procedures and explicit prerequisites for
  external checks. Deployed hosting probes passed offline response and
  allowlist checks. Native accessibility, actual deployment and coordinated
  CI results are pending. [Manual procedures](../manual.md)
  · [Deployed commands](../plan.md#run-deployed-hosting-probes)

## Full local selection and targeted reruns

- The last green full selection before the additional logout and publication
  cases reported 146 passes and six known failures across the three commerce
  configurations. It reproduced QA-002 on a real public Product summary.
  [Local matrix](../evidence/local-matrix-verified.json) · [QA-002](../issues/QA-002.md)
- B2 passed all 23 checks, including eight new Download and Consultation
  publication validations. Each rejection preserved the Draft and the corrected
  Product published. [B2 readiness](../evidence/b2-readiness-verified.json)
- The new B1 logout checks passed for User, Creator and Admin, including a
  controlled request abort and a retained-refresh replay. B1 returned nonzero
  because AUTH-006 unexpectedly showed confirmation. A later full run
  reproduced the invalid-link alert again with one 200 and one 400 verification
  response. [Logout and timing evidence](../evidence/b1-logout-and-verification-diagnostic.json)
- Frontend typecheck, 927 Jest tests, regression typecheck, docs typecheck
  and the disposable docs production build passed. The CI workflow now
  accepts a frontend and backend SHA pair for manual runs.
- The controlled AUTH-006 browser flow passed with guest bootstrap held
  until confirmation. A separate transport simulation reproduced QA-001
  after the guest refresh invalidated the verification request.
  [Verification schedules](../evidence/verification-schedules.json)
- The full local selection then passed 173 checks with six known failures
  across all commerce modes. It took 145.7 seconds using installed
  dependencies. B7 separately passed 17 checks, including real role
  replacement, refresh invalidation, scoped filtering and persisted audit.
  [Full selection](../evidence/local-matrix-with-quiz.json)
  · [Admin](../evidence/b7-admin-verified.json)
- B2 passed 36 checks including 13 Quiz API scenarios. Expanded reruns
  verified Creator and Admin validation, learner roles and malformed
  associations, persisted answer deduplication and refund-based revocation.
  [Quiz role matrix](../evidence/b2-quiz-role-matrix.json)

## Clean install and additional feature checks

- Fresh disposable checkouts installed frontend dependencies in 6.8 seconds
  and Playwright plus Chromium in 11.1 seconds. The full local selection
  then took 150.6 seconds and reported 180 passes and six known failures.
  The checkouts were removed after copying sanitized results.
  [Clean install run](../evidence/local-matrix-clean-install.json)
- The subsequent full selection, with more storage and Storefront checks,
  passed 203 checks and reproduced six known failures in 160.5 seconds.
  [Full run](../evidence/local-matrix-storage-and-storefront.json)
- Independent reruns passed 29 B3 checks, 23 B4 checks, 39 B8 checks,
  and 10 B9 checks. They cover legacy uploads and media authorization,
  Membership metadata and feed persistence, the Marketing role matrix,
  same-tab account isolation, and checkout retry after a lost response.
  [Files and Media](../evidence/b3-authorization-verified.json)
  · [Membership](../evidence/b4-membership-verified.json)
  · [Marketing](../evidence/b8-marketing-final.json)
  · [Journeys](../evidence/b9-account-and-checkout-verified.json)

## Identity, Calendar and payment boundaries

- With UI `4c381a8` and backend `9cb433d` plus working-tree changes,
  `qa:local -- --batch B1` recorded 70 passes and one known verification
  transport failure. `qa:local -- --batch B4` recorded 25 passes, including
  Calendar ownership and Guest signed-state checks. Both stacks were removed.
  [Identity](../evidence/b1-authentication-verified.json)
  · [Calendar](../evidence/b4-calendar-ownership-verified.json)
- The next `qa:local -- --batch all` completed all three configured passes
  in 240.9 seconds. It recorded 289 passes, six known failures and no
  unexpected failures. Cleanup succeeded for all three runs.
  [Full run](../evidence/local-matrix-payment-transitions.json)
- Five fresh payment reruns recorded six passes. They covered paid order and
  Library readback, repeated outcomes, expiry with and without the scheduler,
  and checkout with the simulator disabled outside the development and test
  profiles. The 15 focused Maven checks passed, including normalized event
  replay, financial mismatches, unsupported precision and overflow, and six
  profile/flag combinations. The full selection now also includes a separate
  run for the gateway with the simulator disabled.
  [HTTP results](../evidence/b5-payment-boundaries-verified.json)
  · [Backend results](../evidence/b5-backend-payment-verified.json)
- Real-provider verification for PAY-025 requires a supported adapter and an
  authorized sandbox.
- B5 fake auto-success recorded 18 passes and one known Cart ingress failure
  in 31 seconds. The new entitlement checks passed for enrollment rejection,
  role and revoked access, caller-scoped Library reads, and invalid Download
  requests. Teardown completed. `npm run qa:check` validated 44 mapped, 227
  partial and 222 pending cases. Next are Library browser checks and
  remaining Download delivery assertions.
  [Entitlement results](../evidence/b5-entitlements-verified.json)

## Library, Download delivery and reporting windows

- With UI `4c381a8` and backend `9cb433d` plus working-tree changes,
  `qa:local -- --batch B5` recorded 50 passes and one known Cart ingress
  failure in 70.3 seconds. The final run verified Library filtering,
  selected tabs, reload and controlled recovery for User, Creator and Admin.
  It verified ten-minute signing, exact S3Mock bytes, lookup error and retry,
  and recovery from an absent stored object. All runner processes were
  removed. The cold Product-route diagnostic remains open. The Library
  navigation assertion passed. [B5 results](../evidence/b5-library-download-checkpoint.json)
- Focused ACCESS-004 and ACCESS-002 reruns passed five checks. The fresh
  PostgreSQL race returned HTTP 400 and 201, with the failing response
  identifying the uniqueness constraint and a retry returning the same
  grant ID. Product decisions for the first-enrollment response, Library
  root default and opening Hidden grants are recorded in the coverage map.
  Provider expiry and deployed byte delivery have repeatable procedures and
  require an authorized target. [Download procedures](../manual.md#protected-download-delivery)
- All 927 Jest tests and 19 focused Maven tests passed. Verified assertions
  were reused for Sales, Customers, Analytics, Dashboard and Admin. A
  separate Maven reporting run passed 14 tests, including nine new
  variations covering UTC windows, bucket reconciliation, expiry and zero
  denominators. `npm run qa:check` validated 47 mapped, 257 partial and 189
  pending cases. Next are the browser and PostgreSQL reporting matrices.
  [Frontend reuse](../evidence/b7-reporting-jest-verified.json)
  · [Backend reuse](../evidence/b5-b7-backend-reuse.json)
  · [Reporting windows](../evidence/b7-reporting-windows-verified.json)

## Reporting browser and PostgreSQL matrix

- B7 recorded 37 passes across two fresh commerce configurations. The 20
  reporting checks cover period summaries, ledger pagination and sorting,
  drawer history, customer detail and read-only tabs, all Analytics buckets,
  and controlled delayed and unavailable detail responses. Independent SQL
  aggregates reconcile the chart series with saved events. Fixtures use
  fresh Creators and narrow prior-state builders for onboarding, dates and
  manual grants. [Browser results](../evidence/b7-browser-postgresql-verified.json)
- All 16 backend reporting tests passed, including revoked-only customer
  inclusion and the exact latest twenty activity events while preserving the
  earliest relationship date. [Customer service results](../evidence/b7-customer-service-boundaries.json)
- The complete implemented selection then recorded 346 passes and six known
  failures across five fresh stacks in 395.6 seconds. No unexpected failures
  or cleanup failures were recorded. The tracked failures remain QA-001,
  QA-002 and the four BUG-013 role variations.
  [Full selection](../evidence/local-matrix-with-reporting.json)
- `npm run qa:check` validated all 493 IDs, with 64 mapped, 242 partial and
  187 pending. Next are Admin browser workflows and remaining Customer
  relationship and snapshot variations.

## Admin browser workflows and runner termination

- B7 automatic fake commerce passed all 35 checks in 50.9 seconds with the
  recorded frontend and backend revisions plus working-tree changes. The
  new browser cases cover both Admin homes, account and Product pagination,
  all four owner-assigned drafts, View and Edit, confirmed and guarded
  deletion, list recovery, role-edit pending and failure states, and the
  first-hundred Creator selector. The selector uses disposable seeded
  account fixtures. The role retry persists through the real API and audit,
  then restores the original User role. [Admin results](../evidence/b7-admin-browser-verified.json)
- Parent termination after backend readiness returned 130, completed cleanup
  in 790 ms, removed its temporary directory and started no subsequent pass.
  [Termination proof](../evidence/runner-parent-interruption.json)
- Frontend QA typechecking, docs worktree typechecking, a disposable docs
  production build, coverage validation and whitespace checks passed.
  The map contains 75 mapped, 234 partial and 184 pending IDs. Remaining
  Admin work includes the existing JWT permission policy, additional Product
  searches and statuses, visible deletion rejection and browser audit paging.
  Continue with those checks and the remaining Customer fixture variations.

## Remaining Admin assertions and Customer history

- The expanded Admin pass recorded 43 passes and reproduced the missing
  guarded-deletion feedback. Focused reruns passed all seven existing-token
  checks and reported one deletion control pass plus the exact QA-003 known
  failure. All six role transitions verify current profile data, retained
  JWT authorities, refresh revocation and new-login permissions. Storefront
  also checks the database role. The existing-token policy requires an
  acceptance decision, recorded for the consolidated deferral review.
  [Admin results](../evidence/b7-admin-remaining-verified.json)
  · [Deletion finding](../issues/QA-003.md)
- The API rejects guarded deletion and retains the Product and purchase
  access, while the browser raises an unhandled rejection without an alert.
  The intended feedback assertion remains active. Setup or different failures
  remain unexpected, and recovery reports an unexpected pass until the
  issue exception is removed.
- Reporting passed all 22 checks, including the revoked-only Customer
  relationship and purchase snapshots after a Product edit. Both fixtures
  were restored before teardown. [Customer results](../evidence/b7-customer-revoked-and-snapshot-verified.json)
- Startup time varied with host load. One expanded Admin pass took 213.7
  seconds, including 125.6 seconds of setup. The final reporting pass took
  74.3 seconds. Cleanup completed for each run. Frontend QA typechecking,
  coverage validation and whitespace checks passed. The coverage map now
  records 80 mapped, 229 partial and 184 pending IDs. Continue with Customer
  detail state combinations, activity limits, list refinements and Dashboard
  browser assertions.

## Customer history, reporting scope and Dashboard expansion

- The Customer history checkpoint passed 24 checks, including one Customer
  combining paid, refunded, failed, free and manual-access states, plus the
  latest-20 activity cap checked against PostgreSQL. The focused reporting
  service suite passed all 16 tests.
  [Browser evidence](../evidence/b7-customer-combined-history-verified.json)
  · [Service evidence](../evidence/b7-customer-service-boundaries.json)
- The automatic-commerce B7 pass recorded 46 passes and the exact QA-003
  known failure. Forged Creator selectors cannot broaden Sales or Customer
  scope; all Sales endpoints and the browser deny Guest, User and Admin.
  Analytics rejects unsupported periods at the real HTTP boundary.
  [Scope evidence](../evidence/b7-reporting-scope-verified.json)
- The first Dashboard expansion recorded 28 passes and one unexpected test
  failure: a new payment was assumed to enter an already populated latest-ten
  activity window. The follow-up isolates current payment-state assertions
  from that cutoff while retaining the populated ordering and limit checks.
  Greeting, actual metrics, loading, empty state and controlled-outage
  recovery passed. [Initial Dashboard evidence](../evidence/b7-dashboard-initial.json)
- The map records 90 mapped, 219 partial and 184 pending IDs. QA typechecking
  passes. A fresh B7 pending-commerce pass is checking the expanded Dashboard
  and Sales, Customers and Analytics empty/outage recovery cases. Next are
  Customer pagination/refinements and the full reporting transition journey.

## B7 local coverage checkpoint

- The two fresh B7 configurations recorded 49 passes plus QA-003 known failure
  in 58.9 seconds, then 37 passes and one initial ledger-recovery test failure
  in 92.5 seconds. The fresh focused rerun passed both Sales recovery checks
  in 25.7 seconds. Ledger failure hides its period control, so the test uses
  the catalog-supported reload path; summary failure recovers through period
  change. Initial failures remain in the evidence.
  [Checkpoint and rerun](../evidence/b7-complete-reporting-expansion.json)
- Eight real Customers exercise both pages, all five sorts with PostgreSQL
  activity verification, mixed-case searches and refinement page reset. The
  complete reporting journey checks all four actual browser/API reports before
  and after free enrollment, multi-item payment, failed-only buyer and refund.
  It verifies scoped access revocation and persisted grant counts.
- B7 has verified local coverage for 52 of 53 cases. ADMIN-005 retains the
  already-recorded authorization-policy decision for the consolidated review.
  Overall: 99 mapped, 210 partial, 184 pending; all 493 IDs remain assigned.
  Continue with the B4 Consultation browser matrix and availability boundaries.

## Consultation and Membership browser checkpoint

- B4 passed 123 of 125 checks in 205.9 seconds; the other two checks reproduced
  only the exact QA-004 signature for owner and Admin. Calendar and existing
  Membership API controls passed. No unexpected failures remain in this run.
  [Full B4 evidence](../evidence/b4-membership-and-consultation-verified.json)
- Consultation covers all 56 role/duration/method combinations, weekly edits,
  published range validation, atomic patch behavior and derived Calendar data.
  Focused nullable/legacy-zero default checks passed four variations; numeric
  boundaries and New York/Tokyo authoring plus normal Guest discovery passed
  four checks. Legacy-zero presentation and numeric-limit acceptance decisions
  remain recorded for consolidated review. [Boundary evidence](../evidence/b4-consultation-boundaries-verified.json)
  · [Focused evidence](../evidence/b4-membership-initial-verified.json)
- Draft and Hidden Memberships now have verified owner/Admin aggregate loading,
  native-save/deletion/feed recovery, and real selection-only Video/Resource
  metadata persistence. Strict base-field creation/PATCH validation passed both
  roles. The real editor/Uppy maximum-size checks passed four component tests
  using controlled File metadata, without claiming a 500 MB byte transfer.
- The map records 109 mapped, 209 partial and 175 pending IDs. Twelve new
  required-field/file correction checks passed; their coverage reconciliation
  and the four new staged Readiness browser checks are next. Continue with
  Membership picker, editing and remaining provider-boundary coverage.

## Membership contracts and local provider fixture

- All 44 new Membership API contract checks passed in the 77-check HTTP-only
  run. The expanded HTTP selection passed 91 checks with four test-baseline
  mismatches; correcting the create-versus-read comparison produced five
  passing parent-substitution checks. Resource selection passed 45 variations,
  and Post editing, native deletion and included-Product removal passed five
  checks each. [Verified contracts](../evidence/b4-membership-expanded-api-verified.json)
- Manual ordering passed four owner/Admin Draft/Hidden browser checks;
  newest-first and its manual transition passed five checks. Association times
  and saved positions survive reload. [Ordering results](../evidence/b4-membership-ordering-verified.json)
- The new test-only Calendar transport sent the actual Google and Microsoft
  WebClients to a disposable loopback token responder. All 131 selected B4
  HTTP checks passed in 36.0 seconds, including provider form encoding,
  encrypted persistence, optional expiry, rejection and signed-state controls.
  This is controlled provider integration, not live consent verification.
- Coverage remains 493 IDs: 127 mapped, 195 partial and 171 pending. Expanded
  B4 browser and Membership runtime runs are in progress, followed by current
  Settings/registration verification. Initial harness failures remain in their
  local reports and will be retained alongside successful reruns.

## Calendar and Membership runtime verification

- B4's expanded main run recorded 322 passes, two exact QA-004 known failures,
  and one invalid test-fixture failure in 792.4 seconds under concurrent host
  load. A fresh positive-price Consultation passed CAL-012 in 99.4 seconds.
  Google/Microsoft controlled callback, encryption, form and error matrices,
  Calendar UI and current owner/role boundaries are now linked separately
  from live consent. [Checkpoint and rerun](../evidence/b4-calendar-and-membership-checkpoint.json)
- All four owner/Admin Draft/Hidden Membership runtime checks passed in 136.8
  seconds. Supported paid Course checkout succeeds while Membership publication,
  checkout and propagated grants remain unavailable. Guest discovery currently
  includes nonpublic summaries; following the actual card denies full content.
  [Runtime results](../evidence/b4-membership-runtime-verified.json)
- The runner's intentional failure proof passed in 32.0 seconds. Sanitized
  JSONL exactly matches the final four-row report; the expected injected
  failure and teardown of all listeners, including Calendar transport, passed.
  [Runner proof](../evidence/runner-provider-journal-failure-proof.json)
- Complete repository suites passed: 937 Jest tests in 135 suites, frontend
  TypeScript, and 231 Maven tests on Java 17. These retain their component,
  unit and isolated Spring contexts; they do not establish deployed results.
  [Frontend results](../evidence/frontend-complete-937-verified.json)
  · [Backend results](../evidence/backend-complete-231-verified.json)
- The map has 134 mapped, 190 partial and 169 pending cases. All 493 IDs remain
  in scope. Current B1 registration/Settings verification and the new incomplete-
  profile onboarding journeys are running; subsequent route and security gaps
  remain independent work. No external deferral approval is requested yet.
