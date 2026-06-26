import { HistoryDrawer } from "@/components/dashboard/history-drawer";
import { PieChart } from "@/components/ui/progress-ring";

const DAYS_REMAINING = 247;
const ITEMS_DONE = 121;
const ITEMS_TOTAL = 367;
const PROGRESS = Math.round((ITEMS_DONE / ITEMS_TOTAL) * 100);

export default function DashboardPage() {
  return (
    <div className="flex h-screen flex-col overflow-hidden bg-background">
      <section className="flex h-[50vh] flex-col bg-background">
        <div className="relative mx-auto flex w-full max-w-4xl items-center justify-center px-6 pt-8 pb-6">
          <h1 className="font-logo text-5xl text-foreground sm:text-6xl">
            Daily ECN
          </h1>
          <HistoryDrawer className="absolute right-6 top-1/2 -translate-y-1/2" />
        </div>

        <div className="mx-10 border-t border-foreground/20 sm:mx-20" />

        <div className="flex flex-1 flex-wrap items-center justify-center gap-x-16 gap-y-10 px-6 py-6 sm:gap-x-24">
          <blockquote className="max-w-sm text-center">
            <p className="font-serif text-2xl font-medium italic leading-snug text-foreground sm:text-3xl">
              « Rien dans la vie n&apos;est à craindre, tout est à comprendre. »
            </p>
            <footer className="mt-3 text-sm font-semibold uppercase tracking-wide text-muted-foreground">
              — Marie Curie
            </footer>
          </blockquote>

          <div className="text-center">
            <p className="font-serif text-6xl font-bold text-foreground sm:text-7xl">
              {DAYS_REMAINING}
            </p>
            <p className="text-sm font-semibold uppercase tracking-wide text-muted-foreground">
              jours avant les ECN
            </p>
          </div>

          <PieChart value={PROGRESS} size={144} />

          <div className="text-center">
            <p className="font-serif text-6xl font-bold text-foreground sm:text-7xl">
              {ITEMS_DONE}
              <span className="text-muted-foreground">/{ITEMS_TOTAL}</span>
            </p>
            <p className="text-sm font-semibold uppercase tracking-wide text-muted-foreground">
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
