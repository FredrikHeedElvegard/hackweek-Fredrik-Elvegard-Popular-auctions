import { createRootRoute, Outlet } from "@tanstack/react-router";
import { NavBar } from "../components/NavBar.tsx";

export const Route = createRootRoute({
  component: RootComponent,
});

function RootComponent() {
  return (
    <>
      <NavBar />
      <Outlet />
    </>
  );
}
