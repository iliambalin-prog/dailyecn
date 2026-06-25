import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { Kicker, H2, Lead, P, Muted } from "@/components/ui/typography";
import { Container } from "@/components/layout/container";
import { Masthead } from "@/components/layout/masthead";

export default function Home() {
  return (
    <div className="flex flex-1 flex-col bg-background">
      <Masthead />
      <Container className="flex flex-col gap-8 py-10">
        <section className="flex flex-col gap-2">
          <Kicker>Item du jour</Kicker>
          <H2>Item 331 — Traumatisme crânien</H2>
          <Lead>
            Scaffold en place — Next.js, Tailwind, shadcn/ui. Design system
            (Phase 1.3) prêt pour la Phase 2.
          </Lead>
        </section>

        <Separator />

        <section className="flex flex-col gap-4">
          <P>
            Chaque matin, un item ECN tiré sans répétition, un illness script
            segmenté et un cas clinique final pour fixer les connaissances.
          </P>
          <Muted>~15 minutes par jour, 367 items, zéro répétition.</Muted>
        </section>

        <Card className="max-w-md">
          <CardHeader>
            <CardTitle className="font-serif text-2xl">
              Voir l&apos;item du jour
            </CardTitle>
          </CardHeader>
          <CardContent className="flex flex-col gap-4">
            <Muted>Un tirage par jour, sans répétition, jusqu&apos;aux ECN.</Muted>
            <div className="flex gap-3">
              <Button>Étudier</Button>
              <Button variant="outline">Passer</Button>
            </div>
          </CardContent>
        </Card>
      </Container>
    </div>
  );
}
