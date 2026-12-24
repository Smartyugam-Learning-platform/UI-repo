# Smartyugam · Little Explorers

This frontend covers student login, signup and LKG through Class 5.
Run these commands from the repository root with Node.js 22 and npm.

```sh
cd frontend
npm ci
npm run dev
```

Open the URL shown by Vite. Choose a demo profile to go straight to its class dashboard. New students choose a nickname, board, class and learning preference before entering their village. Sign out from the student menu to switch profiles.

Demo profiles and progress stay in the browser. The active session is scoped to one tab. Use sample data only.

## Connecting the backend

- Replace the local account and session operations in `frontend/src/services/auth.ts` with the team's API calls. The dashboard route comes from the student's grade.
- Copy `frontend/.env.example` to `frontend/.env.local` for public configuration. Google sign-in needs a web client ID. The backend must verify Google credentials and issue sessions before production use. The API URL is reserved for that integration.
- Class pages live in `frontend/lkg-to-5/`. Shared sample lessons are supplied by `frontend/src/services/curriculum.ts`.
