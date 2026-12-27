import type { Metadata } from "next";
import HistoryExperience from "@/components/history-experience";

export const metadata: Metadata = {
  title: "Histoire en 4 Actes — Lycée Régional des Mathématiques Sadek Hamani",
  description:
    "Parcours scrollytelling : Histoire des Mathématiques, Constantine cité du savoir, Sadek Hamani et naissance du Lycée Régional des Mathématiques.",
};

export default function HistoirePage() {
  return <HistoryExperience />;
}
