// Registro das LPs servidas de lp-html/*.html por route handlers dedicados
// (app/<slug>/route.ts). Essas páginas são editadas por commit no repo — não
// têm CRUD no painel — então este arquivo versionado é a fonte de verdade
// pra elas aparecerem no catálogo (/paginas) e no dashboard.
//
// IMPORTANTE: ao criar/remover um app/<slug>/route.ts que lê lp-html/,
// atualize este registro. O teste lib/page-catalog.test.ts confere a
// sincronização registro × arquivos reais e falha se divergir.

import type { LandingPage } from "./landing-pages";
import type { PageCategory } from "./page-catalog-core";

export type LpHtmlEntry = {
  slug: string;
  title: string;
  /** Arquivo HTML no repo, relativo à raiz (ex: "lp-html/basic-nanofios.html") */
  htmlFile: string;
  /** Diretório de assets em public/ (nomes nem sempre batem 1:1 com o slug) */
  assetsDir?: string;
  category: PageCategory;
  accent?: LandingPage["accent"];
};

export const lpHtmlPages: LpHtmlEntry[] = [
  {
    // Reconstruída em vanilla (a antiga "v2"): assumiu o slug oficial em 29/07,
    // aposentando o export do Elementor. A pasta de assets mantém o sufixo -v2
    // pra não reescrever as 42 referências do HTML.
    slug: "basic-magic-shadow",
    title: "Basic Magic Shadow",
    htmlFile: "lp-html/basic-magic-shadow.html",
    assetsDir: "public/lp/basic-magic-shadow-v2",
    category: "venda",
    accent: "gold-black",
  },
  {
    slug: "basic-nanofios",
    title: "Basic Nano Fios",
    htmlFile: "lp-html/basic-nanofios.html",
    assetsDir: "public/lp/basic-nanofios",
    category: "venda",
    accent: "purple-fuchsia",
  },
  {
    slug: "curso-online-profissao-remove",
    title: "Curso Online Profissão Remove",
    htmlFile: "lp-html/curso-online-profissao-remove.html",
    assetsDir: "public/lp/profissao-remove",
    category: "venda",
    accent: "amber-orange",
  },
  {
    slug: "fio-a-fio-realista-by-james-olaya",
    title: "Fio a Fio Realista by James Olaya",
    htmlFile: "lp-html/fio-a-fio-realista-by-james-olaya.html",
    assetsDir: "public/lp/fio-a-fio-realista",
    category: "venda",
    accent: "purple-fuchsia",
  },
  {
    // Prévia isolada: não entra no sitemap e usa noindex até aprovação.
    slug: "fio-a-fio-realista-v2",
    title: "Fio a Fio Realista V2 (prévia)",
    htmlFile: "lp-html/fio-a-fio-realista-v2.html",
    assetsDir: "public/lp/fio-a-fio-realista-v2",
    category: "venda",
    accent: "gold-black",
  },
  {
    // Prévia da v3 (copy da auditoria): mesmos assets da v2, noindex até aprovação.
    slug: "fio-a-fio-realista-v3",
    title: "Fio a Fio Realista V3 (prévia)",
    htmlFile: "lp-html/fio-a-fio-realista-v3.html",
    assetsDir: "public/lp/fio-a-fio-realista-v2",
    category: "venda",
    accent: "gold-black",
  },
  {
    // Evento pago ao vivo (R$ 27, Zoom): identidade "olympo + rosa" da Lips Sense.
    // Prévia com noindex até ter data e checkout.
    slug: "protocolo-labial",
    title: "Protocolo Labial — evento (prévia)",
    htmlFile: "lp-html/protocolo-labial.html",
    assetsDir: "public/lp/protocolo-labial",
    category: "venda",
    accent: "rose",
  },
  {
    // LP de apresentação da Jay Academy (formações presenciais).
    slug: "academy",
    title: "Jay Academy (apresentação)",
    htmlFile: "lp-html/academy.html",
    assetsDir: "public/lp/academy",
    category: "website",
    accent: "gold-black",
  },
  {
    // A clínica, reconstruída a partir da cópia do site antigo (Elementor).
    // Em construção: o conteúdo entra dobra a dobra, do que o James manda.
    slug: "clinica",
    title: "Jay Clinic (em construção)",
    htmlFile: "lp-html/clinica.html",
    assetsDir: "public/lp/clinica",
    category: "website",
    accent: "gold-black",
  },
  {
    // Site institucional recriado no sistema dark cinematográfico (21/07).
    slug: "jamesolaya",
    title: "James Olaya (institucional)",
    htmlFile: "lp-html/jamesolaya.html",
    assetsDir: "public/lp/jamesolaya",
    category: "website",
    accent: "gold-black",
  },
  {
    slug: "inmersion-pelo-a-pelo",
    title: "Inmersión Pelo a Pelo",
    htmlFile: "lp-html/inmersion-pelo-a-pelo.html",
    // Padrão antigo de LP recriada; o HTML referencia assets deste diretório,
    // então ele NÃO é legado morto — não remover.
    assetsDir: "public/recriadas/inmersion-pelo-a-pelo",
    category: "venda",
    accent: "pink-orange",
  },
  {
    // v2: copy da skill de evento pago (sábado 10/10, U$ 47, online) na
    // identidade e com as mídias da Fio a Fio v3 (pasta da Fio a Fio v2).
    slug: "inmersion-pelo-a-pelo-v2",
    title: "Inmersión Pelo a Pelo V2",
    htmlFile: "lp-html/inmersion-pelo-a-pelo-v2.html",
    assetsDir: "public/lp/fio-a-fio-realista-v2",
    category: "venda",
    accent: "gold-black",
  },
  {
    // Era a oferta de Black Friday (17 a 27/11). Desde 01/12 é a oferta normal do combo
    // de 5 cursos (R$ 997), com o mesmo conteúdo da /combo5cursos. noindex.
    slug: "comboblack",
    title: "Combo 5 Cursos (ex-Black Friday)",
    htmlFile: "lp-html/comboblack.html",
    assetsDir: "public/lp/comboblack",
    category: "venda",
    accent: "gold-black",
  },
  {
    // Combo Nano + Shadow (17/11): Basic Nano Fios + Shadow PRO com acesso vitalício,
    // a oferta menor da Black Friday. Usa os assets da /comboblack. noindex.
    slug: "comboblack2",
    title: "Combo Nano + Shadow (Black Friday)",
    htmlFile: "lp-html/comboblack2.html",
    assetsDir: "public/lp/comboblack",
    category: "venda",
    accent: "gold-black",
  },
  {
    // Combo 5 Cursos (17/11): a mesma oferta da /comboblack fora da Black Friday
    // (preço normal, sem data nem contador). Usa os assets da /comboblack. noindex.
    slug: "combo5cursos",
    title: "Combo 5 Cursos (fora da Black)",
    htmlFile: "lp-html/combo5cursos.html",
    assetsDir: "public/lp/comboblack",
    category: "venda",
    accent: "gold-black",
  },
  {
    // Cursos presenciais do James na Espanha, fev/2027 (em espanhol): Pelo a Pelo de
    // 31/01 a 2/02 e um segundo curso de 3 a 5/02 "próximamente". Botões no WhatsApp
    // de cursos. Prévia noindex até ter cidade e os dados da organizadora.
    slug: "jamesespanhafev2027",
    title: "James en España — Pelo a Pelo (fev/2027)",
    htmlFile: "lp-html/jamesespanhafev2027.html",
    assetsDir: "public/lp/jamesespanhafev2027",
    category: "venda",
    accent: "gold-black",
  },
  {
    // O "-2" vinha da recriação (a página WP original foi excluída); assumiu o
    // slug limpo em 30/07, com redirect 308 no antigo.
    slug: "metodo-shadow-pro",
    title: "Método Shadow PRO",
    htmlFile: "lp-html/metodo-shadow-pro.html",
    assetsDir: "public/lp/shadow-pro",
    category: "venda",
    accent: "gold-black",
  },
  {
    slug: "pdv-lips-sense-technique",
    title: "Lips Sense Technique",
    htmlFile: "lp-html/pdv-lips-sense-technique.html",
    assetsDir: "public/lp/lips-sense",
    category: "venda",
    accent: "rose",
  },
  {
    // Evento online gratuito (3 dias). Sem assetsDir: reaproveita os assets do
    // Shadow PRO até o James mandar a arte própria do evento.
    slug: "transforma",
    title: "Jay Transforma",
    htmlFile: "lp-html/transforma.html",
    category: "venda",
    accent: "gold-black",
  },
  {
    // Oferta de fechamento do JAY TRANSFORMA: só quem participou do evento vê.
    // Não entra no sitemap e leva noindex — a condição não é pra público geral.
    // Sem assetsDir: reaproveita os assets do Shadow PRO, como a /transforma.
    slug: "jaytransforma-beauty",
    title: "JAY Beauty (oferta JAY Transforma)",
    htmlFile: "lp-html/jaytransforma-beauty.html",
    category: "venda",
    accent: "gold-black",
  },
  {
    // A segunda oferta de fechamento do JAY TRANSFORMA, irmã da de cima:
    // mesma identidade, mesmo funil. Também fora do sitemap, também noindex.
    slug: "jaytransforma-remove",
    title: "JAY Remove (oferta JAY Transforma)",
    htmlFile: "lp-html/jaytransforma-remove.html",
    category: "venda",
    accent: "gold-black",
  },
  {
    // A terceira oferta de fechamento, e a única que vende DUAS formações na
    // mesma página (Jay Brows Shadow & Nano e Jay Nano Brows & Lips). Fora do
    // sitemap e com noindex, como as irmãs.
    slug: "jaytransforma-start",
    title: "JAY Start (oferta JAY Transforma)",
    htmlFile: "lp-html/jaytransforma-start.html",
    category: "venda",
    accent: "gold-black",
  },
  {
    // Destino de QR Code impresso: captação para o grupo de WhatsApp do encontro
    // online com James, Dra. Rafaela e Diana. Fora do sitemap e com noindex no
    // HTML — o tráfego é do código escaneado, não de busca.
    slug: "encontro-de-especialistas",
    title: "Encontro de Especialistas",
    htmlFile: "lp-html/encontro-de-especialistas.html",
    category: "venda",
    accent: "gold-black",
  },
  {
    slug: "pmuclass",
    title: "PMU CLASS",
    htmlFile: "lp-html/pmuclass.html",
    assetsDir: "public/pmuclass",
    category: "website",
    accent: "pink-orange",
  },
];

/** Redirects 308 servidos por route handlers dedicados (slugs antigos). */
export const lpHtmlRedirects: { from: string; to: string }[] = [
  { from: "basic-magic-shadow-v2", to: "basic-magic-shadow" },
  { from: "metodo-shadow-pro-2", to: "metodo-shadow-pro" },
  { from: "fio-a-fio-realista", to: "fio-a-fio-realista-by-james-olaya" },
  {
    from: "metodo-fio-a-fio-by-james-olaya",
    to: "fio-a-fio-realista-by-james-olaya",
  },
  // O endereço com underscore foi o divulgado primeiro; o canônico segue o
  // padrão de hífen do resto do repo.
  { from: "jaytransforma_beauty", to: "jaytransforma-beauty" },
];

export function getLpHtmlEntry(slug: string): LpHtmlEntry | undefined {
  return lpHtmlPages.find((p) => p.slug === slug);
}
