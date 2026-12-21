import type { APIRoute } from "astro";
import { sanityClient } from "../lib/sanity";
import { fallbackServicePages } from "../data/servicePages";
import { posts as blogPosts } from "../components/BlogSection/data";

export const GET: APIRoute = async ({ site }) => {
  const siteOrigin = (
    site?.toString() || "https://www.dramorganamotta.com.br"
  ).replace(/\/$/, "");

  const sanityTreatments = await sanityClient
    .fetch(
      `*[_type == "servicePage" && defined(slug.current)] | order(_createdAt asc){
        title,
        "slug": slug.current,
        subtitle,
        llmsSummary,
        "metaDescription": seo->metaDescription
      }`,
    )
    .catch(() => null);

  const treatments =
    Array.isArray(sanityTreatments) && sanityTreatments.length > 0
      ? sanityTreatments
      : fallbackServicePages.map((page) => ({
          title: page.title,
          slug: page.slug,
          subtitle: page.subtitle,
          llmsSummary: "",
          metaDescription: page.seo?.metaDescription || "",
        }));

  const treatmentLines = treatments.map((page: any) => {
    const desc = (
      page.llmsSummary ||
      page.metaDescription ||
      page.subtitle ||
      ""
    )
      .replace(/\s+/g, " ")
      .trim();
    return `- [${page.title}](${siteOrigin}/tratamentos/${page.slug}/): ${desc}`;
  });

  const blogLines = blogPosts.map((post: any) => {
    const rawDesc = typeof post.description === "string" ? post.description : "";
    const firstParagraph = rawDesc
      .split(/\r?\n\s*\r?\n/)[0]
      .replace(/\s+/g, " ")
      .replace(/[”"]$/, "")
      .trim();
    const desc = firstParagraph ? `: ${firstParagraph}` : "";
    return `- [${post.title}](${siteOrigin}/blog/${post.slug}/)${desc}`;
  });

  const lines = [
    "# Dra. Morgana Motta",
    "",
    "> Site oficial da Dra. Morgana Motta (CRM-MG 96204), médica com foco em emagrecimento saudável e ganho de massa muscular. Atendimento particular individualizado presencial em Belo Horizonte (Av. Barbacena, 600, Sala 105 — Santo Agostinho, terças e sextas-feiras, das 9h às 17h) e on-line por telemedicina, com agendamento prévio pelo WhatsApp (31) 98906-7668.",
    "",
    "Conteúdo educativo e institucional sobre emagrecimento baseado em evidências científicas, saúde metabólica e acompanhamento médico individualizado. As informações do site têm caráter informativo e não substituem consulta médica.",
    "",
    "## Tratamentos",
    ...treatmentLines,
    "",
    "## Blog — Artigos Educativos",
    ...(blogLines.length > 0
      ? blogLines
      : [`- [Blog Dra. Morgana Motta](${siteOrigin}/blog/)`]),
    "",
    "## Páginas Principais e Informações",
    `- [Página Inicial](${siteOrigin}/): Visão geral do consultório, formação da Dra. Morgana Motta, áreas de atuação, perguntas frequentes e localização.`,
    `- [Blog](${siteOrigin}/blog/): Artigos médicos sobre emagrecimento, saúde metabólica, hábitos e ciência.`,
    `- [Política de Privacidade](${siteOrigin}/privacidade/)`,
    `- [Termos de Uso](${siteOrigin}/termos/)`,
    `- [Sitemap XML](${siteOrigin}/sitemap-index.xml)`,
    "",
    "## Contato e Atendimento",
    "- Médica responsável: Dra. Morgana Motta — CRM-MG 96204",
    "- Endereço: Av. Barbacena, 600, Sala 105 — Santo Agostinho, Belo Horizonte - MG",
    "- Dias e horários: Terças e sextas-feiras, das 9h às 17h (presencial e telemedicina, com agendamento prévio)",
    "- WhatsApp (somente mensagens): (31) 98906-7668",
    "",
  ];

  return new Response(lines.join("\n"), {
    headers: {
      "Content-Type": "text/plain; charset=utf-8",
    },
  });
};
