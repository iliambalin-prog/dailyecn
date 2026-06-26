import Link from "next/link";

import { Button } from "@/components/ui/button";

export default function StatistiquesPage() {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center gap-6 bg-background px-6 text-center">
      <h1 className="font-serif text-3xl font-bold text-foreground">
        Statistiques détaillées
      </h1>
      <p className="max-w-md text-muted-foreground">
        Progression, streak et historique détaillé arrivent ici — pour
        l&apos;instant, les chiffres clés sont sur le dashboard.
      </p>
      <Button asChild variant="outline">
        <Link href="/">Retour au dashboard</Link>
      </Button>
    </div>
  );
}
