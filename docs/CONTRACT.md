# Shared backend agreement • v1 proposal

Use existing backend routes, identities, migrations and naming first. The examples here describe the interface for the four developers. They have not been verified against the separate backend. Map existing endpoints through small section adapters. Agree on differences once with the integrator. Never fork user tables, sessions or catalogues per class group.

## Ownership and boundaries

* The existing auth owner retains signup, login, Google verification, session refresh and logout. The LKG–5 developer coordinates the common profile, progress and attempt interfaces with that owner. Other sections consume them. Keep the integrated landing page and auth flow intact.
* Admin owns board/class curriculum, material versions, approval and published catalogue reads. The other three owners consume the same read model. Each owns only its section's activities and adapters. Store server modules in separate directories in the backend repository following its conventions. Use one agreed router registration point and one migration order.
* Use authenticated identity from the server. Resolve a student profile with `id, name, grade, board` and a verified role. Derive the world from grade. Use `LKG`, `UKG`, or strings `1` through `12`. Boards are `CBSE` or `Tamil Nadu State Board`. URL slugs like `class-06` are for navigation. Never trust a route, query, browser demo identity or client score as authorization.
* Enforce owner, role, board and grade checks for every read and write. Protect files with the same policy. Use the existing session/CSRF policy, restrict allowed origins and avoid logging tokens, children’s personal data or raw recordings. Keep secrets on the server. Only public values belong in VITE variables.

## Catalogue on the wire

Discovery and Scholar already perform a GET when their catalogue URL is configured. Both append `grade` and `board`. Prefer a same-origin API path with the team's session. Cross-origin authentication needs an explicit, reviewed client and server configuration. Example request and exact top-level JSON array for an ungraded practice preview follow.

```http
GET /api/v1/catalog?grade=6&board=CBSE
```
```json
[
  {
    "id": "sub-6-sci",
    "name": "Science",
    "lessons": [
      {"id":"ls-6-cell","chapter":"Life","title":"Cells","text":"A cell is a unit of life.","lab":"cell"}
    ],
    "questions": [
      {"id":"q-6-1","unitId":"ls-6-cell","q":"Which is a unit of life?","choices":["Cell","Stone"],"answer":0,"why":"Living things consist of cells."}
    ]
  }
]
```

Return only published content for that board and grade, in display order. Use unique, stable non-empty strings across subject, lesson and question IDs. Return HTTP 200 with `[]` for an empty catalogue. A subject may have empty lessons. Omit questions when absent. Lesson text is a string. Discovery optionally accepts panels (string array) and lab names plant, circuit, graph, orbit, water, cell, geometry. Scholar accepts chapter text. For practice previews, answer is a zero-based index. **Never send a graded exam answer key in this response.** Use separate server-scored attempts and release explanations after submission.

## Proposed operations if an equivalent is missing

| Resource | Contract |
| --- | --- |
| GET /api/v1/me | Return the authenticated role and profile. Incomplete signup resumes setup. |
| GET /api/v1/me/progress | Filter by current board and grade. Return completed lesson IDs and a nullable last lesson reference. |
| PUT /api/v1/me/progress/{lessonId} | Accept subjectId, position, completed and revision. Reject stale writes and unknown or unpublished lessons. Retrying must not duplicate credit. |
| POST /api/v1/me/attempts | Accept mode and subjectId. Return attemptId, question IDs and choices, plus a server deadline when timed. |
| POST /api/v1/me/attempts/{id}/submit | Accept answers as questionId and choiceIndex pairs. Return the persisted score, total and permitted review. Use an idempotency key on retries. |
| GET /api/v1/me/attempts/{id} | Restore only the caller’s attempt or result, respecting release rules. |

Use ISO 8601 UTC timestamps. Keep progress and attempts scoped by student, board, grade and stable content IDs. On first use, or when a saved lesson is no longer published, show a valid start state. Only offer resume for valid saved progress. A transient error must not erase progress or fall back to demo data. Use 401 for expired login, 403 for forbidden access, 404 for missing records, 409 for revision conflicts and 422 for invalid fields. Return a safe message, code and request ID according to the existing error format.

## Integration checkpoint

Agree the profile, catalogue sample and route ownership first. Implement shared services once, then section modules, then wire adapters. Test two boards and two different students. Publish a new subject as Admin, refresh each relevant dashboard, verify isolation, retire that publication and check saved progress handling. Test double submission and session expiry. Include the API schema, migration and rollback notes, environment variable names, test results and unresolved dependencies in each backend pull request. Never push credentials, demo data as production records, or deploy automatically from the AI prompt.
