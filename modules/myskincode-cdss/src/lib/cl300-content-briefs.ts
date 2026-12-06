import type { Cl300HubSlug } from "@/components/NdYagHubLayout";

export interface Cl300ContentBriefPreset {
  id: "depilacja" | "parametry" | "porownanie" | "melasma";
  label: string;
  cluster: string;
  targetPath: Cl300HubSlug;
  phrases: readonly string[];
}

export const CL300_CONTENT_BRIEF_PRESETS: readonly Cl300ContentBriefPreset[] = [
  {
    id: "depilacja",
    label: "Depilacja ciemnych fototypów IV–VI",
    cluster: "CL300 — depilacja laserowa ciemnej skóry i fototypów IV–VI",
    targetPath: "/wiedza/cl300-depilacja-ciemnych-fototypow",
    phrases: [
      "depilacja laserowa ciemna skóra fototypy IV V VI",
      "laser hair removal dark skin Nd:YAG 1064",
      "Nd:YAG laser hair removal Fitzpatrick IV VI settings",
      "bezpieczna depilacja laserowa skóra opalona",
      "laser hair removal dark skin risks PIH",
    ],
  },
  {
    id: "parametry",
    label: "Ustawienia parametrów 755/1064 nm",
    cluster: "CL300 — ustawienia parametrów 755 nm i 1064 nm",
    targetPath: "/wiedza/cl300-ustawienia-parametrow",
    phrases: [
      "CL300 ustawienia parametrów 755 1064",
      "laser hair removal fluence pulse duration spot size",
      "alexandrite vs Nd:YAG laser settings",
      "Nd:YAG 1064 pulse width spot size fluence",
      "próba plamki depilacja laserowa parametry",
    ],
  },
  {
    id: "porownanie",
    label: "CL300 vs GentleMax Pro",
    cluster: "CL300 vs Candela GentleMax Pro — porównanie 755/1064 nm",
    targetPath: "/wiedza/cl300-vs-gentlemax-pro",
    phrases: [
      "CL300 vs GentleMax Pro",
      "GentleMax Pro specifications pulse duration spot size",
      "GentleMax Pro vs Pro Plus differences",
      "GentleMax Pro DCD air cooling",
      "aleksandryt Nd:YAG porównanie platform 755 1064",
    ],
  },
  {
    id: "melasma",
    label: "Przebarwienia i melasma 1064 nm",
    cluster: "CL300 — laser Nd:YAG 1064 nm na melasmę i przebarwienia",
    targetPath: "/wiedza/cl300-laser-na-przebarwienia-melasma",
    phrases: [
      "laser nd yag 1064 melasma",
      "laser na przebarwienia",
      "jaki laser na przebarwienia hormonalne",
      "laserowe usuwanie przebarwień 1064 nm",
      "usuwanie przebarwień laserem melasma PIH",
    ],
  },
];
