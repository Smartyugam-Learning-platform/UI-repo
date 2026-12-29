# Admin console integration guide

Branch `admin`  •  [Shared contract](../CONTRACT.md)  •  [Word report](REPORT.docx)  •  [Copy prompt](PROMPT.txt)

> Library and administration for all 14 grades     •     /admin/home

### Run this branch on its own

```sh
git clone --single-branch --branch admin https://github.com/Smartyugam-Learning-platform/UI-repo.git admin
cd admin/frontend
npm ci
npm run dev
```

Use the local address printed by Vite. Run git pull --ff-only inside this clean checkout for updates. Use a separate folder for each branch.

### Entry and access

Admin opens /admin/home locally. Production access requires the existing staff session and a server-side role check.

### Source guide

Open frontend/admin/admin.section.tsx and features/Admin.tsx. The standalone branch opens a local demo without a sign-in gate. Require the existing authenticated admin role on every production screen and API before deploying. Exclude teacher and family interfaces.

The files under frontend/admin/features/admin/ include Library.tsx, Upload.tsx, materials.ts and files.ts. Review actions are in features/Documents.tsx. The demo uses browser state and IndexedDB. data/workflows.ts defines documents and audit updates. services/curriculum.ts holds sample library previews for both boards.

Only the Admin developer owns publishing and the cross-section catalogue read model. Keep the three student developers on the same stable IDs, publication rules and error format. A local upload in this checkout does not synchronize separate browser origins.

## Screens, controls and data

Paths below are relative to /admin for this example. Some actions share a navigation entry or are reached from another screen.

### Dashboard and Library   /   home, library

Choose group, class, board and subject. View syllabus, chapters and associated books. Preserve the current filters when opening upload. Return scoped counts and recent activity.

### Upload syllabus or book   /   upload

Choose kind, subject or new subject, language and title. Attach one PDF or TXT. Save the original privately and create a draft with a stable ID. Prevent duplicates on retry.

### Find and preview   /   repository, extraction

Search and filter uploads, open a draft or preview, and download the authorized original. The demo previews up to 12,000 characters of text. PDF outlines are entered manually.

### Edit and approve   /   verification, approvals

Save the title and outline, submit for approval, approve, request changes or reject. Require comments for changes or rejection. Publishing an approved document is a separate action.

### History and curriculum   /   versions, curriculum

Restore a published snapshot as a new audited version. Manage scoped curriculum units with subject, chapter and objective. Refresh catalogue reads after authorized publication.

### Accounts and moderation   /   users, moderation

Search accounts, change access with permission checks, review issues, reply and mark resolved or dismissed. Log the actor and decision.

### Operations   /   subscription, analytics, audit, settings

Read plan selections, current metrics and audit records. Save staff preferences separately. The subscription view shows selections only. No payment processing is implied.

## Backend mapping and checks

> Use docs/CONTRACT.md for the exact JSON example, shared operations and ownership. The separate backend is authoritative. These paths are proposed mappings.

### Upload

Suggested POST /api/v1/admin/materials with multipart fields kind (Book or Syllabus), board, grade, subject, language, title and file. Enforce one non-empty PDF or TXT up to 5 MiB, validate actual content, scan uploads and authorize downloads. Return id, status, revision and safe metadata. Clean up failed storage writes.

### Review

Suggested GET /api/v1/admin/materials with filters, PATCH /materials/{id} under the same admin prefix for title and body, and POST /materials/{id}/actions with action, comment and expectedRevision. Support Draft → Pending approval → Approved → Published. Changes requested and Rejected return to editing. Preserve any existing intermediate preview states. Reject stale or out-of-order writes.

### Publication

Store immutable versions and an append-only audit record with actor, time, document ID and action. Commit catalogue changes and publication together. Return only published lessons from the shared student endpoint. Never expose draft text, storage keys or other grades. Coordinate what counts as a published curriculum unit.

### Check all sections

Upload both kinds, including a new subject, try an invalid file, review, return for edits, resubmit, approve, publish and restore a snapshot. Confirm visibility on the correct board/class alone. Check access denial for students and expired sessions, concurrent approval conflicts and one audit entry per action.

### Cross-team checks

Use one authenticated identity and stable IDs. Confirm the exact grade and board. Test empty and error responses, a second account, restricted access and repeated submissions. Check phone and laptop layouts. Record the tested requests and expected responses.

### Integration handoff

Keep changes scoped to your module. Send the backend team the route mapping, migrations, rollback procedure, environment names and verification results. Use the combined integration branch process in README.md. An individual section branch omits other sections and must never be merged into main alone.

## Copy-ready AI prompt

> Copy PROMPT.txt or paste the text below into an AI coding session with this checkout and the authorized backend repository available.

Work on the Smartyugam Admin console backend integration for Library and administration for all 14 grades only. Read README.md, docs/CONTRACT.md, docs/admin/REPORT.md and the actual frontend/admin/ entry, routes and data types first. Treat the API paths in these documents as proposals.

Inspect the authorized separate backend checkout, existing auth, models, migrations, conventions and API schema. Summarize the gaps and map existing routes to the UI. If that checkout is unavailable, provide the exact mapping and missing inputs and stop before creating server code. Do not create a second backend or duplicate shared services.

Connect only the Admin console and the shared published catalogue. Reuse the real staff session and enforce server-side admin authorization. Replace demo data, uploads and IndexedDB with scoped services and private file storage. Implement library, curriculum, material review, publication, snapshots, audit and the existing account and operations screens. Preserve the two upload kinds and validation. Verify restricted access, invalid transitions, retries, file handling and publication visibility for all three student groups.

Implement the scoped changes in the backend repository. Use existing shared interfaces and coordinate missing ones with their owners. Keep frontend adapters inside frontend/admin/. Propose shared-file edits separately. Preserve the current UI, earlier integrations and unrelated work. Do not add new screens, roles or unrelated features.

Validate inputs, roles, ownership and board/class scope on the server. Keep credentials and answer keys private. Handle empty, loading, expired-session, retry and error states. Use safe, reversible migrations and isolated test data.

Run relevant backend checks and frontend lint and build. Verify the flows and acceptance checks in the report. Return changed paths, route and payload mapping, environment variable names only, migration and rollback steps, results and remaining dependencies. Do not push, deploy, modify production data or claim unverified checks.
