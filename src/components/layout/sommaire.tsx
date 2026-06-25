import * as React from "react";

import { cn } from "@/lib/utils";
import { Caption } from "@/components/ui/typography";

interface SommaireItem {
  label: string;
  done?: boolean;
}

interface SommaireProps {
  items: SommaireItem[];
  title?: string;
}

function Sommaire({ items, title = "Sommaire du jour" }: SommaireProps) {
  return (
    <aside data-slot="sommaire" className="border-t-2 border-foreground pt-4">
      <Caption className="mb-3 block">{title}</Caption>
      <ol className="flex flex-col gap-3">
        {items.map((item, i) => (
          <li key={item.label} className="flex items-baseline gap-2 text-sm">
            <span className="font-serif text-muted-foreground [font-variant-numeric:oldstyle-nums]">
              {i + 1}.
            </span>
            <span
              className={cn(
                "whitespace-nowrap",
                item.done ? "text-muted-foreground line-through" : "text-foreground",
              )}
            >
              {item.label}
            </span>
            <span className="-translate-y-0.5 flex-1 border-b border-dotted border-border" />
          </li>
        ))}
      </ol>
    </aside>
  );
}

export { Sommaire };
