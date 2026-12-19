import type { ReactNode } from "react";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { ReactQueryDevtools } from "@tanstack/react-query-devtools";
import { ClerkProvider } from "@clerk/react";

const queryClient = new QueryClient();

type ProvidersProps = { children: ReactNode };

//Wrap everything in Clerk providers
export const Providers = ({ children }: ProvidersProps) => {
  return (
    <>
      <ClerkProvider>
        <QueryClientProvider client={queryClient}>
          {import.meta.env.DEV && <ReactQueryDevtools initialIsOpen={false} />}
          {children}
        </QueryClientProvider>
      </ClerkProvider>
    </>
  );
};
