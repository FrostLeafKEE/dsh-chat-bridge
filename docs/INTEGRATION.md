# Integration overview

Current package: **1.2.0-beta.1**. Target: official Desktop **0.3.0-rc.4, 0.3.0-rc.5 and 0.4.0-rc.1**.

## Architecture

Client lazy-CJS factory registers through the DSH module loader. The Host ESM half exposes the scoped history service through Typert. Client activation mounts that remote namespace before dynamic lookup; a service created by apply() is not a top-level injection dependency.

The client registers a keyed main panel, a sidebar footer entry and a sidebar.session.action wrapper that forwards the native New Session control. The client uses the remote namespace registered by its own mount, with flat and dotted keys for the two Cordis versions. A managed isolated Browser guest hosts the official DeepSeek webpage. Website titles and URLs feed the ephemeral sidebar monitor; explicit rendered-message capture feeds local archives; a confirmed archive and workspace feed the native importer.

Native import checks the registry, constructs a closed import turn/step with quoted source context, persists the Session, flushes it, and reads the stored result back before returning a receipt. It creates no model/tool/usage events and leaves the composer empty. Retries of one request reuse the same native ID.

## Verification evidence

The 1.2.0-beta.1 build passed npm run verify on Node 24.22.3 with the 0.4.0-rc.1 SDK, including type checking, lint, bundling and 194 synthetic tests in 20 files. Separate 0.3.0-rc.4 and 0.3.0-rc.5 builds produced byte-identical Host and Client JavaScript. The Host entry loaded in Node with all three SDKs. Live Desktop, account, website and Mac acceptance remain pending.

`npm run verify` on 2026-10-02: **20 test files / 191 tests**, type checking, lint and builds passed. Tests include synthetic DOM and service doubles. Earlier Windows native-import usability was confirmed by the user.

New website sidebar, final theme/layout, restart behavior and macOS installation were not inspected in a real Desktop during this release task. Follow [manual checks](MANUAL-CHECKS.md); do not infer these results from unit tests.

The 1.0.1 package adds scoped sidebar height caps. Its build/package evidence and pending manual checks are recorded separately in [the patch release review](RELEASE-1.0.1.md); the 191-test result above is historical, not a new test run for 1.0.1.

## Independent build

No source checkout, workspace: range, global CLI or monorepo build preset is required. Runtime dependencies come from the host's frozen shared module table. Local generated paths and credentials are excluded from Git and package file lists.
