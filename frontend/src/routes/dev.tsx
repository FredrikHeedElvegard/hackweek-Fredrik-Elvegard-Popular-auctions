import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useState } from "react";

export const Route = createFileRoute("/dev")({
  component: DevStatus,
});

type Status = "checking" | "ok" | "failed";

function useApiCheck(path: string) {
  const [status, setStatus] = useState<Status>("checking");
  const [detail, setDetail] = useState("");

  useEffect(() => {
    fetch(`${import.meta.env.VITE_API_URL}${path}`)
      .then(async (res) => {
        const body: unknown = await res.json().catch(() => null);
        setDetail(JSON.stringify(body));
        setStatus(res.ok ? "ok" : "failed");
      })
      .catch((e: unknown) => {
        setDetail(e instanceof Error ? e.message : "Unknown error");
        setStatus("failed");
      });
  }, [path]);

  return { status, detail };
}

function DevStatus() {
  const api = useApiCheck("ping");
  const db = useApiCheck("ping/db");

  return (
    <div>
      <p>
        API: {api.status} {api.detail}
      </p>
      <p>
        Database: {db.status} {db.detail}
      </p>
    </div>
  );
}
