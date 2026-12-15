# Changelog

## [1.20.0] - 2026-12-15

### Added

- Add Codex session credit rates for GPT-6.3 Astra, GPT-6.2 Astra, and GPT-6.2 Sol, including the 2× Fast-mode multiplier for GPT-6.3 Astra.

### Fixed

- Include attributed background Codex usage in session credit estimates without counting it as replies.

## [1.19.1] - 2026-11-03

### Fixed

- Update Codex session estimates to match current rates, correct Fast-mode multipliers, and stop pricing unavailable GPT-5.4 models.

## [1.19.0] - 2026-10-26

### Added

- Add GPT-6.1 Terra session credit estimates using its 25/1.25/125 rates per 1M tokens and the 2.5× Priority multiplier.

## [1.18.1] - 2026-10-12

### Fixed

- Align Account chart credit attribution with Admin Console using grouped model analytics, with a fallback to legacy model data.

## [1.18.0] - 2026-10-04

### Added

- Cycle budget mode between pace, percentage-point deviation, and credit delta with `m` in either dashboard tab; apply it to the footer and chart's cumulative comparison column and persist the choice alongside the day policy.
- Explain each display mode when selected while keeping the dashboard shortcut hint compact (`m budget mode`).

### Changed

- Keep pace as the default footer display, with percentage-point and credit budget deviation (`Δ`) available for consistent sensitivity throughout the billing period.
- Use static pace colors in the footer and chart: green at or below 1×, yellow above 1× through 1.05×, and red above 1.05×, based on the displayed ratio.
- Color pp and credits green at or below 0 pp, yellow above 0 through +5 pp, and red above +5 pp, based on deviation rounded to one decimal place.
- Give the comparison column mode-specific headers (`Σ pace`, `Σ Δ pp`, `Σ Δ cr`) and omit `×` and `pp` from chart rows. Normalize cross-period weekly pp against the combined period limits.

## [1.17.1] - 2026-10-02

### Internal

- Clean up usage calculations, date handling, and tests; no intended user-facing changes.

## [1.17.0] - 2026-09-30

### Added

- Add GPT-6.1 Sol session credit estimates using its 50/2.5/250 rates per 1M tokens and the GPT-6 Priority multiplier.

## [1.16.1] - 2026-09-27

### Changed

- Reuse Account chart data between renders and share session-credit estimates with the dashboard to avoid redundant work.

### Fixed

- Render model-chart colors correctly in 256-color terminals.

### Internal

- Separate chart data preparation from the Account tab view and share cumulative usage aggregation.
- Centralize the Codex provider identifier and compact number units.
- Organize source by feature and separate billing-period calculations from analytics fetching.

## [1.16.0] - 2026-09-27

### Added

- Show the estimated whole-session Codex credits in the footer, refreshed as the session changes.

### Changed

- Shorten the minimum status shimmer from a round trip to one left-to-right sweep.

## [1.15.0] - 2026-09-23

### Added

- Add GPT-6 Sol and GPT-6 Luna session credit estimation with their 50/5/250 and 2.5/0.25/12.5 credit rates per 1M tokens.

### Changed

- Apply the 2.5× Fast/Priority multiplier to GPT-6 models and document the model-specific Fast-mode multipliers.

## [1.14.2] - 2026-09-21

### Removed

- Remove clickable fullscreen footer controls because Pi's global footer override cannot be safely shared by multiple extensions.

### Changed

- Restore compatibility with Pi 0.84.1.

## [1.14.1] - 2026-09-19

### Changed

- List models in the legend from highest to lowest total credits.

### Fixed

- Fix model bars on square-root and log scales.
- Put models with more usage first and keep small values visible.
- Show small credit amounts instead of rounding them to zero.
- Show each model only once per bar.

## [1.14.0] - 2026-09-18

### Added

- Make the fullscreen TUI usage status clickable to open or close the dashboard and toggle `[cal]`/`[wkd]` day mode, including while the modal is open.

### Changed

- Require Pi 0.85.1 for fullscreen mouse support.

## [1.13.1] - 2026-09-18

### Fixed

- Align weekday pace, forecasts, and runout estimates with policy-specific elapsed and remaining time.
- Preserve final-weekend forecasts, classify weekdays from server-relative time, and align status colors with their displayed values.

## [1.13.0] - 2026-09-15

### Added

- Refresh monthly usage and pace automatically every five minutes while Codex is selected.
- Replace the status refresh spinner with an animated same-hue shimmer and a dim initial skeleton, each shown for a complete round trip.

### Changed

- Preserve independent usage, pace, and day-mode colors during status animation.

## [1.12.0] - 2026-09-14

### Added

- Add `Space`/`f` chart page-forward and `b` page-back shortcuts.

## [1.11.0] - 2026-09-07

### Changed

- Refresh the Session tab automatically as the active session is updated.

## [1.10.0] - 2026-09-06

### Added

- Add GPT-6 Astra session credit estimation with its 250/25/1,250 credit rates per 1M tokens.

### Changed

- Correct GPT-5.6 Sol session credit rates to 100/10/500 credits per 1M tokens.

## [1.9.1] - 2026-09-06

### Fixed

- Correct over-budget bar geometry on non-linear chart scales.
- Mute weekend date and credit columns only in weekdays mode.

## [1.9.0] - 2026-09-05

### Added

- Cumulative usage, budget, and variance columns in credit charts. Incomplete first billing periods show `N/A`.
- Toggle cumulative columns with `c`; the chart starts with `Σ Δ`.

### Changed

- The period selector now offers `current` and `365d`.
- Account charts now use credits only; token views remain available in Session.
- The taller modal shows up to 10 chart rows.
- Budget/day uses the full billing period, and historical periods use the current limit.
- Over-budget bars use cumulative variance. Daily budget markers were removed.

