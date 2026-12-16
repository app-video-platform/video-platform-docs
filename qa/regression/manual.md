# Manual regression procedures

Run these procedures against a disposable synthetic environment. Record the case
and variation, frontend and backend revisions, browser and OS, zoom and assistive
technology settings, observed result, and cleanup. Redact addresses, cookies,
tokens, signed URLs, and private content from recordings and screenshots.

For a local procedure, start the checked fixture in an interactive terminal.

```sh
npm run qa:local -- --fixture F0 --manual
npm run qa:local -- --fixture F1 --commerce fake-auto-success --manual
```

F0 provides synthetic role accounts and a Published Course. F1 starts local
storage for file and media procedures. Use `buyer@example.test`,
`creator@example.test`, or `admin@example.test` with the generated password in
the private file printed by the runner. Open the displayed loopback HTTPS
origin in a disposable browser profile. The local certificate is generated
for that run. The manual mode limits page resources and requests to the app
origin. Use a narrow certificate exception in the disposable profile.

After recording the observations, close the profile and press Enter in the
runner terminal. The runner removes the stack and private file and checks
that the owned listeners are closed.

## Accessibility

Use a headed Chromium session and the OS screen reader. Use the browser’s
actual zoom control for the 200% checks. Use the DevTools device toolbar for
viewport widths at 100% zoom. Log in with the least-privileged synthetic role
that can reach each surface.

### UX-010 customer detail at native zoom

1. Sign in as a Creator with a synthetic paid Customer. Set Chromium’s native
   zoom to 200% using its browser menu and record the effective CSS viewport.
2. Locate the Customer by keyboard. Confirm that identity, status, Products,
   spending and activity remain readable. Enter the detail view and activate
   Overview, Purchases, Access and Notes. Record any clipped content or actions
   and the order in which focus and the screen reader reach the information.
3. Restore 100% zoom and sign out.

### UX-012 reporting chart alternatives at native zoom

1. Sign in as a Creator with a synthetic paid order and a known amount. Open
   Dashboard and Analytics at 200% native browser zoom.
2. Check that the metrics and chart controls remain readable and operable. In
   Analytics, switch between Revenue and Orders with the keyboard and verify
   that the announced mode matches the chart and its adjacent text.
3. With a screen reader, compare the available chart names and summaries to
   the visible values, axes and series. Record which values are available
   through text and where contrast or visual-only detail affects reading.
   Restore 100% zoom and sign out.

### UX-014 native keyboard workspace

1. Sign in as Creator and open one owned draft of each Product type. At 375,
   768, and 1440 CSS pixels, use Tab and Shift+Tab to reach each workspace tab.
2. Use the keyboard to switch tabs, edit a price, inspect Readiness, and add a
   nested item where the editor exposes that action. Open and dismiss an uploader
   with the keyboard on a supported Product. Confirm focus returns to a usable
   control and check the saved result after reloading.
3. For each sortable list, try a keyboard reorder. Record the accessible name,
   focus indicator, status text and available reorder controls. Record any
   required action reached only by dragging, or any focus trap or hidden
   control, with the Product type and width.

### UX-015 native zoom and reflow

1. For each route family, load a fresh page at widths 320, 375, 768, and 1440
   CSS pixels at 100% zoom. Cover Marketing, authentication, Explore and Search,
   a Published Product and its public Storefront, and an authorized Cart and
   Library. Repeat at 200% native zoom in a desktop window.
2. Tab to and activate a representative primary action on each page. Use
   synthetic data for actions that write. Verify visible focus and readable
   headings, inputs, and actions. Record clipped controls, content that becomes
   unreachable, or horizontal page scrolling that blocks a required action.
   Record browser zoom separately from the tested CSS viewport.

### UX-015 representative native focus review

On the F0 fixture at 200% native Chromium zoom, use Tab on the sign-in page
to focus Password. Sign in as the synthetic User, open Library and press
Right Arrow from All products to focus Courses. In a 1440×900 browser
window, both focus outlines were visible at 720 CSS pixels wide. Neither
document had horizontal overflow.
[Recorded visual observations](evidence/b8-manual-native-focus-nov28-verified.json)

### UX-016 form error announcements

1. With screen-reader speech active, navigate signup, login, onboarding,
   Settings, Product Basics, native Membership item, and Contact forms by
   keyboard. Record the spoken name and required state of each control.
2. Submit missing or invalid values. Record the focus destination and spoken
   validation message. In the accessibility tree, compare the associated
   description with the visible error. Correct the field and confirm the old
   error is removed and the form can be submitted by keyboard.

