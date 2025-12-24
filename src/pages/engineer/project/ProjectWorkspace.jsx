import { Outlet } from "react-router-dom";

/**
 * ProjectWorkspace component acts as a nested layout container 
 * for engineer project-specific views. 
 */
export default function ProjectWorkspace() {
  return (
    /* Optimization:
       - p-0 on mobile prevents double-padding when used inside AppLayout.
       - sm:p-6 restores standard spacing for larger screens.
       - min-h-0 and flex flex-col can help prevent scrolling bugs in nested flexbox.
    */
    <main className="flex-1 flex flex-col min-h-0 overflow-y-auto p-0 sm:p-6">
      <Outlet />
    </main>
  );
}