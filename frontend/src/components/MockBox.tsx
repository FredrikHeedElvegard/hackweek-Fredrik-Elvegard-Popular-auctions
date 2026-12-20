import type { ReactNode } from "react";

type MockBoxProps = { name: string; className?: string; children?: ReactNode };

export const MockBox = ({ name, className = "", children }: MockBoxProps) => (
  <div
    className={`border-2 border-dashed border-gray-400 rounded p-3 ${className}`}
  >
    <p className="text-xs font-mono text-gray-500 mb-2">{name}</p>
    {children}
  </div>
);
