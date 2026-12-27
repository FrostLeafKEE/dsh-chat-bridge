# Changelog

## 1.2.0-beta.1 (prerelease)

- Target Desktop 0.3.0-rc.4, 0.3.0-rc.5 and 0.4.0-rc.1. Use the public session data and query services for history import.
- Distinguish Web chat from native chat mode. Keep the native New Session button and shortcut intact.
- Start with history collapsed, support resizing and pause hidden reads. Release the replacement guest after retry.
- Keep login on the official page within the host-managed temporary browser partition.

## 1.0.1 — 2026-10-12

- Cap the sidebar chat section at 30vh, its web list at 15vh and local archives at 12vh, with internal scrolling and overridable CSS variables.
- Fix the shared archive class overriding the web list height; keep the outer border and padding inside the section height limit.
- Updated package version, diagnostics, bilingual badges and installation guides; distribute a portable tarball, Mac sharing ZIP and SHA256 checksums.
- Desktop small-window/keyboard layout and real Mac acceptance remain pending. This patch does not add persistent login.

## 1.0.0 — 2026-10-02

- Official DeepSeek web chat inside DeepSeek Harness, with same-position Chat/Work navigation.
- Web conversation sidebar with loaded titles, search, click-to-open, refresh and explicit load-more.
- One-click native work-context import after scope/destination setup; source snapshot preserved and input empty.
- Local archive import, preview, deduplication, rename, deletion and export.
- macOS frame adaptation and portable installation bundle.
- Fixed edited import titles, pre-read size gates, late/busy import races, failed/stale guest lease cleanup and Modal focus.
- Bilingual README, language buttons, concept illustration and downloadable packages.

Compatibility: Desktop 0.2.0-rc.2. Website list/capture are frontend-gated and limited to loaded/rendered data. Real Mac and new history-list acceptance remain pending.
