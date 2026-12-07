// Categorias de competências (seção "Skills") e idiomas falados, em português.
// Cada categoria vira um card com um título (label) e uma lista de badges (items).
// Pra adicionar uma categoria nova, basta adicionar um objeto ao array "skills" abaixo
// (o "id" só precisa ser único, não aparece no site).

import type { LanguageProficiency, SkillCategory } from "../types";

export const skills: SkillCategory[] = [
  {
    id: "data-bi",
    label: "BI & Visualização",
    items: ["Power BI", "DAX", "Modelagem Dimensional", "KPIs & Metas", "Scorecards executivos", "Excel"],
  },
  {
    id: "data-engineering",
    label: "Dados & Lakehouse",
    items: [
      "SQL",
      "Databricks",
      "Unity Catalog",
      "Microsoft Fabric",
      "Arquitetura Medallion",
      "ETL",
      "Delta Lake",
    ],
  },
  {
    id: "quality",
    label: "Qualidade & Governança",
    items: ["Regras de negócio", "UAT", "Catálogo de dados", "Linhagem", "Auditoria DAX", "Documentação funcional"],
  },
  {
    id: "backend-automation",
    label: "Automação",
    items: ["Python", "Flask", "pyodbc", "Power Automate", "APIs REST", "Web scraping"],
  },
  {
    id: "tools-cloud",
    label: "Cloud & Ferramentas",
    items: ["Azure", "Azure DevOps", "SharePoint", "Microsoft Graph API", "AWS", "Git"],
  },
  {
    id: "ai",
    label: "IA Aplicada",
    items: ["IA generativa", "Azure OpenAI", "Claude", "MCP"],
  },
];

// Idiomas falados, exibidos junto da seção de Formação.
export const languages: LanguageProficiency[] = [
  { language: "Português", level: "Nativo" },
  { language: "Inglês", level: "Intermediário" },
  { language: "Espanhol", level: "Básico" },
];
