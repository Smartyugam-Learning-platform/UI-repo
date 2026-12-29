import { lazy, Suspense } from "react";

// Keep admin screens and library samples out of the student startup bundle.
const AdminConsole = lazy(() => import("./AdminConsole"));

export default function AdminSection() {
  return (
    <Suspense
      fallback={
        <main id="main" role="status">
          Loading admin console…
        </main>
      }
    >
      <AdminConsole />
    </Suspense>
  );
}
