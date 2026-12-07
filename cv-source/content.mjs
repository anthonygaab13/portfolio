// Conteúdo do currículo em PDF (botão "Baixar CV"), em português e inglês.
// Este arquivo é a única coisa que você precisa editar pra atualizar o CV.
// Depois de mexer aqui, rode `node cv-source/build.mjs` — ele regenera
// public/cv/Anthony_Gabriel_CV_PT.pdf e public/cv/Anthony_Gabriel_CV_EN.pdf.
//
// A estrutura espelha o site: mesmas experiências, skills e formação que estão em src/content/.
// Mantenha os dois idiomas em par (mesmas empresas, mesmas datas), como no restante do projeto.

const contact = {
  location: "Belo Horizonte, MG",
  email: "anthonygabrieleg09@gmail.com",
  phone: "+55 31 99708-3924",
  linkedin: "https://www.linkedin.com/in/anthony-gabriel-3858631b9",
  github: "https://github.com/anthonygaab13",
};

export const pt = {
  lang: "pt-BR",
  contact,
  name: "Anthony Gabriel",
  title: "Analista de Dados & BI",
  labels: {
    summary: "Resumo",
    professionalSkills: "Habilidades profissionais",
    technicalSkills: "Habilidades técnicas",
    experience: "Experiência profissional",
    education: "Educação",
    additional: "Informações adicionais",
    present: "Atual",
  },
  summary:
    "Analista de Dados e BI que transforma regra de negócio em indicador confiável, do dado de origem ao dashboard que apoia a decisão. Trabalha com Power BI (DAX), SQL, Python, Databricks e Microsoft Fabric, com experiência em mercado financeiro, indústria, construção civil e cooperativa de crédito. Na CNH, como Analista de Dados II no projeto de integração de dados CRM x DMS, é o elo entre as áreas de negócio e o time de implementação, responsável pela validação de dados e indicadores dos dashboards de vendas e faturamento da rede de concessionárias da América Latina. Antes, no mercado financeiro, construiu sobre o Microsoft Fabric pipelines de ETL, modelagem dimensional, dashboards em Power BI e uma plataforma de analytics própria em Python (Flask). Formado em Análise e Desenvolvimento de Sistemas pela PUC Minas e técnico em TI pelo SENAI.",
  professionalSkills: [
    "Business Intelligence & Analytics Engineering",
    "Qualidade e Governança de Dados",
    "Ponte entre Negócio e Tecnologia",
    "Automação de Processos",
    "Tradução de Regras de Negócio em Métricas",
  ],
  technicalSkills: [
    {
      label: "Dados & BI",
      items: "Power BI, DAX, SQL, Databricks, Unity Catalog, Microsoft Fabric, Modelagem Dimensional, Arquitetura Medallion, ETL",
    },
    {
      label: "Qualidade & Governança",
      items: "Validação de regras de negócio e KPIs, UAT, Catálogo e linhagem de dados, Auditoria DAX, Documentação funcional",
    },
    {
      label: "Automação & Backend",
      items: "Python, Flask, pyodbc, Power Automate, APIs REST, SQL Server, MySQL",
    },
    {
      label: "Ferramentas & Cloud",
      items: "Azure, Azure DevOps, Microsoft Graph API, SharePoint, AWS, Git",
    },
    { label: "IA Aplicada", items: "Azure OpenAI, Claude, MCP" },
  ],
  experience: [
    {
      company: "CNH",
      role: "Analista de Dados II",
      period: "Ago 2026 – Atual",
      bullets: [
        "Elo entre as áreas de negócio e a parceira de implementação no projeto de integração CRM x DMS, com dashboards de vendas e faturamento para a rede New Holland Construction e CASE Construction na América Latina",
        "Validação de regras de negócio, KPIs e documentação funcional dos dashboards de Pré-Vendas, Wholesale e Retail, com testes de aceite (UAT) e participação em sprints (Azure DevOps)",
        "Investigação de divergências com SQL no Databricks (medallion, Unity Catalog), incluindo o estudo de rastreabilidade entre a origem (SAP) e o dashboard de Wholesale",
        "Mapeamento de arquitetura, catálogo e linhagem da origem ao KPI; auditoria do modelo e das medidas DAX",
        "Sustentação dos fluxos de leads no Power Automate e administração de workspaces do Power BI",
        "Validação do Playbook de Governança das 10+ concessionárias da rede, backlog da próxima fase e apresentações executivas à diretoria",
        "Painel de acompanhamento em Python integrado às APIs do Azure DevOps, Outlook e SharePoint",
      ],
    },
    {
      company: "Lotus Capital",
      role: "Analista de Dados II",
      period: "Mar 2026 – Ago 2026",
      bullets: [
        "Plataforma de analytics própria em Python (Flask) consumindo Microsoft Fabric via SQL, com dashboards de AuC, NNM, captação, churn e NPS",
        "Modelagem de dados sobre Microsoft Fabric em arquitetura medallion (ingestão, tratamento e consumo)",
        "Dashboards estratégicos em Power BI (DAX) para Câmbio & Comissão, Banking e aceleração comercial, com metas e YTD",
        "Automação de pipelines em Python (pyodbc + Azure AD) e envio de relatórios periódicos",
        "Definição de métricas críticas (churn, captação, cohort) como ponte entre negócio e engenharia de dados",
        "Análises de capacidade (Fabric/Azure) e adoção de IA corporativa para a liderança",
      ],
    },
    {
      company: "Grupo Loyalty",
      role: "Analista de Relatórios e Dashboards",
      period: "Set 2025 – Mar 2026",
      bullets: [
        "Atuação em BI e Automação de Dados, evoluindo dashboards estratégicos para RH, Marketing e Operações",
        "Estruturação de indicadores em Power BI com modelagem de dados e regras de negócio",
        "Automação em Python para coleta de dados via APIs e web scraping",
        "Consolidação automática de dados em Google Sheets, reduzindo processos manuais",
        "Tratamento, validação e organização de bases para relatórios consistentes",
      ],
    },
    {
      company: "Sicoob Central Crediminas",
      role: "Estagiário de Desenvolvimento de Software",
      period: "Ago 2024 – Ago 2025",
      bullets: [
        "Análise de sistemas legados, mapeando regras de negócio e propondo melhorias estruturais",
        "Otimização de rotinas e scripts para melhoria de performance do sistema",
        "Criação e otimização de consultas SQL em MySQL, melhorando tempo de execução",
        "Integração entre aplicação e banco de dados para consistência das informações",
      ],
    },
    {
      company: "MRV&CO",
      role: "Assistente de Dados e Analytics",
      period: "Out 2023 – Mar 2024",
      bullets: [
        "Consultas SQL em banco corporativo para demandas das regionais",
        "Organização e entrega de bases de dados via planilhas e integrações com Excel",
        "Dashboards em Power BI para indicadores de construção civil",
        "Automatização de processos manuais de consolidação de dados",
        "Suporte técnico na administração e interpretação de dados dos sistemas internos",
      ],
    },
    {
      company: "MRV&CO",
      role: "Assistente de Processos",
      period: "Jan 2023 – Out 2023",
      bullets: [
        "Controle de contratos, alvarás e documentos legais no SAP",
        "Planilhas Excel com fórmulas avançadas (PROCV, SE, filtros) para dados contratuais",
        "Coleta e organização de dados dos sistemas internos",
        "Cadastro e atualização de vendedores nos sistemas corporativos",
      ],
    },
    {
      company: "MRV&CO",
      role: "Assistente Geral de Escritório",
      period: "Dez 2021 – Jan 2023",
      bullets: [
        "Elaboração de relatórios administrativos e controle de dados",
        "Criação e manutenção de cadastros e apoio às rotinas administrativas",
      ],
    },
  ],
  education: [
    { degree: "Análise e Desenvolvimento de Sistemas", institution: "PUC Minas", period: "2023 – 2025" },
    { degree: "Curso Técnico em Tecnologia da Informação", institution: "SENAI", period: "2020 – 2021" },
    { degree: "Tecnologia da Informação", institution: "Fundação Bradesco", period: "2021" },
    { degree: "Indústria 4.0", institution: "SENAI", period: "2020" },
  ],
  additional: [
    "Idiomas: Português (Nativo), Inglês (Intermediário), Espanhol (Básico)",
    "Portfólio: anthonygabriel.vercel.app",
  ],
};

