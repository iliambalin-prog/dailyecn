"use client";

import * as React from "react";
import { ArrowLeft } from "lucide-react";
import Link from "next/link";

import { Button } from "@/components/ui/button";
import { ItemRow } from "@/components/items/item-row";
import { ECN_ITEMS } from "@/lib/ecn-items";
import {
  buildMockStatusMap,
  STATUS_LABELS,
  type ItemStatus,
} from "@/lib/item-status";

type FilterValue = "all" | ItemStatus;

const FILTERS: { value: FilterValue; label: string }[] = [
  { value: "all", label: "Tous" },
  { value: "pending", label: STATUS_LABELS.pending },
  { value: "studying", label: STATUS_LABELS.studying },
  { value: "completed", label: STATUS_LABELS.completed },
  { value: "skipped", label: STATUS_LABELS.skipped },
];

export default function ItemsPage() {
  const [statusMap, setStatusMap] = React.useState(buildMockStatusMap);
  const [filter, setFilter] = React.useState<FilterValue>("all");
  const [jumpValue, setJumpValue] = React.useState("");
  const [highlighted, setHighlighted] = React.useState<number | null>(null);

  const doneCount = React.useMemo(
    () => ECN_ITEMS.filter((i) => statusMap[i.number] === "completed").length,
    [statusMap],
  );

  const visibleItems = React.useMemo(
    () =>
      filter === "all"
        ? ECN_ITEMS
        : ECN_ITEMS.filter((i) => statusMap[i.number] === filter),
    [filter, statusMap],
  );

  React.useEffect(() => {
    if (highlighted == null) return;
    document
      .getElementById(`item-${highlighted}`)
      ?.scrollIntoView({ behavior: "smooth", block: "center" });
    const t = setTimeout(() => setHighlighted(null), 1600);
    return () => clearTimeout(t);
  }, [highlighted]);

  function handlePasser(number: number) {
    setStatusMap((prev) => ({ ...prev, [number]: "skipped" }));
  }

  function handleJump(e: React.FormEvent) {
    e.preventDefault();
    const n = Number(jumpValue);
    if (!Number.isInteger(n) || n < 1 || n > ECN_ITEMS.length) return;
    setFilter("all");
    setHighlighted(n);
  }

  return (
    <div className="min-h-screen bg-background px-6 py-10 sm:px-10">
      <div className="mx-auto max-w-3xl">
        <div className="flex items-center justify-between gap-4">
          <Link
            href="/"
            className="inline-flex items-center gap-2 text-sm text-muted-foreground transition-colors hover:text-foreground"
          >
            <ArrowLeft className="size-4" />
            Dashboard
          </Link>
          <p className="text-sm font-semibold uppercase tracking-wide text-muted-foreground">
            {doneCount}/{ECN_ITEMS.length} complétés
          </p>
        </div>

        <h1 className="mt-6 font-serif text-4xl font-bold text-foreground">
          Tous les items ECN
        </h1>

        <div className="mt-8 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <form onSubmit={handleJump} className="flex gap-2">
            <input
              type="number"
              min={1}
              max={ECN_ITEMS.length}
              value={jumpValue}
              onChange={(e) => setJumpValue(e.target.value)}
              placeholder="Aller à l'item n°…"
              className="w-full max-w-48 rounded-md border border-foreground/20 bg-background px-3 py-2 text-sm text-foreground outline-none focus-visible:border-foreground/50"
            />
            <Button type="submit" variant="outline">
              Aller
            </Button>
          </form>

          <div className="flex flex-wrap gap-2">
            {FILTERS.map(({ value, label }) => (
              <Button
                key={value}
                size="sm"
                variant={filter === value ? "default" : "outline"}
                onClick={() => setFilter(value)}
              >
                {label}
              </Button>
            ))}
          </div>
        </div>

        <div className="mt-8 border-t border-foreground/10">
          {visibleItems.map((item) => (
            <ItemRow
              key={item.number}
              item={item}
              status={statusMap[item.number]}
              highlighted={highlighted === item.number}
              onPasser={() => handlePasser(item.number)}
            />
          ))}
        </div>
      </div>
    </div>
  );
}
