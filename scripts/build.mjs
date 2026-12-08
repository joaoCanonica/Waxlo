#!/usr/bin/env node
// Gera o site em português (raiz), inglês (/en/) e espanhol (/es/): home, /trabalhos/<slug>/,
// política de privacidade, sitemap.xml (com hreflang) e robots.txt, a partir de data/*.json
// e dos textos de scripts/i18n.mjs. Uso: node scripts/build.mjs
// Regras: dado ausente = elemento não renderiza. O build falha se sobrar placeholder
// ou se faltar a tradução de algum texto visível.
import { readFileSync, writeFileSync, mkdirSync, existsSync, readdirSync, rmSync, copyFileSync } from "node:fs";
import { join, dirname } from "node:path";
import { fileURLToPath } from "node:url";
import { LANGS, T } from "./i18n.mjs";

const ROOT = join(dirname(fileURLToPath(import.meta.url)), "..");
const SITE = "https://www.waxlo.com.br";
const WPP = "5549988913704";
const TEL = "+5549988913704";
const IG = "https://www.instagram.com/waxlo.tech/";
const UPDATED = "2026-12-08";

const read = (p) => JSON.parse(readFileSync(join(ROOT, p), "utf8"));
const empresa = read("data/empresa.json");
const allCases = read("data/cases.json");
const faq = read("data/faq.json");
const equipe = read("data/equipe.json");
const cases = allCases.filter((c) => c.visible === true && c.autorizado !== false);
const has = (v) => typeof v === "string" && v.trim() !== "";
const esc = (s) => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
const exists = (p) => existsSync(join(ROOT, p));
const findFile = (dir, base) => {
  if (!exists(dir)) return null;
  const f = readdirSync(join(ROOT, dir)).find((n) => n.split(".")[0] === base);
  return f ? `${dir}/${f}` : null;
};
const wa = (text) => `https://wa.me/${WPP}?text=${encodeURIComponent(text)}`;