### UX-017 status announcements

1. Open Products, Sales, Library, and Cart in a signed-in browser. Use DevTools
   throttling to observe loading. To inspect an error, block the specific read
   request locally and reload, then remove the request block.
2. Trigger a successful save and a disabled action using disposable fixtures.
   Record visible text and what the screen reader announces for loading, error,
   success and disabled states. Confirm that meaning is conveyed by text or an
   accessible name alongside any color.
3. Repeat with the OS reduced-motion preference enabled. Record animated
   transitions that persist and any change in status visibility or operability.

### UX-018 media alternatives

1. Use a Published Product with a named thumbnail, gallery image, and short
   synthetic promo video with speech. Inspect the public hero, gallery, and
   Product cards. Record each image’s spoken alternative and whether it conveys
   the image’s purpose in context.
2. At 200% browser zoom, tab through media controls and icon-only account and
   management actions. Verify visible focus, spoken control names, and keyboard
   access to available playback controls. Record caption or transcript
   availability and whether it conveys the synthetic video’s spoken content.

### MKT-017 native motion and focus parity

1. Load the landing page with OS reduced motion off, then on. Compare entrance,
   hover, scroll, and repeated animations on the same page at each setting.
2. Compare the controls reached by pointer with those reached by keyboard.
   Record whether keyboard focus makes each action identifiable and operable,
   and which nonessential animations continue under reduced motion.

## Deployed hosting and runtime

### ENV-001 deployed SPA fallback and API routing

1. Record frontend and backend revisions, the approved HTTPS origins and the
   configured API base path. Prepare a signed-in Creator, a published Product,
   a Creator Storefront and an account with onboarding incomplete.
2. Open and reload the Product editor as its owner, the public Product and
   Storefront as Guest, and onboarding as the incomplete account. Use a fresh
   verification link for the verification route. Verify that the hosting
   response loads the SPA, preserves the requested path and query, and reaches
   the correct browser route. Record Product response and browser state
   separately if a public reload encounters QA-007.
3. Inspect one app API read triggered by each visit. Confirm that its origin
   and response type match the configured backend and that it did not receive
   the frontend HTML. If a legacy HTTPS host is configured, verify its redirect
   preserves an encoded query and deep path. Revoke unused verification links
   and remove the fixtures. Retain no link tokens or session credentials.

### ENV-002 deployed documentation proxy

