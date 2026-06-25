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
        className="flex h-[50vh] flex-col bg-cover bg-center"
        style={{ backgroundImage: "url('/textures/paper-bg.jpg')" }}
      >
        <div className="relative flex items-center justify-center border-b border-foreground/15 bg-background/50 px-6 py-5 backdrop-blur-md sm:px-12">
          <h1 className="font-logo text-5xl text-foreground sm:text-6xl">
            Daily ECN
          </h1>
          <Button
            variant="outline"
            size="icon"
            aria-label="Compte"
            className="absolute right-6 top-1/2 size-11 -translate-y-1/2 rounded-full border-foreground/30 bg-background/80 hover:bg-background"
          >
            <CircleUser className="size-6" />
          </Button>
        </div>

        <div className="flex flex-1 flex-wrap items-center justify-center gap-x-14 gap-y-8 px-6 py-6 sm:gap-x-20">
          <blockquote className="max-w-xs text-center">
            <p className="font-serif text-lg italic leading-snug text-foreground">
              « Rien dans la vie n&apos;est à craindre, tout est à comprendre. »
            </p>
            <footer className="mt-2 text-xs uppercase tracking-wide text-muted-foreground">
              — Marie Curie
            </footer>
          </blockquote>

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
