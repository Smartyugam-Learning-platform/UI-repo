# Smartyugam • Four developer handoffs

Choose your branch, then open its folder in `docs/`. Read `REPORT.md` or the Word copy and paste `PROMPT.txt` into your coding assistant with the authorized backend checkout available. See [the shared contract](docs/CONTRACT.md) first. This repo provides the frontend, with local demo data. The production backend lives separately.

| Branch | Owns | Open in the browser |
| --- | --- | --- |
| `lkg-to-5` | Little Explorers and coordination with the existing sign-in owner | / |
| `classes-6-to-8` | Discovery Studio | / |
| `classes-9-to-12` | Scholar OS | / |
| `admin` | Admin console, publishing and the shared catalogue endpoint | /admin/home |

## Run one section

Replace BRANCH with the exact name above. Start in a new directory outside your main checkout. Node 22 and npm are suitable.

```sh
git clone --single-branch --branch BRANCH https://github.com/Smartyugam-Learning-platform/UI-repo.git BRANCH
cd BRANCH/frontend
npm ci
npm run dev
```

Use the local address Vite prints. Students can choose Log in and a demo student, or Sign up and complete the setup. Admin opens a local demonstration without credentials. From your clean section checkout, use `git pull --ff-only` for updates. Run `npm run lint` and `npm run build` before handoff.

## Combine safely

These four branches share a base that omits all section folders. **Never merge one partial branch into main.** A partial checkout intentionally lacks the other sections. Keep section work under `frontend/BRANCH/` and `docs/BRANCH/`. Coordinate any changes to shared files once. Keep backend code and migrations in the backend repository.

The integrator can run the following in a fresh, full clone with all remote branches. Use a new integration branch name for each rehearsal.

```sh
git fetch origin
git switch -c integration/all-sections origin/lkg-to-5
git merge --no-ff origin/classes-6-to-8
git merge --no-ff origin/classes-9-to-12
git merge --no-ff origin/admin
git diff --stat origin/main...HEAD
cd frontend
npm ci
npm run lint
npm run build
```

Vite discovers each section entry, class config and route file automatically. Verify all 14 class choices, all four dashboards, real role checks, and the publish-to-student flow in staging. Reconcile any newer main changes there and review the full diff before proposing a single combined change. Keep deployments under team control.
