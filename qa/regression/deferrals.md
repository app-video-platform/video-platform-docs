# Regression deferral review

The coverage map accounts for all 493 catalog IDs. It records 399 fully mapped cases and 94 with an open assertion. No deferral has been approved.

Each item records what would resolve the open assertion. Provide the missing prerequisite, decide the intended behavior, or approve a deferral. The coverage map preserves the local evidence.

[Coverage map](coverage.json) · [Local and CI commands](plan.md) · [Manual procedures](manual.md) · [Verification checkpoint](progress.md)

The [hosted pull request pilot](https://github.com/app-video-platform/video-platform-ui/actions/runs/46855687987) passed against the pinned backend revision. The full hosted matrix remains to be verified once the workflow is on the frontend default branch.

## Open assertions by prerequisite

| Review group | Cases |
| --- | ---: |
| Provider identities and sandboxes | 17 |
| Deployed storage, CDN and commerce journeys | 27 |
| Deployment and browser origin policies | 11 |
| Native accessibility and visual review | 8 |
| Product decisions and unsupported fixture states | 31 |

## Provider identities and sandboxes

### AUTH-001

Local verification recorded 1 pass.
[Local evidence 1](evidence/b1-isolated-matrix-nov28-verified.json)

- `actual-registration-mail-delivery`. Observe a usable verification message arrive at the intended inbox. Prerequisite. Provision an isolated registration deployment with the configured test sender and an authorized inbox for fresh synthetic addresses.

### AUTH-006

Local verification recorded 1 pass and 1 confirmed failure.
Issue references [QA-001](issues/QA-001.md).
[Local evidence 1](evidence/b1-isolated-matrix-nov28-verified.json)

- `actual-mail-delivery`. Verify delivery of a real message and use its link in the approved target. Prerequisite. Approved isolated sender and receiving mailbox with access to the delivered verification message.

### AUTH-018

Local verification recorded 2 passes.
[Local evidence 1](evidence/b1-google-identity-verifier-boundary-nov28-verified.json)

- `google-live-first-consent`. Complete first Google consent and verify persisted identity and browser session. Prerequisite. Provide a configured isolated Google Sign-In client and an authorized disposable Google identity for the target frontend and backend SHAs.

### AUTH-019

Local verification recorded 2 passes.
[Local evidence 1](evidence/b1-google-identity-verifier-boundary-nov28-verified.json)

- `google-provider-issued-negative-tokens`. Submit the provider-issued expired and wrong-audience tokens to the configured verifier. Prerequisite. Provide synthetic provider-issued tokens for both negative classes and an authorized isolated Google client.

### AUTH-020

Local verification recorded 2 passes.
[Local evidence 1](evidence/b1-google-identity-verifier-boundary-nov28-verified.json)

- `google-live-existing-identity`. Repeat Google sign-in and compare the persisted identity and role. Prerequisite. Provide a configured isolated Google Sign-In client and an authorized disposable Google identity for the target frontend and backend SHAs.

### AUTH-021

Local verification recorded 1 pass and 1 confirmed failure.
Issue references [QA-013](issues/QA-013.md).
[Local evidence 1](evidence/frontend-complete-993-verified.json) · [Local evidence 2](evidence/b1-isolated-matrix-nov28-verified.json)

- `google-live-browser-callback`. Observe navigation and onboarding for an actual Google callback. Prerequisite. Provide a configured isolated Google Sign-In client and an authorized disposable Google identity for the target frontend and backend SHAs.

### AUTH-022

Local verification recorded 7 passes.
[Local evidence 1](evidence/frontend-complete-993-verified.json) · [Local evidence 2](evidence/b1-isolated-matrix-nov28-verified.json)

- `deployed-google-script-and-missing-config`. Verify actual Google SDK availability, delayed script handling and the missing-client build on an approved isolated deployment. [AUTH-022 deployed script loading and missing client configuration](manual.md#auth-022-deployed-script-loading-and-missing-client-configuration)
- `deployed-google-script-prerequisite`. Verify SDK behavior with the authorized configured and missing-client deployed builds. Prerequisite. Two approved isolated frontend builds with known SHA and Google client configuration states. an authorized test Google identity for successful completion.

### AUTH-027

Local verification recorded 1 pass.
[Local evidence 1](evidence/b1-isolated-matrix-nov28-verified.json)

- `google-live-disabled-local-identity`. Use a valid provider token matching the isolated disabled local account. Prerequisite. Provide a configured isolated Google Sign-In client and an authorized disposable Google identity for the target frontend and backend SHAs. Seed a disabled local identity with the matching synthetic address.
- Choose the intended enabled-account policy for a provider-verified identity matching a disabled local account. Verify it with an authorized isolated Google identity. The automated password-path control already verifies rejection.

### CAL-002

Local verification recorded 2 passes.
[Local evidence 1](evidence/b4-isolated-matrix-nov28-verified.json)

- `google-calendar-live-consent-and-list`. Complete real consent and callback and inspect the resulting connection list. Prerequisite. Provide an isolated HTTPS deployment with state signing, token encryption, registered callback, and authorized disposable provider identity.

### CAL-003

Local verification recorded 4 passes.
[Local evidence 1](evidence/focused-backend-reuse.json) · [Local evidence 2](evidence/b4-isolated-matrix-nov28-verified.json)

- `microsoft-calendar-live-exchange`. Complete Microsoft consent, callback token exchange and connection list against the provider. Prerequisite. Provide an isolated HTTPS deployment with state signing, token encryption, registered callback, and authorized disposable provider identity.

### CAL-004

Local verification recorded 10 passes.
[Local evidence 1](evidence/b4-isolated-matrix-nov28-verified.json)

- `deployed-provider-popup-and-consent`. Verify real provider authorization through the isolated deployment and reconcile the callback and connected Calendar. [CAL-004 deployed provider popup and consent](manual.md#cal-004-deployed-provider-popup-and-consent)
- `deployed-provider-popup-and-consent-prerequisite`. Verify the actual provider authorization and callback after opening the popup. Prerequisite. Authorized isolated HTTPS deployment, configured Google and Microsoft Calendar OAuth registrations with matching callbacks and disposable authorized identities for Creator and Admin.
- Complete real provider authorization and callback on the isolated deployment. Native Chromium popup permission, denial and retry are verified locally for both providers and management roles.

### CAL-006

Local verification recorded 5 passes.
[Local evidence 1](evidence/b4-isolated-matrix-nov28-verified.json)

- `live-expired-session-callback-and-retry`. Complete an OAuth round trip after session loss and then retry with a fresh signed-in flow. Prerequisite. Provide an isolated HTTPS deployment with state signing, token encryption, registered callback, and authorized disposable provider identity.

### CAL-007

Local verification recorded 40 passes.
[Local evidence 1](evidence/focused-backend-reuse.json) · [Local evidence 2](evidence/b4-isolated-matrix-nov28-verified.json)

- `live-provider-denial-callback`. Return from provider consent denial and verify that no connection is created. Prerequisite. Provide an isolated HTTPS deployment with state signing, token encryption, registered callback, and authorized disposable provider identity.

### CAL-011

Local verification recorded 5 passes.
[Local evidence 1](evidence/focused-backend-reuse.json) · [Local evidence 2](evidence/b4-isolated-matrix-nov28-verified.json)

- `live-null-expiry-token-exchange`. Verify list and callback against a provider sandbox response that omits expiry. Prerequisite. Provide an isolated HTTPS deployment with state signing, token encryption, registered callback, and authorized disposable provider identity. The provider sandbox must supply a successful response without an expiry field.

### PAY-025

Local verification recorded 1 pass.
[Local evidence 1](evidence/b5-isolated-matrix-nov28-verified.json)

- `real-provider-workflow`. Verify a supported real gateway session and its verified payment and return flow. Prerequisite. A supported real-payment adapter and an authorized isolated provider sandbox with supported event fixtures.

### LOCAL-009

Local verification recorded 4 passes.
[Local evidence 1](evidence/b8-isolated-matrix-nov28-verified.json) · [Local evidence 2](evidence/b2-isolated-matrix-nov28-verified.json)

- `companion-provider-import`. Exercise configured provider importers with disposable remote files and verify the local handoff. Prerequisite. Isolated frontend build pointing to an authorized Uppy Companion, authorized disposable Drive, Dropbox, OneDrive and Unsplash identities where required, and a synthetic file URL and remote file in each selected importer.
- `authorized-companion-import`. Select disposable remote inputs and verify the Product handoff in the authorized Companion environment. [LOCAL-009 authorized Companion import](manual.md#local-009-authorized-companion-import)
- Complete remote selection and verify Product-specific handoff in the authorized Companion environment. Local tests verify importer panels and separate Course metadata-only and Download byte-delivery paths.

### ENV-005

Local verification recorded 11 passes.
[Local evidence 1](evidence/b1-isolated-matrix-nov28-verified.json) · [Local evidence 2](evidence/b9-registration-mail-provider-boundary-nov27-verified.json)

- `actual-sendgrid-mailbox-receipt`. Verify a message arrives and can be used for a real isolated registration. Prerequisite. Provision an isolated registration deployment with the configured test sender and an authorized inbox for fresh synthetic addresses.
- `deployed-registration-mail-delivery`. Check actual mailbox receipt and verified sign-in with a fresh synthetic address. [ENV-005 deployed registration mail delivery](manual.md#env-005-deployed-registration-mail-delivery)

## Deployed storage, CDN and commerce journeys

### PAPI-005

Local verification recorded 5 passes.
[Local evidence 1](evidence/b2-isolated-matrix-nov28-verified.json) · [Local evidence 2](evidence/b3-isolated-matrix-nov28-verified.json)

- `deployed-upload-or-storage-contract`. Verify storage bytes and cleanup order when deletion is denied to a different Creator. Prerequisite. Authorized isolated deployment, Spaces bucket with a synthetic stored file, and separate Creator sessions.
- Local S3Mock byte preservation is verified on foreign deletion for each Product type. Repeat with actual Spaces data and verify deployed cleanup ordering with separate authorized Creator and Admin sessions.

### FILE-001

Local verification recorded 3 passes.
[Local evidence 1](evidence/shared-fixtures.json) · [Local evidence 2](evidence/b3-isolated-matrix-nov28-verified.json)

- `deployed-upload-or-storage-contract`. Repeat the native file selection, real presigned PUT, confirmation and reload through production-shaped transport. Prerequisite. Authorized isolated deployment and Spaces bucket with synthetic owner and Admin fixtures and permitted browser CORS.
- Repeat the native file selection, real presigned PUT, confirmation and reload through production-shaped transport. Authorized isolated deployment and Spaces bucket with synthetic owner and Admin fixtures and permitted browser CORS.

### FILE-002

Local verification recorded 3 passes.
[Local evidence 1](evidence/frontend-complete-993-verified.json) · [Local evidence 2](evidence/b3-isolated-matrix-nov28-verified.json)

- `deployed-provider-transport`. Verify the required deployed proxy or provider behavior with the same synthetic fixture. Prerequisite. An isolated Spaces bucket with permitted upload CORS and disposable Creator/Admin Products.
- Repeat the deployed transport assertion when the isolated target is available.

### FILE-003

Local verification recorded 11 passes.
[Local evidence 1](evidence/frontend-complete-993-verified.json) · [Local evidence 2](evidence/b3-isolated-matrix-nov28-verified.json)

- `deployed-provider-transport`. Verify the required deployed proxy or provider behavior with the same synthetic fixture. Prerequisite. An isolated deployment and Spaces bucket with controls to inject presign, PUT and confirmation failures separately.
- Repeat the deployed transport assertion when the isolated target is available.

### FILE-006

Local verification recorded 2 passes.
[Local evidence 1](evidence/focused-backend-reuse.json) · [Local evidence 2](evidence/b3-isolated-matrix-nov28-verified.json)

- `deployed-upload-or-storage-contract`. Verify the same HEAD-backed size, MIME and object existence behavior against the provider. Prerequisite. Authorized isolated deployment and Spaces bucket with valid synthetic upload receipts and controls for rejected object metadata.
- Verify the same HEAD-backed size, MIME and object existence behavior against the provider. Authorized isolated deployment and Spaces bucket with valid synthetic upload receipts and controls for rejected object metadata.

### FILE-008

Local verification recorded 2 passes.
[Local evidence 1](evidence/b3-isolated-matrix-nov28-verified.json)

- `deployed-legacy-upload-prefixes`. Verify legacy storage prefixes, real PUT and authorized bytes on the deployed storage origin. [FILE-008 deployed legacy upload and folder prefixes](manual.md#file-008-deployed-legacy-upload-and-folder-prefixes)
- `deployed-legacy-upload-prefixes-prerequisite`. Verify legacy storage prefixes, real PUT and authorized bytes on the deployed storage origin. Prerequisite. Authorized app deployment with known revisions, disposable Spaces bucket and allowed CORS for the synthetic upload origin.

### FILE-011

Local verification recorded 2 passes.
[Local evidence 1](evidence/b3-isolated-matrix-nov28-verified.json)

- `deployed-file-association-retention`. Verify rejected relationship deletes leave the actual provider bytes intact. [FILE-011 deployed delete association and byte retention](manual.md#file-011-deployed-delete-association-and-byte-retention)
- `deployed-file-association-retention-prerequisite`. Verify rejected relationship deletes leave the actual provider bytes intact. Prerequisite. Authorized isolated deployment with two disposable Download records in the actual Spaces bucket and synthetic Creator and Admin roles.

### FILE-012

Local verification recorded 2 passes.
[Local evidence 1](evidence/b3-isolated-matrix-nov28-verified.json)

- `spaces-presigned-put-expiry`. Verify a signed PUT succeeds before its window closes and is rejected by Spaces after expiry. Prerequisite. Provide an isolated DigitalOcean Spaces bucket, the target’s known app revisions, and authorization to write and remove synthetic objects.
- `deployed-upload-window-procedure`. Verify a real provider PUT before and after the signed upload window, then recover through a fresh receipt and object. [FILE-012 deployed upload window and recovery](manual.md#file-012-deployed-upload-window-and-recovery)
- Provider-side signed request expiry needs an authorized isolated Spaces bucket and permitted CORS on a known deployment. The application receipt guard is verified locally.

### MEDIA-001

Local verification recorded 9 passes.
[Local evidence 1](evidence/shared-fixtures.json) · [Local evidence 2](evidence/b3-isolated-matrix-nov28-verified.json)

- `deployed-thumbnail-replacement`. Verify provider and deployed proxy or CDN behavior when replacing the thumbnail. Prerequisite. An authorized isolated target with disposable stored images and known cache policy.
- Verify provider and deployed proxy or CDN behavior when replacing the thumbnail. An authorized isolated target with disposable stored images and known cache policy.
- Published Membership public view requires a supported publication fixture. Its Draft workspace and Overview are verified locally.

### MEDIA-002

Local verification recorded 10 passes.
[Local evidence 1](evidence/b3-isolated-matrix-nov28-verified.json)

- `deployed-media-forwarding-or-cleanup`. Verify real provider object deletion, public forwarding and cached thumbnail invalidation where configured. Prerequisite. An authorized isolated deployment with matching revisions, synthetic Product media, storage access and known cache policy.
- Verify real provider object deletion, public forwarding and cached thumbnail invalidation where configured. An authorized isolated deployment with matching revisions, synthetic Product media, storage access and known cache policy.

### MEDIA-003

Local verification recorded 9 passes.
[Local evidence 1](evidence/b3-isolated-matrix-nov28-verified.json)

- `deployed-media-forwarding-or-cleanup`. Verify browser media bytes and Content-Type are preserved through the deployed proxy. Prerequisite. An authorized isolated deployment using known proxy body and header forwarding settings and disposable media storage.
- Verify browser media bytes and Content-Type are preserved through the deployed proxy. An authorized isolated deployment using known proxy body and header forwarding settings and disposable media storage.

### MEDIA-004

Local verification recorded 9 passes.
[Local evidence 1](evidence/b3-isolated-matrix-nov28-verified.json)

- `deployed-media-forwarding-or-cleanup`. Verify storage and CDN reachability of appended media after reorder. Prerequisite. An authorized isolated deployment with disposable Spaces media and a known CDN or proxy route.
- Verify storage and CDN reachability of appended media after reorder. An authorized isolated deployment with disposable Spaces media and a known CDN or proxy route.

### MEDIA-005

Local verification recorded 9 passes.
[Local evidence 1](evidence/focused-backend-reuse.json) · [Local evidence 2](evidence/b3-isolated-matrix-nov28-verified.json)

- `deployed-gallery-capacity`. Verify gallery capacity, readback and recovery with the isolated deployed Spaces bucket. [MEDIA-005 deployed gallery capacity](manual.md#media-005-deployed-gallery-capacity)
- `isolated-spaces-capacity-prerequisite`. Complete deployed gallery capacity and origin readback. Prerequisite. Authorized isolated deployment at recorded frontend/backend revisions with a disposable Spaces bucket and permission to create and delete synthetic objects.

### MEDIA-007

Local verification recorded 9 passes.
[Local evidence 1](evidence/b3-isolated-matrix-nov28-verified.json)

- `deployed-media-forwarding-or-cleanup`. Verify provider cleanup for the removed image without changing retained images. Prerequisite. An authorized isolated deployment and Spaces bucket with stored synthetic gallery images.
- Verify provider cleanup for the removed image without changing retained images. An authorized isolated deployment and Spaces bucket with stored synthetic gallery images.

### MEDIA-008

Local verification recorded 9 passes.
[Local evidence 1](evidence/b3-isolated-matrix-nov28-verified.json)

- `deployed-promo-delivery-and-cleanup`. Verify provider range playback and cleanup for replaced and deleted promo assets. Prerequisite. An authorized isolated target with disposable media, known proxy or CDN configuration and isolated Spaces storage.
- Verify provider range playback and cleanup for replaced and deleted promo assets. An authorized isolated target with disposable media, known proxy or CDN configuration and isolated Spaces storage.

### MEDIA-009

Local verification recorded 11 passes.
[Local evidence 1](evidence/focused-backend-reuse.json) · [Local evidence 2](evidence/b3-isolated-matrix-nov28-verified.json)

- `deployed-provider-transport`. Verify the required deployed proxy or provider behavior with the same synthetic fixture. Prerequisite. Matching frontend/backend SHAs and an isolated deployed proxy and Spaces target with known image limits.
- Repeat the deployed transport assertion when the isolated target is available.

### MEDIA-010

Local verification recorded 8 passes.
[Local evidence 1](evidence/frontend-complete-993-verified.json) · [Local evidence 2](evidence/b3-promo-service-boundaries-verified.json)

- `deployed-provider-transport`. Verify the required deployed proxy or provider behavior with the same synthetic fixture. Prerequisite. Matching frontend/backend SHAs and an isolated deployed proxy and Spaces target with known promo limits.
- Repeat the deployed transport assertion when the isolated target is available.

### MEDIA-012

Local verification recorded 9 passes.
[Local evidence 1](evidence/focused-backend-reuse.json) · [Local evidence 2](evidence/b3-isolated-matrix-nov28-verified.json)

- `deployed-storage-rejections`. Verify deployed application recovery with independent scoped PUT and DELETE rejection and check the Spaces origin bytes. [MEDIA-012 deployed storage rejection and recovery](manual.md#media-012-deployed-storage-rejection-and-recovery)
- `isolated-spaces-storage-failure-prerequisite`. Complete deployed PUT/DELETE failure and recovery. Prerequisite. Authorized isolated deployment at recorded revisions with a disposable Spaces bucket and independently controllable PUT/DELETE rejection for a synthetic Product prefix.

### MEDIA-013

Local verification recorded 5 passes.
[Local evidence 1](evidence/focused-backend-reuse.json) · [Local evidence 2](evidence/b3-isolated-matrix-nov28-verified.json)

- `deployed-media-deletion-order`. Verify foreign Product deletion cannot remove presentation bytes from the deployed origin. [MEDIA-013 deployed Product deletion and media retention](manual.md#media-013-deployed-product-deletion-and-media-retention)
- `deployed-media-deletion-order-prerequisite`. Verify foreign Product deletion cannot remove presentation bytes from the deployed origin. Prerequisite. Authorized app deployment with known revisions, disposable Spaces bucket, and permission to create and remove fixture thumbnails, gallery images and promo videos.

### MEDIA-015

Local verification recorded 16 passes.
[Local evidence 1](evidence/b3-isolated-matrix-nov28-verified.json)

- `deployed-proxy-and-configured-limit-matrix`. Compare accepted browser selections and equivalent API uploads at the configured deployment limits. Prerequisite. Provide an isolated DigitalOcean Spaces bucket, the target’s known app revisions, and authorization to write and remove synthetic objects. Provide explicit media and gallery limit overrides plus known reverse proxy size limits.
- `deployed-configured-limit-origin-and-proxy-procedure`. Compare the actual proxy, browser, API and provider limits under both isolated configurations. [MEDIA-015 deployed browser and API media limits](manual.md#media-015-deployed-browser-and-api-media-limits)
- The local matrix verified below-default and above-default application limits with S3Mock. An authorized pair of deployments with known proxy ceilings and disposable Spaces storage is needed for the original deployed comparisons.

### MEDIA-016

Local verification recorded 3 passes.
[Local evidence 1](evidence/b3-isolated-matrix-nov28-verified.json)

- `deployed-provider-transport`. Verify the required deployed proxy or provider behavior with the same synthetic fixture. Prerequisite. Matching frontend/backend SHAs and an isolated deployed proxy and Spaces target with known media limits.
- Repeat the deployed transport assertion when the isolated target is available.

### ACCESS-013

Local verification recorded 3 passes.
[Local evidence 1](evidence/b5-isolated-matrix-nov28-verified.json)

- `spaces-delivery-and-signature-contract`. Verify the issued authorization works for a disposable object through the deployed browser and provider. Prerequisite. Provide an isolated DigitalOcean Spaces bucket, the target’s known app revisions, and authorization to write and remove synthetic objects.
- `deployed-procedure`. Exercise the documented provider and browser matrix on an authorized isolated target. [ACCESS-013 signed URL and stored bytes](manual.md#access-013-signed-url-and-stored-bytes)

### ACCESS-014

Local verification recorded 1 pass.
[Local evidence 1](evidence/b5-isolated-matrix-nov28-verified.json)

- `spaces-expired-download-and-new-url`. Verify provider expiry rejection followed by a newly authorized download. Prerequisite. Provide an isolated DigitalOcean Spaces bucket, the target’s known app revisions, and authorization to write and remove synthetic objects.
- `deployed-procedure`. Exercise the documented provider and browser matrix on an authorized isolated target. [ACCESS-014 expired authorization and fresh download](manual.md#access-014-expired-authorization-and-fresh-download)

### ACCESS-015

Local verification recorded 2 passes.
[Local evidence 1](evidence/b5-isolated-matrix-nov28-verified.json)

- `deployed-missing-object-and-browser-recovery`. Remove and restore a disposable stored object and verify browser feedback and retry. Prerequisite. Provide an isolated DigitalOcean Spaces bucket, the target’s known app revisions, and authorization to write and remove synthetic objects.
- `deployed-procedure`. Exercise the documented provider and browser matrix on an authorized isolated target. [ACCESS-015 lookup rejection and missing-object recovery](manual.md#access-015-lookup-rejection-and-missing-object-recovery)

### ENV-006

Local verification recorded 2 passes.
[Local evidence 1](evidence/b5-isolated-matrix-nov28-verified.json) · [Local evidence 2](evidence/b3-isolated-matrix-nov28-verified.json)

- `deployed-cdn-and-object-acl`. Verify public media and compare signed and unsigned requests to the same protected disposable object. Prerequisite. Provide an isolated DigitalOcean Spaces bucket, the target’s known app revisions, and authorization to write and remove synthetic objects. Provide its configured CDN target.
- `deployed-public-and-protected-storage`. Verify actual public CDN bytes and provider authorization on the protected origin object. [ENV-006 deployed CDN and protected object boundary](manual.md#env-006-deployed-cdn-and-protected-object-boundary)

### JOURNEY-002

Local verification recorded 1 pass.
[Local evidence 1](evidence/b9-isolated-matrix-nov28-verified.json)

- `deployed-download-refund-and-expiry`. Verify the actual provider delivery and expiry behavior through the deployed paid Download and refund journey. Prerequisite. An authorized isolated target with known application revisions, fake commerce enabled and an isolated Spaces bucket.
- Verify the actual provider delivery and expiry behavior through the deployed paid Download and refund journey. An authorized isolated target with known application revisions, fake commerce enabled and an isolated Spaces bucket.

### JOURNEY-004

Local verification recorded 1 pass.
[Local evidence 1](evidence/b9-isolated-matrix-nov28-verified.json)

- `deployed-purchase-snapshot-and-media`. Verify updated Product media and order snapshots on the deployed journey. Prerequisite. An authorized isolated target with known application revisions, fake commerce enabled and writable synthetic media storage.
- Verify updated Product media and order snapshots on the deployed journey. An authorized isolated target with known application revisions, fake commerce enabled and writable synthetic media storage.

## Deployment and browser origin policies

### SEC-013

Local verification recorded 3 passes.
[Local evidence 1](evidence/b1-isolated-matrix-nov28-verified.json)

- `deployed-cookie-privacy-policy`. Verify issued cookies, session use and browser restrictions across the authorized deployed app and API origins. [SEC-013 deployed cookie and browser privacy policy](manual.md#sec-013-deployed-cookie-and-browser-privacy-policy)
- `deployed-cookie-privacy-policy-prerequisite`. Verify issued cookies, session use and browser restrictions across the authorized deployed app and API origins. Prerequisite. Isolated HTTPS deployment with known application revisions, approved app/API topology and a disposable browser profile for cookie-policy controls.

### SEC-014

Local verification recorded 3 passes.
[Local evidence 1](evidence/b1-isolated-matrix-nov28-verified.json)

- `deployed-cors-method-and-browser-policy`. Verify effective deployed CORS behavior from the approved, unapproved and local-development origins. [SEC-014 deployed CORS and request method matrix](manual.md#sec-014-deployed-cors-and-request-method-matrix)
- `deployed-cors-method-and-browser-policy-prerequisite`. Verify effective deployed CORS behavior from the approved, unapproved and local-development origins. Prerequisite. Approved isolated API/deployment and allowed HTTPS test origin with an authorized Creator fixture. Provision the isolated unapproved and local browser origins for comparison.

### PROD-023

Local verification recorded 1 pass and 1 confirmed failure.
Issue references [QA-007](issues/QA-007.md).
[Local evidence 1](evidence/b2-isolated-matrix-nov28-verified.json)

- Recheck the historical deployed weekday write on an authorized isolated target with known revisions. The local workflow saves and publishes the corrected weekday, and the separate local QA-007 test records the cold public reload failure.

### CART-017

Local verification recorded 6 passes and 4 confirmed failures.
Issue references [QA-006](issues/QA-006.md).
[Local evidence 1](evidence/b5-isolated-matrix-nov28-verified.json)

- `historical-deployed-readability-and-destination`. Recheck frontend asset behavior and menu text readability against the isolated deployed target. Prerequisite. Provide an authorized isolated target with known frontend/backend revisions and a synthetic User session.

### ENV-001

Local verification recorded 5 passes.
[Local evidence 1](evidence/b9-isolated-matrix-nov28-verified.json) · [Local evidence 2](evidence/b1-isolated-matrix-nov28-verified.json)

- `deployed-hosting-and-api-base-path`. Verify hosting fallback, role-aware browser reload, API routing, and any configured legacy-host redirect. Prerequisite. Provide an approved isolated frontend/API deployment with known SHAs and the intended base path, hosting rules, and synthetic role fixtures.
- `deployed-browser-route-and-base-path`. Verify role-aware deep links and reloads, API origin and expected legacy redirects. [ENV-001 deployed SPA fallback and API routing](manual.md#env-001-deployed-spa-fallback-and-api-routing)

### ENV-002

Local verification recorded 1 pass.
[Local evidence 1](evidence/frontend-complete-993-verified.json)

- `deployed-docs-proxy-rule`. Verify the provisioned documentation path serves the expected docs document through the frontend proxy. Prerequisite. Provide an approved isolated frontend/API deployment with known SHAs and the intended base path, hosting rules, and synthetic role fixtures. Supply a provisioned docs path and unique public marker for the probe.
- `deployed-docs-route-marker`. Verify that the configured proxy delivers the expected documentation rather than SPA fallback. [ENV-002 deployed documentation proxy](manual.md#env-002-deployed-documentation-proxy)
- Verify the provisioned docs path serves the expected document through the approved frontend deployment. The local check verifies the checked-in rule order and placeholder.

### ENV-003

Local verification recorded 1 pass.
[Local evidence 1](evidence/b9-isolated-matrix-nov28-verified.json)

- `deployed-swagger-disabled`. Check the effective no-docs profile for Guest and authenticated app sessions. [ENV-003 deployed docs disabled by default](manual.md#env-003-deployed-docs-disabled-by-default)
- `deployed-default-docs-prerequisite`. Verify no docs routes are exposed on the isolated release without the docs profile. Prerequisite. Authorized isolated backend at a known revision with the effective docs profile disabled, and one disposable app session.

### ENV-004

Local verification recorded 2 passes.
[Local evidence 1](evidence/backend-complete-238-verified.json) · [Local evidence 2](evidence/b9-isolated-matrix-nov28-verified.json)

- `deployed-docs-basic-authentication`. Verify authorization and generated documentation through the deployed docs profile and provisioned Basic identity. [ENV-004 deployed Basic authentication](manual.md#env-004-deployed-basic-authentication)
- An authorized isolated deployment with the docs profile, known application revisions and a privately provisioned docs Basic fixture is required. Local real-filter equivalents passed.

### ENV-007

Local verification recorded 1 pass.
[Local evidence 1](evidence/b9-isolated-matrix-nov28-verified.json)

- `deployed-fresh-browser-server-readback`. Repeat fresh-browser persistence checks against a matching isolated deployment. Prerequisite. A provisioned target with known frontend/backend SHAs, synthetic Creator and User accounts, and authorized writable storage and enrollment fixtures.
- Repeat the isolated fresh-browser readback on an authorized deployment with matching frontend/backend revisions, synthetic roles and storage fixtures.

### ENV-009

Local verification recorded 2 passes.
[Local evidence 1](evidence/b9-backend-feature-defaults-verified.json)

- `isolated-deployed-default-flags`. Verify effective disabled commerce and docs, and enabled development role switching on an isolated target matching checked-in defaults. Prerequisite. Authorized isolated deployment with known backend SHA, release configuration that leaves these flags at defaults, and disposable signed-in test identities.
- `deployed-feature-default-procedure`. Check the deployed default commerce, role-switch and docs behavior. [ENV-009 deployed default feature configuration](manual.md#env-009-deployed-default-feature-configuration)
- Separate local configured behavior and production YAML defaults from effective settings in a deployed target.

### ENV-010

Local verification recorded 2 passes.
[Local evidence 1](evidence/b7-isolated-matrix-nov28-verified.json) · [Local evidence 2](evidence/b6-isolated-matrix-nov28-verified.json)

- `deployed-controlled-runtime-outage`. Observe deployed client error and recovery while the test dependency is interrupted. Prerequisite. Provide an approved isolated deployment with known SHAs and an environment owner who can safely interrupt and restore the selected dependency.
- `deployed-dependency-outage-procedure`. Verify load and error states and recovery during an approved isolated dependency interruption. [ENV-010 deployed dependency interruption and recovery](manual.md#env-010-deployed-dependency-interruption-and-recovery)

## Native accessibility and visual review

### MKT-017

Local verification recorded 4 passes and 1 confirmed failure.
Issue references [QA-012](issues/QA-012.md).
[Local evidence 1](evidence/b8-isolated-matrix-nov28-verified.json)

- `native-motion-and-focus-parity`. Compare pointer and keyboard operation and motion under both OS preference settings. [MKT-017 native motion and focus parity](manual.md#mkt-017-native-motion-and-focus-parity)

### UX-010

Local verification recorded 2 passes.
[Local evidence 1](evidence/b8-isolated-matrix-nov28-verified.json)

- `native-200-percent-zoom`. Verify usability, reading order and text alternatives at 200% native browser zoom. [UX-010 customer detail at native zoom](manual.md#ux-010-customer-detail-at-native-zoom)
- Native Chromium zoom and keyboard controls are verified. Complete native speech, focus and qualitative readability observations in the manual procedure.

### UX-012

Local verification recorded 2 passes.
[Local evidence 1](evidence/b8-isolated-matrix-nov28-verified.json)

- `native-200-percent-zoom`. Verify usability, reading order and text alternatives at 200% native browser zoom. [UX-012 reporting chart alternatives at native zoom](manual.md#ux-012-reporting-chart-alternatives-at-native-zoom)
- Native Chromium zoom and keyboard controls are verified. Complete native speech, focus and qualitative readability observations in the manual procedure.

### UX-014

Local verification recorded 28 passes.
[Local evidence 1](evidence/b8-isolated-matrix-nov28-verified.json)

- `native-keyboard-workspace`. Operate Product workspaces at each width and verify keyboard reachability and focus return. [UX-014 native keyboard workspace](manual.md#ux-014-native-keyboard-workspace)
- Responsive keyboard authoring covers all four Product types plus nested sections, lessons, Download file groups, gallery items and Membership feed order. Complete native focus indicator and assistive-technology observations.

### UX-015

Local verification recorded 18 passes and 1 confirmed failure.
Issue references [QA-015](issues/QA-015.md).
[Local evidence 1](evidence/b8-isolated-matrix-nov28-verified.json) · [Local evidence 2](evidence/b8-manual-native-focus-nov28-verified.json)

- `native-zoom-and-reflow`. Verify reflow and primary-action reachability with browser-native zoom and across route families. [UX-015 native zoom and reflow](manual.md#ux-015-native-zoom-and-reflow)
- Perform the qualitative readability and visible-focus review and repeat route-specific action checks across the manual viewport matrix. Chromium verifies native 200% zoom and primary keyboard actions across marketing, authentication, Search, Product, Storefront, Cart and Library.

### UX-016

Local verification recorded 33 passes and 1 confirmed failure.
Issue references [QA-014](issues/QA-014.md).
[Local evidence 1](evidence/frontend-complete-993-verified.json) · [Local evidence 2](evidence/b8-isolated-matrix-nov28-verified.json)

- `screen-reader-form-errors`. Record spoken names and errors, focus, and correction with the OS screen reader. [UX-016 form error announcements](manual.md#ux-016-form-error-announcements)
- Chromium verifies keyboard correction and accessible error text across sign-in, signup, onboarding validation, Settings, Product Basics, Membership native editors and Contact. Confirm native speech and remaining focus behavior in the manual procedure.

### UX-017

Local verification recorded 10 passes.
[Local evidence 1](evidence/b8-isolated-matrix-nov28-verified.json) · [Local evidence 2](evidence/b6-isolated-matrix-nov28-verified.json)

- `screen-reader-status-and-motion`. Record spoken and visible loading, error, success and disabled states with both reduced-motion settings. [UX-017 status announcements](manual.md#ux-017-status-announcements)
- Verify native screen-reader speech, OS reduced motion and qualitative contrast. Chromium covers the Product list loading region and keyboard error recovery, plus loading, error, restored and disabled states in Sales, Library and Cart. The Product loading region has no text.

### UX-018

Local verification recorded 10 passes.
[Local evidence 1](evidence/b8-isolated-matrix-nov28-verified.json)

- `native-media-alternatives`. Verify meaningful media alternatives, captions and keyboard focus under native zoom. [UX-018 media alternatives](manual.md#ux-018-media-alternatives)
- Named images and keyboard media controls are verified at native 200% zoom. Meaning and quality of alt text, speech, captions and focus indicators still require the manual procedure.

## Product decisions and unsupported fixture states

### NAV-001

Local verification recorded 14 passes and 27 confirmed failures.
Issue references [QA-007](issues/QA-007.md) · [QA-005](issues/QA-005.md).
[Local evidence 1](evidence/frontend-complete-993-verified.json) · [Local evidence 2](evidence/b2-isolated-matrix-nov28-verified.json)

- `public-published-membership-direct-and-reload`. Direct-load and reload the typed and untyped public Membership routes in Guest, User, Creator and Admin contexts. Prerequisite. Supported legacy Published Membership fixture or approved revised acceptance. Current create, patch and replace operations reject publication.

### NAV-015

Local verification recorded 1 pass.
[Local evidence 1](evidence/b1-isolated-matrix-nov28-verified.json)

- The account menu currently provides no Settings action. Confirm whether the historical acceptance expects this action to be restored before considering it covered. Canonical Library and direct Settings pass.

### AUTH-012

Local verification recorded 4 passes.
[Local evidence 1](evidence/b1-isolated-matrix-nov28-verified.json)

- Decide whether server rejections require a visible inline message in addition to remaining unauthenticated and allowing retry. The current browser tests verify rejection and recovery.

### SEC-012

Local verification recorded 1 pass.
[Local evidence 1](evidence/b1-isolated-matrix-nov28-verified.json)

- `development-final-admin-policy`. Enabled development switching permits demotion of the sole Admin, unlike the protected Admin-management workflow. This current boundary is verified and restored, but its acceptance is unresolved. Prerequisite. Confirm whether final-Admin protection must apply to explicitly enabled development switching, or approve retaining this test as an accepted limitation. Application changes require separate authorization.
- Include the enabled development final-Admin policy alongside ADMIN-005 in the consolidated decision request.

### PROF-017

Local verification recorded 9 passes.
[Local evidence 1](evidence/frontend-complete-993-verified.json) · [Local evidence 2](evidence/b1-isolated-matrix-nov28-verified.json)

- `native-geolocation-unavailable`. Original grant/deny variants require a user-facing current-location action, which the current component does not expose. Search selection and lookup failure/retry are verified locally. Prerequisite. A supported native Geolocation control and defined permission feedback, or approval to defer these unsupported original variations after independent work is complete.
- Bring unsupported native-geolocation grant/deny variations to the consolidated deferral review; do not equate controlled Nominatim coverage with them.

### DISC-017

Local verification recorded 3 passes.
[Local evidence 1](evidence/b6-isolated-matrix-nov28-verified.json)

- `supported-published-free-consultation`. Open an actually published free Consultation as a Guest and verify the login action. Prerequisite. Supported positive-price exception or approved isolated legacy fixture on a deploy target. normal Consultation publication rejects zero or free price.
- Normal publication requires positive Consultation price. Independent supported free Consultation fixture remains unavailable on a deployed target.

### DISC-024

Local verification recorded 5 passes.
[Local evidence 1](evidence/frontend-complete-993-verified.json) · [Local evidence 2](evidence/b2-isolated-matrix-nov28-verified.json)

- `backend-enrollment-for-legacy-published-membership`. Exercise real enrollment for a legacy free or zero-price Published Membership and the real positive-price fixture. Prerequisite. Provision a supported legacy Published Membership fixture or obtain a product decision approving how to represent this unsupported state. The current lifecycle rejects ordinary publication.
- The simulated enrollment does not prove a real backend grant. Publication rejection is verified separately from the simulated legacy UI.

### PROD-015

Local verification recorded 2 passes.
[Local evidence 1](evidence/b2-isolated-matrix-nov28-verified.json)

- The historical confirmation has a Stay/Leave choice. Current M2 workspace behavior keeps the editor mounted and requires Retry saving. Confirm whether the original explicit discard option remains a requirement.

### PROD-025

Local verification recorded 14 passes.
[Local evidence 1](evidence/b2-isolated-matrix-nov28-verified.json)

- Decide if the workspace should say ready when legacy file metadata has no deliverable path. The current workspace and authoritative server response are verified together.

### PAPI-009

Local verification recorded 5 passes.
[Local evidence 1](evidence/focused-backend-reuse.json) · [Local evidence 2](evidence/b2-isolated-matrix-nov28-verified.json)

- Published Membership is intentionally unavailable. Add a supported published fixture if Membership runtime becomes available; current Draft visibility and typing are verified.

### PAPI-012

Local verification recorded 8 passes.
[Local evidence 1](evidence/b2-isolated-matrix-nov28-verified.json)

- Decide whether invalid strings should keep the documented current fallback or require explicit field errors in clients. The server fallback itself is verified across the full historical role/type/state matrix.

### PAPI-028

Local verification recorded 4 passes.
[Local evidence 1](evidence/b2-isolated-matrix-nov28-verified.json)

- Confirm whether conflicting owner selectors should continue to reject or use an explicitly documented precedence. The observed combined and missing-selector rejection is automated across all four roles.

### CONTENT-003

Local verification recorded 4 passes.
[Local evidence 1](evidence/b2-isolated-matrix-nov28-verified.json)

- Decide if PATCH should reject an empty title like create. Actual browser persistence and the current update contract are verified.

### CONTENT-005

Local verification recorded 4 passes.
[Local evidence 1](evidence/b2-isolated-matrix-nov28-verified.json)

- Decide whether order changes must be atomic across all sibling groups. The existing separate-request failure, recovery and reload are automated.

### CONTENT-008

Local verification recorded 2 passes.
[Local evidence 1](evidence/b2-isolated-matrix-nov28-verified.json)

- Decide whether PATCH blank title and duplicate/negative positions should be rejected, and whether create should also reject nonpositive or duplicate positions.

### CONTENT-013

Local verification recorded 2 passes.
[Local evidence 1](evidence/b2-isolated-matrix-nov28-verified.json)

- Decide desired reader presentation for a selection-only pending video. The current learner view renders unavailable native playback; durable Course video delivery remains unavailable.

### QUIZ-016

Local verification recorded 2 passes.
[Local evidence 1](evidence/b2-isolated-matrix-nov28-verified.json)

- Durable browser Quiz authoring requires the workspace to use the dedicated Quiz authoring contract. Confirm whether this gap is intended to remain in the agreed scope. Local draft editing and separate real author/learner controls are verified.

### FILE-007

Local verification recorded 2 passes.
[Local evidence 1](evidence/b3-isolated-matrix-nov28-verified.json)

- Resolve the catalog assumption that a conflicting body section is ignored. The current service explicitly rejects the conflict before creation; omitted and matching body section cases are verified.

### CONS-004

Local verification recorded 4 passes.
[Local evidence 1](evidence/b4-isolated-matrix-nov28-verified.json)

- `legacy-zero-duration-acceptance`. Decide the intended presentation of a legacy zero duration that has no corresponding supported selector option, without implying it is persisted as the displayed duration. Prerequisite. Product acceptance decision on legacy-zero duration and capacity defaults. current nullable and zero readback, presentation observations and no-view-write behavior are automated.
- Resolve the legacy-zero duration/default presentation decision in the consolidated deferral review.

### CONS-008

Local verification recorded 4 passes.
[Local evidence 1](evidence/b4-isolated-matrix-nov28-verified.json)

- `numeric-capacity-acceptance`. Resolve intended validation of buffer and daily-capacity metadata: the API currently accepts negative, zero and signed-integer extremes; no booking capacity is enforced. Prerequisite. Product/engineering acceptance decision on supported numeric limits. Both roles, overflow rollback, positive authoring/public presentation and two browser timezones are verified locally.
- Resolve the numeric-limit acceptance decision in the consolidated deferral review.

### ACCESS-001

Local verification recorded 3 passes.
[Local evidence 1](evidence/focused-backend-reuse.json) · [Local evidence 2](evidence/b5-isolated-matrix-nov28-verified.json)

- `legacy-null-course-postgresql-fixture`. Verify a legacy NULL Course price through migrated PostgreSQL enrollment and protected reads. Prerequisite. An authorized legacy dataset and schema combination that supports a persisted NULL Course price. Current Liquibase requires the Course price column to be non-NULL.
- The current migrated PostgreSQL Course price column rejects NULL. The isolated filtered MockMvc fixture verifies the legacy fallback; a supported legacy Course dataset would be needed for a PostgreSQL read-through.

### ACCESS-002

Local verification recorded 4 passes.
[Local evidence 1](evidence/b5-library-download-checkpoint.json) · [Local evidence 2](evidence/b5-isolated-matrix-nov28-verified.json)

- `first-enrollment-race-http-contract`. Verify the agreed response when simultaneous requests attempt the first enrollment. Prerequisite. Product and API decision on the acceptable losing request status and error. Current PostgreSQL records 400 for the uniqueness violation and preserves one grant.
- The PostgreSQL race and persistence assertions are verified. Confirm the desired response for the losing first-enrollment request before treating its response policy as resolved.

### ACCESS-008

Local verification recorded 3 passes.
[Local evidence 1](evidence/b5-isolated-matrix-nov28-verified.json)

- `library-root-default-content`. Verify the agreed default content at /app/library. Prerequisite. Product decision on shell-only behavior versus rendering or redirecting to a default child. Current source and browser show the shell until a tab is chosen.

### ACCESS-010

Local verification recorded 3 passes.
[Local evidence 1](evidence/b5-isolated-matrix-nov28-verified.json)

- `hidden-entitlement-library-open-policy`. Verify the agreed behavior when a holder opens a Hidden Product from Library. Prerequisite. Product decision on retaining the unavailable page versus allowing previously granted access from Library. Current browser blocks the public view while the API grant stays active.

### STORE-019

Local verification recorded 1 pass.
[Local evidence 1](evidence/b6-isolated-matrix-nov28-verified.json)

- Current schemeless link resolves as a relative URL. The catalog asks for a product decision on allowed URL normalization and protocol policy.

### LAND-006

Local verification recorded 4 passes.
[Local evidence 1](evidence/b6-isolated-matrix-nov28-verified.json)

- `published-membership-landing-read-prerequisite`. Verify the public Landing configuration of a Published Membership. Prerequisite. A supported Published Membership fixture or an approved decision about the catalog expectation. Normal publication currently returns a status validation error.

### ADMIN-005

Local verification recorded 7 passes.
[Local evidence 1](evidence/b7-isolated-matrix-nov28-verified.json)

- `existing-jwt-authorization-policy`. Verify the accepted permission lifetime of an existing JWT after its user role is replaced. Prerequisite. A product and security acceptance decision for the existing-token permission policy. Current JWT authorities persist, profile reads change immediately, refresh is revoked, and fresh sessions use the new role.
- Obtain acceptance for the authorization policy of unexpired JWTs after role replacement. Current behavior is verified across all six role transitions.

### UX-003

Local verification recorded 2 passes and 2 confirmed failures.
Issue references [QA-009](issues/QA-009.md).
[Local evidence 1](evidence/b8-isolated-matrix-nov28-verified.json)

- Decide whether the complementary navigation should close on Escape, move focus on open, or clear its open state after desktop rotation. Current local observations show opener focus retained, Escape does not close, and the drawer reopens after returning to mobile.

### UX-005

Local verification recorded 5 passes.
[Local evidence 1](evidence/frontend-complete-993-verified.json) · [Local evidence 2](evidence/b8-isolated-matrix-nov28-verified.json)

- `drawer-without-any-focusable-controls-prerequisite`. Exercise panel fallback when there is no focusable control, including no header Close. Prerequisite. The Drawer API always renders an enabled Close. A supported zero-focusable configuration or explicit agreement that the empty body covers supported behavior is required.

### UX-006

Local verification recorded 6 passes.
[Local evidence 1](evidence/b8-isolated-matrix-nov28-verified.json)

- Confirm the intended Arrow/Home/End and Escape focus-restoration behavior. Browser checks verify the current focus behavior and supported role-specific triggers.

### UX-007

Local verification recorded 5 passes.
[Local evidence 1](evidence/b8-isolated-matrix-nov28-verified.json)

- Resolve expected roving focus and panel association for shared Settings tabs. Course workspace and Customer detail have verified Enter activation and linked panels.
