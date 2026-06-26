"use client";

import * as React from "react";

import { cn } from "@/lib/utils";

interface CursorTooltipProps {
  label: string;
  children: React.ReactNode;
  className?: string;
}

function CursorTooltip({ label, children, className }: CursorTooltipProps) {
  const [pos, setPos] = React.useState({ x: 0, y: 0 });
  const [visible, setVisible] = React.useState(false);

  return (
    <div
      className={cn("relative", className)}
      onMouseEnter={() => setVisible(true)}
      onMouseLeave={() => setVisible(false)}
      onMouseMove={(e) => {
        const rect = e.currentTarget.getBoundingClientRect();
        setPos({ x: e.clientX - rect.left, y: e.clientY - rect.top });
      }}
    >
      {children}
      <span
        aria-hidden="true"
        className={cn(
          "pointer-events-none absolute z-10 -translate-x-1/2 -translate-y-full whitespace-nowrap rounded-full bg-foreground px-3 py-1 text-xs font-semibold uppercase tracking-wide text-background shadow-md transition-opacity duration-150",
          visible ? "opacity-100" : "opacity-0",
        )}
        style={{ left: pos.x, top: pos.y - 14 }}
      >
        {label}
      </span>
    </div>
  );
}

export { CursorTooltip };
