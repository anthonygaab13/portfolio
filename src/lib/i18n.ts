// Configuração de internacionalização (PT/EN) do site.
// Duas coisas moram aqui:
//  1) A lógica de carregar o "dicionário" de conteúdo certo (getDictionary) — não mexer.
//  2) O objeto "ui" logo abaixo — textos fixos de interface (menu, botões) que NÃO fazem
//     parte do conteúdo pessoal (esse fica em src/content/pt e src/content/en). Se quiser
//     mudar o texto de um botão ou item de menu, é AQUI que fica.

import type { Dictionary } from "@/content/types";

export const locales = ["pt", "en"] as const;
export type Locale = (typeof locales)[number];
export const defaultLocale: Locale = "pt";

export function isLocale(value: string): value is Locale {
  return (locales as readonly string[]).includes(value);
}

// Carrega o conteúdo (bio, experiência, projetos etc.) do idioma pedido.
export async function getDictionary(locale: Locale): Promise<Dictionary> {
  const mod = locale === "pt" ? await import("@/content/pt") : await import("@/content/en");
  return mod.default;
}

// Strings fixas de UI (labels de botão, navegação) — não fazem parte do conteúdo do dono do site.
// Pra trocar um texto de menu ou botão, edite o valor correspondente em "pt" e em "en".
export const ui = {
  pt: {
    nav: {
      about: "Sobre",
      experience: "Experiência",
      skills: "Skills",
      differentials: "O que faço",
      projects: "Projetos",
      contact: "Contato",
    },
    downloadCv: "Baixar CV",
    viewProjects: "Ver projetos",
    viewRepo: "Repositório",
    viewDemo: "Ver demo",
    present: "Atual", // mostrado quando endDate === "present"
    periodSeparator: "a", // conecta início e fim de um período (ex: "mar. de 2026 a Atual")
    featured: "Projeto principal",
    skipToContent: "Pular para o conteúdo", // link de acessibilidade, invisível a olho nu
    switchTheme: "Alternar tema",
    switchLocale: "English", // texto do botão que troca pro outro idioma
    educationTitle: "Formação", // título da seção de Formação (não tem item próprio no menu)
    languagesTitle: "Idiomas", // título da lista de idiomas, dentro da seção Skills
    contactTitle: "Vamos conversar sobre dados, BI ou automação?",
    contactDescription: "Aberto a novos projetos e oportunidades. É só chamar no e-mail, WhatsApp ou LinkedIn.",
    differentialsDescription: "Cinco frentes em que atuo no dia a dia, do dado bruto à apresentação para a diretoria.",
    experienceDescription: "De assistente a Analista de Dados II, passando por construção civil, cooperativa de crédito, mercado financeiro e indústria.",
    skillsDescription: "Ferramentas e práticas que uso em produção, agrupadas por frente de trabalho.",
    educationDescription: "Formação em tecnologia desde o técnico no SENAI.",
    projectsDescription: "Projetos pessoais publicados no GitHub, com código aberto e demo ao vivo.",
    showMore: "Ver mais",
    showLess: "Ver menos",
    rolesAt: "cargos",
    contributions: "Principais contribuições",
    available: "Disponível para conversar",
    projectsEmpty: "Projetos em breve: em construção.", // mensagem exibida enquanto não há projetos cadastrados
  },
  en: {
    nav: {
      about: "About",
      experience: "Experience",
      skills: "Skills",
      differentials: "What I do",
      projects: "Projects",
      contact: "Contact",
    },
    downloadCv: "Download CV",
    viewProjects: "View projects",
    viewRepo: "Repository",
    viewDemo: "View demo",
    present: "Present",
    periodSeparator: "to",
    featured: "Featured project",
    skipToContent: "Skip to content",
    switchTheme: "Toggle theme",
    switchLocale: "Português",
    educationTitle: "Education",
    languagesTitle: "Languages",
    contactTitle: "Want to talk about data, BI or automation?",
    contactDescription: "Open to new projects and opportunities. Reach out by email, WhatsApp or LinkedIn.",
    differentialsDescription: "Five areas I work in every day, from raw data to the board presentation.",
    experienceDescription: "From assistant to Data Analyst II, across construction, a credit cooperative, financial services and manufacturing.",
    skillsDescription: "Tools and practices I use in production, grouped by area.",
    educationDescription: "Technology education since my technical degree at SENAI.",
    projectsDescription: "Personal projects published on GitHub, with open code and a live demo.",
    showMore: "Show more",
    showLess: "Show less",
    rolesAt: "roles",
    contributions: "Key contributions",
    available: "Open to conversations",
    projectsEmpty: "Projects coming soon: under construction.",
  },
} as const;

export function getUi(locale: Locale) {
  return ui[locale];
}
