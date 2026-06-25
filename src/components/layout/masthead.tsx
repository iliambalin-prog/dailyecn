import * as React from "react";

import { Container } from "@/components/layout/container";
import { Caption } from "@/components/ui/typography";

function formatDate(date: Date) {
  return new Intl.DateTimeFormat("fr-FR", {
    weekday: "long",
    day: "numeric",
    month: "long",
    year: "numeric",
  }).format(date);
}

interface MastheadProps {
  title?: string;
  tagline?: string;
  eyebrow?: string;
  date?: Date;
}

function Masthead({
  title = "Daily ECN",
  tagline = "Révision quotidienne des items ECN",
  eyebrow = "Édition étudiante",
  date = new Date(),
}: MastheadProps) {
  return (
    <header data-slot="masthead">
      <Container>
        <div className="flex items-center justify-between border-b py-3">
          <Caption>{formatDate(date)}</Caption>
          <Caption>{eyebrow}</Caption>
        </div>
        <div className="border-b-2 border-foreground py-6 text-center">
          <h1 className="font-serif text-4xl font-bold tracking-tight text-foreground sm:text-5xl">
            {title}
          </h1>
          <p className="mt-2 text-xs uppercase tracking-[0.2em] text-muted-foreground">
            {tagline}
          </p>
        </div>
      </Container>
    </header>
  );
}

export { Masthead };
