import { useLocal, useStore } from "../store/local";
export type Doc = {
  id: string;
  kind?: "Book" | "Syllabus";
  language?: string;
  fileKey?: string;
  title: string;
  filename: string;
  bytes: number;
  board: string;
  subject: string;
  grade: string;
  source: string;
  body: string;
  status: string;
  version: number;
  comment: string;
  date: string;
};
export const sampleBody =
  "Chapter 1 · Plant structures\nIdentify the root, stem and leaf. Explain how roots absorb water.\nChapter 2 · Plant growth\nObserve seed germination and record changes over six days.";
const seeded: Doc = {
  id: "science-guide",
  title: "Primary science pathway",
  filename: "primary-science-outline.txt",
  bytes: 2148,
  board: "CBSE",
  subject: "Science",
  grade: "3",
  source:
    "Unit 1: Recognise plant parts. Unit 2: Observe the growth of a seed.",
  body: sampleBody,
  status: "Pending approval",
  version: 1,
  comment: "",
  date: "2026-09-01",
};
type Audit = {
  action: string;
  item: string;
  actor: string;
  time: number;
  status: string;
};
type Version = {
  id: string;
  doc: Doc;
  author: string;
  summary: string;
  time: number;
};
type Workflow = { docs: Doc[]; audit: Audit[]; versions: Version[] };
export function useWorkflow() {
  const [state, save] = useLocal<Workflow>("workflow", {
      docs: [seeded],
      audit: [],
      versions: [],
    }),
    { profile } = useStore();
  function commit(doc: Doc, action: string) {
    const exists = state.docs.some((d) => d.id === doc.id),
      time = Date.now(),
      next = { ...doc, date: new Date().toISOString().slice(0, 10) };
    if (doc.status === "Published")
      next.version =
        Math.max(
          0,
          ...state.versions
            .filter((v) => v.doc.id === doc.id)
            .map((v) => v.doc.version),
          doc.version,
        ) + 1;
    save({
      docs: exists
        ? state.docs.map((d) => (d.id === doc.id ? next : d))
        : [next, ...state.docs],
      audit: [
        {
          action,
          item: doc.title,
          actor: profile.name,
          time,
          status: doc.status,
        },
        ...state.audit,
      ],
      versions:
        doc.status === "Published"
          ? [
              {
                id: crypto.randomUUID(),
                doc: next,
                author: profile.name,
                summary: action,
                time,
              },
              ...state.versions,
            ]
          : state.versions,
    });
  }
  const log = (action: string, item: string, status: string) =>
    save({
      ...state,
      audit: [
        { action, item, status, actor: profile.name, time: Date.now() },
        ...state.audit,
      ],
    });
  return { ...state, commit, log };
}
