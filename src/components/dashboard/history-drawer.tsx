"use client";

import { CircleUser } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import { Kicker } from "@/components/ui/typography";
import { cn } from "@/lib/utils";

interface PastItem {
  number: number;
  title: string;
  date: string;
}

const PAST_ITEMS: PastItem[] = [
  { number: 328, title: "Arrêt cardio-respiratoire", date: "24 juin 2026" },
  { number: 197, title: "Diabète de type 2", date: "23 juin 2026" },
  { number: 245, title: "Embolie pulmonaire", date: "22 juin 2026" },
  { number: 156, title: "Pneumonie aiguë communautaire", date: "21 juin 2026" },
  { number: 302, title: "Accident vasculaire cérébral", date: "20 juin 2026" },
];

function HistoryDrawer({ className }: { className?: string }) {
  return (
    <Sheet>
      <SheetTrigger asChild>
        <Button
          variant="outline"
          size="icon"
          aria-label="Compte et historique"
          className={cn(
            "size-11 rounded-full border-foreground/30 bg-background/80 hover:bg-background",
            className,
          )}
        >
          <CircleUser className="size-6" />
        </Button>
      </SheetTrigger>
      <SheetContent side="right" className="w-full sm:max-w-md">
        <SheetHeader className="border-b">
          <Kicker>Historique</Kicker>
          <SheetTitle className="font-serif text-2xl">
            Items déjà étudiés
          </SheetTitle>
        </SheetHeader>

        <div className="flex flex-col gap-4 overflow-y-auto px-6 pb-6">
          {PAST_ITEMS.map((item, i) => (
            <div key={item.number}>
              {i > 0 && <Separator className="mb-4" />}
              <p className="font-serif text-lg font-semibold text-foreground">
                N° {item.number} — {item.title}
              </p>
              <p className="text-xs uppercase tracking-wide text-muted-foreground">
                {item.date}
              </p>
              <div className="mt-3 flex gap-2">
                <Button variant="outline" size="sm">
                  Revoir
                </Button>
                <Button variant="ghost" size="sm">
                  Régénérer un cas clinique
                </Button>
              </div>
            </div>
          ))}
        </div>
      </SheetContent>
    </Sheet>
  );
}

export { HistoryDrawer };
