# Discovery Studio integration guide

Branch `classes-6-to-8`  •  [Shared contract](../CONTRACT.md)  •  [Word report](REPORT.docx)  •  [Copy prompt](PROMPT.txt)

> Classes 6, 7 and 8     •     /discovery/class-06/home

### Run this branch on its own

```sh
git clone --single-branch --branch classes-6-to-8 https://github.com/Smartyugam-Learning-platform/UI-repo.git classes-6-to-8
cd classes-6-to-8/frontend
npm ci
npm run dev
```

Use the local address printed by Vite. Run git pull --ff-only inside this clean checkout for updates. Use a separate folder for each branch.

### Entry and access

Use /signin for a demo profile. For signup use /register, then /onboarding/board, /onboarding/class and /onboarding/preferences. The completed profile selects its class dashboard. Use the existing server session in production.

### Source guide

Read frontend/classes-6-to-8/class-06 through class-08 for the per-grade route files. Under shared/, Studio.tsx owns navigation and the RecordBook, catalogue.ts validates subjects, Overview.tsx renders the dashboard, Learn.tsx handles study, Experiments.tsx covers visuals and Practice.tsx handles practice.

Configure VITE_DISCOVERY_CATALOG_URL in frontend/.env.local with the published catalogue URL. Requests append grade and board. A configured empty array is a real empty class. Without this setting the demo uses local samples. The remaining activity data still needs a server adapter.

Use /discovery/class-06, /discovery/class-07 and /discovery/class-08 plus the route below. Keep Momo. Voice is part of Ask Momo and video content is grouped with the Visual Lab. Existing deep links should continue to work.

## Screens, controls and data

Paths below are relative to /discovery/class-06 for this example. Some actions share a navigation entry or are reached from another screen.

### Home and subjects   /   home, subjects

Show Start learning until a real saved lesson exists. Open a valid saved lesson on resume. Read subjects for the signed-in board and class and handle an empty list.

### Syllabus and learning   /   syllabus, lesson, comic

Open a subject and lesson. Track read position, furthest point, saved items, notes and completion. Store comic spread separately from completion.

### Ask Momo   /   tutor, voice

Open the lesson conversation. Text and microphone input share one lesson context. Persist permitted messages only. Handle denied microphone access and network retries.

### Visual Lab   /   lab, videos

Select a supported experiment or related visual lesson. Load its lesson reference and record completion once. Missing visual metadata must not block ordinary reading.

### Practice and results   /   practice, results

Load questions for the current subject, save submitted choices, calculate the score on the server and return duration and explanations for a saved attempt.

### Goals and progress   /   missions, achievements, progress

Read the day’s completed lesson, practice, lab and comic actions. Derive achievements and progress from saved activity. Keep revision selections independent for each user.

## Backend mapping and checks

> Use docs/CONTRACT.md for the exact JSON example, shared operations and ownership. The separate backend is authoritative. These paths are proposed mappings.

### Activity model

Map RecordBook.current, focus, done, saved, revision, notes, days, labs, read, spreads, history and chats to stable subject, lesson or attempt references. Use the shared progress and attempts operations. Do not store the browser object as a single unvalidated server payload.

### Section operations

If missing, propose GET /api/v1/me/discovery/activity, PUT /api/v1/me/discovery/lessons/{id} for note, saved, revision and position, and POST /api/v1/me/discovery/events for lab or comic completion. Use a unique event ID. Reuse the approved tutor endpoint with lessonId and message.

### Check all three grades

Publish a new subject and a lesson for Class 7 on one board. Verify it appears after reload there alone. Check an empty catalogue, an unavailable lesson, offline retry, a denied microphone, one saved note and one practice result after a fresh login.

### Cross-team checks

Use one authenticated identity and stable IDs. Confirm the exact grade and board. Test empty and error responses, a second account, restricted access and repeated submissions. Check phone and laptop layouts. Record the tested requests and expected responses.

### Integration handoff

Keep changes scoped to your module. Send the backend team the route mapping, migrations, rollback procedure, environment names and verification results. Use the combined integration branch process in README.md. An individual section branch omits other sections and must never be merged into main alone.

## Copy-ready AI prompt

> Copy PROMPT.txt or paste the text below into an AI coding session with this checkout and the authorized backend repository available.

Work on the Smartyugam Discovery Studio backend integration for Classes 6, 7 and 8 only. Read README.md, docs/CONTRACT.md, docs/classes-6-to-8/REPORT.md and the actual frontend/classes-6-to-8/ entry, routes and data types first. Treat the API paths in these documents as proposals.

Inspect the authorized separate backend checkout, existing auth, models, migrations, conventions and API schema. Summarize the gaps and map existing routes to the UI. If that checkout is unavailable, provide the exact mapping and missing inputs and stop before creating server code. Do not create a second backend or duplicate shared services.

Connect only Discovery Studio for grades 6–8. Use the existing authenticated profile, the shared published catalogue and common progress/attempts services. Map RecordBook to scoped storage with stable IDs. Preserve Momo, the single Ask Momo entry with voice and the single Visual Lab entry with videos. Check first visit, valid resume, published subject updates, notes, activity, tutor permissions, practice retries and grade isolation.

Implement the scoped changes in the backend repository. Use existing shared interfaces and coordinate missing ones with their owners. Keep frontend adapters inside frontend/classes-6-to-8/. Propose shared-file edits separately. Preserve the current UI, earlier integrations and unrelated work. Do not add new screens, roles or unrelated features.

Validate inputs, roles, ownership and board/class scope on the server. Keep credentials and answer keys private. Handle empty, loading, expired-session, retry and error states. Use safe, reversible migrations and isolated test data.

Run relevant backend checks and frontend lint and build. Verify the flows and acceptance checks in the report. Return changed paths, route and payload mapping, environment variable names only, migration and rollback steps, results and remaining dependencies. Do not push, deploy, modify production data or claim unverified checks.
