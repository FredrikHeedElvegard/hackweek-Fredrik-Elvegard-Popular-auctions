import { Show, SignInButton, SignUpButton, UserButton } from "@clerk/react";
import { Link } from "@tanstack/react-router";
import { TanStackRouterDevtools } from "@tanstack/react-router-devtools";
import { useMe } from "../customHooks/useMe";

export const NavBar = () => {
  const { data, isLoading, error, isSuccess, isSignedIn } = useMe();

  return (
    <>
      <nav className="bg-nav text-cream shadow-md">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center gap-x-6 gap-y-2 px-4 py-3">
          <Link
            to="/"
            className="border-b-2 border-transparent py-1 hover:border-cream aria-[current=page]:border-auction"
          >
            All items
          </Link>
          <Link
            to="/collection"
            className="border-b-2 border-transparent py-1 hover:border-cream aria-[current=page]:border-auction"
          >
            My collection
          </Link>
          <Link
            to="/items/new"
            className="border-b-2 border-transparent py-1 hover:border-cream aria-[current=page]:border-auction"
          >
            Add Item
          </Link>
          <Link
            to="/dev"
            className="border-b-2 border-transparent py-1 hover:border-cream aria-[current=page]:border-auction"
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
                  <span>Me: {data.displayName}</span>
                  <span>Balance: {data.balance} kr</span>
                </div>
              )}
            </h3>
            <Show when="signed-out">
              <SignInButton>
                <button className="cursor-pointer rounded-lg px-4 py-2 font-semibold hover:bg-cream/10">
                  Sign in
                </button>
              </SignInButton>
              <SignUpButton>
                <button className="cursor-pointer rounded-lg bg-heat-4 px-4 py-2 font-semibold hover:brightness-110">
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
