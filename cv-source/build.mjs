// Gera os PDFs do currículo (public/cv/*.pdf) a partir de cv-source/content.mjs.
//
// Uso:  node cv-source/build.mjs
//
// Como funciona: monta um HTML por idioma (mesmo visual do CV antigo: nome em caixa alta,
// títulos de seção em azul, skills em duas colunas) e manda o Chrome/Edge headless
// imprimir em PDF. Não precisa instalar nada além do navegador, que já vem no Windows.
// Se o Chrome estiver em outro caminho, defina a variável de ambiente CHROME_PATH.

import { execFileSync } from "node:child_process";
import { existsSync, mkdirSync, writeFileSync } from "node:fs";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";
import { en, pt } from "./content.mjs";

const here = dirname(fileURLToPath(import.meta.url));
const root = resolve(here, "..");
const outDir = join(root, "public", "cv");
const tmpDir = join(here, ".tmp");

const browserCandidates = [
  process.env.CHROME_PATH,
  "C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe",
  "C:\\Program Files (x86)\\Google\\Chrome\\Application\\chrome.exe",
  "C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe",
  "C:\\Program Files\\Microsoft\\Edge\\Application\\msedge.exe",
].filter(Boolean);

const browser = browserCandidates.find((p) => existsSync(p));
if (!browser) {
  console.error("Nenhum Chrome/Edge encontrado. Defina CHROME_PATH apontando pro executável.");
  process.exit(1);
}

const esc = (s) =>
  String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");

const css = `
  @page { size: A4; margin: 14mm 16mm 16mm 16mm; }
  * { box-sizing: border-box; }
  html, body { margin: 0; padding: 0; }
  body {
    font-family: Arial, Helvetica, sans-serif;
    font-size: 10.5px;
    line-height: 1.42;
    color: #1f2937;
    -webkit-print-color-adjust: exact;
    print-color-adjust: exact;
  }
  a { color: #1d4ed8; }
  .name {
    font-family: "Arial Black", "Arial Bold", Arial, sans-serif;
    font-weight: 900;
    font-size: 27px;
    letter-spacing: 0.5px;
    text-transform: uppercase;
    color: #0f172a;
    line-height: 1.1;
    margin: 0;
  }
  .title {
    font-size: 11.5px;
    font-weight: 700;
    text-transform: uppercase;
    letter-spacing: 0.3px;
    color: #1f2937;
    margin: 6px 0 0;
  }
  .contact { font-size: 9.5px; color: #374151; margin-top: 8px; }
  .contact .sep { color: #9ca3af; margin: 0 5px; }
  h2 {
    font-family: "Arial Black", "Arial Bold", Arial, sans-serif;
    font-weight: 900;
    font-size: 11.5px;
    letter-spacing: 0.6px;
    text-transform: uppercase;
    color: #1d4ed8;
    border-bottom: 1.5px solid #1e293b;
    padding-bottom: 3px;
    margin: 18px 0 8px;
    break-after: avoid;
  }
  p.summary { text-align: justify; margin: 0; }
  .cols { display: flex; gap: 26px; }
  .cols > div { flex: 1 1 0; min-width: 0; }
  .cols h2 { margin-top: 18px; }
  .plain { list-style: none; padding: 0; margin: 0; }
  .plain li { margin: 0 0 5px; }
  .tech p { margin: 0 0 6px; }
  .entry { margin-bottom: 9px; break-inside: avoid; }
  .entry-head { display: flex; justify-content: space-between; align-items: baseline; gap: 12px; }
  .entry-head .org { font-weight: 700; font-size: 11px; color: #0f172a; }
  .entry-head .period { font-weight: 700; font-size: 9.5px; color: #1d4ed8; white-space: nowrap; }
  .entry .role { font-style: italic; color: #4b5563; margin: 1px 0 3px; }
  ul.bullets { margin: 0; padding-left: 16px; }
  ul.bullets li { margin: 0 0 2px; padding-left: 2px; }
  .edu .entry { margin-bottom: 7px; }
`;

function render(d) {
  const c = d.contact;
  const contact = [
    esc(c.location),
    `<a href="mailto:${esc(c.email)}">${esc(c.email)}</a>`,
    esc(c.phone),
    `<a href="${esc(c.linkedin)}">LinkedIn</a>`,
    `<a href="${esc(c.github)}">GitHub</a>`,
  ].join('<span class="sep">|</span>');

  const experience = d.experience
    .map(
      (e) => `
      <div class="entry">
        <div class="entry-head"><span class="org">${esc(e.company)}</span><span class="period">${esc(e.period)}</span></div>
        <div class="role">${esc(e.role)}</div>
        <ul class="bullets">${e.bullets.map((b) => `<li>${esc(b)}</li>`).join("")}</ul>
      </div>`,
    )
    .join("");

  const education = d.education
    .map(
      (e) => `
      <div class="entry">
        <div class="entry-head"><span class="org">${esc(e.degree)}</span><span class="period">${esc(e.period)}</span></div>
        <div class="role">${esc(e.institution)}</div>
      </div>`,
    )
    .join("");

  return `<!doctype html>
<html lang="${d.lang}">
<head>
<meta charset="utf-8">
<title>${esc(d.name)} · CV</title>
<style>${css}</style>
</head>
<body>
  <h1 class="name">${esc(d.name)}</h1>
  <div class="title">${esc(d.title)}</div>
  <div class="contact">${contact}</div>

  <h2>${esc(d.labels.summary)}</h2>
  <p class="summary">${esc(d.summary)}</p>

  <div class="cols">
    <div>
      <h2>${esc(d.labels.professionalSkills)}</h2>
      <ul class="plain">${d.professionalSkills.map((s) => `<li>${esc(s)}</li>`).join("")}</ul>
    </div>
    <div class="tech">
      <h2>${esc(d.labels.technicalSkills)}</h2>
      ${d.technicalSkills.map((t) => `<p><strong>${esc(t.label)}:</strong> ${esc(t.items)}</p>`).join("")}
    </div>
  </div>

  <h2>${esc(d.labels.experience)}</h2>
  ${experience}

  <div class="edu">
    <h2>${esc(d.labels.education)}</h2>
    ${education}
  </div>

  <h2>${esc(d.labels.additional)}</h2>
  <ul class="bullets">${d.additional.map((a) => `<li>${esc(a)}</li>`).join("")}</ul>
</body>
</html>`;
}

mkdirSync(tmpDir, { recursive: true });
mkdirSync(outDir, { recursive: true });

for (const [suffix, dict] of [
  ["PT", pt],
  ["EN", en],
]) {
  const html = join(tmpDir, `cv-${suffix.toLowerCase()}.html`);
  const pdf = join(outDir, `Anthony_Gabriel_CV_${suffix}.pdf`);
  writeFileSync(html, render(dict), "utf8");
  execFileSync(
    browser,
    [
      "--headless=new",
      "--disable-gpu",
      "--no-pdf-header-footer",
      `--print-to-pdf=${pdf}`,
      pathToFileURL(html).href,
    ],
    { stdio: "ignore" },
  );
  console.log(`ok ${pdf}`);
}