### Fixed

- Fixed modal scrollbar rendering on themes without a scrollbar-thumb color.

## [1.8.0] - 2026-09-04

### Changed

- Calculate the status-bar pace from consumed credit percentage and consumed period percentage.

## [1.7.1] - 2026-09-04

### Fixed

- Keep the status-line usage pace stable while the cached monthly usage is being refreshed.

## [1.7.0] - 2026-09-03

### Changed

- Add fixed chart headers and value columns for the selected day/week and credits/tokens units.
- Switch Account and Session unit controls from `t` to `u` and show compact numeric model totals in the Models legend.

### Fixed

- Omit the maximum period value from x-axis ticks to prevent log-scale tick overlap.

### Removed

- Remove the tokens-per-credit ratio chart unit; `u` now cycles between credits and tokens.

## [1.6.2] - 2026-09-02

### Fixed

- Align the daily budget marker with the selected calendar/weekdays policy and keep the budget value off the x-axis so the rightmost label is no longer truncated.
- Ignore sub-day jitter in the reported reset time so the weekdays daily budget no longer flips between two values across refreshes.

### Internal

- Share one normalized day-counting helper between the weekday and weekend calculations and remove the unused `periodLengthDays`.

## [1.6.1] - 2026-09-02

### Fixed

- Keep the remaining-time basis current between usage fetches so the daily budget no longer stays frozen and then jumps when usage is reloaded.
- Scope the chart's current period and daily budget markers to the monthly reset, so the previous period is no longer shown when the dashboard opens before the reset time is known.
- Ignore a cached usage snapshot once its reset has passed, so a rolled-over period is not used to render the current one.

## [1.6.0] - 2026-08-28

### Changed

- Apply warning coloring to status-line usage at 80% and error coloring at 90%.

### Internal

- Add a project-local release skill for versioning, changelog updates, and release commits.

## [1.5.4] - 2026-08-28

### Changed

- Display the reported reset time as full days, days plus hours, or `h:mm`.
- Apply the selected calendar-days or weekdays policy to the remaining-time calculations.
- Show absolute remaining credits instead of an equivalent daily rate when less than a day remains.
- Use `[wkd]` in the status bar to identify the weekdays policy.

## [1.5.3] - 2026-08-27

### Internal

- Extracted TUI dashboard session and analytics orchestration into `src/usage-dashboard.ts`, leaving `usage-command.ts` focused on command dispatch and non-TUI output.
- Added focused tests for dashboard analytics generation guards, preloading, reloads, and aborted views.

## [1.5.2] - 2026-08-27

### Internal

- Refactored usage refresh, command orchestration, and Account/Session dashboard tabs into focused modules.
- Consolidated chart, formatting, legend, and control helpers and expanded automated coverage to 140 tests.

## [1.5.1] - 2026-08-26

### Changed

- Streamlined modal shortcut hints by removing controls already shown above the charts.
- Added the highlighted `d` day-policy control to the Account tab.
- Added `↑`/`↓` as chart and session-table scrolling keys and documented `q`/`Esc` for closing.

### Removed

- Removed the `1`/`2`/`3` shortcuts for selecting periods.
- Removed `←`/`→` scrolling in favor of `↑`/`↓` (while retaining `j`/`k`).

## [1.5.0] - 2026-08-26

### Added

- Press `r` to refresh monthly usage and both daily and weekly charts without closing the dashboard.

### Changed

- Open the dashboard immediately when recent usage is available, then update it in the background.
- Let the daily and weekly charts load separately, so one does not hold up the other.
- Keep the status bar and dashboard usable while usage is being refreshed.

### Fixed

- Keep the loading indicator visible when switching charts during a refresh.

## [1.4.2] - 2026-08-18

### Added

- Scale-aware x-axis tick labels for the Account chart.

### Changed

- Increased the usage modal height to make room for the x-axis legend.
- Corrected logarithmic bar positioning so zero and decade intervals are evenly spaced.

## [1.4.1] - 2026-08-18

### Fixed

- Align daily budget markers with the per-day on-track and over-budget chart split.

## [1.4.0] - 2026-08-14

### Added

- Session credit estimates across the whole session or active branch.
- Per-model credit and token totals, reply counts, Priority counts, and compaction counts.
- Account and Session tabs with sorting and credit/token display controls.

### Changed

- Combined the dashboard title and Account/Session tabs in the modal header.
- Unified and stabilized control layouts, status indicators, and shortcut highlighting.

## [1.3.1] - 2026-08-12

### Changed

- Show the package version in the modal header.

## [1.3.0] - 2026-08-12

### Added

- Added square-root scaling as an additional usage chart scale option.

## [1.2.1] - 2026-08-12

### Changed

- Added spacing between the left border and modal control legends, chart legends, footer hints, and status text.
- Removed redundant padding from chart loading and empty-data indicators.

## [1.2.0] - 2026-08-12

### Added

- Token counts and tokens-per-credit ratios in the usage dashboard.
- Responsive chart controls, legends, and token annotations.

### Changed

- Token display cycles through `off`, `counts`, and `ratio`.
- Chart bars retain credit-based sizing across all token display modes.
- Zero-token and zero-credit model annotations are omitted from legends.

## [1.1.0] - 2026-08-10

### Changed

- Updated the modal scrollbar to use the theme's scrollbar color.

### Internal

- Moved source files into `src/` and added automated tests, linting, and typechecking.

## [1.0.0] - 2026-08-05

### Added

- Interactive Codex usage dashboard with Usage and Models views.
- Calendar-day and weekday budgeting with forecast display.
- Daily budget markers, log-scale charts, scrolling, and model grouping.
- Pace reporting with threshold-based colors.

### Changed

- Usage bars use server-provided Codex usage fields and daily-budget scaling.
