export interface EcnItem {
  number: number;
  title: string;
}

export const MOCK_ITEM_POOL: EcnItem[] = [
  { number: 328, title: "Arrêt cardio-respiratoire" },
  { number: 197, title: "Diabète de type 2" },
  { number: 245, title: "Embolie pulmonaire" },
  { number: 156, title: "Pneumonie aiguë communautaire" },
  { number: 302, title: "Accident vasculaire cérébral" },
  { number: 91, title: "Asthme de l'enfant et de l'adulte" },
  { number: 134, title: "Cancer du sein" },
  { number: 222, title: "Hypertension artérielle" },
  { number: 270, title: "Pathologie thyroïdienne" },
  { number: 354, title: "Coma non traumatique" },
  { number: 182, title: "Hépatites virales" },
  { number: 359, title: "Détresse respiratoire aiguë" },
];

export const TODAY_ITEM: EcnItem = {
  number: 331,
  title: "Traumatisme crânien",
};
