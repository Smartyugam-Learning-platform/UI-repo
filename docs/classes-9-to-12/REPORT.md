# Scholar OS integration guide

Branch `classes-9-to-12`  •  [Shared contract](../CONTRACT.md)  •  [Word report](REPORT.docx)  •  [Copy prompt](PROMPT.txt)

> Classes 9, 10, 11 and 12     •     /scholar/class-09/home

### Run this branch on its own

```sh
git clone --single-branch --branch classes-9-to-12 https://github.com/Smartyugam-Learning-platform/UI-repo.git classes-9-to-12
cd classes-9-to-12/frontend
npm ci
npm run dev
```

Use the local address printed by Vite. Run git pull --ff-only inside this clean checkout for updates. Use a separate folder for each branch.

### Entry and access

Use /signin for a demo profile. For signup use /register, then /onboarding/board, /onboarding/class and /onboarding/preferences. The completed profile selects its class dashboard. Use the existing server session in production.

### Source guide

Open frontend/classes-9-to-12/class-09 through class-12 for each route map. Under shared/, Catalogue.tsx validates data, ScholarShell.tsx and Navigation.tsx group actions, Home.tsx renders the dashboard, Assessment.tsx handles attempts, and Notes.tsx and Study.tsx cover study tools. See neet/ for eligible grades.

Set VITE_SCHOLAR_CATALOG_URL in frontend/.env.local to the published catalogue URL. The current reader sends grade and board. An empty successful response must remain empty. The other screens use demo or browser data until connected. Verify the existing backend before adding adapters.

Dashboard routes use /scholar/class-09 through /scholar/class-12. Preserve the class-specific features in src/curriculum/config.ts. Class 9 has lab and daily goals. Classes 10–12 have NEET preparation. Keep all Scholar pages free of Momo.

## Screens, controls and data

Paths below are relative to /scholar/class-09 for this example. Some actions share a navigation entry or are reached from another screen.

### Dashboard and subjects   /   home, subjects, curriculum

Show Start learning for a new learner. Resume a real saved lesson. Select a published subject and chapter, with stable IDs across reordering.

### Study tools   /   lesson, tutor, voice, comic, videos

Open lesson content or related material. Save progress and permitted tutor exchanges against lessonId. Provide a usable text path without microphone access.

### Practice hub   /   practice, questions

Use the existing practice entry to choose question sets or saved questions. Store bookmarks by question ID. Untimed practice can show explanations under the agreed feedback rules.

### Mock tests   /   exams, exam, results

Create or resume a timed attempt. Persist answers and a server deadline. Finalize once, then retrieve the released score. Keep answer keys away from the pre-submit client.

### Revision and planning   /   revision, planner, notes

Store private notes, revision choices, scheduled tasks and their completion. Retain the lesson or attempt reference when present.

### Insights   /   analytics, achievements

Read performance and achievements from persisted results and completions. Present empty history honestly.

### Grade-specific study   /   lab, missions, neet

Authorize Class 9 lab and goals only where configured. Scope NEET units, attempts and revision to Classes 10–12. Reject ineligible direct requests on the server.

## Backend mapping and checks

> Use docs/CONTRACT.md for the exact JSON example, shared operations and ownership. The separate backend is authoritative. These paths are proposed mappings.

### Persistence

Map browser keys such as activeExam, attempts and savedQuestions to real IDs. The UI can use dates and topic indexes as local keys. Map them to stable attempt and content records. Separate practice, timed and NEET attempt modes.

### Section operations

Reuse the shared attempts service. If missing, propose PUT /api/v1/me/attempts/{id}/answers with revision and answers, GET/PUT /api/v1/me/scholar/notes/{lessonId}, GET/POST /api/v1/me/scholar/tasks and PATCH /api/v1/me/scholar/tasks/{id}. Restrict reads and updates to the current owner.

### Check all four grades

Change a published subject, switch board and try an ineligible deep link. Verify new and returning learners. Save a note and a question. Reload an active mock, test timeout and duplicate submission and compare persisted results with analytics.

### Cross-team checks

Use one authenticated identity and stable IDs. Confirm the exact grade and board. Test empty and error responses, a second account, restricted access and repeated submissions. Check phone and laptop layouts. Record the tested requests and expected responses.

### Integration handoff

Keep changes scoped to your module. Send the backend team the route mapping, migrations, rollback procedure, environment names and verification results. Use the combined integration branch process in README.md. An individual section branch omits other sections and must never be merged into main alone.

## Copy-ready AI prompt

> Copy PROMPT.txt or paste the text below into an AI coding session with this checkout and the authorized backend repository available.

Work on the Smartyugam Scholar OS backend integration for Classes 9, 10, 11 and 12 only. Read README.md, docs/CONTRACT.md, docs/classes-9-to-12/REPORT.md and the actual frontend/classes-9-to-12/ entry, routes and data types first. Treat the API paths in these documents as proposals.

Inspect the authorized separate backend checkout, existing auth, models, migrations, conventions and API schema. Summarize the gaps and map existing routes to the UI. If that checkout is unavailable, provide the exact mapping and missing inputs and stop before creating server code. Do not create a second backend or duplicate shared services.

Connect only Scholar OS for grades 9–12. Preserve its single practice hub, separate timed attempts, grade-specific lab/goals and NEET restrictions, and keep Momo out. Reuse shared authentication, catalogue and progress. Map notes, saved questions, planner, revision and analytics to stable owner-scoped records. Keep graded answers server-side, enforce deadlines and verify resume, timeout, duplicate submission, publication changes and access rules.

Implement the scoped changes in the backend repository. Use existing shared interfaces and coordinate missing ones with their owners. Keep frontend adapters inside frontend/classes-9-to-12/. Propose shared-file edits separately. Preserve the current UI, earlier integrations and unrelated work. Do not add new screens, roles or unrelated features.

Validate inputs, roles, ownership and board/class scope on the server. Keep credentials and answer keys private. Handle empty, loading, expired-session, retry and error states. Use safe, reversible migrations and isolated test data.

Run relevant backend checks and frontend lint and build. Verify the flows and acceptance checks in the report. Return changed paths, route and payload mapping, environment variable names only, migration and rollback steps, results and remaining dependencies. Do not push, deploy, modify production data or claim unverified checks.
