import { Video } from "lucide-react";

function VideoSuggestion({ query }: { query: string }) {
  return (
    <div className="mt-6 flex items-center gap-3 rounded-md border border-foreground/15 px-4 py-3">
      <Video className="size-5 shrink-0 text-muted-foreground" />
      <div className="flex-1">
        <p className="text-sm text-foreground/90">{query}</p>
        <p className="text-xs text-muted-foreground">
          Suggestion vidéo — lien à venir
        </p>
      </div>
    </div>
  );
}

export { VideoSuggestion };
