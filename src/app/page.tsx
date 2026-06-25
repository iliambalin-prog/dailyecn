import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export default function Home() {
  return (
    <div className="flex flex-1 items-center justify-center bg-background px-6">
      <Card className="w-full max-w-md">
        <CardHeader>
          <CardTitle className="font-serif text-2xl">Daily ECN</CardTitle>
        </CardHeader>
        <CardContent className="flex flex-col gap-4">
          <p className="text-muted-foreground">
            Scaffold en place — Next.js, Tailwind, shadcn/ui. Prêt pour le
            design system (Phase 1.3).
          </p>
          <Button>Voir l&apos;item du jour</Button>
        </CardContent>
      </Card>
    </div>
  );
}
