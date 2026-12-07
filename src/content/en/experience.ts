// Texto (cargo, resumo e bullets) de cada experiência, em inglês.
// Empresa, datas e stack ficam em src/content/shared/profile-meta.ts (experienceMeta),
// casadas pelo "id". Ao adicionar um emprego novo em pt/experience.ts, adicione aqui também
// (mesmo id, texto em inglês).

import { buildExperience } from "../shared/merge";
import type { ExperienceItem } from "../types";

export const experience: ExperienceItem[] = buildExperience([
  {
    id: "cnh-industrial",
    role: "Data Analyst II",
    summary:
      "Providing BI and Analytics services to CNH on the CRM x DMS data integration project. Link between the company's business areas and the technical implementation partner, building strategic sales and revenue dashboards for the New Holland Construction and CASE Construction dealer network in Latin America.",
    bullets: [
      "Translate business rules and the business model for the implementation team, taking an active part in sprint ceremonies (Azure DevOps) and executive project sessions.",
      "Validate business rules, KPIs and functional documentation for the Pre-Sales (leads), Wholesale and Retail dashboards, including user acceptance testing (UAT).",
      "Investigate discrepancies and data quality with SQL on Databricks (Bronze/Silver/Gold medallion, Unity Catalog), including the traceability study comparing source data (SAP) with the Wholesale dashboard's analytical layer.",
      "Mapped the data architecture, data catalog and lineage from source to KPI; audited the model and its DAX measures.",
      "Maintain the Power Automate flows that distribute leads to dealers and administer Power BI workspaces.",
      "Formally validated, with leadership, the Dealer Governance Playbook that governs the relationship with the 10+ dealers in the integration.",
      "Consolidated the backlog and the BI proposal for the next phase, presenting results to the board.",
      "Built a Python tracking dashboard integrated with the Azure DevOps, Outlook and SharePoint APIs, developed with generative AI support.",
    ],
  },
  {
    id: "lotus-capital",
    role: "Data Analyst II",
    summary:
      "BI and Analytics Engineering in financial services, covering the whole data chain (data warehouse modeling, ETL pipelines, dashboards and analytics apps) for the Investments, Sales, Insurance and FX desks.",
    bullets: [
      "In-house analytics platform in Python (Flask), consuming Microsoft Fabric via SQL and rendering interactive dashboards (Chart.js) with AuC, NNM, inflows, churn, account activation and NPS.",
      "Data modeling on Microsoft Fabric with a medallion architecture (ingestion, processing, consumption), standardizing wealth management rules across teams.",
      "Strategic Power BI (DAX) dashboards for FX & Commission, Banking and sales acceleration programs, with targets, YTD attainment and executive scorecards approved by the board.",
      "Python automation of pipelines and queries (pyodbc + Azure AD), with automatic report exports and scheduled emails.",
      "Defined critical metrics (net churn, external vs. base inflows, product mix, cohort and activation), bridging business and data engineering.",
      "Infrastructure capacity (Fabric / Azure) and corporate AI adoption studies, with architecture and cost recommendations for leadership.",
    ],
  },
  {
    id: "grupo-loyalty",
    role: "Reports and Dashboard Analyst",
    summary: "BI and data automation, evolving strategic dashboards for HR, Marketing and Operations.",
    bullets: [
      "Structured Power BI indicators, organizing business rules and data models to standardize performance analysis.",
      "Python automation collecting affiliate and external platform data through APIs and web scraping.",
      "Automatic consolidation into structured datasets (Google Sheets), cutting manual work.",
      "Cleaned and validated datasets before they reached reports.",
    ],
  },
  {
    id: "sicoob",
    role: "Software Development Intern",
    summary: "Maintenance and improvement of the cooperative's legacy internal management systems.",
    bullets: [
      "Reverse-engineered legacy web applications to map business rules and propose structural improvements.",
      "Optimized routines and scripts, improving startup time and critical features.",
      "Wrote and tuned SQL queries in MySQL, reducing execution time.",
      "Supported integration between the application and the database.",
    ],
  },
  {
    id: "mrv-data-analytics",
    role: "Data & Analytics Assistant",
    summary: "Analytical queries, reporting and support for regional teams in the Land Acquisition & Permitting area.",
    bullets: [
      "SQL queries against the corporate database for regional requests.",
      "Power BI dashboards with construction industry indicators.",
      "Automated manual data consolidation processes.",
      "Go-to person for interpreting and validating internal system data.",
    ],
  },
  {
    id: "mrv-process",
    role: "Process Assistant",
    bullets: [
      "Managed contracts, permits and legal documents in SAP.",
      "Excel spreadsheets with advanced formulas (VLOOKUP, IF, filters, consolidations) for contract data.",
      "Process tracking reports and presentations.",
    ],
  },
  {
    id: "mrv-office",
    role: "General Office Assistant",
    bullets: [],
  },
]);
