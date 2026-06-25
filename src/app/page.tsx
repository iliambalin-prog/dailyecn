import { Button } from "@/components/ui/button";
import { Rubric, H2, DropCapP, PullQuote } from "@/components/ui/typography";
import { Container } from "@/components/layout/container";
import { Masthead } from "@/components/layout/masthead";
import { Sommaire } from "@/components/layout/sommaire";

export default function Home() {
  return (
    <div className="flex flex-1 flex-col bg-background">
      <Masthead />
      <Container className="grid grid-cols-1 gap-10 py-10 lg:grid-cols-[2fr_1fr]">
        <article className="flex flex-col gap-6">
          <Rubric>N° 331 · Neurologie · Item du jour</Rubric>
          <H2>Traumatisme crânien</H2>
          <DropCapP>
            Chaque matin, un item ECN tiré sans répétition ouvre la séance :
            illness script segmenté, chat contextuel, puis un cas clinique
            pour fixer les connaissances. Quinze minutes, café compris.
          </DropCapP>
          <PullQuote>
            « Le piège classique : ne pas évoquer l&apos;hématome extradural
            devant un intervalle libre trompeur. »
          </PullQuote>
          <div className="flex gap-3 pt-2">
            <Button>Étudier</Button>
            <Button variant="outline">Passer — voir un autre jour</Button>
          </div>
        </article>

        <Sommaire
          items={[
            { label: "Terrain & facteurs prédisposants" },
            { label: "Physiopathologie / mécanisme" },
            { label: "Présentation clinique" },
            { label: "Examens complémentaires clés" },
            { label: "Traitement (grandes lignes)" },
            { label: "Pièges & perles ECN" },
          ]}
        />
      </Container>
    </div>
  );
}
