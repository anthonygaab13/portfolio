// Textos do Hero (topo do site) em português.
// Pra trocar a foto: veja avatarSrc em src/content/shared/profile-meta.ts (não aqui).
// Pra trocar o PDF do currículo: troque o arquivo em public/cv/ e/ou o caminho em cvUrl abaixo.

import { avatarSrc } from "../shared/profile-meta";
import type { Profile } from "../types";

export const profile: Profile = {
  name: "Anthony Gabriel",
  role: "Analytics Engineer", // cargo atual, aparece logo abaixo do nome
  tagline: "Microsoft Fabric • Databricks • Power BI • Python • SQL | Analytics Engineering & Data Engineering", // linha de stack, abaixo do cargo
  headline: "Dados confiáveis e pipelines sólidos para decisões de negócio mais rápidas.", // frase grande de impacto
  motto:
    "Uno análise, automação e engenharia de dados para transformar informação dispersa em decisões claras e rastreáveis.", // citação em itálico
  focusAreas: ["Dados", "BI", "Automação", "Engenharia de Dados"], // badges de área de foco
  location: "Belo Horizonte, Brasil",
  summary:
    "Analytics Engineer atuando de forma autônoma, com experiência em Business Intelligence nos setores financeiro e industrial: plataformas de dados end-to-end, arquitetura medallion (Microsoft Fabric e Databricks), pipelines de ETL e dashboards estratégicos. Hoje na CNH Industrial, como elo entre as áreas de negócio e a engenharia de dados no projeto de integração CRM x DMS da rede de concessionários da América Latina. Aprofundando conhecimento em Engenharia de Dados para evoluir de análise para construção de infraestrutura de dados.", // parágrafo de resumo
  avatarSrc,
  cvUrl: "/cv/Anthony_Gabriel_CV_PT.pdf",
};
