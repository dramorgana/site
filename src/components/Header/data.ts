import { sanityClient, urlFor } from "../../lib/sanity";

export interface NavLink {
  label: string;
  href: string;
}

export interface HeaderCta {
  label: string;
  href: string;
}

export interface HeaderLogo {
  src: string | null;
  srcset: string | null;
  alt: string;
  width: number;
  height: number;
}

const sanityHeader = await sanityClient
  .fetch(
    `*[_type == "headerContent"][0]{
      logo,
      "logoDimensions": logo.asset->metadata.dimensions,
      cta
    }`,
  )
  .catch(() => null);

const logoHeight = 101;
const logoWidth = sanityHeader?.logoDimensions?.aspectRatio
  ? Math.round(logoHeight * sanityHeader.logoDimensions.aspectRatio)
  : 400;

export const logo: HeaderLogo = {
  src: sanityHeader?.logo
    ? urlFor(sanityHeader.logo).width(800).quality(100).auto("format").url()
    : null,
  srcset: sanityHeader?.logo
    ? [
        `${urlFor(sanityHeader.logo).width(800).quality(100).auto("format").url()} 1x`,
        `${urlFor(sanityHeader.logo).width(1200).quality(100).auto("format").url()} 2x`,
        `${urlFor(sanityHeader.logo).width(1600).quality(100).auto("format").url()} 3x`,
      ].join(", ")
    : null,
  alt: sanityHeader?.logo?.alt || "Dra. Morgana Motta Logo",
  width: logoWidth,
  height: logoHeight,
};

export const navLinks: NavLink[] = [
  { label: "Início", href: "/#hero" },
  { label: "Tratamentos", href: "/#servicos" },
  { label: "Sobre", href: "/#about" },
  { label: "Método", href: "/#pilares" },
  // { label: "Blog", href: "/#blog" },
  { label: "Depoimentos", href: "/#depoimentos" },
  { label: "Dúvidas", href: "/#faq" },
  { label: "Contato", href: "/#contato" },
];

export const cta: HeaderCta = {
  label: sanityHeader?.cta?.label || "Agendar Consulta",
  href:
    sanityHeader?.cta?.href ||
    "https://wa.me/5531989067668?text=Ol%C3%A1%2C%20gostaria%20de%20agendar%20uma%20consulta.",
};
