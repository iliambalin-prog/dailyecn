"use client";

import * as React from "react";
import { Send } from "lucide-react";

import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

export interface ChatMessage {
  role: "user" | "assistant";
  content: string;
}

interface ChatPanelProps {
  stepTitle: string;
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
  stepTitle,
  messages,
  isThinking,
  input,
  onInputChange,
  onSend,
  className,
}: ChatPanelProps) {
  const scrollRef = React.useRef<HTMLDivElement>(null);
  const scrollAnimationRef = React.useRef<number | null>(null);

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
              <div key={i} className="flex justify-end">
                <p className="max-w-[85%] rounded-2xl rounded-br-md bg-foreground px-4 py-2.5 text-sm text-background">
                  {message.content}
                </p>
              </div>
            ) : (
              <div key={i} className="flex justify-start">
                <p className="max-w-[85%] rounded-2xl rounded-bl-md border border-foreground/15 px-4 py-2.5 text-sm text-foreground/90">
                  {message.content}
                </p>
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
