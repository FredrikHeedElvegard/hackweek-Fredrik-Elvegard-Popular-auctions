import type { ReactNode } from "react";

type MockBoxProps = { name: string; className?: string; children?: ReactNode };

export const MockBox = ({ name, className = "", children }: MockBoxProps) => (
  <div
    className={`border-2 border-dashed border-muted rounded bg-card text-ink p-3 ${className}`}
  >
    <p className="text-xs font-mono text-muted mb-2">{name}</p>
    {children}
  </div>
);
