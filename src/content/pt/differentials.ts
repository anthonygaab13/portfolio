// Cards da seção "O que eu faço" (antes "Diferenciais"), em português.
// Os 5 pilares vêm do resumo do LinkedIn. "icon" escolhe o ícone do card
// (opções: pipeline, chart, shield, bot, bridge — mapeadas em components/sections/Differentials.tsx).

import type { DifferentialItem } from "../types";

export const differentials: DifferentialItem[] = [
  {
    id: "analytics-engineering",
    icon: "pipeline",
    title: "Engenharia de analytics",
    description:
      "Pipelines de ETL, modelagem dimensional e arquitetura medallion no Microsoft Fabric; consultas e análises em lakehouse Databricks.",
  },
  {
    id: "bi-decision",
    icon: "chart",
    title: "BI para decisão",
    description:
      "Dashboards estratégicos em Power BI (DAX), com metas, atingimento YTD e scorecards executivos aprovados pela diretoria.",
  },
  {
    id: "data-quality",
    icon: "shield",
    title: "Qualidade e governança",
    description:
      "Validação de regras de negócio e KPIs, testes de aceite (UAT), investigação de divergências com SQL, catálogo e linhagem de dados.",
  },
  {
    id: "automation",
    icon: "bot",
    title: "Automação",
    description:
      "Python (Flask, APIs, pyodbc), Power Automate e IA generativa para eliminar trabalho manual e entregar dados confiáveis.",
  },
  {
    id: "bridge",
    icon: "bridge",
    title: "Ponte entre negócio e tecnologia",
    description:
      "Tradução de regras de negócio para times técnicos e apresentação de resultados à liderança.",
  },
];
