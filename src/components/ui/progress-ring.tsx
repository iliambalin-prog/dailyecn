import * as React from "react";

import { cn } from "@/lib/utils";

interface PieChartProps extends React.ComponentProps<"div"> {
  value: number;
  size?: number;
}

function PieChart({ value, size = 144, className, style, ...props }: PieChartProps) {
  const clamped = Math.min(100, Math.max(0, value));
  const ringWidth = Math.max(6, Math.round(size * 0.045));
  const innerSize = size - ringWidth * 2 - 4;

  return (
    <div
      data-slot="pie-chart"
      className={cn(
        "flex items-center justify-center rounded-full border-double border-foreground shadow-[0_3px_10px_rgba(0,0,0,0.18)]",
        className,
      )}
      style={{ width: size, height: size, borderWidth: ringWidth, ...style }}
      {...props}
    >
      <div
        className="rounded-full"
        style={{
          width: innerSize,
          height: innerSize,
          background: `conic-gradient(var(--foreground) ${clamped}%, #ffffff ${clamped}% 100%)`,
          boxShadow: "inset 0 1px 4px rgba(0,0,0,0.25)",
        }}
      />
    </div>
  );
}

export { PieChart };
