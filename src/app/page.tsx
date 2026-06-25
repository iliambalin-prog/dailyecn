import { CircleUser } from "lucide-react";

import { Button } from "@/components/ui/button";
import { ProgressRing } from "@/components/ui/progress-ring";

const DAYS_REMAINING = 247;
const ITEMS_DONE = 92;
const ITEMS_TOTAL = 367;
const PROGRESS = Math.round((ITEMS_DONE / ITEMS_TOTAL) * 100);

export default function DashboardPage() {
  return (
    <div className="flex h-screen flex-col overflow-hidden bg-background">
      <section
        className="flex h-[50vh] flex-col gap-10 bg-cover bg-center px-6 py-6 sm:px-12"
        style={{ backgroundImage: "url('/textures/paper-bg.jpg')" }}
      >
        <div className="relative flex items-center justify-center">
          <h1 className="font-logo text-3xl text-foreground sm:text-4xl">
            Daily ECN
          </h1>
          <Button
            variant="ghost"
            size="icon"
            aria-label="Compte"
            className="absolute right-0 top-1/2 -translate-y-1/2 rounded-full hover:bg-foreground/10"
          >
            <CircleUser className="size-5" />
          </Button>
        </div>

        <div className="flex flex-1 flex-col items-center justify-center gap-10 sm:flex-row sm:items-center sm:justify-between">
          <blockquote className="max-w-sm text-center sm:text-left">
            <p className="font-serif text-xl italic leading-snug text-foreground">
              « Rien dans la vie n&apos;est à craindre, tout est à comprendre. »
            </p>
            <footer className="mt-2 text-xs uppercase tracking-wide text-muted-foreground">
              — Marie Curie
            </footer>
          </blockquote>

          <div className="flex items-center gap-8 sm:gap-10">
            <div className="text-center">
              <p className="font-serif text-3xl font-semibold text-foreground">
                {DAYS_REMAINING}
              </p>
              <p className="text-xs uppercase tracking-wide text-muted-foreground">
                jours avant les ECN
              </p>
            </div>

            <div className="relative flex h-28 w-28 items-center justify-center">
              <ProgressRing value={PROGRESS} size={112} />
              <span className="absolute font-serif text-sm font-semibold text-foreground">
                {PROGRESS}%
              </span>
            </div>

            <div className="text-center">
              <p className="font-serif text-3xl font-semibold text-foreground">
                {ITEMS_DONE}
                <span className="text-muted-foreground">/{ITEMS_TOTAL}</span>
              </p>
              <p className="text-xs uppercase tracking-wide text-muted-foreground">
                items complétés
              </p>
            </div>
          </div>
        </div>
      </section>

      <button
        type="button"
        className="group flex h-[50vh] w-full items-center justify-center bg-foreground transition-colors duration-300 hover:bg-foreground/90"
      >
        <span className="font-serif text-3xl font-semibold tracking-wide text-background transition-all duration-300 group-hover:scale-105 group-hover:tracking-widest sm:text-4xl">
          Tirer l&apos;item du jour
        </span>
      </button>
    </div>
  );
}
