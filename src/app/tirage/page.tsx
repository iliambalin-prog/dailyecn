"use client";

import * as React from "react";
import { ArrowRight } from "lucide-react";
import Link from "next/link";
import { useRouter } from "next/navigation";

import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog";
import { Button } from "@/components/ui/button";
import { HistoryDrawer } from "@/components/dashboard/history-drawer";
import { SlotReel, ROW_HEIGHT, VISIBLE_ROWS } from "@/components/dashboard/slot-reel";
import type { EcnItem } from "@/lib/ecn-items";
import { buildMockStatusMap, pickAvailableItem } from "@/lib/item-status";
import { MOCK_ITEM_POOL } from "@/lib/mock-items";
import { cn } from "@/lib/utils";

type Phase = "spinning" | "landed" | "lifted";

const WINDOW_HEIGHT = ROW_HEIGHT * VISIBLE_ROWS;
const BUTTONS_TOP = WINDOW_HEIGHT / 2 + 90;
// Scales with viewport so the slide stays ample on desktop without pushing
// the item off-screen on narrow phones.
const SLIDE_TRANSFORM = "translateX(calc(-1 * clamp(24px, 12vw, 180px)))";

export default function TiragePage() {
  const router = useRouter();
  const [phase, setPhase] = React.useState<Phase>("spinning");
  const [todayItem, setTodayItem] = React.useState<EcnItem | null>(null);
  const [isDesktop, setIsDesktop] = React.useState(false);

  // Drawn client-side only (Math.random) to avoid SSR/client hydration
  // mismatch — same constraint as SlotReel's own reel shuffle.
  React.useEffect(() => {
    setTodayItem(pickAvailableItem(MOCK_ITEM_POOL, buildMockStatusMap()));
  }, []);

  React.useEffect(() => {
    const check = () => setIsDesktop(window.innerWidth >= 1024);
    check();
    window.addEventListener("resize", check);
    return () => window.removeEventListener("resize", check);
  }, []);

  React.useEffect(() => {
    if (phase !== "landed") return;
    const t = setTimeout(() => setPhase("lifted"), 350);
    return () => clearTimeout(t);
  }, [phase]);

  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-background px-6 py-16">
      <HistoryDrawer exit side="left" className="fixed left-4 top-4 z-50" />

      <div
        className="relative w-full max-w-2xl"
        style={{ minHeight: WINDOW_HEIGHT }}
      >
        <div
          className="flex justify-center"
          style={{
            transform: phase === "lifted" && isDesktop ? SLIDE_TRANSFORM : "translateX(0)",
            transition: "transform 900ms cubic-bezier(0.16, 1, 0.3, 1)",
          }}
        >
          <div className="relative w-full">
            {todayItem && (
              <SlotReel
                pool={MOCK_ITEM_POOL}
                target={todayItem}
                muted={false}
                onComplete={() => setPhase("landed")}
              />
            )}

            <div
              className="absolute inset-x-0 flex items-center justify-center gap-2 transition-opacity duration-500"
              aria-hidden={phase !== "lifted"}
              style={{
                top: BUTTONS_TOP,
                opacity: phase === "lifted" ? 1 : 0,
                transitionDelay: phase === "lifted" ? "250ms" : "0ms",
                pointerEvents: phase === "lifted" ? "auto" : "none",
              }}
            >
              <AlertDialog>
                <AlertDialogTrigger asChild>
                  <Button
                    variant="ghost"
                    size="sm"
                    className="text-muted-foreground"
                    tabIndex={phase === "lifted" ? undefined : -1}
                  >
                    Faire plus tard
                  </Button>
                </AlertDialogTrigger>
                <AlertDialogContent>
                  <AlertDialogHeader>
                    <AlertDialogTitle>Reporter cet item ?</AlertDialogTitle>
                    <AlertDialogDescription>
                      Il sera remis dans le tirage pour un autre jour. Tu peux
                      le retrouver à tout moment depuis « Voir tous les
                      items ».
                    </AlertDialogDescription>
                  </AlertDialogHeader>
                  <AlertDialogFooter>
                    <AlertDialogCancel>Annuler</AlertDialogCancel>
                    <AlertDialogAction onClick={() => router.push("/")}>
                      Confirmer
                    </AlertDialogAction>
                  </AlertDialogFooter>
                </AlertDialogContent>
              </AlertDialog>

              <AlertDialog>
                <AlertDialogTrigger asChild>
                  <Button
                    variant="ghost"
                    size="sm"
                    className="text-muted-foreground"
                    tabIndex={phase === "lifted" ? undefined : -1}
                  >
                    Supprimer
                  </Button>
                </AlertDialogTrigger>
                <AlertDialogContent>
                  <AlertDialogHeader>
                    <AlertDialogTitle>Supprimer cet item ?</AlertDialogTitle>
                    <AlertDialogDescription>
                      Il sera retiré du tirage quotidien. Tu peux le restaurer
                      à tout moment depuis « Voir tous les items ».
                    </AlertDialogDescription>
                  </AlertDialogHeader>
                  <AlertDialogFooter>
                    <AlertDialogCancel>Annuler</AlertDialogCancel>
                    <AlertDialogAction onClick={() => router.push("/")}>
                      Confirmer
                    </AlertDialogAction>
                  </AlertDialogFooter>
                </AlertDialogContent>
              </AlertDialog>
            </div>
          </div>
        </div>

        <Link
          href="/etude"
          aria-label="Étudier"
          aria-hidden={phase !== "lifted"}
          tabIndex={phase === "lifted" ? undefined : -1}
          className={cn(
            "absolute left-1/2 top-[460px] flex -translate-x-1/2 items-center justify-center transition-opacity duration-500",
            "sm:left-auto sm:right-4 sm:top-1/2 sm:translate-x-0 sm:-translate-y-1/2",
          )}
          style={{
            opacity: phase === "lifted" ? 1 : 0,
            transitionDelay: phase === "lifted" ? "250ms" : "0ms",
            pointerEvents: phase === "lifted" ? "auto" : "none",
          }}
        >
          <span className="flex size-14 items-center justify-center rounded-full bg-foreground text-background transition-transform duration-300 hover:scale-110 sm:size-20">
            <ArrowRight className="size-6 sm:size-8" />
          </span>
        </Link>
      </div>
    </div>
  );
}