const css = readFileSync(join(ROOT, "src/site.css"), "utf8").replace(/\/\*[\s\S]*?\*\//g, "").replace(/\s*\n\s*/g, "\n").trim();
mkdirSync(join(ROOT, "assets"), { recursive: true });
copyFileSync(join(ROOT, "src/site.js"), join(ROOT, "assets/site.js"));

/* Mídia da entrada e do hero: cada arquivo só é usado se existir em assets/media/ */
const M = "assets/media/";
const media2 = (f) => (exists(M + f) ? "/" + M + f : "");
const MEDIA = {
  introWebm: media2("intro-waxlo-1080.webm"),
  introMp4: media2("intro-waxlo-1080.mp4"),
  introPoster: media2("intro-poster.jpg"),
  heroWebm: media2("hero-loop-1280.webm"),
  heroMp4: media2("hero-loop-1280.mp4"),
  heroPoster: media2("hero-poster.jpg"),
  heroStatic: media2("hero-static.jpg"),
  wordmark: media2("waxlo-wordmark-transparente.png"),
};
// Decide antes da primeira pintura se a entrada roda (evita piscar o site).
const INTRO_HEAD = `<script>(function(){var d=document.documentElement,f=/[?&]intro=1(&|$)/.test(location.search),s=0;try{s=+localStorage.getItem("waxlo-intro-v4")||0}catch(e){}var c=navigator.connection,r=matchMedia("(prefers-reduced-motion: reduce)").matches,v=c&&c.saveData;if(f||(Date.now()-s>2592e6&&!r&&!v)){d.classList.add("intro",innerWidth>=768${MEDIA.introWebm || MEDIA.introMp4 ? "" : "&&false"}?"intro-v":"intro-c")}})()</script>`;

const WPP_ICON = `<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M17.5 14.4c-.3-.1-1.8-.9-2-1-.3-.1-.5-.1-.7.1-.2.3-.8 1-.9 1.2-.2.2-.3.2-.6.1-.3-.1-1.3-.5-2.4-1.5-.9-.8-1.5-1.8-1.7-2.1-.2-.3 0-.5.1-.6l.4-.5c.1-.2.2-.3.3-.5.1-.2 0-.4 0-.5l-.9-2.2c-.2-.6-.5-.5-.7-.5h-.6c-.2 0-.5.1-.8.4-.3.3-1 1-1 2.5s1.1 2.9 1.2 3.1c.1.2 2.1 3.2 5.1 4.5.7.3 1.3.5 1.7.6.7.2 1.4.2 1.9.1.6-.1 1.8-.7 2-1.4.2-.7.2-1.3.2-1.4-.1-.1-.3-.2-.6-.4zM12 21.8c-1.8 0-3.5-.5-5-1.4l-.4-.2-3.7 1 1-3.6-.2-.4c-1-1.6-1.5-3.4-1.5-5.2 0-5.4 4.4-9.8 9.8-9.8 2.6 0 5.1 1 6.9 2.9 1.8 1.8 2.9 4.3 2.9 6.9 0 5.4-4.4 9.8-9.8 9.8zm8.4-18.2C18.1 1.3 15.2.1 12 .1 5.5.1.2 5.4.2 11.9c0 2.1.5 4.1 1.6 5.9L.1 24l6.3-1.7c1.7.9 3.7 1.4 5.6 1.4 6.5 0 11.8-5.3 11.8-11.8 0-3.2-1.2-6.1-3.4-8.3z"/></svg>`;


/* ---------- Idiomas e endereços ---------- */
const CODES = Object.keys(LANGS); // pt primeiro: é o idioma principal e o x-default
const NAV_IDS = ["trabalhos", "servicos", "processo", "equipe", "contato"];
const homePath = (L) => `${L.prefix}/`;
const casePath = (L, slug) => `${L.prefix}/${L.casesDir}/${slug}/`;
const privPath = (L) => `${L.prefix}/${L.privacyDir}/`;

// Texto de um item de data/*.json no idioma L. O português fica no próprio item;
// as traduções ficam em item.en / item.es. Falta de tradução de texto visível = erro.
function tr(item, code, fields, onde) {
  if (code === "pt") return item;
  const t = item[code] || {};
  const out = { ...item };
  for (const f of fields) {
    if (has(t[f])) out[f] = t[f];
    else if (has(item[f])) throw new Error(`Falta tradução "${code}.${f}" em ${onde}. Adicione no data/*.json.`);
  }
  return out;
}
const CASE_FIELDS = ["nicho", "etiqueta", "frase", "descricao", "depoimento"];

/* ---------- Bandeiras (SVG: emoji de bandeira não aparece no Windows) ---------- */
const FLAGS = {
  br: `<rect width="30" height="20" fill="#009B3A"/><path d="M15 2.4 27.6 10 15 17.6 2.4 10z" fill="#FEDF00"/><circle cx="15" cy="10" r="5.1" fill="#002776"/><path d="M10.2 9.1c3.3-.9 6.8-.4 9.7 1.6" fill="none" stroke="#fff" stroke-width=".9"/>`,
  us: `<rect width="30" height="20" fill="#fff"/><path d="M0 0h30v1.54H0zm0 3.08h30v1.54H0zm0 3.08h30v1.54H0zm0 3.08h30v1.54H0zm0 3.08h30v1.54H0zm0 3.08h30v1.54H0zm0 3.08h30V20H0z" fill="#B22234"/><rect width="12" height="10.77" fill="#3C3B6E"/><g fill="#fff">${[1.6, 4, 6.4, 8.8].map((y, r) => [1.5, 3.7, 5.9, 8.1, 10.3].slice(0, r % 2 ? 4 : 5).map((x) => `<circle cx="${+(r % 2 ? x + 1.1 : x).toFixed(1)}" cy="${y}" r=".55"/>`).join("")).join("")}</g>`,
  es: `<rect width="30" height="20" fill="#AA151B"/><rect y="5" width="30" height="10" fill="#F1BF00"/>`,
};
const flag = (f) => `<svg class="flag" viewBox="0 0 30 20" width="22" height="15" aria-hidden="true" focusable="false">${FLAGS[f]}</svg>`;
const CHEVRON = `<svg class="lang__chev" viewBox="0 0 12 12" width="12" height="12" aria-hidden="true" focusable="false"><path d="M2.5 4.5 6 8l3.5-3.5" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/></svg>`;
const CHECK = `<svg class="lang__check" viewBox="0 0 16 16" width="16" height="16" aria-hidden="true" focusable="false"><path d="M3 8.5 6.5 12 13 4.5" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>`;

// Seletor de idioma: <details> funciona sem JavaScript; o site.js só fecha ao clicar fora / Esc.
function langSwitcher(L, alt) {
  const t = T[L.code].ui;
  const items = CODES.map((c) => {
    const o = LANGS[c];
    const cur = c === L.code;
    return `<li><a href="${alt[c]}" hreflang="${o.hreflang}" lang="${o.htmlLang}"${cur ? ' aria-current="page"' : ""}>${flag(o.flag)}<span>${o.name}</span>${cur ? CHECK : ""}</a></li>`;
  }).join("");
  return `<details class="lang"><summary aria-label="${esc(`${t.langLabel}: ${L.name}`)}">${flag(L.flag)}<span class="lang__code" aria-hidden="true">${L.short}</span>${CHEVRON}</summary><ul class="lang__menu">${items}</ul></details>`;
}

function layout({ L, title, description, alt, body, jsonld, ogImage = "/assets/og-image.jpg", home = false }) {
  const t = T[L.code];
  const dataMedia = home ? ` data-media="${esc(JSON.stringify(MEDIA))}"` : "";
  const url = SITE + alt[L.code];
  const pre = home ? "" : homePath(L);
  const navLinks = NAV_IDS.map((id, i) => `<a href="${pre}#${id}">${esc(t.nav[i])}</a>`).join("");
  const hreflang = [...CODES.map((c) => `<link rel="alternate" hreflang="${LANGS[c].hreflang}" href="${SITE}${alt[c]}">`), `<link rel="alternate" hreflang="x-default" href="${SITE}${alt.pt}">`].join("\n");
  const ogAlt = CODES.filter((c) => c !== L.code).map((c) => `<meta property="og:locale:alternate" content="${LANGS[c].og}">`).join("\n");
  return `<!doctype html>
<html lang="${L.htmlLang}"${dataMedia}>
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(title)}</title>
<meta name="description" content="${esc(description)}">
<link rel="canonical" href="${url}">
${hreflang}
<meta name="theme-color" content="#F8F6F1">
<meta name="robots" content="index, follow">
<meta property="og:type" content="website">
<meta property="og:locale" content="${L.og}">
${ogAlt}
<meta property="og:site_name" content="WAXLO">
<meta property="og:url" content="${url}">
<meta property="og:title" content="${esc(title)}">
<meta property="og:description" content="${esc(description)}">
<meta property="og:image" content="${SITE}${ogImage}">
<meta property="og:image:width" content="1200">
<meta property="og:image:height" content="630">
<meta property="og:image:alt" content="${esc(t.meta.ogAlt)}">
<meta name="twitter:card" content="summary_large_image">
<link rel="icon" type="image/svg+xml" href="/assets/favicon.svg">
<link rel="icon" type="image/png" sizes="32x32" href="/assets/favicon-32.png">
<link rel="apple-touch-icon" href="/assets/apple-touch-icon.png">
<link rel="preload" href="/fonts/bricolage-grotesque-latin.woff2" as="font" type="font/woff2" crossorigin>
<style>${css}</style>
<script>document.documentElement.classList.add("js")</script>
${home ? INTRO_HEAD : ""}
${jsonld.map((j) => `<script type="application/ld+json">${JSON.stringify(j)}</script>`).join("\n")}
<script src="/assets/site.js" defer></script>
</head>
<body>
<a class="skip" href="#conteudo">${esc(t.ui.skip)}</a>
<header class="top">
  <div class="wrap top__in">
    <a class="logo" href="${homePath(L)}" aria-label="${esc(t.ui.logoAria)}"><img src="/assets/escritaWaxlo-alpha-dark.png" alt="WAXLO" width="118" height="28"></a>
    <nav class="nav" aria-label="${esc(t.ui.navAria)}">${navLinks}</nav>
    <div class="top__end">
      ${langSwitcher(L, alt)}
      <a class="btn btn--gold btn--sm top__cta" href="${pre}#contato">${esc(t.ui.cta)}</a>
      <button class="menu-btn" type="button" aria-expanded="false" aria-controls="mnav" aria-label="${esc(t.ui.menuOpen)}"><span></span></button>
    </div>
  </div>
</header>
<nav id="mnav" class="mnav" aria-label="${esc(t.ui.mnavAria)}" hidden>${navLinks}<a class="btn btn--gold" href="${pre}#contato">${esc(t.ui.cta)}</a></nav>
<main id="conteudo">
${body}
</main>
${footer(L, pre)}
<a class="wpp" href="https://wa.me/${WPP}" target="_blank" rel="noopener" aria-label="${esc(t.ui.wppAria)}">${WPP_ICON}</a>
</body>
</html>
`;
}

function footer(L, pre) {
  const t = T[L.code];
  const f = t.footer;
  const legal = [
    has(empresa.razaoSocial) && `<li>${esc(empresa.razaoSocial)}</li>`,
    has(empresa.cnpj) && `<li>${f.cnpj} ${esc(empresa.cnpj)}</li>`,
  ].filter(Boolean).join("");
  return `<footer class="foot">
  <div class="wrap">
    <div class="foot__grid">
      <div class="foot__brand">
        <img src="/assets/escritaWaxlo-alpha-dark.png" alt="WAXLO" width="110" height="26" loading="lazy">
        <p>${esc(f.brand)}</p>
      </div>
      <div>
        <h2>${esc(f.services)}</h2>
        <ul>${f.serviceLinks.map((s) => `<li><a href="${pre}#servicos">${esc(s)}</a></li>`).join("")}</ul>
      </div>
      <div>
        <h2>${esc(f.company)}</h2>
        <ul><li><a href="${pre}#trabalhos">${esc(t.nav[0])}</a></li><li><a href="${pre}#processo">${esc(t.nav[2])}</a></li><li><a href="${pre}#equipe">${esc(t.nav[3])}</a></li>${legal}</ul>
      </div>
      <div>
        <h2>${esc(f.contact)}</h2>
        <ul><li><a href="https://wa.me/${WPP}" target="_blank" rel="noopener">${esc(t.ui.phone)}</a></li><li><a href="${IG}" target="_blank" rel="noopener">@waxlo.tech</a></li>${has(empresa.email) ? `<li><a href="mailto:${esc(empresa.email)}">${esc(empresa.email)}</a></li>` : ""}<li>${esc(f.city)}</li></ul>
      </div>
    </div>
    <div class="foot__legal">
      <p>© ${new Date().getFullYear()} WAXLO</p>
      <a href="${privPath(L)}">${esc(f.privacy)}</a>
    </div>
  </div>
</footer>`;
}

/* ---------- JSON-LD ---------- */
const ORG_ID = SITE + "/#org";
const orgLd = (L) => {
  const o = T[L.code].org;
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": ["Organization", "ProfessionalService"],
        "@id": ORG_ID,
        name: "WAXLO",
        ...(has(empresa.razaoSocial) ? { legalName: empresa.razaoSocial } : {}),
        ...(has(empresa.cnpj) ? { taxID: empresa.cnpj } : {}),
        ...(has(empresa.email) ? { email: empresa.email } : {}),
        url: SITE + "/",
        logo: SITE + "/assets/icon-512.png",
        image: SITE + "/assets/og-image.jpg",
        description: o.description,
        telephone: TEL,
        address: { "@type": "PostalAddress", addressLocality: "Lages", addressRegion: "SC", addressCountry: "BR" },
        areaServed: ["BR", "IE"],
        knowsLanguage: ["pt-BR", "en", "es"],
        sameAs: [IG],
        founder: equipe.map((p) => ({ "@id": `${SITE}/#${p.slug}` })),
        hasOfferCatalog: {
          "@type": "OfferCatalog",
          name: o.catalog,
          itemListElement: o.offers.map((n) => ({
            "@type": "Offer",
            itemOffered: { "@type": "Service", name: n },
          })),
        },
      },
      { "@type": "WebSite", "@id": SITE + L.prefix + "/#site", url: SITE + homePath(L), name: "WAXLO", inLanguage: L.htmlLang, publisher: { "@id": ORG_ID } },
      ...equipe.map((p0) => {
        const p = tr(p0, L.code, ["descricao"], `equipe.json (${p0.slug})`);
        return {
          "@type": "Person",
          "@id": `${SITE}/#${p.slug}`,
          name: p.nome,
          jobTitle: p.cargo,
          worksFor: { "@id": ORG_ID },
          ...(exists(`assets/equipe/${p.slug}.jpg`) ? { image: `${SITE}/assets/equipe/${p.slug}.jpg` } : {}),
        };
      }),
    ],
  };
};
const faqFor = (L) => faq.map((f, i) => tr(f, L.code, ["q", "a"], `faq.json (item ${i + 1})`));
const faqLd = (L) => ({
  "@context": "https://schema.org",
  "@type": "FAQPage",
  inLanguage: L.htmlLang,
  mainEntity: faqFor(L).map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
});

