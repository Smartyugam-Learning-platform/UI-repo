import { useSession } from "../../src/store/local";
export { useLocal } from "../../src/store/local";

// Local demonstration only. Replace with an authenticated staff session.
export function useStore() {
  const { values, set, notice } = useSession();
  return { values, set, notice, profile: { id: "admin", name: "Dev" } };
}
