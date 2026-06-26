import Link from "next/link";

import { Button } from "@/components/ui/button";

export default function AProposPage() {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center gap-6 bg-background px-6 text-center">
      <h1 className="font-serif text-3xl font-bold text-foreground">
        À propos des ECN
      </h1>
      <p className="max-w-md text-muted-foreground">
        Cette page présentera bientôt le déroulé de l&apos;examen et la
        méthode Daily ECN pour s&apos;y préparer.
      </p>
      <Button asChild variant="outline">
        <Link href="/">Retour au dashboard</Link>
      </Button>
    </div>
  );
}
