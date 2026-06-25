import * as React from "react";

import { cn } from "@/lib/utils";

function Kicker({ className, ...props }: React.ComponentProps<"p">) {
  return (
    <p
      data-slot="kicker"
      className={cn(
        "text-xs font-medium uppercase tracking-[0.18em] text-muted-foreground",
        className,
      )}
      {...props}
    />
  );
}

function H1({ className, ...props }: React.ComponentProps<"h1">) {
  return (
    <h1
      data-slot="h1"
      className={cn(
        "font-serif text-4xl font-semibold tracking-tight text-foreground sm:text-5xl",
        className,
      )}
      {...props}
    />
  );
}

function H2({ className, ...props }: React.ComponentProps<"h2">) {
  return (
    <h2
      data-slot="h2"
      className={cn(
        "font-serif text-3xl font-semibold tracking-tight text-foreground",
        className,
      )}
      {...props}
    />
  );
}

function H3({ className, ...props }: React.ComponentProps<"h3">) {
  return (
    <h3
      data-slot="h3"
      className={cn(
        "font-serif text-2xl font-semibold tracking-tight text-foreground",
        className,
      )}
      {...props}
    />
  );
}

function H4({ className, ...props }: React.ComponentProps<"h4">) {
  return (
    <h4
      data-slot="h4"
      className={cn(
        "font-serif text-xl font-semibold tracking-tight text-foreground",
        className,
      )}
      {...props}
    />
  );
}

function Lead({ className, ...props }: React.ComponentProps<"p">) {
  return (
    <p
      data-slot="lead"
      className={cn("text-lg text-muted-foreground leading-relaxed", className)}
      {...props}
    />
  );
}

function P({ className, ...props }: React.ComponentProps<"p">) {
  return (
    <p
      data-slot="p"
      className={cn("text-base leading-7 text-foreground", className)}
      {...props}
    />
  );
}

function Muted({ className, ...props }: React.ComponentProps<"p">) {
  return (
    <p
      data-slot="muted"
      className={cn("text-sm text-muted-foreground", className)}
      {...props}
    />
  );
}

function Caption({ className, ...props }: React.ComponentProps<"span">) {
  return (
    <span
      data-slot="caption"
      className={cn(
        "text-xs uppercase tracking-wide text-muted-foreground",
        className,
      )}
      {...props}
    />
  );
}

function Rubric({ className, ...props }: React.ComponentProps<"p">) {
  return (
    <p
      data-slot="rubric"
      className={cn(
        "text-sm uppercase tracking-wide text-muted-foreground [font-variant-numeric:oldstyle-nums]",
        className,
      )}
      {...props}
    />
  );
}

function DropCapP({ className, ...props }: React.ComponentProps<"p">) {
  return (
    <p
      data-slot="drop-cap"
      className={cn(
        "text-justify text-base leading-7 text-foreground hyphens-auto",
        "first-letter:float-left first-letter:mr-2 first-letter:mt-1 first-letter:font-serif first-letter:text-6xl first-letter:font-bold first-letter:leading-[0.8] first-letter:text-foreground",
        className,
      )}
      {...props}
    />
  );
}

function PullQuote({ className, ...props }: React.ComponentProps<"blockquote">) {
  return (
    <blockquote
      data-slot="pull-quote"
      className={cn(
        "border-y-2 border-foreground py-4 font-serif text-2xl italic leading-snug text-foreground sm:text-3xl",
        className,
      )}
      {...props}
    />
  );
}

export {
  Kicker,
  H1,
  H2,
  H3,
  H4,
  Lead,
  P,
  Muted,
  Caption,
  Rubric,
  DropCapP,
  PullQuote,
};
