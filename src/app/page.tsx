import Link from "next/link";

import { HistoryDrawer } from "@/components/dashboard/history-drawer";
import { CursorTooltip } from "@/components/ui/cursor-tooltip";
import { PieChart } from "@/components/ui/progress-ring";

const DAYS_REMAINING = 247;
const ITEMS_DONE = 121;
const ITEMS_TOTAL = 367;
const PROGRESS = Math.round((ITEMS_DONE / ITEMS_TOTAL) * 100);

export default function DashboardPage() {
  return (
    <div className="flex min-h-screen flex-col overflow-y-auto sm:h-screen bg-background">
      <section className="flex min-h-[50vh] flex-col bg-background sm:h-[50vh]">
        <div className="relative mx-auto flex w-full max-w-4xl items-center justify-center px-6 pt-6 pb-4 sm:pt-8 sm:pb-6">
          <h1 className="font-logo text-4xl text-foreground sm:text-5xl lg:text-6xl">
            Daily ECN
          </h1>
          <HistoryDrawer className="absolute right-6 top-1/2 -translate-y-1/2" />
        </div>

        <div className="mx-10 border-t border-foreground/20 sm:mx-20" />

        <div className="flex flex-1 flex-wrap items-center justify-center gap-x-8 gap-y-5 px-4 py-5 sm:gap-x-16 sm:gap-y-10 sm:py-6 lg:gap-x-24">
          <CursorTooltip label="Voir sur Wikipédia">
            <a
              href="https://fr.wikipedia.org/wiki/Marie_Curie"
              target="_blank"
              rel="noopener noreferrer"
              className="block cursor-pointer"
            >
              <blockquote className="max-w-xs text-center sm:max-w-sm">
                <p className="font-serif text-base font-medium italic leading-snug text-foreground sm:text-2xl lg:text-3xl">
                  « Rien dans la vie n&apos;est à craindre, tout est à
                  comprendre. »
                </p>
                <footer className="mt-2 text-xs font-semibold uppercase tracking-wide text-muted-foreground sm:mt-3 sm:text-sm">
                  — Marie Curie
                </footer>
              </blockquote>
            </a>
          </CursorTooltip>

          <CursorTooltip label="En savoir plus">
            <Link href="/a-propos" className="block cursor-pointer text-center">
              <p className="font-serif text-4xl font-bold text-foreground sm:text-6xl lg:text-7xl">
                {DAYS_REMAINING}
              </p>
              <p className="text-xs font-semibold uppercase tracking-wide text-muted-foreground sm:text-sm">
                jours avant les ECN
              </p>
            </Link>
          </CursorTooltip>

          <CursorTooltip label="Voir les statistiques">
            <Link href="/statistiques" className="block cursor-pointer">
              <PieChart value={PROGRESS} size={144} />
            </Link>
          </CursorTooltip>

          <CursorTooltip label="Voir tous les items">
            <Link href="/items" className="block cursor-pointer text-center">
              <p className="font-serif text-4xl font-bold text-foreground sm:text-6xl lg:text-7xl">
                {ITEMS_DONE}
                <span className="text-muted-foreground">/{ITEMS_TOTAL}</span>
              </p>
              <p className="text-xs font-semibold uppercase tracking-wide text-muted-foreground sm:text-sm">
                items complétés
              </p>
            </Link>
          </CursorTooltip>
        </div>
      </section>

      <button
        type="button"
        className="group flex min-h-[50vh] w-full items-center justify-center bg-foreground transition-colors duration-300 hover:bg-foreground/90 sm:h-[50vh]"
      >
        <span className="font-serif text-2xl font-semibold tracking-wide text-background transition-all duration-300 group-hover:scale-105 group-hover:tracking-widest sm:text-3xl lg:text-4xl">
          Tirer l&apos;item du jour
        </span>
      </button>
    </div>
  );
}
