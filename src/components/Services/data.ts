import { sanityClient } from "../../lib/sanity";
import type { ServiceItem, ServicesContent } from "./types";

// Busca os dados no Sanity
const sanityData = await sanityClient
	.fetch(
		`*[_type == "servicesContent"][0]{
			kicker,
			title,
			description,
			services[]{
				name,
				text,
				icon,
				"pageSlug": page->slug.current
			}
		}`
	)
	.catch(() => null);
//const sanityData = null;
// Valores de fallback
const defaultContent: {
	kicker: string;
	title: string;
	description: string;
	services: ServiceItem[];
} = {
	kicker: "Nossas Especialidades",
	title: "Cuidado completo para sua jornada.",
	description:
		"Tratamentos personalizados com base em evidências científicas e foco na sua saúde metabólica.",
	services: [
		{
			name: "Emagrecimento Saudável Baseado na Ciência",
			text: "Acompanhamento médico individualizado para emagrecimento, com avaliação de hábitos, exames e histórico completo antes de qualquer indicação de tratamento.",
			icon: "heart",
			href: "/tratamentos/emagrecimento-saudavel",
		},
		{
			name: "Terapia de Reposição Hormonal",
			text: "Avaliação e acompanhamento médico de alterações hormonais que podem interferir no peso e na composição corporal, sempre a partir de exames laboratoriais e queixas do paciente.",
			icon: "hormone",
			href: "/tratamentos/terapia-de-reposicao-hormonal",
		},

		{
			name: "Tratamento para Ganho de Massa Muscular",
			text: "Acompanhamento médico para ganho de massa magra, unindo avaliação clínica, hábitos alimentares, ação conjunta com educador físico e quando indicado, suplementação orientada.",
			icon: "muscle",
			href: "/tratamentos/ganho-de-massa-muscular",
		},

		{
			name: "Suplementação Orientada",
			text: "Orientação médica sobre o uso de suplementos dentro de um plano individualizado, evitando uso desnecessário e inadequado",
			icon: "flask",
			href: "/tratamentos/suplementacao-orientada",
		},
		{
			name: "Tratamento de Deficiências Vitamínicas",
			text: "Avaliação laboratorial associado à clínica do paciente para reposição de vitaminas e minerais, sempre com acompanhamento médico e respeitando a individualidade do paciente.",
			icon: "pill",
			href: "/tratamentos/deficiencias-vitaminicas",
		},

		{
			name: "Tratamento de Obesidade e Sobrepeso",
			text: "Acompanhamento médico para obesidade e sobrepeso com foco em saúde metabólica, emagrecimento saudável e manutenção de resultados a lingo prazo . Avaliação de resultados laboratoriais e existência de doenças crônicas associadas para tratamento adequado.",
			icon: "clock",
			href: "/tratamentos/obesidade-e-sobrepeso",
		},
	],
};

const whatsappPhone = "5531989067668";
const whatsappMessage = encodeURIComponent("Olá, gostaria de agendar uma avaliação.");

const EXCLUDED_SERVICES = [
	"acompanhamento pós bariátrica",
	"acompanhamento pos bariatrica",
	"atendimento on-line e presencial",
	"atendimento online e presencial",
	"atendimento on-line",
	"atendimento online",
];

const DEFAULT_SERVICE_LINKS: Record<string, string> = {
	"emagrecimento saudável baseado na ciência": "/tratamentos/emagrecimento-saudavel",
	"emagrecimento saudavel baseado na ciencia": "/tratamentos/emagrecimento-saudavel",
	"terapia de reposição hormonal": "/tratamentos/terapia-de-reposicao-hormonal",
	"terapia de reposicao hormonal": "/tratamentos/terapia-de-reposicao-hormonal",
	"tratamento para ganho de massa muscular": "/tratamentos/ganho-de-massa-muscular",
	"suplementação orientada": "/tratamentos/suplementacao-orientada",
	"suplementacao orientada": "/tratamentos/suplementacao-orientada",
	"tratamento de obesidade e sobrepeso": "/tratamentos/obesidade-e-sobrepeso",
	"tratamento de deficiências vitamínicas": "/tratamentos/deficiencias-vitaminicas",
	"tratamento de deficiencias vitaminicas": "/tratamentos/deficiencias-vitaminicas",
};

const baseServices = (sanityData?.services?.map((s: any) => {
	const name = String(s.name || "");
	const href = s.pageSlug
		? `/tratamentos/${s.pageSlug}`
		: DEFAULT_SERVICE_LINKS[name.trim().toLowerCase()];
	return {
		name,
		text: String(s.text || ""),
		icon: String(s.icon || ""),
		...(href ? { href } : {}),
	};
}) || defaultContent.services) as ServiceItem[];

const filteredServices = baseServices.filter(
	(s) => !EXCLUDED_SERVICES.includes(s.name.trim().toLowerCase())
);

// Exporta o conteúdo formatado
export const content: ServicesContent = {
	kicker: sanityData?.kicker || defaultContent.kicker,
	title: sanityData?.title || defaultContent.title,
	description: sanityData?.description || defaultContent.description,
	whatsappUrl: `https://wa.me/${whatsappPhone}?text=${whatsappMessage}`,
	services: filteredServices,
};
