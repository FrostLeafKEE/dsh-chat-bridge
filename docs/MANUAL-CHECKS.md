# Desktop acceptance checklist

Current package **1.2.0-beta.1**, target Desktop **0.3.0-rc.4, 0.3.0-rc.5 and 0.4.0-rc.1**. The historical 1.0.0 automated checks passed 191 tests across 20 files, types, lint and builds on 2026-10-02. No tests were added or run for the 1.0.1 sidebar patch. These are synthetic, not live Desktop acceptance.

Earlier Windows native import has user confirmation. The individual checks below are **not executed in this release task**; record platform, host/plugin version and observed results when executing them.

## Web history

- W1: Open Web chat in the footer, sign in on the embedded official page, expand its sidebar; loaded titles appear below DSH project sessions and separately from local archives.
- W2: Click a title while in Chat and while in Work; the correct existing webpage conversation opens without a sent message or work import.
- W3: Search loaded titles; show additional loaded rows, then use load-more for server-side pagination. Verify no full-history count is claimed.
- W4: Rename/delete a conversation in the webpage; wait for refresh and verify the DSH list follows the displayed website.
- W5: Sign out, change account and sign back in. Titles clear during login/navigation/loading and come from the current displayed list afterward.
- W6: Collapse webpage sidebar/pinned groups or enter multi-select. Verify explicit guidance/unsupported state; no guessed URLs.
- W7: Disconnect network or use an unsupported frontend build; errors appear without stale writable links or leaked raw errors.
- W8: Repeated Chat/Work navigation, reload and plugin disable release subscriptions/timers/leases, preserve work draft and never restore another mount's stale result.

## Native import and archives

- N1: Short multi-turn conversation with fenced code survives preview/archive/native import. The native composer stays empty and import creates no model request.
- N2: New work task can use imported quoted history. Reopen the native session after restarting and confirm persistence.
- N3: Long/virtualized conversation clearly says partial; compare captured count/range instead of assuming all messages were read.
- N4: Missing workspace, list timeout and interrupted save show a safe stage; repeated same request does not duplicate the session.
- N5: Manual text/Markdown/plugin JSON, UTF-8 validation, file size gates, edited title, cancel, duplicate imports, export/reimport, rename and delete behave as documented.

## Layout and platforms

- L1: Chat/Work control stays in the same position on hero and existing work pages; sidebar wide/rail, search and local-archive details remain usable.
- L2: Light/dark theme, English/Chinese, keyboard focus/Escape/Tab, narrow windows and long titles.
- L3 (beta, pending): Populate both web conversations and imported archives, open the local archive details, and resize to a short window. Confirm the whole plugin chat section starts collapsed and requests 30vh when opened, web rows within 15vh and local archive rows within 12vh. Scroll each region and reach search, load-more, import/manage and the last rows with mouse and keyboard. Check the workspace area remains usable with other footer items present, wide/rail mode, and light/dark themes on Windows and macOS. Override each of the three CSS variables independently and confirm the web cap is not overridden by the common archive class.
- M1: Install/update/list/remove using the selected official Mac .app CLI; same tarball digest, no app-signature modifications.
- M2: Mac window/fullscreen safe inset, traffic lights, Apple Silicon and Intel hosts, process quit/reopen.
- U1: Disable/uninstall removes plugin UI and listeners while existing source archives/native sessions remain independently recoverable.

- L4. From a fresh sidebar, use the arrow without switching panels. Drag the divider, use ↑/↓, Home, End and reset via Enter or double-click. Check that collapsing and reopening retains the current height.
- L5. Confirm New Session and its shortcut still use DSH. Open Web chat from both sidebar locations and return to the same work draft. Retry a failed guest, switch away and disable the plugin.
- N6. Check native imports in each supported build, including a 0.4 default environment and a retry after interruption. Confirm exactly one session and an empty composer.
