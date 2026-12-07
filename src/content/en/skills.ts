// Categorias de competências e idiomas, em inglês. Equivalente a content/pt/skills.ts.

import type { LanguageProficiency, SkillCategory } from "../types";

export const skills: SkillCategory[] = [
  {
    id: "data-bi",
    label: "BI & Visualization",
    items: ["Power BI", "DAX", "Dimensional Modeling", "KPIs & Targets", "Executive scorecards", "Excel"],
  },
  {
    id: "data-engineering",
    label: "Data & Lakehouse",
    items: ["SQL", "Databricks", "Unity Catalog", "Microsoft Fabric", "Medallion Architecture", "ETL", "Delta Lake"],
  },
  {
    id: "quality",
    label: "Quality & Governance",
    items: ["Business rules", "UAT", "Data catalog", "Lineage", "DAX auditing", "Functional docs"],
  },
  {
    id: "backend-automation",
    label: "Automation",
    items: ["Python", "Flask", "pyodbc", "Power Automate", "REST APIs", "Web scraping"],
  },
  {
    id: "tools-cloud",
    label: "Cloud & Tools",
    items: ["Azure", "Azure DevOps", "SharePoint", "Microsoft Graph API", "AWS", "Git"],
  },
  {
    id: "ai",
    label: "Applied AI",
    items: ["Generative AI", "Azure OpenAI", "Claude", "MCP"],
  },
];

export const languages: LanguageProficiency[] = [
  { language: "Portuguese", level: "Native" },
  { language: "English", level: "Intermediate" },
  { language: "Spanish", level: "Basic" },
];
