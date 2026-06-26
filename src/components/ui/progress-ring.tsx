import * as React from "react";

import { cn } from "@/lib/utils";

interface PieChartProps extends React.ComponentProps<"div"> {
  value: number;
  size?: number;
}

function PieChart({ value, size = 144, className, style, ...props }: PieChartProps) {
  const clamped = Math.min(100, Math.max(0, value));

  return (
    <div
      data-slot="pie-chart"
      className={cn("rounded-full", className)}
      style={{
        width: size,
        height: size,
        background: `conic-gradient(var(--foreground) ${clamped}%, var(--border) ${clamped}% 100%)`,
        ...style,
      }}
      {...props}
    />
  );
}

export { PieChart };
