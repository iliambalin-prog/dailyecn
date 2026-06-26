import { Send } from "lucide-react";

import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

interface ChatPanelProps {
  stepTitle: string;
  className?: string;
}

function ChatPanel({ stepTitle, className }: ChatPanelProps) {
  return (
    <div className={cn("flex h-full flex-col bg-background", className)}>
      <div className="border-b border-foreground/10 px-5 py-4">
        <p className="font-serif text-lg font-bold text-foreground">
          Tuteur IA
        </p>
        <p className="mt-0.5 text-xs text-muted-foreground">
          Étape en cours : {stepTitle}
        </p>
      </div>

      <div className="flex flex-1 items-center justify-center px-6 text-center">
        <p className="text-sm text-muted-foreground">
          Le chat sera disponible une fois l&apos;IA connectée (Phase 5). Tu
          pourras poser ici toute question sur l&apos;étape en cours.
        </p>
      </div>

      <div className="flex items-center gap-2 border-t border-foreground/10 p-4">
        <input
          type="text"
          disabled
          placeholder="Pose une question sur cette étape…"
          className="w-full rounded-md border border-foreground/20 bg-background px-3 py-2 text-sm text-foreground placeholder:text-muted-foreground disabled:opacity-50"
        />
        <Button size="icon" disabled aria-label="Envoyer">
          <Send className="size-4" />
        </Button>
      </div>
    </div>
  );
}

export { ChatPanel };
