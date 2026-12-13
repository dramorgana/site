import { sanityClient, urlFor, POST_STATUS_FILTER } from "../../lib/sanity";
import { fallbackPosts } from "./fallbackPosts";
import doctorAvatar from "../../assets/About/about-doctor-foto04.jpg";

// Busca posts e cabeçalho da seção
const query = `{
  "posts": *[_type == "post"${POST_STATUS_FILTER}] | order(publishedAt desc) {
    title,
    slug,
    status,
    publishedAt,
    updatedAt,
    readTime,
    description,
    "categoryRefs": category[]->title,
    "categoryRaw": category,
    image,
    "imageAlt": image.alt,
    "excerptText": pt::text(excerpt),
    "authorName": author->name,
    "authorCrm": author->crm,
    "authorImage": author->image
  },
  "header": *[_type == "blogContent"][0]
}`;

const sanityData = await sanityClient.fetch(query).catch(() => null);

// Fallbacks para o cabeçalho
const defaultHeader = {
  kicker: "Conteúdo Especializado",
  title: "Posts e Novidades",
  description: "Fique por dentro das últimas novidades, dicas e artigos sobre saúde metabólica, emagrecimento e qualidade de vida escritos pela Dra. Morgana Motta.",
  viewAllLabel: "Ver todos os artigos no Blog"
};

// Fallbacks para posts
const DESCRIPTIONS_FALLBACK: Record<string, string> = {
  "importancia-saude-metabolica": "Entenda como o seu metabolismo influencia a perda de peso e por que dietas restritivas podem não ser a solução definitiva.",
  "motivacao-processo-mudanca": "Dicas práticas para sustentar seus novos hábitos e não desistir nos momentos de maior desafio.",
  "alimentacao-consciente": "Saiba como o mindfulness pode transformar sua relação com a comida e auxiliar no controle do peso.",
  "sono-regulacao-hormonal": "Dormir bem é fundamental para o equilíbrio dos hormônios que controlam a fome e a saciedade.",
  "exercicios-resistencia-vs-cardio": "Descubra a combinação ideal de atividades físicas para otimizar a queima de gordura e ganhar massa magra.",
  "suplementacao-inteligente": "Um guia sobre os suplementos que podem auxiliar no seu processo de emagrecimento de forma segura."
};

const DEFAULT_IMAGE = "https://images.unsplash.com/photo-1512621776951-a57141f2eefd?auto=format&fit=crop&q=80&w=800";

// Exporta o cabeçalho processado
export const header = {
  kicker: sanityData?.header?.kicker || defaultHeader.kicker,
  title: sanityData?.header?.title || defaultHeader.title,
  description: sanityData?.header?.description || defaultHeader.description,
  viewAllLabel: sanityData?.header?.viewAllLabel || defaultHeader.viewAllLabel
};

// Exporta a lista de posts processada (usa fallback local apenas se o Sanity estiver indisponível)
const sanityPosts = (sanityData?.posts || []).map((post: any) => {
  const imageSrc = post.image?.asset ? urlFor(post.image).width(800).url() : DEFAULT_IMAGE;
  const imageSrcset = post.image?.asset ? [
    `${urlFor(post.image).width(400).url()} 400w`,
    `${urlFor(post.image).width(600).url()} 600w`,
    `${urlFor(post.image).width(800).url()} 800w`
  ].join(', ') : null;

  const resolvedCategories = [
    ...(Array.isArray(post.categoryRefs)
      ? post.categoryRefs.filter((c: any) => typeof c === "string" && c.trim())
      : []),
    ...(Array.isArray(post.categoryRaw)
      ? post.categoryRaw.filter((c: any) => typeof c === "string" && c.trim())
      : typeof post.categoryRaw === "string" && post.categoryRaw.trim()
        ? [post.categoryRaw.trim()]
        : []),
  ];

  return {
    ...post,
    slug: post.slug?.current || "#",
    image: imageSrc,
    srcset: imageSrcset,
    description: post.excerptText || DESCRIPTIONS_FALLBACK[post.slug?.current] || "Leia mais sobre este assunto em nosso blog completo.",
    date: new Date(post.publishedAt || new Date()).toLocaleDateString('pt-BR', {
      day: '2-digit',
      month: 'short',
      year: 'numeric'
    }).replace('.', ''),
    authorName: post.authorName || "Dra. Morgana Motta",
    authorCrm: post.authorCrm || "CRM-MG 96204",
    authorImage: (sanityData?.header?.defaultAuthorAvatar || post.authorImage)
      ? urlFor(sanityData?.header?.defaultAuthorAvatar || post.authorImage).width(240).height(240).fit("crop").url()
      : doctorAvatar.src,
    category: resolvedCategories[0] || "Saúde Metabólica",
    altText: post.imageAlt || post.title
  };
});

export const posts = sanityData !== null ? sanityPosts : fallbackPosts;
