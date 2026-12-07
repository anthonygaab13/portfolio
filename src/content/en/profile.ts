// Textos do Hero (topo do site) em inglês. Equivalente a content/pt/profile.ts, mas em EN.
// Foto: veja avatarSrc em src/content/shared/profile-meta.ts (não aqui).

import { avatarSrc } from "../shared/profile-meta";
import type { Profile } from "../types";

export const profile: Profile = {
  name: "Anthony Gabriel",
  role: "Data & BI Analyst",
  tagline: "Power BI (DAX) • SQL • Python • Databricks • Microsoft Fabric • Power Automate",
  headline: "I turn business rules into metrics people can trust, from source data to the dashboard behind the decision.",
  motto:
    "Analytics engineering, BI and automation in one place: fewer manual spreadsheets, more numbers leadership can rely on.",
  focusAreas: ["BI", "Analytics Engineering", "Data Quality", "Automation"],
  location: "Belo Horizonte, Brazil",
  currentStatus: "Now: Data Analyst II at CNH, CRM x DMS integration",
  summary:
    "I work with Power BI (DAX), SQL, Python, Databricks and Microsoft Fabric, with experience in financial services, manufacturing, construction and a credit cooperative. I currently provide services to CNH on the CRM x DMS data integration project, which connects the factory to its Latin America dealer network, acting as the link between business areas and the implementation team and owning data and KPI validation.",
  stats: [
    { value: "5", label: "years in corporate roles" },
    { value: "5", label: "companies" },
    { value: "4", label: "industries: finance, manufacturing, construction, co-op" },
    { value: "10+", label: "dealers in the CNH integration" },
  ],
  avatarSrc,
  cvUrl: "/cv/Anthony_Gabriel_CV_EN.pdf",
};
