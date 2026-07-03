"use client";

import * as React from "react";
import { ChevronDown, Lightbulb, MessageCircle } from "lucide-react";

import {
  Sheet,
  SheetContent,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import { Button } from "@/components/ui/button";
import { HistoryDrawer } from "@/components/dashboard/history-drawer";
import { ChatPanel, type ChatMessage } from "@/components/study/chat-panel";
import { VideoSuggestion } from "@/components/study/video-suggestion";
import { MOCK_ILLNESS_SCRIPT } from "@/lib/illness-script";

// Phase 2 (frontend pur) : pas d'IA branchée — réponses génériques tirées au
// hasard pour simuler la conversation. À remplacer par Prompt 2 en Phase 5.
const MOCK_REPLIES = [
  "Bonne question — la vraie réponse contextualisée arrivera avec la Phase 5 (IA connectée), mais ton message est bien noté.",
  "Je ne suis pas encore branché à un modèle réel, mais cette fonctionnalité arrive bientôt. Continue d'avancer sur l'étape en attendant !",
  "Pour l'instant je ne peux pas répondre précisément à ça, mais cette question sera traitée dès l'intégration de l'IA.",
  "Excellente remarque à creuser — le tuteur pourra y répondre en détail une fois connecté à un vrai modèle.",
];

export default function EtudePage() {
  const [currentStep, setCurrentStep] = React.useState(0);
  const [messages, setMessages] = React.useState<ChatMessage[]>([]);
  const [chatInput, setChatInput] = React.useState("");
  const [isThinking, setIsThinking] = React.useState(false);
  const [chatOpen, setChatOpen] = React.useState(false);

  function handleSendMessage(content: string) {
    const trimmed = content.trim();
    if (!trimmed) return;
    setMessages((prev) => [...prev, { role: "user", content: trimmed }]);
    setChatInput("");
    setIsThinking(true);
    window.setTimeout(() => {
      const reply = MOCK_REPLIES[Math.floor(Math.random() * MOCK_REPLIES.length)];
      setMessages((prev) => [...prev, { role: "assistant", content: reply }]);
      setIsThinking(false);
    }, 4000);
  }

  function handleAskAboutParagraph(paragraph: string) {
    const prompt = `Explique en profondeur le concept suivant : « ${paragraph} »`;
    setChatInput(prompt);
    setChatOpen(true);
    window.setTimeout(() => handleSendMessage(prompt), 200);
  }

  const steps = MOCK_ILLNESS_SCRIPT.steps;
  const step = steps[currentStep];
  const isLast = currentStep === steps.length - 1;
  const progress = ((currentStep + 1) / steps.length) * 100;

  return (
    <div className="flex min-h-screen flex-col bg-background lg:flex-row">
      <HistoryDrawer exit side="left" className="fixed left-4 top-4 z-50" />

      <div className="flex-1">
        <div className="mx-auto max-w-2xl px-6 py-10 pb-28 sm:px-10 lg:pb-16">
          <p className="text-sm font-semibold uppercase tracking-wide text-muted-foreground">
            Item {MOCK_ILLNESS_SCRIPT.itemNumber}
          </p>
          <h1 className="mt-1 font-serif text-3xl font-bold text-foreground sm:text-4xl">
            {MOCK_ILLNESS_SCRIPT.itemTitle}
          </h1>

          <div className="mt-6">
            <div className="h-1.5 w-full overflow-hidden rounded-full bg-foreground/10">
              <div
                className="h-full bg-foreground transition-all duration-500"
                style={{ width: `${progress}%` }}
              />
            </div>
            <p className="mt-2 text-xs font-semibold uppercase tracking-wide text-muted-foreground">
              Étape {currentStep + 1}/{steps.length}
            </p>
          </div>

          <div key={currentStep} className="mt-10">
            <h2 className="font-serif text-2xl font-bold text-foreground">
              {currentStep + 1}. {step.title}
            </h2>

            <div className="mt-4 space-y-4">
              {step.paragraphs.map((paragraph, i) => (
                <p key={i} className="leading-relaxed text-foreground/90">
                  {paragraph}{" "}
                  <button
                    type="button"
                    aria-label="Demander au tuteur IA d'expliquer ce paragraphe"
                    onClick={() => handleAskAboutParagraph(paragraph)}
                    className="inline-flex translate-y-0.5 text-muted-foreground transition-colors hover:text-foreground"
                  >
                    <Lightbulb className="size-4" />
                  </button>
                </p>
              ))}
            </div>

            <VideoSuggestion query={step.videoQuery} />

            {isLast ? (
              <div className="mt-10 flex flex-col items-center gap-2 text-center">
                <p className="font-serif text-xl font-bold text-foreground">
                  Illness script terminé
                </p>
                <p className="text-sm text-muted-foreground">
                  Le cas clinique arrive bientôt.
                </p>
              </div>
            ) : (
              <div className="mt-10 flex flex-col items-center gap-3">
                <ChevronDown className="size-5 text-muted-foreground" />
                <Button size="lg" onClick={() => setCurrentStep((s) => s + 1)}>
                  Suivant
                </Button>
              </div>
            )}
          </div>
        </div>
      </div>

      <div className="hidden border-l border-foreground/10 lg:block lg:w-96 lg:shrink-0">
        <div className="sticky top-0 h-screen">
          <ChatPanel
            messages={messages}
            isThinking={isThinking}
            input={chatInput}
            onInputChange={setChatInput}
            onSend={() => handleSendMessage(chatInput)}
          />
        </div>
      </div>

      <div className="fixed inset-x-0 bottom-0 z-40 border-t border-foreground/10 bg-background p-3 lg:hidden">
        <Sheet open={chatOpen} onOpenChange={setChatOpen}>
          <SheetTrigger asChild>
            <button
              type="button"
              className="flex w-full items-center gap-2 rounded-md border border-foreground/20 px-3 py-2.5 text-left text-sm text-muted-foreground transition-colors hover:border-foreground/40"
            >
              <MessageCircle className="size-4 shrink-0" />
              Poser une question au tuteur IA…
            </button>
          </SheetTrigger>
          <SheetContent side="bottom" className="h-[80vh] p-0">
            <SheetTitle className="sr-only">Tuteur IA</SheetTitle>
            <ChatPanel
              messages={messages}
              isThinking={isThinking}
              input={chatInput}
              onInputChange={setChatInput}
              onSend={() => handleSendMessage(chatInput)}
              className="pt-2"
            />
          </SheetContent>
        </Sheet>
      </div>
    </div>
  );
}
