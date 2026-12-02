# Video Platform regression suite

Preserve all 493 IDs in the [original catalog](../test-cases-current-state-29-09-26.md).
The [coverage map](coverage.json) owns the assignments and links to checks. Use
the latest attempt per case and variation from the [historical run](../runs/2026-09-30-01/progress.md)
and reuse its fixture recipes and issue evidence. Validate expectations against
current code before linking a check.

## Execution

The frontend owns the Playwright browser runner. The backend owns JUnit, Spring
HTTP and persistence checks and test-only fixtures. Use actual browser, API,
and PostgreSQL for full-stack scenarios. Keep controlled fault and provider
responses labelled separately. Deployed checks require an explicit isolated
target and applicable authorization. Keep credential material and raw captures
outside shared reports and Git.

Use Node 22, Java 17, migrated disposable PostgreSQL 17 and run-scoped loopback
HTTPS. Start with one database-mutating worker. Verify backend-issued cookies
and the real CSRF filter. Use the existing per-repository CI plus a frontend
test-only job that records both application revisions.

## Pilot and shared fixtures

- **F0** seeds independent Guest contexts, two Users, two Creators and an
  Admin, then verifies Draft and ready Course state through the real app APIs.
- **P0** exercises a Guest protected-route redirect (NAV-002), valid and
  mismatched CSRF mutations (SEC-004), and normal Course creation and reload
  (PROD-008). Verify a deliberately failed assertion, keyed reporting, and
  teardown before advancing.
- **P1** finishes those three matrices and adds AUTH-006, PROD-021, ACCESS-004,
  ACCESS-002, CART-012, PAY-018, and DISC-009. Add captured verification mail,
  fake-commerce and multi-page catalog fixtures. Report BUG-013 as a known
  failure only if its exact pagination signature is reproduced. Keep other
  failures and unexpected passes visible. Run twice from fresh data, report
  setup effort, cold and warm timings, reused and new tests, expanded
  variations, and wall-clock runtime. Revise B1–B9 estimates.
- **F1** starts from F0. Create a Draft Download through the API and verify
  presign, PUT, confirm, and authorized GET with known bytes in disposable
  S3Mock storage. Verify one raw media upload and readback.
- **F2** starts from F0 independently of F1. Create a valid Consultation
  schedule and price plus Membership recurring metadata, native content,
  and an included Product. Verify readbacks and the publication rejection.

B2 starts its shared lifecycle and Course coverage from F0 and consumes F1 and
F2 as they verify. B3 owns F1 and B4 owns F2. Neither fixture depends on the
other fixture or on completion of any feature batch.

## Batches

| Batch | Catalog families | Cases | Initial new scenarios | Exit checks |
| --- | --- | ---: | ---: | --- |
| B1 | NAV, AUTH, SEC, PROF | 79 | 25–40 | Route, role, CSRF, refresh, profile and session isolation |
| B2 | PROD, PAPI, CONTENT, LEG, QUIZ | 100 | 40–60 | Lifecycle, ownership, saved editors, readiness and quiz evaluation |
| B3 | FILE, MEDIA | 28 | 15–25 | Upload and confirmation, MIME, size, order, bytes and cleanup |
| B4 | CONS, CAL, MEM | 43 | 18–30 | Availability, provider boundaries, Membership aggregate and runtime rejection |
| B5 | ACCESS, CART, PAY | 67 | 25–40 | Access, Cart, order transitions, idempotency and revocation |
| B6 | DISC, STORE, LAND | 58 | 22–35 | Search, visibility, presentation config and recovery |
| B7 | ADMIN, SALES, CUSTOM, ANALYTICS | 53 | 20–32 | Admin protections, audit, query isolation and financial reconciliation |
| B8 | MKT, LOCAL, UX | 44 | 18–28 | Layout, keyboard, focus, semantic and assistive checks |
| B9 | ENV, JOURNEY | 21 | 12–20 | Migrated constraints, environment boundaries and complete journeys |

### Estimates after P1

