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
import { SlotReel } from "@/components/dashboard/slot-reel";
import { MOCK_ITEM_POOL, TODAY_ITEM } from "@/lib/mock-items";

type Phase = "spinning" | "landed" | "lifted";

export default function TiragePage() {
  const router = useRouter();
  const [phase, setPhase] = React.useState<Phase>("spinning");

  React.useEffect(() => {
    if (phase !== "landed") return;
    const t = setTimeout(() => setPhase("lifted"), 350);
    return () => clearTimeout(t);
  }, [phase]);

  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-background px-6 py-16">
      <div
        className="relative flex w-full max-w-2xl flex-col items-center"
        style={{ minHeight: 560 }}
      >
        <div
          className="transition-opacity duration-500"
          style={{ opacity: phase === "lifted" ? 0 : 1 }}
        >
          <SlotReel
            pool={MOCK_ITEM_POOL}
            target={TODAY_ITEM}
            onComplete={() => setPhase("landed")}
          />
        </div>

        <div
          className="absolute inset-0 flex items-center justify-between gap-8 transition-all duration-700 ease-out"
          style={{
            opacity: phase === "lifted" ? 1 : 0,
            transform: phase === "lifted" ? "translateY(0)" : "translateY(28px)",
          }}
        >
          <div className="text-left">
            <p className="font-serif text-4xl font-bold text-foreground sm:text-5xl">
              Item {TODAY_ITEM.number}
            </p>
            <p className="mt-2 text-lg text-muted-foreground">
              {TODAY_ITEM.title}
            </p>

            <div
              className="mt-10 flex items-center gap-2 transition-opacity duration-500"
              style={{
                opacity: phase === "lifted" ? 1 : 0,
                transitionDelay: phase === "lifted" ? "300ms" : "0ms",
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

          <Link
            href="/etude"
            aria-label="Étudier"
            className="group flex flex-shrink-0 flex-col items-center gap-2 transition-all duration-500"
            style={{
              opacity: phase === "lifted" ? 1 : 0,
              transitionDelay: phase === "lifted" ? "300ms" : "0ms",
            }}
          >
            <span className="flex size-20 items-center justify-center rounded-full bg-foreground text-background transition-transform duration-300 group-hover:scale-110">
              <ArrowRight className="size-8" />
            </span>
            <span className="text-xs font-semibold uppercase tracking-wide text-muted-foreground">
              Étudier
            </span>
          </Link>
        </div>
      </div>
    </div>
  );
}
