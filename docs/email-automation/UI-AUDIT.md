# /platform/automations: UI audit and redesign (2026-12-04)

Scope: the super-admin automation pages (`/platform/automations` and `/platform/automations/[key]`). Sequences stay defined in code; this work makes them readable, measurable and explainable. It doesn't add a sequence editor.

## How it was reviewed

- A temporary no-auth harness rendered the same server views and loaders against the live database, read-only. Playwright ran headless Chromium at 1440, 1024 and 390 px, and every non-GET request was aborted. The harness, its API shim and the dev server are now removed.
- Many files in this iCloud-synced worktree are "dataless" placeholders that read as empty (for example `src/lib/app-settings.ts` and `src/components/platform/console/data-table.tsx`), so Next and `tsc` can't build in place. The harness ran from a scratch mirror instead: `git archive HEAD`, plus every readable working-tree file on top, plus an APFS clone of `node_modules`. `tsc` and eslint ran there too. The mirror is deleted.
- Live data on review day: v150 is applied. Only A (Trial activation) is active, there are 0 enrollments and 0 events, and 29 accounts match a trigger.
- Screenshots are in `/private/tmp/claude-501/-Users-jlbridges21-Desktop-coding-swift-portal-v2/e630525c-e6f4-458d-a5ce-6f6a6a599c26/scratchpad/ui-audit/` (not in the repo):
  - Before: `before-overview-{1440,1024,390}.png`, `before-sequence-B-{1440,1024,390}.png`, `before-panel-B-{1440,390}.png`
  - After: `after-overview-{1440,1024,390}.png`, `after-sequence-B-{1440,1024,390}.png`, `after-panel-B-{1440,390}.png`, `after-preview-B-1440.png` (mobile email preview), `after-list-A-{1440,390}.png`, `after-rules-A-{1440,390}.png`, `after-people-A-1440.png`, `after-journey-1440.png`

## Findings (before)

### Overview

1. **No founder numbers.** It only showed four totals: active sequences, enrolled, sent in 30 days and goals all time. There was no "sent today", click rate, trend, window choice or best and worst emails.
2. **No health signal.** Nothing surfaced failed sends, bounces, skips with their reasons, unsubscribes, or paused sequences with people waiting.
3. **"Enroll existing (? eligible)" on every row.** Each row fetched its own eligible count, so the page loaded a full trigger snapshot ten times in a row (about 60 or more queries). It often showed "?" while loading or after a failure.
4. **The lifecycle map didn't read as a story.** It showed 10 small cards on a zoomable canvas with crossing dashed edges. At 1440 px the cards' text was about 6 px tall, and on a phone it was unreadable. The Trial → Paid → Growth path and the Expired → Win-back / Deletion path weren't visible as paths.
5. **The sequence list was long but thin.** Each row was a paragraph of description, with no status grouping by lifecycle stage and no "who it's for", last activity or waiting column. The on/off switch and its confirmation were good, so they stay.

### Sequence canvas

6. **fitView shrank large sequences.** B (25 steps) rendered at about 25% zoom, so every card was illegible on first load at all three widths.
7. **No step numbers,** so nobody could say "step 6" when talking about a sequence.
8. **Email cards showed all-time sent, 30-day sent and clicked %.** There was no skipped or failed count, and no window choice. Yes / No edge counts were all-time, with no label saying so.
9. **No legend, and no plain-English "what happens to a person".** The canvas is hard to explain to someone who isn't in front of it.
10. **The panel was clipped.** It was absolute inside the canvas, so on desktop it was cut to the canvas height. On mobile the bottom sheet had no backdrop and the canvas stayed tappable behind it.
11. **The panel had a "Details" tab but no plain-English line or skip reasons.** Preview had no desktop / mobile toggle and there was no test send. "Sends" showed sent rows only, never skips or failures.

### Enrollment clarity

12. **"Who enters" was a 5-word badge** ("Starts when: A trial starts"). Exclusions (comped, suppressed, unsubscribed, suspended, already entered) were invisible, there was no eligible list, and there was no per-account enroll or remove.
13. **No people view.** The only way to see who is on a sequence was clicking each step.
14. **No per-account journey** across sequences.

### Mobile and empty states

15. **Mobile showed the unreadable canvas first.** Explanatory empty states were missing: with zero data, every tile read "0" or "—" with no hint of why or what a sequence is.

