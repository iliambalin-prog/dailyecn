"use client";

import * as React from "react";
import { ArrowRight, Volume2, VolumeX } from "lucide-react";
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
import { SlotReel, ROW_HEIGHT, VISIBLE_ROWS } from "@/components/dashboard/slot-reel";
import { MOCK_ITEM_POOL, TODAY_ITEM } from "@/lib/mock-items";

type Phase = "spinning" | "landed" | "lifted";

const WINDOW_HEIGHT = ROW_HEIGHT * VISIBLE_ROWS;
const SLIDE_PX = 180;

export default function TiragePage() {
  const router = useRouter();
  const [phase, setPhase] = React.useState<Phase>("spinning");
  const [muted, setMuted] = React.useState(false);

  React.useEffect(() => {
    if (phase !== "landed") return;
    const t = setTimeout(() => setPhase("lifted"), 350);
    return () => clearTimeout(t);
  }, [phase]);

  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-background px-6 py-16">
      <div
        className="relative w-full max-w-2xl"
        style={{ minHeight: WINDOW_HEIGHT }}
      >
        <button
          type="button"
          aria-label={muted ? "Activer le son" : "Couper le son"}
          onClick={() => setMuted((m) => !m)}
          className="absolute right-2 top-2 text-muted-foreground transition-colors hover:text-foreground"
        >
          {muted ? <VolumeX className="size-5" /> : <Volume2 className="size-5" />}
        </button>

        <div
          className="flex justify-center"
          style={{
            transform: `translateX(${phase === "lifted" ? -SLIDE_PX : 0}px)`,
            transition: "transform 900ms cubic-bezier(0.16, 1, 0.3, 1)",
          }}
        >
          <div className="relative">
            <SlotReel
              pool={MOCK_ITEM_POOL}
              target={TODAY_ITEM}
              muted={muted}
              onComplete={() => setPhase("landed")}
            />

            <div
              className="absolute inset-x-0 flex items-center justify-center gap-2 transition-opacity duration-500"
              style={{
                top: WINDOW_HEIGHT / 2 + 90,
                opacity: phase === "lifted" ? 1 : 0,
                transitionDelay: phase === "lifted" ? "250ms" : "0ms",
                pointerEvents: phase === "lifted" ? "auto" : "none",
              }}
            >
              <AlertDialog>
                <AlertDialogTrigger asChild>
                  <Button variant="ghost" size="sm" className="text-muted-foreground">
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
                  <Button variant="ghost" size="sm" className="text-muted-foreground">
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
          className="absolute right-4 top-1/2 flex -translate-y-1/2 items-center justify-center transition-opacity duration-500"
          style={{
            opacity: phase === "lifted" ? 1 : 0,
            transitionDelay: phase === "lifted" ? "250ms" : "0ms",
            pointerEvents: phase === "lifted" ? "auto" : "none",
          }}
        >
          <span className="flex size-20 items-center justify-center rounded-full bg-foreground text-background transition-transform duration-300 hover:scale-110">
            <ArrowRight className="size-8" />
          </span>
        </Link>
      </div>
    </div>
  );
}
