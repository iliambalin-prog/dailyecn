import { ProgressRing } from "@/components/ui/progress-ring";

const DAYS_REMAINING = 247;
const ITEMS_DONE = 92;
const ITEMS_TOTAL = 367;
const PROGRESS = Math.round((ITEMS_DONE / ITEMS_TOTAL) * 100);

function formattedToday() {
  const formatted = new Intl.DateTimeFormat("fr-FR", {
    weekday: "long",
    day: "numeric",
    month: "long",
    year: "numeric",
  }).format(new Date());
  return formatted.charAt(0).toUpperCase() + formatted.slice(1);
}

export default function DashboardPage() {
  return (
    <div className="flex h-screen flex-col overflow-hidden bg-background">
      <section className="flex h-[50vh] flex-col items-center justify-center gap-8 px-6">
        <div className="flex flex-col items-center gap-1 border-y border-foreground/70 py-4">
          <h1 className="font-logo text-5xl tracking-tight text-foreground sm:text-6xl">
            Daily ECN
          </h1>
          <p className="text-xs uppercase tracking-[0.2em] text-muted-foreground">
            {formattedToday()}
          </p>
        </div>

        <p className="max-w-md text-center font-serif text-lg italic text-muted-foreground">
          « Chaque item appris aujourd&apos;hui est un patient sauvé demain. »
        </p>

        <div className="flex items-center gap-10 sm:gap-14">
          <div className="text-center">
            <p className="font-serif text-3xl font-semibold text-foreground">
              {DAYS_REMAINING}
            </p>
            <p className="text-xs uppercase tracking-wide text-muted-foreground">
              jours avant les ECN
            </p>
          </div>

          <div className="relative flex h-24 w-24 items-center justify-center">
            <ProgressRing value={PROGRESS} />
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
