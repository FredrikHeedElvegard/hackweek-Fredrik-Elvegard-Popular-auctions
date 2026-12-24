import { Show, SignInButton, SignUpButton, UserButton } from "@clerk/react";
import { Link } from "@tanstack/react-router";
import { TanStackRouterDevtools } from "@tanstack/react-router-devtools";
import { useMe } from "../customHooks/useMe";

export const NavBar = () => {
  const { data, isLoading, error, isSuccess, isSignedIn } = useMe();

  return (
    <>
      <nav className="bg-ink text-white shadow-md">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center gap-x-6 gap-y-2 px-4 py-3">
          <Link
            to="/"
            className="border-b-2 border-transparent py-1 hover:border-white aria-[current=page]:border-accent"
          >
            All items
          </Link>
          <Link
            to="/collection"
            className="border-b-2 border-transparent py-1 hover:border-white aria-[current=page]:border-accent"
          >
            My collection
          </Link>
          <Link
            to="/items/new"
            className="border-b-2 border-transparent py-1 hover:border-white aria-[current=page]:border-accent"
          >
            Add Item
          </Link>
          <Link
            to="/dev"
            className="border-b-2 border-transparent py-1 hover:border-white aria-[current=page]:border-accent"
          >
            Dev Checks
          </Link>
          <div className="ml-auto flex items-center gap-3">
            <h3>{!isSignedIn && "Sign in to see balance"}</h3>
            <h3>{isLoading && "Loading balance..."}</h3>
            <h3>{error && "Error: " + error.message}</h3>
            <h3>
              {data && isSuccess && (
                <div className="flex gap-6">
                  <span>User: {data.displayName}</span>
                  <span>Balance: {data.balance} kr</span>
                </div>
              )}
            </h3>
            <Show when="signed-out">
              <SignInButton>
                <button className="cursor-pointer rounded-lg px-4 py-2 font-semibold hover:bg-white/10">
                  Sign in
                </button>
              </SignInButton>
              <SignUpButton>
                <button className="cursor-pointer rounded-lg bg-accent px-4 py-2 font-semibold hover:brightness-110">
                  Sign up
                </button>
              </SignUpButton>
            </Show>
            <Show when="signed-in">
              <UserButton />
            </Show>
          </div>
        </div>
      </nav>
      <TanStackRouterDevtools />
    </>
  );
};
