import Link from "next/link";

import { Button } from "@/components/ui/button";

export default function ItemsPage() {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center gap-6 bg-background px-6 text-center">
      <h1 className="font-serif text-3xl font-bold text-foreground">
        Tous les items ECN
      </h1>
      <p className="max-w-md text-muted-foreground">
        La liste complète des 367 items, avec leur statut, arrivera ici.
      </p>
      <Button asChild variant="outline">
        <Link href="/">Retour au dashboard</Link>
      </Button>
    </div>
  );
}
