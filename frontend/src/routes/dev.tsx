import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { SignInButton, UserButton, useAuth } from "@clerk/react";

export const Route = createFileRoute("/dev")({
  component: DevStatus,
});

type Status = "checking" | "ok" | "failed";

function useApiCheck(path: string, auth = false) {
  const { isLoaded, isSignedIn, getToken } = useAuth();
  const [status, setStatus] = useState<Status>("checking");
  const [detail, setDetail] = useState("");

  useEffect(() => {
    if (!isLoaded) return;

    const run = async () => {
      setStatus("checking");
      try {
        const headers: HeadersInit = {};
        if (auth) {
          const token = await getToken();
          if (token) headers.Authorization = `Bearer ${token}`;
        }

        const res = await fetch(`${import.meta.env.VITE_API_URL}${path}`, {
          headers,
        });
        const body: unknown = await res.json().catch(() => null);
        setDetail(`${res.status} ${body ? JSON.stringify(body) : ""}`);
        setStatus(res.ok ? "ok" : "failed");
      } catch (e: unknown) {
        setDetail(e instanceof Error ? e.message : "Unknown error");
        setStatus("failed");
      }
    };

    void run();
  }, [path, auth, isLoaded, isSignedIn, getToken]);

  return { status, detail };
}

function DevStatus() {
  const { isSignedIn, getToken } = useAuth();
  const api = useApiCheck("ping");
  const db = useApiCheck("ping/db");
  const user = useApiCheck("ping/auth", true);
  const admin = useApiCheck("ping/admin-only", true);

  return (
    <div>
      <div>{isSignedIn ? <UserButton /> : <SignInButton />}</div>
      <p>
        API: {api.status} {api.detail}
      </p>
      <p>
        Database: {db.status} {db.detail}
      </p>
      <p>
        Logged in: {user.status} {user.detail}
      </p>
      <p>
        Admin: {admin.status} {admin.detail}
      </p>
      <button
        className="mt-4 rounded bg-heat-4 px-4 py-2 text-white hover:brightness-110"
        onClick={async () => {
          const token = await getToken({ skipCache: true });
          await navigator.clipboard.writeText(`Bearer ${token}`);
        }}
      >
        Copy token
      </button>
    </div>
  );
}
