"use client";

import {
  ArrowLeft,
  ChartPie,
  HelpCircle,
  List,
  LogOut,
  Mail,
  Menu,
  Settings,
  Shuffle,
  User,
} from "lucide-react";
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
import { Separator } from "@/components/ui/separator";
import {
  Sheet,
  SheetContent,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import { Kicker } from "@/components/ui/typography";
import { ECN_ITEMS } from "@/lib/ecn-items";
import { cn } from "@/lib/utils";

// Derniers items marqués "Terminé" dans le mock de statuts (cf. item-status.ts) —
// titres tirés de la vraie nomenclature, dates de démo décroissantes.
const PAST_ITEM_NUMBERS = [121, 120, 119, 118, 117];
const PAST_DATES = [
  "24 juin 2026",
  "23 juin 2026",
  "22 juin 2026",
  "21 juin 2026",
  "20 juin 2026",
];

const PAST_ITEMS = PAST_ITEM_NUMBERS.map((number, i) => {
  const item = ECN_ITEMS.find((it) => it.number === number)!;
  return { number: item.number, title: item.title, date: PAST_DATES[i] };
});

const MORE_LINKS = [
  { label: "Statistiques", icon: ChartPie, href: "/statistiques" },
  { label: "Compte", icon: User, href: "/compte" },
  { label: "Paramètres", icon: Settings, href: "/parametres" },
  { label: "Aide", icon: HelpCircle, href: "/aide" },
  { label: "Nous contacter", icon: Mail, href: "/contact" },
];

function ChapterTitle({
  children,
  className,
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <h2
      className={cn("font-serif text-xl font-bold text-foreground", className)}
    >
      {children}
    </h2>
  );
}

function HistoryDrawer({
  className,
  exit = false,
  side = "right",
}: {
  className?: string;
  exit?: boolean;
  side?: "left" | "right";
}) {
  const router = useRouter();

  return (
    <Sheet>
      <SheetTrigger asChild>
        <Button
          variant="outline"
          size="icon"
          aria-label="Ouvrir le menu"
          className={cn(
            "size-11 rounded-full border-foreground/30 bg-background/80 transition-colors hover:bg-foreground/10",
            className,
          )}
        >
          <Menu className="size-5" />
        </Button>
      </SheetTrigger>
      <SheetContent
        side={side}
        className="w-full overflow-y-auto sm:max-w-md"
      >
        <SheetTitle className="sr-only">Menu de navigation</SheetTitle>

        <div className="flex flex-col gap-4 px-6 pt-10">
          {exit && (
            <>
              <AlertDialog>
                <AlertDialogTrigger asChild>
                  <Button size="lg" className="w-full gap-2 text-base">
                    <ArrowLeft className="size-5" />
                    Sortir
                  </Button>
                </AlertDialogTrigger>
                <AlertDialogContent>
                  <AlertDialogHeader>
                    <AlertDialogTitle>Quitter cette page ?</AlertDialogTitle>
                    <AlertDialogDescription>
                      Tu retrouveras cet item à tout moment dans
                      l&rsquo;historique, depuis ce même menu.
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
              <Separator />
            </>
          )}

          <ChapterTitle>Révisions</ChapterTitle>

          <Button size="lg" className="w-full gap-2">
            <Shuffle className="size-4" />
            Générer un cas clinique aléatoire
          </Button>

          <Kicker className="mt-2">Cas déjà vus</Kicker>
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

          <Button asChild size="lg" className="w-full gap-2">
            <Link href="/items">
              <List className="size-4" />
              Voir tous les items
            </Link>
          </Button>
        </div>

        <Separator className="my-4" />

        <div className="flex flex-col gap-1 px-6 pb-6">
          <ChapterTitle className="mb-2">Autres</ChapterTitle>
          {MORE_LINKS.map(({ label, icon: Icon, href }) => (
            <Button
              key={label}
              asChild
              variant="ghost"
              className="justify-start gap-3"
            >
              <Link href={href}>
                <Icon className="size-4" />
                {label}
              </Link>
            </Button>
          ))}

          <Button variant="ghost" className="justify-start gap-3">
            <LogOut className="size-4" />
            Déconnexion
          </Button>
        </div>
      </SheetContent>
    </Sheet>
  );
}

export { HistoryDrawer };
