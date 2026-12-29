export { boardNames, gradeName } from "../../src/data/catalog";
export const worlds = { admin: "Admin console" };
export type World = "admin";
export const pages: Record<World, Record<string, string>> = {
  admin: {
    home: "Dashboard",
    curriculum: "Curriculum",
    library: "Library",
    repository: "All uploads",
    upload: "Upload material",
    extraction: "File preview",
    verification: "Review material",
    approvals: "Approvals",
    versions: "Version history",
    users: "Users",
    moderation: "Issue review",
    subscription: "Subscriptions",
    analytics: "Analytics",
    audit: "Audit logs",
    settings: "Settings",
  },
};
export const activeDemos = [
  { id: "lkg", name: "Mira", grade: "LKG", world: "explorers" },
  { id: "class3", name: "Leo", grade: "3", world: "explorers" },
  { id: "class5", name: "Anya", grade: "5", world: "explorers" },
  { id: "class8", name: "Isha", grade: "8", world: "discovery" },
  { id: "demo-class-09", name: "Nila", grade: "9", world: "scholar" },
  { id: "demo-class-10", name: "Kabir", grade: "10", world: "scholar" },
  { id: "demo-class-11", name: "Tara", grade: "11", world: "scholar" },
  { id: "class12", name: "Arun", grade: "12", world: "scholar" },
  { id: "admin", name: "Dev", grade: "", world: "admin" },
];
