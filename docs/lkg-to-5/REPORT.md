# Little Explorers integration guide

Branch `lkg-to-5`  •  [Shared contract](../CONTRACT.md)  •  [Word report](REPORT.docx)  •  [Copy prompt](PROMPT.txt)

> LKG, UKG and Classes 1–5     •     /explorers/lkg/home

### Run this branch on its own

```sh
git clone --single-branch --branch lkg-to-5 https://github.com/Smartyugam-Learning-platform/UI-repo.git lkg-to-5
cd lkg-to-5/frontend
npm ci
npm run dev
```

Use the local address printed by Vite. Run git pull --ff-only inside this clean checkout for updates. Use a separate folder for each branch.

### Entry and access

Use /signin for a demo profile. For signup use /register, then /onboarding/board, /onboarding/class and /onboarding/preferences. The completed profile selects its class dashboard. Use the existing server session in production.

### Source guide

The existing shared sign-in and primary backend were integrated separately. Compare that integration first. Reuse its session, users, data and routes. This checkout is the standalone demo. The service in src/services/curriculum.ts supplies local topics by numeric index.

Open frontend/lkg-to-5/<class>/class.config.ts and routes.tsx. The shared primary screens remain at frontend/src/features/{World,Learning,Activities,Study,Assessment,Castle}.tsx. Check src/components/Shell.tsx for navigation, src/store/local.tsx for saved activity and src/services/auth.ts for the demo login boundary.

Use lkg, ukg and class-01 through class-05 for route slugs. The API receives LKG, UKG or 1–5 as strings. The route prefix is /explorers. Keep the deployed signup and Google flows compatible.

## Screens, controls and data

Paths below are relative to /explorers/lkg for this example. Some actions share a navigation entry or are reached from another screen.

### Village and subject islands   /   home, subjects

Choose a subject. Load the board and grade catalogue. Map stable IDs to existing topic slots without reassigning old notes or results. Render an additional published subject without dropping existing islands.

### Chapter journey and lesson   /   map, lesson

Open a chapter, choose a lesson and record position or completion. Keep last valid lesson, chapter and subject references per student. Preserve existing completion rules.

### Ask Momo and voice   /   tutor, voice

Pass the selected lesson and text to the existing tutor API. Handle voice permission denial with text input. Keep responses student-specific.

### Story and visual activities   /   storybook, visual

Load age-appropriate story pages or scenes. Persist progress and completed activities under the corresponding lesson.

### Quiz and review   /   quiz, results

Start one attempt, submit selected choices once, then fetch its result and permitted explanations. Reopening results must never issue credit again.

### Rewards and progress   /   rewards, progress

Read the earned inventory, castle state and completed work. Validate any spending or placement against the server record. Derive totals from accepted completions and attempts.

## Backend mapping and checks

> Use docs/CONTRACT.md for the exact JSON example, shared operations and ownership. The separate backend is authoritative. These paths are proposed mappings.

### Catalogue mapping

Compare the existing primary response with docs/CONTRACT.md. Preserve topic IDs through an explicit lookup table. Never use the array position of a newly sorted response as a permanent identifier. A new class subject needs a usable label and a fallback illustration.

### Shared responsibilities

Coordinate the existing profile, progress and attempt endpoints once for all students. Suggested primary-only resources under /api/v1/me/explorers are GET and PUT /story-progress/{lessonId}, GET /castle and POST /castle/placements with itemId, slot and revision. Reuse equivalents already deployed.

### Regression check

Choose LKG, sign out, sign up for Class 5 and return to the correct dashboard. Repeat with UKG and each primary grade. Check a second board. Add a published subject to one class, reorder it, then verify earlier notes, results and reward balances.

### Cross-team checks

Use one authenticated identity and stable IDs. Confirm the exact grade and board. Test empty and error responses, a second account, restricted access and repeated submissions. Check phone and laptop layouts. Record the tested requests and expected responses.

### Integration handoff

Keep changes scoped to your module. Send the backend team the route mapping, migrations, rollback procedure, environment names and verification results. Use the combined integration branch process in README.md. An individual section branch omits other sections and must never be merged into main alone.

## Copy-ready AI prompt

> Copy PROMPT.txt or paste the text below into an AI coding session with this checkout and the authorized backend repository available.

Work on the Smartyugam Little Explorers backend integration for LKG, UKG and Classes 1–5 only. Read README.md, docs/CONTRACT.md, docs/lkg-to-5/REPORT.md and the actual frontend/lkg-to-5/ entry, routes and data types first. Treat the API paths in these documents as proposals.

Inspect the authorized separate backend checkout, existing auth, models, migrations, conventions and API schema. Summarize the gaps and map existing routes to the UI. If that checkout is unavailable, provide the exact mapping and missing inputs and stop before creating server code. Do not create a second backend or duplicate shared services.

Compare the integrated LKG–5 and authentication implementation with this demo before changing anything. Keep existing login, signup, Google verification, primary records and APIs compatible. Coordinate the shared student profile, progress and attempts once. Implement only gaps in primary catalogue mapping, chapter/lesson activity, stories, Momo, quizzes and castle state. Verify that a new subject does not overwrite any previous progress and that submitting twice never awards twice.

Implement the scoped changes in the backend repository. Use existing shared interfaces and coordinate missing ones with their owners. Keep frontend adapters inside frontend/lkg-to-5/. Propose shared-file edits separately. Preserve the current UI, earlier integrations and unrelated work. Do not add new screens, roles or unrelated features.

Validate inputs, roles, ownership and board/class scope on the server. Keep credentials and answer keys private. Handle empty, loading, expired-session, retry and error states. Use safe, reversible migrations and isolated test data.

Run relevant backend checks and frontend lint and build. Verify the flows and acceptance checks in the report. Return changed paths, route and payload mapping, environment variable names only, migration and rollback steps, results and remaining dependencies. Do not push, deploy, modify production data or claim unverified checks.