Each fresh production-mode pilot used 28–29 seconds for setup, 35–37 seconds
for the Playwright run, and about one second for teardown. The 40 browser
checks took 27–28 seconds of summed test time and the seven HTTP checks took
3.3–3.5 seconds. Setup used installed dependencies and a fresh database.
A later clean checkout installed frontend dependencies in 6.8 seconds and
Playwright plus Chromium in 11.1 seconds. The [first successful hosted pilot](https://github.com/app-video-platform/video-platform-ui/actions/runs/46855687987)
took 2 minutes 42 seconds including checkout and setup.

The following ranges estimate the runtime of one completed local batch with
installed dependencies and one worker. They allow for data setup, parameter
expansion, and slower media or browser journeys. B5 includes five separate
commerce configurations. These are planning estimates.

| Batch | Estimated local runtime |
| --- | ---: |
| B1 | 3–11 min |
| B2 | 5–9 min |
| B3 | 4–6 min |
| B4 | 5–17 min |
| B5 | 5–10 min |
| B6 | 3–8 min |
| B7 | 2–6 min |
| B8 | 6–10 min |
| B9 | 1–3 min |

B1 ran 247 checks across five fresh configurations, with 215 passes and
32 known failures in 390.5 seconds. The configurations exercise ordinary
and enabled role switching, a development build, a missing Google client
configuration and an enabled mock build. The public route matrix reproduces
QA-005 and QA-007 with real Product reads. The controlled Google callback
reproduces QA-013.
[Current B1 run](evidence/b1-isolated-matrix-nov28-verified.json)

B4 recorded 345 passes and two known failures in 703.5 seconds across its
disabled and fake-auto-success configurations, including the four native
Calendar popup tests and four Membership runtime controls.
[Current B4 run](evidence/b4-isolated-matrix-nov28-verified.json)

The current B5 five-mode checkpoint ran 204 checks in 408.4 seconds. It
recorded 196 passes and eight known failures. B2 recorded 293 passes and
three known failures in 426.4 seconds across the primary stack and the
separate Membership frontend configuration. B3 passed 134 checks in 247.2 seconds across
the standard storage stack and two fresh profiles with explicit media limits.
The full B6 rerun recorded 253 passes and 27 known failures in 462.2 seconds.
B7 recorded 87 passes and one known failure in 196.0 seconds. B8 recorded
213 passes and five known failures in 464.1 seconds. It includes native
zoom, keyboard forms, responsive workspaces, public media and status
matrices. B9 passed 25 checks in 77.9 seconds across separate local app and
docs-profile stacks. [Local matrix report](evidence/local-matrix-nov28.json)
[Current B5 run](evidence/b5-isolated-matrix-nov28-verified.json) ·
[Current B2 run](evidence/b2-isolated-matrix-nov28-verified.json) ·
[Current B3 run](evidence/b3-isolated-matrix-nov28-verified.json) ·
[B8 browser matrix](evidence/b8-isolated-matrix-nov28-verified.json) ·
[Current B9 run](evidence/b9-isolated-matrix-nov28-verified.json)

The expanded B6 regression run completed 207 checks in 298.9 seconds,
including 22.3 seconds of setup and 0.8 seconds of cleanup. It recorded
192 passes and 15 exact known failures. Later Landing checks ran separately.
[Expanded B6 results](evidence/b6-expanded-presentation-verified.json)

B7 now has 88 implemented checks across two fresh configurations, including
the exact QA-003 known failure. The latest two-pass checkpoint took 151.4
seconds: 58.9 seconds for 50 automatic-commerce checks and 92.5 seconds for
38 pending-commerce checks. It recorded 86 passes, one known failure and one
initial recovery-test failure. The focused recovery rerun passed both checks
in 25.7 seconds. All 52 feasible local B7 catalog cases now have verified
coverage; ADMIN-005 retains the existing-token authorization-policy decision
for consolidated review. Earlier startup times ranged from about 24 to 140
seconds as host load changed, so retain the 2–6 minute estimate. The last
complete selection took 6 minutes 36 seconds across five fresh stacks before
this B7 expansion. These measurements use installed dependencies.

After each verified checkpoint, update the map and [progress log](progress.md)
and proceed with the next independent work. Distinguish passes, reproduced
defects, unexpected failures and blockers by environment. After independent
work, bring remaining required deferrals together for approval with exact
assertions, prerequisites and local alternatives. Completion requires all
493 IDs reconciled, feasible automation run locally and in CI, and approval
for any required deferrals.

## Run the runner checkpoint

From the frontend checkout, use Node 22 and Java 17 on PATH. Run `npm ci` and
`npm run qa:install` once. Docker provides disposable PostgreSQL 17 by default.
For a native PostgreSQL 17 installation, set `QA_POSTGRES_BIN` to its binary
directory. The runner creates a private cluster for each run. Use
`QA_BACKEND_DIR` if the backend is outside the default sibling path.

```sh
npm run qa:local -- --checkpoint runner
npm run qa:local -- --checkpoint runner --prove-failure
npm run qa:local -- --fixture F0
npm run qa:local -- --fixture F1
npm run qa:local -- --fixture F2
npm run qa:local -- --batch pilot
npm run qa:local -- --batch B3
npm run qa:local -- --case MEDIA-015
npm run qa:local -- --batch B4 --http-only
npm run qa:local -- --batch B5 --commerce fake-pending
npm run qa:local -- --batch B7 --commerce fake-pending
npm run qa:local -- --batch all
npm run qa:typecheck
```

Append `--manual` to an interactive fixture command to leave the verified
stack available for the local manual procedures. The runner prints its
loopback origin and the path to a temporary sign-in file. Press Enter to
tear down the stack and remove the file. [Manual setup](manual.md)

If Docker is unavailable, use a native PostgreSQL 17 installation and run
`npm run qa:storage` once. It downloads the pinned S3Mock 5.2.3 executable
from Maven Central into the ignored frontend `.qa-cache/` directory and
verifies its SHA-256. The runner detects that cache and verifies the same
hash before startup. `QA_S3MOCK_JAR` can instead point to that exact artifact.
The dependency cache survives runs; unpacked runtime files and storage data
are run-scoped and removed at teardown. The standalone process binds to
loopback. B4 consumes F1 for the Published Download picker fixture and does
not depend on completion of the B3 feature suite.

B3 includes two fresh MEDIA-015 stacks with explicit limits below and above
the browser defaults. Run a single stack with `--case MEDIA-015 --media-limits
below-default` or `--case MEDIA-015 --media-limits above-default`. The focused
command without a mode runs both. The separate deployed procedure verifies
effective proxy limits and Spaces behavior.

Calendar provider checks use a separate `provider-fixture` Playwright project
and the `local-controlled-provider-integration` report environment. The backend
test launcher rewrites only Google/Microsoft token exchanges to a run-scoped
loopback HTTP responder. Real provider clients still serialize the forms,
parse responses and pass tokens through application encryption and PostgreSQL
persistence. The actual cookie/role/CSRF filters remain enabled. Synthetic
client secrets, state and encryption keys, authorization codes, and raw
provider captures exist only in the private temporary directory or child
process environment and are removed during cleanup. The launcher requires a
loopback transport origin and never exchanges a real provider code. This
proves local contract handling; authorized live consent and provider-issued
codes remain separate checks.

The runner prints the directory holding sanitized JSON and JUnit reports.
A sanitized `results.jsonl` journal is appended after each completed check;
interrupted runs preserve completed rows without marking unfinished checks as
passes. The runner failure proof also verifies journal/final-report parity.
The parent runner forwards interrupts to its active pass and waits for
cleanup before exiting. A verified termination after backend readiness
removed the disposable stack and prevented the next pass from starting.
The recorded parent interruption is separate from catalog outcomes.
See [the process-control report](evidence/runner-parent-interruption.json).
Use `--case CASE-ID` to rerun a single implemented catalog case. The
`all` selection also runs the disabled and pending commerce passes against
separate fresh databases. A fourth pass runs checkout with the fake provider
while the simulator is disabled and the Spring profile is outside `dev` and
`test`. B5 results include their exact commerce mode in the rerun command.
An additional B5 configuration enables commerce with the provider set to
`none`. Run `npm run qa:local -- --case PAY-025 --http-only` to verify the
unavailable-provider response. For `PAY-002`, the default focused run checks
pending carts with one and twenty items. Append `--commerce fake-auto-success`
to run the paid-session variant.

The Product deletion guard case `PAPI-016` uses the B5 fake-pending pass so it
can exercise both unexpired checkout and completed purchase in one stack.
Run `npm run qa:local -- --case PAPI-016 --http-only` to verify it independently.

B1 runs ordinary identity checks with development role switching disabled,
then a separate fresh stack with it enabled. Use
`npm run qa:local -- --batch B1 --role-switch enabled` for only that boundary,
or `--case SEC-010` / `--case SEC-012` for focused enabled-mode checks. The
full matrix also includes this extra identity configuration and a focused
development-build run of NAV-012. To run that check alone, use
`QA_WEBPACK_MODE=development npm run qa:local -- --case NAV-012`. Reports
record `roleSwitch` and build mode. Rerun commands preserve the selected mode.

The default B1 and full runs also compare both frontend mock-flag builds on
fresh loopback stacks. Run `npm run qa:local -- --case SEC-015` for mocks off
and append `--ui-mocks` for mocks on. Both builds exercise real local reporting
and Product reads. The Jest test in
`src/core/api/services/uploads/upload-lifecycle.test.ts` isolates the mock
upload shortcut using controlled transport. These settings apply to the
disposable local launcher with synthetic accounts.

The default B2 and full runs also verify the Membership inspection label
across both builds. Use `npm run qa:local -- --case PROD-032` for mocks off
and append `--ui-mocks` for mocks on. The browser test removes recurring
metadata from one controlled summary and keeps the actual saved yearly
Membership as its comparison.

B4 runs its authoring checks with commerce disabled, then its Membership
runtime checks with automatic fake payment success. A separate paid Course
control proves a global commerce gate cannot explain Membership rejection.
The default full selection uses the same two isolated B4 configurations.
HTTP-only B4 excludes that browser runtime pass.

B7 runs its existing checks with automatic fake payment success and its
reporting history checks with pending fake payments. The `all` command
includes both passes. Reporting history uses separate synthetic Creators for
each worker. It creates purchases and payment transitions through the API,
then adjusts historical event dates in the disposable database. The same
fixture records a manual grant and completed onboarding as prior states.
The reporting pass holds the expiration scan so overdue pending orders can be
observed before expiration. PAY-022 verifies the active scan separately.
The reusable builders live in the frontend `e2e/reporting-fixtures.ts` and
`e2e/postgres.ts`.
For API-focused work, add `--http-only` to a case, batch or fixture command.
It selects only tests tagged as real HTTP integration and starts no Webpack
or browser UI. Reports explicitly record `frontendStarted: false` and retain
the same PostgreSQL, HTTPS proxy, issued cookies, CSRF filters and cleanup.
The full commands still run browser and HTTP coverage together. The HTTP-only
runner/identity checkpoint passed in 8.9 seconds and the expanded 77-check B4
API pass in 22.9 seconds. Use the full runner checkpoint for its deliberate
failure-reporting proof. The B7 pending browser-history pass is omitted from
HTTP-only multi-pass selections because it contains no standalone HTTP tests.

Use `seedReportingHistory` for period, pagination and chart checks, and
`seedCustomerHistory` for a Customer with paid, refunded and failed orders
plus purchased, free and manual access. `reportingCreator` supplies a fresh
verified Creator with the prior onboarding state needed for browser checks.
The revoked-only Customer fixture restores its grant state after verification,
and the purchase snapshot check restores the current Product metadata.

From the docs checkout, `npm run qa:check` validates the catalog IDs, batch
assignments, referenced test files, and recorded browser, Jest, Maven and
manual evidence references. It reports pending and partial rows alongside
fully mapped rows. After installing the frontend regression dependencies, run
`npm run qa:check -- --discover` to confirm that every mapped Playwright name
is still discoverable across the current production, development and mock
builds. Discovery uses no app or database process.

Run `npm run qa:check -- --historical` to reconcile the 48 incomplete IDs,
33 assessed IDs awaiting clarification, and the retained PROD-033 audit
against the current map. It reads the highest recorded attempt for each
historical case and variation, then reports the historical and present
dispositions separately. A mapped entry can link a passing check or a
reproduced product failure.

Run `npm run qa:check -- --open` to print each remaining case with its
verified pass and known-failure counts, unresolved assertions, prerequisites
and manual procedure links. The validator requires a reproduction file for
each known failure and keeps rows with open requirements in the partial
disposition. The report records open work for review.

The **QA regression** CI workflow accepts the backend commit SHA containing
the launcher. Set `QA_BACKEND_SHA` for pull request pilot runs and add
`QA_BACKEND_READ_TOKEN` if the GitHub token cannot read the backend checkout.
A manual run accepts full frontend and backend SHAs and either the pilot or
all selection. The full workflow uses ten independent matrix jobs for the
pilot and B1–B9. Pilot-only execution remains the PR default. Each job has
a 45-minute ceiling and a unique sanitized artifact, including its per-test
JSONL journal. The default local `--batch all` command runs the same batch
commands sequentially with a fresh stack for each configuration and returns
a failure if any batch fails. The hosted pilot uses Ubuntu 24.04 with the
locked Playwright version. Full hosted matrix timing remains unmeasured.
B5 runs five commerce configurations by default. An explicit `--commerce`
selects one.

## Run native Chromium zoom checks

B8 uses a disposable bundled Chromium profile with a minimal local extension
for native page zoom. The runner checks Chromium reports a zoom factor of 2,
the CSS viewport halves from 1440 to 720 pixels, the device-pixel ratio doubles,
and the pinch scale stays at 1. App traffic remains on the loopback HTTPS
origin. Browser profiles and the generated extension are removed during
teardown.

Run individual cases with `npm run qa:local -- --case UX-010`,
`UX-012`, `UX-015`, or `UX-018`. Their existing viewport and native
zoom checks run separately. Native screen-reader speech and qualitative
readability remain in the manual procedures.
[Playwright Chromium extension support](https://playwright.dev/docs/chrome-extensions) ·
[Chromium tab zoom API](https://developer.chrome.com/docs/extensions/reference/api/tabs/#method-setZoom)

## Run deployed hosting probes

Use only an authorized isolated target. The deployed command performs anonymous
HTTPS GET requests, refuses unlisted origins, and does not follow redirects.
Its report uses the operator-supplied frontend and backend commit SHAs.

Set `QA_DEPLOY_ALLOWLIST` to the comma-separated approved HTTPS origins,
`QA_DEPLOY_FRONTEND_ORIGIN` to the frontend origin, and
`QA_DEPLOY_FRONTEND_SHA` and `QA_DEPLOY_BACKEND_SHA` to the full deployed SHAs.
For ENV-001, also set `QA_DEPLOY_API_ORIGIN` to the approved API origin and
`QA_DEPLOY_API_BASE_PATH` to its path prefix if present. For ENV-002, set
`QA_DEPLOY_DOCS_PATH` to a provisioned path under `/docs/` and
`QA_DEPLOY_DOCS_MARKER` to unique public content on that page.

```sh
npm run qa:deployed -- --case ENV-001
npm run qa:deployed -- --case ENV-002
```

ENV-001 probes the deep-link document fallback and configured API diagnostic
endpoint. Browser reload with role sessions and legacy-host redirects remain
separate variations. ENV-002 distinguishes the provisioned documentation
response from the app fallback.

The local B9 command runs the ordinary disposable stack and a separate
docs-profile HTTP stack. Use `npm run qa:local -- --case ENV-004 --http-only`
for the docs-profile probe alone. It uses the actual Spring security chains
with a generated Basic identity. The password is created per run, is kept
in the private fixture configuration and is removed on teardown. The
[deployed procedure](manual.md#env-004-deployed-basic-authentication) uses
the authorized target's provisioned documentation identity.
