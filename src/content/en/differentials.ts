// Cards da seção "What I do", em inglês. Equivalente a content/pt/differentials.ts.

import type { DifferentialItem } from "../types";

export const differentials: DifferentialItem[] = [
  {
    id: "analytics-engineering",
    icon: "pipeline",
    title: "Analytics engineering",
    description:
      "ETL pipelines, dimensional modeling and medallion architecture on Microsoft Fabric; queries and analysis on the Databricks lakehouse.",
  },
  {
    id: "bi-decision",
    icon: "chart",
    title: "BI for decisions",
    description:
      "Strategic Power BI (DAX) dashboards with targets, YTD attainment and executive scorecards approved by the board.",
  },
  {
    id: "data-quality",
    icon: "shield",
    title: "Data quality and governance",
    description:
      "Business rule and KPI validation, user acceptance testing (UAT), SQL investigation of discrepancies, data catalog and lineage.",
  },
  {
    id: "automation",
    icon: "bot",
    title: "Automation",
    description:
      "Python (Flask, APIs, pyodbc), Power Automate and generative AI to remove manual work and deliver reliable data.",
  },
  {
    id: "bridge",
    icon: "bridge",
    title: "Business to tech bridge",
    description: "Translating business rules for technical teams and presenting results to leadership.",
  },
];