## What changed (after)

### Overview (`/platform/automations?range=7|30|90`)

- **A one-sentence explainer** of what a sequence is, plus "N of 10 are on".
- **Five KPIs:** sent today (with last 7 days), sent in the window (with skipped), in a sequence now (with entered), goals reached in the window (with the all-time goal rate) and click rate. A per-day bar chart of sent and clicked emails sits below them (America/Chicago day buckets).
- **A 7 / 30 / 90-day toggle** (`WindowToggle`) drives every number on both pages through `?range=`.
- **"Needs attention" strip:**
  - paused sequences with people waiting (each links to its Who enters tab);
  - active sequences with accounts that matched before switch-on;
  - failed sends with their top reasons;
  - bounces and spam complaints;
  - skipped emails by reason (unsubscribed, cap, missing detail, past-due notice, ...);
  - unsubscribes in the window;
  - partial-count warning, and a database-not-ready warning.
  - With nothing to report it shows a green "Nothing needs attention" state.
- **"Best and worst emails":** top 3 and bottom 3 email steps by click rate, counting emails with 10 or more sends in the window. Each links straight to that step's panel (`?step=`).
- **Sequence table grouped by stage** (Trial, Paying customer, At risk, Lost or expired, Partners). Columns: the sequence with who it's for and its email count, an on/off switch with the existing consequence dialog, in it now, waiting (eligible; amber when paused), sent, clicked %, goal (window count plus all-time rate) and last activity. Phones get cards.
- **Eligibility in one request:** `GET /api/platform/automations/eligibility` loads one trigger snapshot, cached for 60 seconds and shared by in-flight requests, for all sequences. On the live database it took about 2.8 s.
- **The lifecycle story** replaces the xyflow overview map (so no xyflow on this page). It has five lanes read left to right:
  1. Trial → Paid → Growth (A → B → E → F, with the transition on each arrow);
  2. Expired → Win-back → Nurture;
  3. Customer at risk (G dunning or G cancellation);
  4. Access ends (H);
  5. Partners.
  - Each card shows its status dot, "in it", the goal rate and "N waiting". Lanes stack vertically on phones.

### Sequence page (`/platform/automations/[key]?tab=&view=&step=&range=`)

- **The header** carries a status badge ("Active: enrolling and sending" or "Paused: sends nothing"), the stage, the email and step counts, the window toggle and the Draft / Active control.
- **"In plain English" band:**
  - Who enters: the full trigger rule.
  - What happens: up to N emails over about D days, X checks.
  - Leaves when: the goal, moves to other sequences, the end, or removal.
- **Six KPIs** for the window: in it now, entered, sent (failed in amber), clicked, goal reached and skipped (with the top reason).
- **Tabs:** Workflow, People, Who enters and Activity. The tab, view and selected step stay in the URL, so links can be shared.
- **Workflow tab: a Canvas / List toggle.** Phones default to List; the choice is remembered per browser.
  - **Step numbers** match between canvas and list. Numbering follows reading order: each if/else branch is listed up to where the branches meet, then the shared steps continue (diamond-aware). That means the main path reads 1, 2, 3 instead of jumping to 25.
  - **Email cards** show here / sent / clicked % / skipped (or skip / fail) for the window. Wait cards wrap long "Until …" labels. The yes / no edge labels are larger and outlined.
  - **A one-line legend above the canvas,** so it never covers a step. It explains the colours, "N here", step numbers and the window.
  - **Readable start:** when fitting everything would drop below 55% zoom, the canvas opens at the trigger at 80% instead. A "Back to the start" control is added next to zoom and fit, and the minimap is kept.
  - **The List view** nests each if/else, shows "N went this way" on each branch, "Continue at step N" for loops, and per-step chips. Any row opens the same panel.
- **Step panel:** a fixed right drawer under the console header on desktop, so it's never clipped. On mobile it's a bottom sheet with a backdrop. Its tabs:
  - **Overview:** a plain-English line (what the step does, billing vs marketing rules), window stats, skip and failure reasons, and clickable "Then / If yes / If no" links that move to that step.
  - **Email preview:** Desktop / Mobile frame toggle, Email / Plain text, "Preview as" any business, and **Send test to me**.
  - **Edit copy:** unchanged.
  - **People here:** names open the journey.
  - **Activity:** sends with View email, clicks, skips and failures with reasons.
