# Compatibility

| Component | Baseline / status |
| --- | --- |
| Plugin | 1.2.0-beta.1 |
| DeepSeek Harness Desktop | 0.3.0-rc.4, 0.3.0-rc.5 and 0.4.0-rc.1 |
| SDK baseline | 0.4.0-rc.1 with separate 0.3 builds |
| Node for development | ^24.22.3 or >=26.13.1 |
| Official web frontend | main.6fca03582d.js (historical, current website returned HTTP 429) |
| Windows native import | User confirmation only for earlier releases. New runtime acceptance pending |
| New webpage sidebar | Synthetic regression checks passed; real Desktop acceptance pending |
| Sidebar height cap | Collapsed by default, 18–45vh requested, 30vh reset / 15vh web list / 12vh local archives; real Desktop layout acceptance pending |
| macOS arm64 / x64 | Portable plugin and app-bundled CLI helpers; real Mac acceptance pending |

The plugin has no architecture-specific runtime binaries. The Mac package contains the same tarball as Windows. Desktop theme tokens and Mac safe frame insets are read, not overwritten.

Client loading depends on the official lazy-CJS protocol, public slots and frozen platform module table. Native chrome additions traverse main → main.conversation → data-phase; unknown or ambiguous layouts disable those additions. Public Chat/sidebar entry remains the fallback.

Website parsing is frontend-gated. An updated script or unsupported DOM shows an explicit unavailable state rather than guessed selectors. A loaded sidebar is not a complete account export. Website sign-in is separate from DSH sign-in and currently reused only within the application run.

See [contracts](CONTRACTS.md), [website sidebar](WEB-HISTORY.md), [capture](PAGE-CAPTURE.md) and [Mac installation](MACOS.md).
