// Textos do Hero (topo do site) em português.
// Pra trocar a foto: veja avatarSrc em src/content/shared/profile-meta.ts (não aqui).
// Pra trocar o PDF do currículo: troque o arquivo em public/cv/ e/ou o caminho em cvUrl abaixo.

import { avatarSrc } from "../shared/profile-meta";
import type { Profile } from "../types";

export const profile: Profile = {
  name: "Anthony Gabriel",
  role: "Analista de Dados & BI", // cargo/título, aparece logo abaixo do nome
  tagline: "Power BI (DAX) • SQL • Python • Databricks • Microsoft Fabric • Power Automate", // linha de stack
  headline: "Transformo regra de negócio em indicador confiável, do dado de origem ao dashboard que apoia a decisão.",
  motto:
    "Analytics engineering, BI e automação no mesmo lugar: menos planilha manual, mais número em que a diretoria confia.",
  focusAreas: ["BI", "Analytics Engineering", "Qualidade de Dados", "Automação"],
  location: "Belo Horizonte, Brasil",
  currentStatus: "Hoje: Analista de Dados II na CNH, integração CRM x DMS",
  summary:
    "Trabalho com Power BI (DAX), SQL, Python, Databricks e Microsoft Fabric, com experiência em mercado financeiro, indústria, construção civil e cooperativa de crédito. Hoje presto serviço à CNH no projeto de integração de dados CRM x DMS, que conecta a fábrica à rede de concessionárias na América Latina, como elo entre as áreas de negócio e o time de implementação e responsável pela validação de dados e indicadores.",
  stats: [
    { value: "5", label: "anos de carreira corporativa" },
    { value: "5", label: "empresas" },
    { value: "4", label: "setores: financeiro, indústria, construção e cooperativa" },
    { value: "10+", label: "concessionárias na integração CNH" },
  ],
  avatarSrc,
  cvUrl: "/cv/Anthony_Gabriel_CV_PT.pdf",
};
