import { createRouter, RouterProvider } from "@tanstack/react-router";
import { Providers } from "./Providers.tsx";
import "./index.css";
import { routeTree } from "./routeTree.gen";
import { ToastContainer } from "react-toastify";

const router = createRouter({ routeTree });

declare module "@tanstack/react-router" {
  interface Register {
    router: typeof router; //Trigger workflow
  }
}

export const App = () => {
  return (
    <>
      <ToastContainer />
      <Providers>
        <RouterProvider router={router} />
      </Providers>
    </>
  );
};
