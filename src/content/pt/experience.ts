// Texto (cargo, resumo e bullets) de cada experiência profissional, em português.
// Empresa, datas e stack tecnológica NÃO ficam aqui — ficam em src/content/shared/profile-meta.ts
// (array experienceMeta), casadas pelo campo "id". Pra adicionar um emprego novo, crie a entrada
// lá primeiro e depois adicione o bloco correspondente aqui (mesmo id).
// A ordem de exibição no site segue a ordem de experienceMeta, não a ordem daqui.
// Cargos seguidos na mesma empresa (ex: MRV&CO) aparecem agrupados automaticamente no site.

import { buildExperience } from "../shared/merge";
import type { ExperienceItem } from "../types";

export const experience: ExperienceItem[] = buildExperience([
  {
    id: "cnh-industrial",
    role: "Analista de Dados II",
    summary:
      "Prestação de serviço à CNH em BI e Analytics no projeto de integração de dados CRM x DMS. Elo entre as áreas de negócio e a parceira de implementação técnica na construção de dashboards estratégicos de vendas e faturamento para a rede New Holland Construction e CASE Construction na América Latina.",
    bullets: [
      "Tradução das regras e do modelo de negócio para a equipe de implementação, com participação ativa em cerimônias de sprint (Azure DevOps) e sessões executivas do projeto.",
      "Validação de regras de negócio, KPIs e documentação funcional dos dashboards de Pré-Vendas (leads), Wholesale e Retail, com testes de aceite (UAT).",
      "Investigação de divergências e qualidade de dados com SQL no Databricks (medallion Bronze/Silver/Gold, Unity Catalog), incluindo o estudo de rastreabilidade que comparou a origem (SAP) com a camada analítica do dashboard de Wholesale.",
      "Mapeamento da arquitetura de dados, catálogo e linhagem da origem ao KPI; auditoria do modelo e das medidas DAX.",
      "Sustentação dos fluxos de distribuição de leads às concessionárias no Power Automate e administração de workspaces do Power BI.",
      "Validação formal, junto à liderança, do Playbook de Governança de Concessionários, que rege a relação com as mais de 10 concessionárias da rede na integração.",
      "Consolidação do backlog e da proposta de BI da fase seguinte, com apresentações executivas de resultado para a diretoria.",
      "Painel de acompanhamento em Python integrado às APIs do Azure DevOps, Outlook e SharePoint, construído com apoio de IA generativa.",
    ],
  },
  {
    id: "lotus-capital",
    role: "Analista de Dados II",
    summary:
      "BI e Analytics Engineering no mercado financeiro, cobrindo a cadeia de dados inteira (modelagem no data warehouse, pipelines de ETL, dashboards e aplicações de analytics) para as mesas de Investimentos, Comercial, Seguros e Câmbio.",
    bullets: [
      "Plataforma de analytics própria em Python (Flask), consumindo o Microsoft Fabric via SQL e renderizando dashboards interativos (Chart.js) com AuC, NNM, captação, churn, ativação de contas e NPS.",
      "Modelagem de dados sobre o Microsoft Fabric em arquitetura medallion (ingestão, tratamento e consumo), padronizando regras de gestão de patrimônio entre áreas.",
      "Dashboards estratégicos em Power BI (DAX) para Câmbio & Comissão, Banking e programas de aceleração comercial, com metas, atingimento YTD e scorecards executivos aprovados pela diretoria.",
      "Automação de pipelines e consultas em Python (pyodbc + Azure AD), com exportação automática de relatórios e e-mails periódicos.",
      "Definição de métricas críticas (churn líquido, captação externa vs. base, mix de produtos, cohort e ativação) como ponte entre negócio e engenharia de dados.",
      "Estudos de capacidade de infraestrutura (Fabric / Azure) e de adoção de IA corporativa, com recomendações de arquitetura e custo para a liderança.",
    ],
  },
  {
    id: "grupo-loyalty",
    role: "Analista de Relatórios e Dashboards",
    summary: "BI e automação de dados, evoluindo dashboards estratégicos de RH, Marketing e Operações.",
    bullets: [
      "Estruturação de indicadores em Power BI, organizando regras de negócio e modelagem para padronizar análises de performance.",
      "Automação em Python para coleta de dados de afiliados e plataformas externas, via APIs e web scraping.",
      "Consolidação automática de dados em bases estruturadas (Google Sheets), reduzindo processos manuais.",
      "Tratamento e validação de bases antes da publicação nos relatórios.",
    ],
  },
  {
    id: "sicoob",
    role: "Estagiário de Desenvolvimento de Software",
    summary: "Manutenção e melhoria de sistemas legados de gestão interna da cooperativa.",
    bullets: [
      "Engenharia de código em aplicações web legadas para mapear regras de negócio e propor melhorias estruturais.",
      "Otimização de rotinas e scripts, com ganho de performance na inicialização e em funcionalidades críticas.",
      "Criação e otimização de consultas SQL em MySQL, reduzindo tempo de execução.",
      "Apoio à integração entre aplicação e banco de dados.",
    ],
  },
  {
    id: "mrv-data-analytics",
    role: "Assistente de Dados e Analytics",
    summary: "Consultas analíticas, relatórios e suporte às regionais na área de Prospecção e Legalização.",
    bullets: [
      "Consultas SQL em banco corporativo para demandas das regionais.",
      "Dashboards em Power BI com indicadores da área de construção civil.",
      "Automatização de processos manuais de consolidação de dados.",
      "Ponto de apoio na interpretação e validação de dados dos sistemas internos.",
    ],
  },
  {
    id: "mrv-process",
    role: "Assistente de Processos",
    bullets: [
      "Controle de contratos, alvarás e documentos legais no SAP.",
      "Planilhas em Excel com fórmulas avançadas (PROCV, SE, filtros, consolidações) para dados contratuais.",
      "Relatórios e apresentações de acompanhamento de processos.",
    ],
  },
  {
    id: "mrv-office",
    role: "Assistente Geral de Escritório",
    bullets: [],
  },
]);
