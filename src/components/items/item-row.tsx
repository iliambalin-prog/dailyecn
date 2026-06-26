"use client";

import Link from "next/link";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import type { EcnItem } from "@/lib/ecn-items";
import { STATUS_LABELS, type ItemStatus } from "@/lib/item-status";
import { cn } from "@/lib/utils";

const BADGE_VARIANT: Record<ItemStatus, "default" | "outline" | "muted" | "subtle"> = {
  completed: "default",
  studying: "outline",
  skipped: "muted",
  pending: "subtle",
};

interface ItemRowProps {
  item: EcnItem;
  status: ItemStatus;
  highlighted?: boolean;
  onPasser: () => void;
}

function ItemRow({ item, status, highlighted, onPasser }: ItemRowProps) {
  return (
    <div
      id={`item-${item.number}`}
      className={cn(
        "flex flex-col gap-3 border-b border-foreground/10 py-4 transition-colors duration-700 sm:flex-row sm:items-center sm:justify-between",
        highlighted && "bg-foreground/5",
      )}
    >
      <div className="flex items-baseline gap-3">
        <span className="shrink-0 whitespace-nowrap font-serif text-lg font-bold text-foreground">
          N° {item.number}
        </span>
        <span className="text-foreground/90">{item.title}</span>
        <Badge variant={BADGE_VARIANT[status]} className="ml-1 shrink-0">
          {STATUS_LABELS[status]}
        </Badge>
      </div>

      <div className="flex shrink-0 gap-2">
        {(status === "pending" || status === "skipped") && (
          <>
            <Button asChild size="sm">
              <Link href="/etude">Étudier</Link>
            </Button>
            <Button variant="ghost" size="sm" onClick={onPasser}>
              Passer
            </Button>
          </>
        )}

        {status === "studying" && (
          <Button asChild size="sm">
            <Link href="/etude">Reprendre</Link>
          </Button>
        )}

        {status === "completed" && (
          <>
            <Button asChild variant="outline" size="sm">
              <Link href="/etude">Revoir</Link>
            </Button>
            <Button asChild variant="ghost" size="sm">
              <Link href="/etude">Régénérer cas</Link>
            </Button>
          </>
        )}
      </div>
    </div>
  );
}

export { ItemRow };
