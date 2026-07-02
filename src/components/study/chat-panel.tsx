"use client";

import * as React from "react";
import { Copy, Lightbulb, Send, Star } from "lucide-react";

import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

export interface ChatMessage {
  role: "user" | "assistant";
  content: string;
}

interface ChatPanelProps {
  messages: ChatMessage[];
  isThinking: boolean;
  input: string;
  onInputChange: (value: string) => void;
  onSend: () => void;
  className?: string;
}

function ThinkingDots() {
  return (
    <div className="flex items-center gap-1 rounded-2xl rounded-bl-md border border-foreground/15 bg-background px-4 py-3">
      {[0, 1, 2].map((i) => (
        <span
          key={i}
          className="size-1.5 rounded-full bg-muted-foreground/60 animate-bounce"
          style={{ animationDelay: `${i * 150}ms` }}
        />
      ))}
    </div>
  );
}

function ChatPanel({
  messages,
  isThinking,
  input,
  onInputChange,
  onSend,
  className,
}: ChatPanelProps) {
  const scrollRef = React.useRef<HTMLDivElement>(null);
  const scrollAnimationRef = React.useRef<number | null>(null);
  const [favorites, setFavorites] = React.useState<Set<number>>(new Set());
  const [copiedIndex, setCopiedIndex] = React.useState<number | null>(null);

  React.useEffect(() => {
    const el = scrollRef.current;
    if (!el) return;

    if (scrollAnimationRef.current !== null) {
      cancelAnimationFrame(scrollAnimationRef.current);
    }

    const node = el;
    const start = node.scrollTop;
    const distance = node.scrollHeight - node.clientHeight - start;
    const duration = 950;
    const startTime = performance.now();

    function step(now: number) {
      const elapsed = now - startTime;
      const t = Math.min(elapsed / duration, 1);
      const eased = 1 - Math.pow(1 - t, 3); // ease-out cubic : décélération plus douce et plus longue
      node.scrollTop = start + distance * eased;
      scrollAnimationRef.current = t < 1 ? requestAnimationFrame(step) : null;
    }
    scrollAnimationRef.current = requestAnimationFrame(step);

    return () => {
      if (scrollAnimationRef.current !== null) {
        cancelAnimationFrame(scrollAnimationRef.current);
      }
    };
  }, [messages, isThinking]);

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!input.trim()) return;
    onSend();
  }

  function toggleFavorite(i: number) {
    setFavorites((prev) => {
      const next = new Set(prev);
      if (next.has(i)) {
        next.delete(i);
      } else {
        next.add(i);
      }
      return next;
    });
  }

  function handleCopy(i: number, content: string) {
    navigator.clipboard?.writeText(content);
    setCopiedIndex(i);
    window.setTimeout(() => {
      setCopiedIndex((cur) => (cur === i ? null : cur));
    }, 1500);
  }

  return (
    <div className={cn("flex h-full flex-col bg-background", className)}>
      <div className="flex items-center gap-2 border-b border-foreground/10 px-5 py-4">
        <Lightbulb className="size-4 text-foreground" />
        <p className="font-serif text-lg font-bold text-foreground">
          Tuteur IA
        </p>
      </div>

      {messages.length === 0 && !isThinking ? (
        <div className="flex flex-1 items-center justify-center px-6 text-center">
          <p className="text-sm text-muted-foreground">
            Pose une question sur cette étape — le tuteur te répond
            ci-dessous.
          </p>
        </div>
      ) : (
        <div ref={scrollRef} className="flex-1 space-y-3 overflow-y-auto px-5 py-4">
          {messages.map((message, i) =>
            message.role === "user" ? (
              <div
                key={i}
                className="flex animate-in fade-in-0 slide-in-from-bottom-2 justify-end duration-300 ease-out"
              >
                <p className="max-w-[85%] rounded-2xl rounded-br-md bg-foreground px-4 py-2.5 text-sm text-background">
                  {message.content}
                </p>
              </div>
            ) : (
              <div
                key={i}
                className="flex animate-in fade-in-0 slide-in-from-bottom-2 flex-col items-start gap-1 duration-300 ease-out"
              >
                <p className="max-w-[85%] rounded-2xl rounded-bl-md border border-foreground/15 px-4 py-2.5 text-sm text-foreground/90">
                  {message.content}
                </p>
                <div className="flex items-center gap-2 px-1">
                  <button
                    type="button"
                    aria-label="Copier la réponse"
                    title="Copier"
                    onClick={() => handleCopy(i, message.content)}
                    className="text-muted-foreground/60 transition-colors hover:text-foreground"
                  >
                    <Copy className="size-3.5" />
                  </button>
                  <button
                    type="button"
                    aria-label="Marquer comme favori"
                    title="Favori"
                    onClick={() => toggleFavorite(i)}
                    className={cn(
                      "transition-colors hover:text-foreground",
                      favorites.has(i)
                        ? "text-foreground"
                        : "text-muted-foreground/60",
                    )}
                  >
                    <Star
                      className="size-3.5"
                      fill={favorites.has(i) ? "currentColor" : "none"}
                    />
                  </button>
                  {copiedIndex === i && (
                    <span className="text-[11px] text-muted-foreground">
                      Copié
                    </span>
                  )}
                </div>
              </div>
            ),
          )}
          {isThinking && (
            <div className="flex justify-start">
              <ThinkingDots />
            </div>
          )}
        </div>
      )}

      <form
        onSubmit={handleSubmit}
        className="flex items-center gap-2 border-t border-foreground/10 p-4"
      >
        <input
          type="text"
          value={input}
          onChange={(e) => onInputChange(e.target.value)}
          placeholder="Pose une question sur cette étape…"
          className="w-full rounded-full border border-foreground/20 bg-background px-4 py-2 text-sm text-foreground placeholder:text-muted-foreground"
        />
        <Button type="submit" size="icon" aria-label="Envoyer" className="rounded-full">
          <Send className="size-4" />
        </Button>
      </form>
    </div>
  );
}

export { ChatPanel };
