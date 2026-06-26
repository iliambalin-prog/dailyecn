import { ECN_ITEMS } from "@/lib/ecn-items";

export type ItemStatus = "pending" | "studying" | "completed" | "skipped";

export const TODAY_ITEM_NUMBER = 331;

// Phase 2 (frontend pur) : pas de Supabase encore, on simule une répartition
// plausible des statuts à partir du numéro d'item. À remplacer par les vraies
// données de `daily_draws` / `item_sessions` en Phase 4.
function mockStatusFor(number: number): ItemStatus {
  if (number === TODAY_ITEM_NUMBER) return "studying";
  if (number <= 121) return "completed";
  if (number % 13 === 0) return "skipped";
  return "pending";
}

export function buildMockStatusMap(): Record<number, ItemStatus> {
  const map: Record<number, ItemStatus> = {};
  for (const item of ECN_ITEMS) {
    map[item.number] = mockStatusFor(item.number);
  }
  return map;
}

export const STATUS_LABELS: Record<ItemStatus, string> = {
  pending: "À faire",
  studying: "En cours",
  completed: "Terminé",
  skipped: "Passé",
};
