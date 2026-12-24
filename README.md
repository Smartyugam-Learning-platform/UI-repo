# Smartyugam · Little Explorers

This frontend covers the landing page, student login, signup and LKG through Class 5.
Run these commands from the repository root with Node.js 22 and npm.

```sh
cd frontend
npm ci
npm run dev
```

Open the URL shown by Vite. The landing page at `/` is in `frontend/src/features/Landing.tsx`. Login and signup share `frontend/src/features/Public.tsx`.

- **Log in** opens `/signin`. Select a saved or demo profile to go to its class dashboard.
- **Sign up** opens `/register`. Choose a nickname, board, class and learning preference to enter the village. Picking a class on the landing page preselects it during signup.
- **Sign out** returns to the landing page. **Switch profile** opens login. Students with an active session go straight to their dashboard when they open `/`.

Demo profiles and progress stay in the browser. The active session is scoped to one tab. Use sample data only.

## Connecting the backend

- Replace the local account and session operations in `frontend/src/services/auth.ts` with the team's API calls. The dashboard route comes from the student's grade.
- Copy `frontend/.env.example` to `frontend/.env.local` for public configuration. Google sign-in needs a web client ID. The backend must verify Google credentials and issue sessions before production use. The API URL is reserved for that integration.
- Class pages live in `frontend/lkg-to-5/`. Shared sample lessons are supplied by `frontend/src/services/curriculum.ts`.