The checked-in Netlify rules place the SPA fallback ahead of the docs proxy
and leave the proxy target as a placeholder. The deployed check needs a real
docs path and a marker from the provisioned document.
[Local configuration check](evidence/b9-docs-hosting-config-nov28-verified.json) · [Netlify rule order](https://docs.netlify.com/manage/routing/redirects/overview/#rule-processing-order)

1. Obtain a provisioned docs path under `/docs/` with a stable public marker.
   Record the target and release configuration reference. Run the approved
   deployed `ENV-002` probe and open the same path in a fresh browser.
2. Verify the response contains the docs marker and expected content type.
   Compare it with the application root response to distinguish an SPA fallback.
   Record the response status and marker match, plus any redirect.

### ENV-003 deployed docs disabled by default

1. Use an authorized isolated backend with the docs profile disabled. Obtain
   a valid low-privilege app session and record the backend SHA and active
   profile reference.
2. Request `/v3/api-docs`, `/swagger-ui`, and `/swagger-ui/index.html` as Guest
   and signed in. Record the HTTP statuses and redirect destinations, with
   headers and bodies inspected locally. Verify none returns an OpenAPI schema
   or Swagger UI. Confirm the signed-in control can still read its app profile.

### ENV-005 deployed registration mail delivery

1. Provision an isolated test sender and an inbox controlled by the test
   owner. Register with a fresh synthetic address and record submission time.
2. Verify the inbox receives the message for that address. Confirm the link
   references the authorized app origin, verify the account, then sign in.
   Check that replay cannot verify again. Record the elapsed delivery time
   and statuses with the message body, private address and token omitted.
3. Remove the synthetic account and inbox message under the fixture policy.
   Run the backend `RegistrationEmailFailureIntegrationTest` to verify rejection,
   transport failure, rollback and same-address retry at the controlled mail
   boundary. If the isolated deployment has an approved rejection control,
   repeat those checks there without sending to outside recipients.

### ENV-009 deployed default feature configuration

1. Obtain an isolated release whose owner confirms no overrides to the
   commerce, development role switch and docs settings. Record both revisions
   and the deployment configuration reference.
2. Read the ordinary app profile and attempt a paid checkout on the synthetic
   fixture. Verify checkout does not create a paid order or grant, and record the
   disabled-runtime response. Probe the docs routes using the ENV-003 procedure.
3. On a disposable account, use the supported development role action and
   verify the new role on reload. Restore the role or remove the account.
   Record each observed flag through its corresponding behavior.

### ENV-010 deployed dependency interruption and recovery

1. Select an isolated target where the environment owner can temporarily
   interrupt a synthetic data dependency while keeping the frontend served.
   Record both revisions and verify healthy public Search and private
   reporting or management reads first.
2. Observe the expected loading and failure states during interruption.
   Confirm the route distinguishes failure from a successful empty result
   and cannot display protected or stale data from another session.
3. Have the owner restore the dependency and reload. Verify the same
   synthetic records return and record interruption, recovery and cleanup
   outcomes without raw provider or infrastructure logs.

## Calendar provider

### CAL-004 deployed provider popup and consent

Local Chromium verifies native per-site blocking and retry for both providers
and management roles. This procedure verifies consent and the callback on the
deployed app. [Local evidence](evidence/b4-calendar-native-permission-nov28-verified.json) · [Chromium site settings](https://developer.chrome.com/docs/extensions/reference/api/contentSettings)

1. Use an authorized isolated HTTPS app and a disposable browser profile.
   Configure the browser to block app pop-ups. For each provider and for
   Creator and Admin, open Calendar Settings with no provider selected.
   Verify Connect is unavailable. Select the provider and click Connect.
2. Confirm the browser blocks the window. Verify the original page preserves
   the selection and gives the user a way to retry. Record any visible failure
   feedback and confirm the app did not create a Calendar connection.
3. Permit pop-ups for the isolated app origin and retry. Verify the expected
   provider opens in a separate window. Complete the callback only with the
   authorized test OAuth identity. Disconnect any synthetic connection and
   delete the browser profile after recording the outcome.

## Remote file import

### LOCAL-009 authorized Companion import

1. Use an isolated frontend build pointed at an authorized Uppy Companion.
   Provide disposable remote files and test identities for the enabled
   services, plus an authorized synthetic URL and a disposable Creator.
2. Open a Course video editor and a Download file group. Open Google Drive,
   Dropbox, OneDrive, Link and Unsplash individually. Record whether the
   importer opens, whether selection returns a usable file, and any service
   error. Use only the provisioned test inputs.
3. For each selection, record subsequent app requests and reload the
   workspace. Record whether the Course stores only a pending asset marker
   and whether the Download presigns, uploads, confirms and serves the
   selected bytes. Record any generic upload request independently.
4. Remove created Products and synthetic objects, sign out of the test
   identities and remove the disposable browser profile.

Local tests verify opening and cancelling each picker and separately verify
the native Course and Download selection paths. [Local picker evidence](evidence/b8-uploader-importers-nov28-verified.json)

## Google sign-in

### AUTH-022 deployed script loading and missing client configuration

1. Use an authorized isolated deployment with test Google configuration.
   Block the Google sign-in script in a disposable browser. Open login and
   signup. Verify ordinary form controls remain available and no Google
   session starts. Record any visible fallback.
2. Delay the script and reopen login. Verify the Google action appears after
   the script finishes. If verifying an actual sign-in, use the approved test
   identity and record only the outcome and role.
3. Use a separate approved build with its public Google client ID unset.
   Open both routes and confirm a Google session cannot start. Record the
   build revisions and whether the browser offers any recovery guidance.

## Deployed browser session policy

### SEC-013 deployed cookie and browser privacy policy

1. On approved HTTPS app and API origins, sign in with synthetic roles.
   Record cookie domain, path, SameSite, Secure, HttpOnly and lifetime fields
   without values. Verify the app can read its CSRF token and reloads its
   profile while keeping the auth cookies browser-only.
2. Use an authorized short-lived access fixture to bring the browser through
   normal expiry, refresh and one permitted synthetic profile mutation.
   Record only HTTP statuses, the cookie attributes and successful rotation.
3. Repeat sign-in, reload and refresh in a disposable browser profile with
   third-party cookies restricted. Record which case depends on the topology
   of the app and API origins. Remove the test profiles and fixtures.

### SEC-014 deployed CORS and request method matrix

1. Use the authorized isolated API origin, an approved app origin, an
   unapproved synthetic HTTPS origin, and the local development origin.
   Provision disposable Creator and Product fixtures.
2. Verify preflight method, credential and requested-header handling. Repeat
   with actual GET, POST, PUT, PATCH and DELETE requests against the isolated
   paths. Confirm unapproved origins receive no credentialed response and
   cannot change a fixture. For approved-origin writes, verify readback.
3. Repeat from the relevant browser origins with its normal credential mode.
   Record response statuses and access-control header names and values,
   without session material. Remove the fixtures.

## Deployed documentation security

### ENV-004 deployed Basic authentication

1. Use an authorized isolated backend with the explicit docs profile and a
   privately provisioned documentation credential. Record both application
   revisions and the profile configuration reference.
2. Request the OpenAPI JSON and Swagger UI endpoints anonymously. Verify the
   Basic challenge. Repeat with a valid synthetic app session and confirm that
   the docs endpoints still require Basic authentication.
3. Request both with the configured docs credential. Verify successful UI
   response and generated paths and schemas. Confirm the same credential
   alone cannot read the signed-in app profile.
4. Record response statuses and document availability. Leave credentials,
   cookies and Authorization headers out of the report.

## Deployed Product media

### ENV-006 deployed CDN and protected object boundary

1. Use the authorized isolated deployment and storage configuration. Upload
   one public thumbnail, gallery image and promo video, plus a protected
   Download file, with known byte hashes. Record asset and protected
   authorization statuses and keep the URLs private.
2. Read the three public assets without app cookies on the configured CDN and
   verify their bytes. Obtain a valid protected URL through the app. Verify
   signed HTTPS access returns the file bytes and unsigned access to the same
   origin object is denied. Record the provider codes and environment.
3. Remove the Product fixtures and objects. Verify cleanup at the storage
   origin independently of cached CDN responses.

### MEDIA-005 deployed gallery capacity

1. Use an authorized isolated target with a disposable Spaces bucket and
   record the application revisions and storage configuration reference.
2. For each Product type and for the Creator owner and Admin, create a fresh
   Draft and upload 20 small synthetic images. Record the ordered IDs and
   verify that every saved image can be fetched from the configured origin.
3. Attempt one more upload. Verify rejection and the unchanged list. Remove
   the first image and upload another. Reload and verify the normalized order
   and bytes for the new last image. Remove the Draft and test objects.

### MEDIA-012 deployed storage rejection and recovery

1. Use a separate disposable Spaces origin and a test control that can reject
   PUT and DELETE independently for one Product's thumbnail prefix. Record
   the deployed revisions and the control used. Use fresh Drafts for each
   Product type and repeat as the Creator owner and as Admin.
2. Upload the initial thumbnail. Reject PUT, attempt a replacement and reload.
   Verify application failure, retained metadata and unchanged original bytes.
3. Restore PUT and reject DELETE for the original. Replace the thumbnail and
   reload. Verify the new metadata and bytes and confirm the old object still
   exists at the origin. Bypass any CDN cache when checking origin state.
4. Restore DELETE and retry the replacement. Verify the live thumbnail and
   removal of the immediately prior object at the origin. Remove the Draft and
   orphaned synthetic objects. Keep credentials and signed URLs out of reports.

### MEDIA-013 deployed Product deletion and media retention

1. For each Product type, upload a synthetic thumbnail, gallery image and
   promo video as its Creator owner. Record the hashes and confirm the
   supported public paths serve each asset.
2. Attempt to delete the Product as a different Creator. Verify authorization
   denial, unchanged Product metadata and the same bytes at the origin.
3. Delete as Admin and confirm the Product and associated origin objects are
   removed. Check any CDN cache independently and record the cleanup outcome.

### MEDIA-015 deployed browser and API media limits

1. Use two authorized isolated targets with the same frontend and backend
   revisions, migrated PostgreSQL and disposable Spaces storage. Record the
   effective application limits and reverse-proxy request limits. Use one
   application configuration below the browser limits and one above them.
2. For Creator owner and Admin, create fresh Drafts. Compare the browser
   selection and the same MIME type and byte lengths sent as authorized raw
   thumbnail, gallery and promo uploads. Test at the backend limit and one
   byte over. For the above-default configuration, also compare the first
   byte above the browser limit when the backend still accepts it.
3. Fill the gallery to the configured count. Where the backend allows more
   than 20 images, verify the browser refuses the twenty-first while the
   API accepts it. Below 20, verify the browser selection reaches the
   server and the application rejects the extra image. Check the saved
   list after reload, direct origin state and whether any rejection came
   from the proxy itself.
4. Record the exact threshold, response, preserved metadata and cleanup.
   Delete the synthetic Drafts and objects. Keep credentials and object URLs
   out of shared evidence.

## Protected Download delivery

These procedures require an authorized isolated frontend and backend with known
revisions, a disposable Spaces bucket, and permission to restore and remove
synthetic objects. Use a tiny synthetic file with a recorded SHA-256. Retain
authorization URLs only in private process memory or the isolated browser.

### FILE-008 deployed legacy upload and folder prefixes

1. For the Creator owner and Admin, prepare a new Draft Download section.
   Request a legacy upload through `/api/files/presigned-url` for each of
   `DOWNLOAD_SECTION_FILES`, `COURSE_SECTION_FILES` and `CONSULTATION_FILES`.
   Use a distinct synthetic filename for each.
2. Verify each PUT URL has the configured prefix and a five-minute lifetime.
   Upload the bytes using the isolated allowed origin and confirm through
   `/api/files/confirm-upload`. Reload the Product to verify all three file
   records. Obtain fresh authorized reads and verify the original byte hashes.
3. Remove the fixtures and stored objects. Save provider statuses and cleanup
   results without recording signed URLs.

### FILE-011 deployed delete association and byte retention

1. Confirm one stored file on each of two disposable Downloads. For Creator
   owner and Admin, mix Product, section and file IDs in the canonical DELETE
   path. Include unknown IDs at each level.
2. Verify each response rejects the relationship and all original file records
   remain attached. As the Creator owner, request fresh authorized URLs for
   both files and verify the stored bytes. Remove the two fixture Products and
   confirm cleanup separately.

### FILE-012 deployed upload window and recovery

1. On the authorized isolated target, use a Creator-owned Draft Download with
   an empty file section. Repeat with the Admin fixture. Record the deployed
   revisions, allowed browser origin and storage configuration reference.
2. Presign an upload for a small synthetic text file. Keep the returned URL
   private in the harness. Record the issuance time, advertised expiry and
   byte hash. PUT the file inside the window and record the actual provider
   response. Leave that receipt unconfirmed.
3. After the signed window has elapsed, retry PUT with the same URL and bytes.
   Check the provider rejection independently from the application response.
   Submit the unconfirmed receipt and verify that it creates no file metadata.
4. Request a fresh URL. Verify that confirmation before a new PUT is rejected,
   then upload and confirm. Reload the editor and check one file with the
   expected name, MIME and size. Remove the synthetic Product and test objects.
   Save the statuses, timing and cleanup outcome without the signed URLs.

### ACCESS-013 signed URL and stored bytes

1. Confirm a synthetic Download file and prepare an active User and Creator
   grant, plus the Product owner and an Admin. Record the starting download
   counter through an authorized read.
2. For each actor, request the protected download URL. Verify HTTPS, the approved
   Spaces origin, a signature, and `X-Amz-Expires=600`. Confirm that each
   authorization increments the same file counter once.
3. Use the authorized URL in a fresh browser context. Verify the byte count and
   SHA-256. Recheck the counter after byte delivery. Repeat for Published,
   Hidden, and Draft fixtures where the actor has API access.

### ACCESS-014 expired authorization and fresh download

1. Record the original grant identity and request a signed URL for the known
   file. Confirm a successful read before expiry.
2. Wait until the signing time plus the lifetime has passed. Make a bounded
   HTTPS GET of the original URL. Record the provider HTTP status and error
   code without retaining the URL or XML body.
3. Request a fresh URL from the app and verify the exact bytes again. Confirm
   the original grant is still active. Repeat with an active User, active
   Creator, owner, and Admin, using their own authorization requests.

### ACCESS-015 lookup rejection and missing-object recovery

1. Open the Published Download from the active holder’s Library. Temporarily
   revoke its synthetic grant through the supported fixture flow. Click the
   file action in the still-open Product page. Verify that the rejected lookup
   produces the visible failure message. Restore the grant, retry, and verify
   the exact bytes.
2. Remove only the disposable stored object while retaining its file metadata
   and grant. Repeat the file action. Record the app lookup and provider
   response separately. Restore the original bytes to the same key and verify
   that a new authorization delivers the original SHA-256.
3. Record the authorization result, browser navigation or download result,
   provider result, and final grant state for each attempt. Remove the fixture
   objects and records after recording cleanup.