export const en = {
  lang: "en",
  contact,
  name: "Anthony Gabriel",
  title: "Data & BI Analyst",
  labels: {
    summary: "Summary",
    professionalSkills: "Professional skills",
    technicalSkills: "Technical skills",
    experience: "Professional experience",
    education: "Education",
    additional: "Additional information",
    present: "Present",
  },
  summary:
    "Data and BI Analyst who turns business rules into metrics people can trust, from source data to the dashboard behind the decision. Works with Power BI (DAX), SQL, Python, Databricks and Microsoft Fabric, with experience in financial services, manufacturing, construction and a credit cooperative. At CNH, as Data Analyst II on the CRM x DMS data integration project, is the link between business areas and the implementation team, owning data and KPI validation for the sales and revenue dashboards of the Latin America dealer network. Previously, in financial services, built ETL pipelines, dimensional models, Power BI dashboards and an in-house analytics platform in Python (Flask) on Microsoft Fabric. Holds a degree in Systems Analysis and Development from PUC Minas and an IT technical degree from SENAI.",
  professionalSkills: [
    "Business Intelligence & Analytics Engineering",
    "Data Quality & Governance",
    "Bridge between Business and Technology",
    "Process Automation",
    "Translating Business Rules into Metrics",
  ],
  technicalSkills: [
    {
      label: "Data & BI",
      items: "Power BI, DAX, SQL, Databricks, Unity Catalog, Microsoft Fabric, Dimensional Modeling, Medallion Architecture, ETL",
    },
    {
      label: "Quality & Governance",
      items: "Business rule and KPI validation, UAT, Data catalog and lineage, DAX auditing, Functional documentation",
    },
    {
      label: "Automation & Backend",
      items: "Python, Flask, pyodbc, Power Automate, REST APIs, SQL Server, MySQL",
    },
    {
      label: "Tools & Cloud",
      items: "Azure, Azure DevOps, Microsoft Graph API, SharePoint, AWS, Git",
    },
    { label: "Applied AI", items: "Azure OpenAI, Claude, MCP" },
  ],
  experience: [
    {
      company: "CNH",
      role: "Data Analyst II",
      period: "Aug 2026 – Present",
      bullets: [
        "Link between business areas and the implementation partner on the CRM x DMS integration project, building sales and revenue dashboards for the New Holland Construction and CASE Construction dealer network in Latin America",
        "Validation of business rules, KPIs and functional documentation for the Pre-Sales, Wholesale and Retail dashboards, with UAT and sprint ceremonies (Azure DevOps)",
        "SQL investigation of discrepancies on Databricks (medallion, Unity Catalog), including the traceability study between source (SAP) and the Wholesale dashboard",
        "Mapping of architecture, data catalog and lineage from source to KPI; audit of the model and its DAX measures",
        "Maintenance of lead distribution flows in Power Automate and Power BI workspace administration",
        "Validation of the Governance Playbook for the 10+ dealers in the network, next-phase backlog and executive presentations to the board",
        "Python tracking dashboard integrated with the Azure DevOps, Outlook and SharePoint APIs",
      ],
    },
    {
      company: "Lotus Capital",
      role: "Data Analyst II",
      period: "Mar 2026 – Aug 2026",
      bullets: [
        "In-house analytics platform in Python (Flask) consuming Microsoft Fabric via SQL, with AuC, NNM, acquisition, churn and NPS dashboards",
        "Data modeling on Microsoft Fabric using medallion architecture (ingestion, processing and consumption)",
        "Strategic Power BI dashboards (DAX) for FX & Commission, Banking and sales acceleration, with targets and YTD",
        "Pipeline automation in Python (pyodbc + Azure AD) and scheduled report delivery",
        "Definition of critical metrics (churn, acquisition, cohort) as the bridge between business and data engineering",
        "Capacity analyses (Fabric/Azure) and corporate AI adoption assessment for leadership",
      ],
    },
    {
      company: "Grupo Loyalty",
      role: "Reports and Dashboard Analyst",
      period: "Sep 2025 – Mar 2026",
      bullets: [
        "BI and Data Automation work, evolving strategic dashboards for HR, Marketing and Operations",
        "Structured Power BI indicators with data modeling and business rules",
        "Python automation to collect data via APIs and web scraping",
        "Automatic data consolidation into Google Sheets, reducing manual processes",
        "Cleaning, validation and organization of datasets for consistent reporting",
      ],
    },
    {
      company: "Sicoob Central Crediminas",
      role: "Software Development Intern",
      period: "Aug 2024 – Aug 2025",
      bullets: [
        "Analysis of legacy systems, mapping business rules and proposing structural improvements",
        "Optimization of routines and scripts to improve system performance",
        "Creation and optimization of SQL queries in MySQL, improving execution time",
        "Integration between application and database for data consistency",
      ],
    },
    {
      company: "MRV&CO",
      role: "Data & Analytics Assistant",
      period: "Oct 2023 – Mar 2024",
      bullets: [
        "SQL queries against the corporate database to serve regional requests",
        "Organization and delivery of datasets through spreadsheets and Excel integrations",
        "Power BI dashboards for construction industry indicators",
        "Automation of manual data consolidation processes",
        "Technical support administering and interpreting data from internal systems",
      ],
    },
    {
      company: "MRV&CO",
      role: "Process Assistant",
      period: "Jan 2023 – Oct 2023",
      bullets: [
        "Management of contracts, permits and legal documents in SAP",
        "Excel spreadsheets with advanced formulas (VLOOKUP, IF, filters) for contract data",
        "Collection and organization of data from internal systems",
        "Registration and updating of vendor records in corporate systems",
      ],
    },
    {
      company: "MRV&CO",
      role: "General Office Assistant",
      period: "Dec 2021 – Jan 2023",
      bullets: [
        "Administrative reporting and data control",
        "Creation and maintenance of records and support for administrative routines",
      ],
    },
  ],
  education: [
    { degree: "Systems Analysis and Development", institution: "PUC Minas", period: "2023 – 2025" },
    { degree: "Technical Course in Information Technology", institution: "SENAI", period: "2020 – 2021" },
    { degree: "Information Technology", institution: "Fundação Bradesco", period: "2021" },
    { degree: "Industry 4.0", institution: "SENAI", period: "2020" },
  ],
  additional: [
    "Languages: Portuguese (Native), English (Intermediate), Spanish (Basic)",
    "Portfolio: anthonygabriel.vercel.app",
  ],
};
