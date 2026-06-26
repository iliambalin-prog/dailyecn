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
        width: `min(${size}px, 24vw)`,
        height: `min(${size}px, 24vw)`,
        background: `conic-gradient(#000000 ${clamped}%, #ffffff ${clamped}% 100%)`,
        ...style,
      }}
      {...props}
    />
  );
}

export { PieChart };