/* ---------- Páginas (cada uma com o endereço nos 3 idiomas) ---------- */
const altOf = (fn) => Object.fromEntries(CODES.map((c) => [c, fn(LANGS[c])]));
const pages = []; // [arquivo, html]
const sitemap = []; // alternativas de cada página

function addPage(alt, render) {
  sitemap.push(alt);
  for (const c of CODES) {
    const file = (alt[c].replace(/^\//, "") + "index.html");
    pages.push([file, render(LANGS[c])]);
  }
}

/* ---------- Home ---------- */
const lugar = (L, c) => [c.cidade, T[L.code].countries[c.pais] || c.pais].filter(has).join(", ");

const media = (L, c) => {
  const h = T[L.code].home.card;
  const poster = `assets/trabalhos/${c.slug}/poster.webp`;
  if (!exists(poster)) return "";
  const vid = exists(`videos/trabalhos/${c.slug}.mp4`) && exists(`videos/trabalhos/${c.slug}.webm`);
  const img = `<img src="/${poster}" alt="${esc(h.alt(c.nome))}" width="960" height="540" loading="lazy" decoding="async">`;
  if (!vid) return `<div class="case__media">${img}</div>`;
  return `<div class="case__media" data-video="/videos/trabalhos/${c.slug}">${img}<video muted loop playsinline preload="none" aria-hidden="true"></video><button class="case__pause" type="button" aria-label="${esc(h.play)}"></button></div>`;
};

const caseCard = (L, c) => {
  const h = T[L.code].home.card;
  const logo = findFile("assets/clientes", c.slug);
  const link = casePath(L, c.slug);
  const actions = [
    `<a class="link" href="${link}">${esc(h.view)}</a>`,
    has(c.url) && `<button class="link" type="button" data-live="${esc(c.url)}" data-nome="${esc(c.nome)}" hidden>${esc(h.live)}</button>`,
    has(c.url) && c.linkExterno !== false && `<a class="link" href="${esc(c.url)}" target="_blank" rel="noopener">${esc(h.open)}<span class="sr-only">${esc(h.newTab(c.nome))}</span></a>`,
  ].filter(Boolean).join("");
  return `<article class="case rv${c.destaque ? " case--destaque" : ""}" data-nicho="${esc(c.nicho)}">
  ${media(L, c)}
  <div class="case__body">
    ${has(c.etiqueta) ? `<span class="case__tag">${esc(c.etiqueta)}</span>` : ""}
    ${logo ? `<img class="case__logo" src="/${logo}" alt="${esc(h.logo(c.nome))}" loading="lazy">` : ""}
    <h3><a href="${link}">${esc(c.nome)}</a></h3>
    <p class="case__meta">${esc([c.nicho, lugar(L, c)].filter(has).join(". "))}</p>
    ${has(c.frase) ? `<p class="case__frase">${esc(c.frase)}</p>` : ""}
    ${has(c.depoimento) ? `<blockquote class="case__frase">${esc(c.depoimento)}</blockquote>` : ""}
    <div class="case__actions">${actions}</div>
  </div>
</article>`;
};

const casesFor = (L) => cases.map((c) => tr(c, L.code, CASE_FIELDS, `cases.json (${c.slug})`)).map((c) => (L.code !== "pt" && has(c[L.code]?.cidade) ? { ...c, cidade: c[L.code].cidade } : c));

function homeBody(L) {
  const H = T[L.code].home;
  const F = H.form;
  const V = H.viewer;
  const cs = casesFor(L);
  const nichos = [...new Set(cs.map((c) => c.nicho).filter(has))];
  const ordered = [...cs].sort((a, b) => (b.destaque === true) - (a.destaque === true));

  const work = cs.length ? `<section id="trabalhos" class="section" aria-labelledby="h-trabalhos">
  <div class="wrap">
    <div class="head rv"><h2 id="h-trabalhos" class="h2">${esc(H.workH)}</h2></div>
    ${nichos.length > 1 ? `<div class="filters" role="group" aria-label="${esc(H.filterAria)}"><button class="chip" type="button" data-nicho="*" aria-pressed="true">${esc(H.all)}</button>${nichos.map((n) => `<button class="chip" type="button" data-nicho="${esc(n)}" aria-pressed="false">${esc(n)}</button>`).join("")}</div>` : ""}
    <div class="cases">${ordered.map((c) => caseCard(L, c)).join("\n")}</div>
    <p class="work__after">${esc(H.workAfter)} <a class="link" href="#contato">${esc(H.workAfterLink)}</a></p>
  </div>
  <dialog id="viewer" class="viewer" data-mode="desktop" aria-labelledby="viewer-title">
    <div class="viewer__bar">
      <div class="viewer__dots" aria-hidden="true"><i></i><i></i><i></i></div>
      <h2 id="viewer-title" class="sr-only viewer__title">${esc(V.title)}</h2>
      <span class="viewer__url"></span>
      <div class="viewer__modes" role="group" aria-label="${esc(V.sizeAria)}"><button type="button" data-mode="desktop" aria-pressed="true">${esc(V.desktop)}</button><button type="button" data-mode="mobile" aria-pressed="false">${esc(V.mobile)}</button></div>
      <button class="viewer__close" type="button" aria-label="${esc(V.close)}">×</button>
    </div>
    <div class="viewer__stage"><iframe title="${esc(V.title)}" src="about:blank" loading="lazy" referrerpolicy="no-referrer"></iframe></div>
    <div class="viewer__foot"><span>${esc(V.note)}</span><a class="link viewer__open" href="#" target="_blank" rel="noopener">${esc(V.open)}</a></div>
  </dialog>
</section>` : "";

  const team = equipe.map((p0) => {
    const p = tr(p0, L.code, ["descricao"], `equipe.json (${p0.slug})`);
    const foto = `assets/equipe/${p.slug}.jpg`;
    return `<li class="rv">${exists(foto) ? `<img src="/${foto}" alt="${esc(p.nome)}" width="600" height="750" loading="lazy">` : ""}<h3>${esc(p.nome)}</h3><p class="role">${esc(p.cargo)}</p><p>${esc(p.descricao)}</p></li>`;
  }).join("");

  const opt = (name, value, type = "checkbox") => `<label class="opt"><input type="${type}" name="${name}" value="${esc(value)}"><span>${esc(value)}</span></label>`;

  const heroVideo = MEDIA.heroWebm || MEDIA.heroMp4;
  const heroMedia = heroVideo || MEDIA.heroStatic || MEDIA.heroPoster
    ? `<div class="hero__media${MEDIA.heroStatic ? "" : " hero__media--nostatic"}${heroVideo ? "" : " hero__media--novideo"}">${heroVideo ? `<video muted loop playsinline preload="none"${MEDIA.heroPoster ? ` data-poster="${MEDIA.heroPoster}"` : ""} aria-hidden="true" tabindex="-1"></video><button class="hero__pause" type="button" aria-label="${esc(H.pauseAnim)}" hidden></button>` : ""}</div>`
    : "";

  return `
<section class="hero">
  <div class="wrap hero__grid">
    <div class="hero__text">
    <h1>${esc(H.h1)}</h1>
    <p class="hero__sub">${esc(H.sub)}</p>
    <div class="hero__cta"><a class="btn btn--gold" href="#contato">${esc(T[L.code].ui.cta)}</a><a class="btn btn--line" href="#trabalhos">${esc(H.seeWork)}</a></div>
    </div>
    ${heroMedia}
  </div>
</section>
<div class="proof"><div class="wrap"><p>${esc(H.proof)}</p></div></div>

<section class="section section--white" aria-labelledby="h-problema">
  <div class="wrap problem__grid">
    <h2 id="h-problema" class="h2 rv">${esc(H.problemH)}</h2>
    <div class="rv">
      <ul class="problem__list">
${H.problemList.map((x) => `        <li>${esc(x)}</li>`).join("\n")}
      </ul>
      <div class="problem__foot"><a class="btn btn--line" href="#contato">${esc(H.problemBtn)}</a><p>${esc(H.problemNote)}</p></div>
    </div>
  </div>
</section>

<section id="diferenciais" class="section" aria-labelledby="h-dif">
  <div class="wrap">
    <div class="head rv"><h2 id="h-dif" class="h2">${esc(H.diffH)}</h2></div>
    <ul class="diff rv">
${H.diffList.map((x) => `      <li>${esc(x)}</li>`).join("\n")}
    </ul>
  </div>
</section>

${work}

<section id="servicos" class="section section--white" aria-labelledby="h-servicos">
  <div class="wrap">
    <div class="head rv"><h2 id="h-servicos" class="h2">${esc(H.svcH)}</h2></div>
    <ul class="svc">
${H.svc.map(([h, p]) => `      <li class="rv"><h3>${esc(h)}</h3><p>${esc(p)}</p></li>`).join("\n")}
    </ul>
    <div class="pack rv">
      <div>
        <h3>${esc(H.packH)}</h3>
        <p>${esc(H.packP)}</p>
      </div>
      <ul>${H.packList.map((x) => `<li>${esc(x)}</li>`).join("")}</ul>
      <a class="btn btn--gold" href="#contato">${esc(H.packBtn)}</a>
    </div>
  </div>
</section>

<aside class="soon" aria-label="${esc(H.soonAria)}">
  <div class="wrap"><p>${esc(H.soonText)}</p><a class="link" href="${wa(H.soonWa)}" target="_blank" rel="noopener">${esc(H.soonLink)}</a></div>
</aside>

<section id="processo" class="section section--dark" aria-labelledby="h-processo">
  <div class="wrap">
    <div class="head rv"><h2 id="h-processo" class="h2">${esc(H.procH)}</h2><p class="lead">${esc(H.procLead)}</p></div>
    <ol class="steps rv">
${H.steps.map(([h, p], i) => `      <li><span class="n" aria-hidden="true">${i + 1}</span><h3>${esc(h)}</h3><p>${esc(p)}</p></li>`).join("\n")}
    </ol>
  </div>
</section>

<section id="equipe" class="section" aria-labelledby="h-equipe">
  <div class="wrap">
    <div class="head rv"><h2 id="h-equipe" class="h2">${esc(H.teamH)}</h2><p class="lead">${esc(H.teamLead)}</p></div>
    <ul class="team">${team}</ul>
  </div>
</section>

<section id="faq" class="section section--white" aria-labelledby="h-faq">
  <div class="wrap">
    <div class="head rv"><h2 id="h-faq" class="h2">${esc(H.faqH)}</h2></div>
    <div class="faq">${faqFor(L).map((f) => `<details><summary>${esc(f.q)}</summary><p>${esc(f.a)}</p></details>`).join("")}</div>
  </div>
</section>

<section id="contato" class="section section--dark" aria-labelledby="h-contato">
  <div class="wrap contact__grid">
    <div class="rv">
      <h2 id="h-contato" class="h2">${esc(H.contactH)}</h2>
      <p class="lead" style="margin-top:20px">${esc(H.contactLead)}</p>
      <div class="contact__alt">
        <a class="link" href="https://wa.me/${WPP}" target="_blank" rel="noopener">${esc(H.wppLink)}</a>
        <a class="link" href="${IG}" target="_blank" rel="noopener">${esc(H.igLink)}</a>
      </div>
    </div>
    <form id="diag" class="form rv" novalidate>
      <h3>${esc(F.h)}</h3>
      <div class="field"><label for="f-nome">${esc(F.name)}</label><input id="f-nome" name="nome" type="text" autocomplete="name"></div>
      <div class="field"><label for="f-seg">${esc(F.seg)}</label><input id="f-seg" name="segmento" type="text" required autocomplete="organization-title"></div>
      <fieldset class="field"><legend>${esc(F.need)}</legend><div class="opts">${F.needs.map((v) => opt("precisa", v)).join("")}</div></fieldset>
      <fieldset class="field"><legend>${esc(F.site)}</legend><div class="opts">${opt("tem_site", F.yes, "radio")}${opt("tem_site", F.no, "radio")}</div></fieldset>
      <div class="field"><label for="f-msg">${esc(F.msg)}</label><textarea id="f-msg" name="mensagem"></textarea></div>
      <label class="consent"><input id="f-ok" type="checkbox" name="privacidade" required><span>${F.consent(privPath(L))}</span></label>
      <p class="form__err" role="alert" aria-live="assertive"></p>
      <button class="btn btn--gold" type="submit">${esc(F.submit)}</button>
    </form>
  </div>
</section>`;
}

addPage(altOf(homePath), (L) => layout({
  L,
  home: true,
  alt: altOf(homePath),
  title: T[L.code].meta.title,
  description: T[L.code].meta.description,
  jsonld: [orgLd(L), faqLd(L)],
  body: homeBody(L),
}));

/* ---------- Páginas dos cases ---------- */
for (const c0 of cases) {
  const alt = altOf((L) => casePath(L, c0.slug));
  addPage(alt, (L) => {
    const C = T[L.code].case;
    const c = casesFor(L).find((x) => x.slug === c0.slug);
    const dir = `assets/trabalhos/${c.slug}`;
    const shots = exists(dir) ? readdirSync(join(ROOT, dir)).filter((f) => /^tela-\d+\.webp$/.test(f)).sort() : [];
    const url = alt[L.code];
    const home = homePath(L);
    const desc = has(c.descricao) ? c.descricao : C.defaultDesc(c.nome);
    const body = `<article class="page"><div class="wrap">
  <nav class="crumbs" aria-label="${esc(C.crumbsAria)}"><a href="${home}">${esc(C.home)}</a> / <a href="${home}#trabalhos">${esc(C.work)}</a> / ${esc(c.nome)}</nav>
  <h1>${esc(c.nome)}</h1>
  <div class="case-meta">${has(c.nicho) ? `<span><strong>${esc(C.niche)}</strong> ${esc(c.nicho)}</span>` : ""}${lugar(L, c) ? `<span><strong>${esc(C.place)}</strong> ${esc(lugar(L, c))}</span>` : ""}</div>
  ${has(c.descricao) ? `<p class="case-desc">${esc(c.descricao)}</p>` : ""}
  ${has(c.depoimento) ? `<blockquote class="case-desc">${esc(c.depoimento)}</blockquote>` : ""}
  <div class="hero__cta">${has(c.url) && c.linkExterno !== false ? `<a class="btn btn--line" href="${esc(c.url)}" target="_blank" rel="noopener">${esc(T[L.code].home.card.open)}</a>` : ""}<a class="btn btn--gold" href="${home}#contato">${esc(T[L.code].ui.cta)}</a></div>
  ${shots.length ? `<div class="shots">${shots.map((s, i) => `<img src="/${dir}/${s}" alt="${esc(C.shotAlt(i + 1, c.nome))}" width="1440" height="810" ${i ? 'loading="lazy"' : 'fetchpriority="high"'}>`).join("")}</div>` : ""}
</div></article>`;
    const ld = {
      "@context": "https://schema.org",
      "@graph": [
        {
          "@type": "CreativeWork",
          name: C.ldName(c.nome),
          description: desc,
          url: SITE + url,
          inLanguage: c.pais === "IE" ? "en" : "pt-BR",
          genre: c.nicho,
          creator: { "@type": "Organization", "@id": ORG_ID, name: "WAXLO", url: SITE + "/" },
          about: { "@type": "LocalBusiness", name: c.nome, address: { "@type": "PostalAddress", addressLocality: c.cidade, addressCountry: c.pais }, ...(has(c.url) ? { url: c.url } : {}) },
          ...(shots.length ? { image: shots.map((s) => `${SITE}/${dir}/${s}`) } : {}),
        },
        {
          "@type": "BreadcrumbList",
          itemListElement: [
            { "@type": "ListItem", position: 1, name: C.home, item: SITE + home },
            { "@type": "ListItem", position: 2, name: C.work, item: SITE + home + "#trabalhos" },
            { "@type": "ListItem", position: 3, name: c.nome, item: SITE + url },
          ],
        },
      ],
    };
    return layout({ L, alt, title: C.title(c.nome), description: desc, jsonld: [ld], body });
  });
}

/* ---------- Política de privacidade ---------- */
addPage(altOf(privPath), (L) => {
  const P = T[L.code].privacy;
  const controladora = P.controladora({ razao: has(empresa.razaoSocial) && esc(empresa.razaoSocial), cnpj: has(empresa.cnpj) && esc(empresa.cnpj) });
  return layout({
    L,
    alt: altOf(privPath),
    title: P.title,
    description: P.description,
    jsonld: [],
    body: P.body({ controladora, email: has(empresa.email) && esc(empresa.email), original: privPath(LANGS.pt) }),
  });
});

/* ---------- Gravação + verificações ---------- */
// Pastas geradas: apagadas e recriadas a cada build (nunca edite à mão).
for (const c of CODES) {
  const L = LANGS[c];
  const dirs = [L.prefix ? L.prefix.slice(1) : null, `${L.prefix.slice(1) ? L.prefix.slice(1) + "/" : ""}${L.casesDir}`].filter(Boolean);
  for (const d of dirs) if (exists(d)) rmSync(join(ROOT, d), { recursive: true });
}
const PT_WORDS = /\b(Pedir diagnóstico|Trabalhos|Serviços|Processo|Equipe|Contato|Política de Privacidade|Pular para)\b/;
for (const [file, html] of pages) {
  if (/\{\{|\}\}|undefined|\bnull\b|NaN|\[object Object\]/.test(html.replace(/<script[\s\S]*?<\/script>/g, "").replace(/data-media="[^"]*"/, ""))) {
    throw new Error(`Placeholder ou valor vazio em ${file}: ${html.match(/.{40}(\{\{|\}\}|undefined|\bnull\b|NaN|\[object Object\]).{40}/s)?.[0]}`);
  }
  // Nas versões em inglês, nenhum rótulo da interface pode ter ficado em português.
  if (file.startsWith("en/")) {
    const visivel = html.replace(/<script[\s\S]*?<\/script>|<style[\s\S]*?<\/style>/g, " ").replace(/<a [^>]*lang="pt-BR"[^>]*>[\s\S]*?<\/a>/g, " ").replace(/<[^>]+>/g, " ");
    const m = visivel.match(PT_WORDS);
    if (m) throw new Error(`Texto em português na versão em inglês (${file}): "${m[0]}"`);
  }
  mkdirSync(dirname(join(ROOT, file)), { recursive: true });
  writeFileSync(join(ROOT, file), html);
}

writeFileSync(join(ROOT, "sitemap.xml"), `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">
${sitemap.flatMap((alt) => CODES.map((c) => `  <url>
    <loc>${SITE}${alt[c]}</loc>
    <lastmod>${UPDATED}</lastmod>
${CODES.map((k) => `    <xhtml:link rel="alternate" hreflang="${LANGS[k].hreflang}" href="${SITE}${alt[k]}"/>`).join("\n")}
    <xhtml:link rel="alternate" hreflang="x-default" href="${SITE}${alt.pt}"/>
  </url>`)).join("\n")}
</urlset>
`);
writeFileSync(join(ROOT, "robots.txt"), `User-agent: *\nAllow: /\n\nSitemap: ${SITE}/sitemap.xml\n`);
console.log(`ok: ${pages.length} páginas em ${CODES.length} idiomas, ${cases.length} cases visíveis (${allCases.length - cases.length} ocultos)`);
