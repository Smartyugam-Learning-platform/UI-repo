import { classes } from "../curriculum/classes";
import { worldForGrade, type Grade } from "../curriculum/config";
import { demos, boardNames } from "../data/catalog";

export type Profile = {
  id: string;
  name: string;
  grade: Grade;
  board: string;
  world: "explorers" | "discovery" | "scholar";
};
export type Registration = Pick<Profile, "name" | "grade" | "board"> & {
  preference: string;
};

const sessionKey = "learnplay.explorers.session.v1";
const directoryKey = "learnplay.explorers.accounts.v1";
type Directory = {
  students: Profile[];
  google: Record<string, string>;
};

function directory(): Directory {
  const raw = localStorage.getItem(directoryKey);
  return raw ? JSON.parse(raw) : { students: [], google: {} };
}

export function classFor(profile: Profile) {
  return classes.find((c) => c.grade === profile.grade);
}

export function homeFor(profile: Profile) {
  const config = classFor(profile);
  if (!config) throw new Error("Unsupported class.");
  return "/" + config.world + "/" + config.id + "/home";
}

// Local demo only. Replace these operations with the team's session API.
export function demoProfiles(): Profile[] {
  return [
    ...demos,
    ...(
      [
        { id: "class6", name: "Aarav", grade: "6" },
        { id: "class7", name: "Meera", grade: "7" },
        { id: "class8", name: "Isha", grade: "8" },
        { id: "demo-class-09", name: "Nila", grade: "9" },
        { id: "demo-class-10", name: "Kabir", grade: "10" },
        { id: "demo-class-11", name: "Tara", grade: "11" },
        { id: "class12", name: "Arun", grade: "12" },
      ] as const
    ).map((d) => ({ ...d, world: worldForGrade(d.grade) })),
  ]
    .map((d) => ({ ...d, board: boardNames[0] }))
    .filter((student) => classFor(student));
}

function students(includeGoogle: boolean) {
  try {
    const accounts = directory();
    const linked = new Set(Object.values(accounts.google));
    return [
      ...accounts.students
        .map((s) => ({ ...s, world: worldForGrade(s.grade) }))
        .filter((s) => classFor(s) && (includeGoogle || !linked.has(s.id))),
      ...demoProfiles(),
    ];
  } catch {
    return demoProfiles();
  }
}

export function listStudents() {
  return students(false);
}

function startSession(profile?: Profile) {
  if (!profile) throw new Error("Student unavailable.");
  sessionStorage.setItem(sessionKey, profile.id);
  return profile;
}

export function signIn(id: string) {
  return startSession(listStudents().find((student) => student.id === id));
}

export function signInWithGoogle(key: string) {
  const accounts = directory();
  const id = accounts.google[key];
  if (!id) return null;
  return startSession(
    accounts.students.find((s) => s.id === id && classFor(s)),
  );
}

export function signUp(
  { name, grade, board }: Registration,
  googleKey?: string,
) {
  const existing = googleKey && signInWithGoogle(googleKey);
  if (existing) return existing;
  const accounts = directory();
  const profile: Profile = {
    id: crypto.randomUUID(),
    name: name.trim(),
    grade,
    board,
    world: worldForGrade(grade),
  };
  if (
    !classFor(profile) ||
    !boardNames.includes(board) ||
    profile.name.length < 2
  )
    throw new Error("Invalid student profile.");
  accounts.students.unshift(profile);
  if (googleKey) accounts.google[googleKey] = profile.id;
  localStorage.setItem(directoryKey, JSON.stringify(accounts));
  return startSession(profile);
}

export function restoreSession() {
  try {
    const id = sessionStorage.getItem(sessionKey);
    return students(true).find((student) => student.id === id) ?? null;
  } catch {
    return null;
  }
}

export function signOut() {
  sessionStorage.removeItem(sessionKey);
}

export function resetDemo() {
  signOut();
  localStorage.removeItem(directoryKey);
}
