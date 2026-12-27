# Smartyugam · Student frontend

This frontend covers the landing page, student login, signup and LKG through Class 12.
Run these commands from the repository root with Node.js 22 and npm.

```sh
cd frontend
npm ci
npm run dev
```

Open the URL shown by Vite. The landing page at `/` is in `frontend/src/features/Landing.tsx`. Login and signup share `frontend/src/features/Public.tsx`.

- **Log in** opens `/signin`. Select a saved or demo profile to go to its class dashboard.
- **Sign up** opens `/register`. Choose a nickname, board, class and learning preference to open your class dashboard. Picking a class on the landing page preselects it during signup.
- **Sign out** returns to the landing page. In Little Explorers, **Switch profile** opens login. Students with an active session go straight to their dashboard when they open `/`.

Demo profiles and progress stay in the browser. The active session is scoped to one tab. Use sample data only.

## Connecting the backend

- Replace the local account and session operations in `frontend/src/services/auth.ts` with the team's API calls. The dashboard route comes from the student's grade.
- Copy `frontend/.env.example` to `frontend/.env.local` for public configuration. Google sign-in needs a web client ID. The backend must verify Google credentials and issue sessions before production use. The API URL is reserved for that integration.
- LKG through Class 5 pages live in `frontend/lkg-to-5/`. Shared sample lessons are supplied by `frontend/src/services/curriculum.ts`.

## Classes 6–8

When merging into the integrated application, preserve the existing authentication, session and landing-page integrations. Add the new class choices and route students by their enrolled grade.

Each class has its own route and page files in `frontend/classes-6-to-8/class-06`, `class-07` or `class-08`. The components and catalogue adapter live in `frontend/classes-6-to-8/shared/`. Use the Class 6, 7 or 8 profile in **Log in**, or choose the class on the landing page and complete signup. The dashboard URL for Class 7 is `/discovery/class-07/home`.

Leave `VITE_DISCOVERY_CATALOG_URL` unset to use the sample catalogue. To connect a published catalogue, set it in `frontend/.env.local` to your read endpoint and restart Vite. The frontend sends a GET with query parameters `grade` and `board`. Use a same-origin endpoint for cookie sessions. The server must authorise the student, filter by class and board, and return only published content. Do not put secrets in Vite variables.

Return an ordered JSON array matching `Subject[]` in `shared/catalogue.ts`. For example, a new subject can start with one lesson.

```json
[
  {
    "id": "social-science",
    "name": "Social Science",
    "lessons": [
      { "id": "maps-01", "title": "Reading a map", "text": "A map key explains its symbols." }
    ]
  }
]
```

Use stable, unique string IDs for subjects, lessons and questions. A subject may have an empty `lessons` array. Optional fields include lesson `lab` and `panels`, and subject `questions`. Each question has an `id`, prompt `q`, string array `choices`, zero-based `answer`, explanation `why` and optional `hint` and `unitId` (lesson ID). The local practice preview checks answers in the browser.

The server response replaces all sample subjects. An empty array shows an empty class. Refresh happens on entry, window focus and every minute while visible. A failed load offers Retry. The local preview stores progress, notes, tutor history and results by profile, class and board. Tutor replies use lesson text. Live authentication, tutor responses, submitted scores and cross-device progress require the team's backend.

## Classes 9–12

Scholar OS lives in `frontend/classes-9-to-12/`. Keep the existing account and session services when merging. Extend the enrolment options and grade mapping to support `9` through `12`. The landing page preselects a grade for signup. The authenticated profile determines the dashboard, such as `/scholar/class-09/home`. Class 9 includes the visual lab and daily goals. Classes 10–12 include NEET preparation with sample content.

Set `VITE_SCHOLAR_CATALOG_URL` to the published subject endpoint and restart Vite. The read uses `grade` and `board` and accepts the array above. Lessons may include a `chapter` string. Optional questions use `q`, `choices`, zero-based `answer` and `why`. See `classes-9-to-12/shared/Catalogue.tsx` for the exact shape. Without the setting, the app uses sample data. School progress, local tutoring and demo scoring are frontend features. The team’s authenticated services should own student records and verified grading.

Run `npm run lint` and `npm run build` from `frontend/` before delivery.