- **People tab:** filter by In progress, Goal reached, Finished, Left early or Everyone, plus search. The table shows the business, current step (with its number), next email and when ("Depends on a check" before an if/else), entered, and status with the exit reason. Each row has a **Remove** button with a confirmation, and a name click opens the journey.
- **Who enters tab:**
  - three rule cards: Who enters, Leaves when, and Excluded with live counts (already entered, comped, lifecycle emails off, unsubscribed addresses, suspended or deleted; deletion-exempt for H);
  - an **Eligible now** list with search, a per-row **Enroll** button (disabled while paused) and Enroll all.
- **Activity tab:** the latest 200 events in plain English.
- **Journey drawer** (from People, Who enters, Activity and the panel): account facts (status, trial end, comped, lifecycle emails off, unsubscribed or tips off, email), every sequence it was in with status and current step, and the full timeline oldest first, with View email on each send.

### Test send

`POST /api/platform/automations/[key]/steps/[step]/test-send`:
- Super admin only.
- The recipient is always `auth.profile.email`; nothing in the request can change it.
- Renders exactly like the preview (sample data, or the business picked). Preview links are plain URLs: no tokens and no unsubscribe header.
- Sends through `sendLifecycleEmail` with a `[TEST]` subject prefix and step tag `test_<step>`.
- Limited to one send per 15 seconds per admin.
- Refused when `lifecycleSendingAllowed()` is false (anywhere but production without `LIFECYCLE_ALLOW_SEND`).
- The send is saved as a Sent emails snapshot like any lifecycle send. It is never logged on the sequence.
- It was never called during this work.

### Data layer (`src/lib/lifecycle/console-data.ts`)

- **`loadLifecycleCounts({ windowDays, sequenceKey })`:**
  - Reads all enrollments and only the last 90 days of events, of the kinds sent, clicked, skipped, failed, branched, goal, completed, exited and entered, in one paged read each.
  - Adds one head count for unsubscribes.
  - Returns per-step and per-sequence window stats: skip and failure reasons, bounces, sent today, sent in 7 days, last activity, exit reasons and the daily series. Totals are computed in memory.
  - CT day keys use a single cached `Intl` formatter.
- **New loaders:**
  - `loadSequencePeople` (500 max, one name batch);
  - `loadSequenceActivity` (uses the `(sequence_key, step_key, created_at)` index);
  - `loadSubjectJourney` (uses the subject indexes: 50 enrollments and 400 events);
  - `loadEligibility` (one cached snapshot, sequences checked one at a time);
  - `findEligibleSubject`.
- **One write, `exitEnrollment`:** a compare-on-`status = 'active'` update to `exited` with reason `removed_by_admin`, plus an `exited` event.
- Events carry readable `sequenceName` and `stepName`, so client bundles don't need the sequence definitions.

### New API routes (all super-admin only)

- `GET  /api/platform/automations/eligibility[?key=&detail=1]`
- `POST /api/platform/automations/[key]/enroll` with `{ subjectId }`: only while active, and only an account eligible now. Calls `enrollSubject` with the matching cycle key.
- `POST /api/platform/automations/enrollments/[id]/exit`
- `GET  /api/platform/automations/[key]/people?status=`
- `GET  /api/platform/automations/[key]/activity?step=`
- `GET  /api/platform/automations/journey/[subjectId]`
- `POST /api/platform/automations/[key]/steps/[step]/test-send`
- Changed: `enroll-existing` GET now uses the cached eligibility instead of a fresh snapshot. `members` no longer returns sends; step activity covers them.

## Skipped or left for later

- **Opens** aren't tracked for lifecycle mail (only clicks, through `/api/lifecycle/c`), so there is no open rate.
- **Bounces** come from the Resend webhook as `failed` events with reason `bounced`. They only appear once Resend posts them.
- **Goal attribution** is the enrollment status `goal`. There's no revenue attribution.
- **The "deletion-exempt / protected" exclusion count for H** shows "—". Retention inputs are private to `triggers.ts`, which I didn't edit.
- **Growth page links:** the existing link to Automations on Lifecycle metrics is enough, so `/platform/growth` is unchanged.
- **The partner-referred exclusion** isn't shown: no trigger excludes partner-referred businesses.
- **Live refresh:** People, Activity and journey load on open. There is no polling.
