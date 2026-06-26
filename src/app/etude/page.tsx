import Link from "next/link";

import { Button } from "@/components/ui/button";

export default function EtudePage() {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center gap-6 bg-background px-6 text-center">
      <h1 className="font-serif text-3xl font-bold text-foreground">
        Page d&apos;étude
      </h1>
      <p className="max-w-md text-muted-foreground">
        L&apos;illness script segmenté, le chat contextuel et le cas clinique
        arrivent ici (Phase 2.3).
      </p>
      <Button asChild variant="outline">
        <Link href="/">Retour au dashboard</Link>
      </Button>
    </div>
  );
}
