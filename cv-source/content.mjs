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
  title: "Analytics Engineer",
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
    "Profissional de Business Intelligence e Analytics Engineering com experiência nos setores financeiro e industrial, construindo plataformas de dados de ponta a ponta, da modelagem no data warehouse à entrega do indicador. Na CNH Industrial, atua como elo entre as áreas de negócio e a equipe de implementação técnica no projeto de integração de dados CRM x DMS, apoiando dashboards estratégicos de faturamento e vendas para a rede de concessionários da América Latina sobre Databricks em arquitetura medallion. Antes, no mercado financeiro, desenvolveu sobre o Microsoft Fabric pipelines de ETL, modelagem dimensional, dashboards em Power BI (DAX) e uma aplicação de analytics própria em Python (Flask). Está aprofundando conhecimento em Engenharia de Dados para evoluir de análise para construção de infraestrutura de dados. Formado em Análise e Desenvolvimento de Sistemas pela PUC Minas, atua na interseção entre dados, tecnologia e negócio.",
  professionalSkills: [
    "Business Intelligence & Analytics Engineering",
    "Engenharia de Dados & Modelagem",
    "Ponte entre Negócio e Tecnologia",
    "Automação de Processos",
    "Tradução de Regras de Negócio em Métricas",
  ],
  technicalSkills: [
    {
      label: "Dados & BI",
      items: "Microsoft Fabric, Power BI, DAX, Analytics Engineering, Modelagem Dimensional, Arquitetura Medallion, ETL",
    },
    {
      label: "Engenharia de Dados",
      items: "Databricks, Apache Spark, Delta Lake, Pipelines de Dados, Modelagem de Dados",
    },
    {
      label: "Automação & Backend",
      items: "Python, Flask, pyodbc, SQL, SQL Server, MySQL, APIs REST",
    },
    {
      label: "Ferramentas & Cloud",
      items: "Azure, Azure DevOps, Microsoft Graph API, SharePoint, AWS, Git",
    },
    { label: "IA Aplicada", items: "Azure OpenAI, Claude, MCP" },
  ],
  experience: [
    {
      company: "CNH Industrial",
      role: "Analytics Engineer II",
      period: "Ago 2026 – Atual",
      bullets: [
        "BI e Analytics no projeto de integração de dados CRM x DMS, apoiando dashboards estratégicos de faturamento e vendas para a rede de concessionários New Holland Construction e CASE Construction na América Latina",
        "Ponte entre negócio e tecnologia, traduzindo regras e modelo de negócio para a equipe de implementação, com participação em cerimônias de sprint e sessões executivas do projeto",
        "Investigação e reconciliação de dados do dashboard de Wholesale (fábrica → concessionária) no estudo de rastreabilidade entre a origem (SAP) e a camada analítica (Databricks/EDS)",
        "Mapeamento da arquitetura de dados corporativa sobre Databricks (medallion Bronze/Silver/Gold) para diagnóstico de divergências entre sistemas de origem e dashboards",
        "Validação do Playbook de Governança de Concessionários com a liderança e onboarding nas frentes conectadas ao CRM (Vendas, Marketing, Rede, Arquitetura & Integrações, Data & Innovation, LGPD)",
      ],
    },
    {
      company: "Lotus Capital",
      role: "Data Analyst | Pleno",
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
      role: "Reports and Dashboard Analyst | Junior",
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
    "Foco atual: aprofundamento em Engenharia de Dados (Databricks, Apache Spark, Delta Lake, arquitetura de pipelines) e IA aplicada a dados",
  ],
};

export const en = {
  lang: "en",
  contact,
  name: "Anthony Gabriel",
  title: "Analytics Engineer",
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
    "Business Intelligence and Analytics Engineering professional with experience in the financial and industrial sectors, building end-to-end data platforms, from data warehouse modeling to delivering the final metric. At CNH Industrial, acts as the bridge between business areas and the technical implementation team on the CRM x DMS data integration project, supporting strategic revenue and sales dashboards for the Latin America dealer network on Databricks with a medallion architecture. Previously, in the financial market, built ETL pipelines, dimensional models, Power BI (DAX) dashboards and an in-house analytics application in Python (Flask) on top of Microsoft Fabric. Currently deepening Data Engineering skills to move from analysis into building data infrastructure. Holds a degree in Systems Analysis and Development from PUC Minas and works at the intersection of data, technology and business.",
  professionalSkills: [
    "Business Intelligence & Analytics Engineering",
    "Data Engineering & Modeling",
    "Bridge between Business and Technology",
    "Process Automation",
    "Translating Business Rules into Metrics",
  ],
  technicalSkills: [
    {
      label: "Data & BI",
      items: "Microsoft Fabric, Power BI, DAX, Analytics Engineering, Dimensional Modeling, Medallion Architecture, ETL",
    },
    {
      label: "Data Engineering",
      items: "Databricks, Apache Spark, Delta Lake, Data Pipelines, Data Modeling",
    },
    {
      label: "Automation & Backend",
      items: "Python, Flask, pyodbc, SQL, SQL Server, MySQL, REST APIs",
    },
    {
      label: "Tools & Cloud",
      items: "Azure, Azure DevOps, Microsoft Graph API, SharePoint, AWS, Git",
    },
    { label: "Applied AI", items: "Azure OpenAI, Claude, MCP" },
  ],
  experience: [
    {
      company: "CNH Industrial",
      role: "Analytics Engineer II",
      period: "Aug 2026 – Present",
      bullets: [
        "BI and Analytics on the CRM x DMS data integration project, supporting strategic revenue and sales dashboards for the New Holland Construction and CASE Construction dealer network in Latin America",
        "Bridge between business and technology, translating business rules and model for the implementation team, with participation in sprint ceremonies and executive project sessions",
        "Data investigation and reconciliation for the Wholesale dashboard (factory → dealer) in the traceability study between source (SAP) and the analytical layer (Databricks/EDS)",
        "Mapping of the corporate data architecture on Databricks (Bronze/Silver/Gold medallion) to diagnose discrepancies between source systems and dashboards",
        "Validation of the Dealer Governance Playbook with leadership and onboarding across the areas connected to the CRM (Sales, Marketing, Network, Architecture & Integrations, Data & Innovation, Data Privacy)",
      ],
    },
    {
      company: "Lotus Capital",
      role: "Mid-level Data Analyst",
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
      role: "Reports and Dashboard Analyst | Junior",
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
    "Current focus: deepening Data Engineering (Databricks, Apache Spark, Delta Lake, pipeline architecture) and AI applied to data",
  ],
};
