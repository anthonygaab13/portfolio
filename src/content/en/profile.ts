// Textos do Hero (topo do site) em inglês. Equivalente a content/pt/profile.ts, mas em EN.
// Foto: veja avatarSrc em src/content/shared/profile-meta.ts (não aqui).

import { avatarSrc } from "../shared/profile-meta";
import type { Profile } from "../types";

export const profile: Profile = {
  name: "Anthony Gabriel",
  role: "Analytics Engineer",
  tagline: "Microsoft Fabric • Databricks • Power BI • Python • SQL | Analytics Engineering & Data Engineering",
  headline: "Reliable data and solid pipelines for faster business decisions.",
  motto:
    "I combine analysis, automation and data engineering to turn scattered information into clear, traceable decisions.",
  focusAreas: ["Data", "BI", "Automation", "Data Engineering"],
  location: "Belo Horizonte, Brazil",
  summary:
    "Analytics Engineer working independently, with Business Intelligence experience in the financial and industrial sectors: end-to-end data platforms, medallion architecture (Microsoft Fabric and Databricks), ETL pipelines and strategic dashboards. Currently at CNH Industrial, bridging business areas and data engineering on the CRM x DMS integration project for the Latin America dealer network. Still deepening my Data Engineering skills to move from analysis into building data infrastructure.",
  avatarSrc,
  cvUrl: "/cv/Anthony_Gabriel_CV_EN.pdf",
};
