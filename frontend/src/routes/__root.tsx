import { createRootRoute, Outlet } from "@tanstack/react-router";
import { NavBar } from "../components/NavBar.tsx";
import { ToastContainer } from "react-toastify";

export const Route = createRootRoute({
  component: RootComponent,
});

function RootComponent() {
  return (
    <>
      <NavBar />
      <main className="max-w-6xl mx-auto p-3 flex flex-col gap-3">
        <Outlet />
      </main>
      <ToastContainer />
    </>
  );
}
