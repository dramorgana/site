import type { ImageMetadata } from "astro";
import emagrecimentoSaudavelImg from "../assets/Tratamentos/emagrecimento-saudavel.jpg";
import terapiaReposicaoHormonalImg from "../assets/Tratamentos/terapia-de-reposicao-hormonal.jpg";
import ganhoMassaMuscularImg from "../assets/Tratamentos/ganho-de-massa-muscular.jpg";
import suplementacaoOrientadaImg from "../assets/Tratamentos/suplementacao-orientada.jpg";
import obesidadeSobrepesoImg from "../assets/Tratamentos/obesidade-e-sobrepeso.jpg";
import deficienciasVitaminicasImg from "../assets/Tratamentos/deficiencias-vitaminicas.jpg";

export interface ServiceAboutSection {
  title: string;
  quote: string;
  columns: string[];
}

export interface ServiceIndicatedProfile {
  icon: "repeat" | "heart" | "search" | "shield";
  label: string;
}

export interface ServiceIndicatedForSection {
  eyebrow?: string;
  title: string;
  description: string;
  closingNote?: string;
  profiles?: ServiceIndicatedProfile[];
}

export interface ServiceHighlight {
  icon?: "utensils" | "dumbbell" | "moon" | "compass" | "heart";
  title: string;
  description: string;
}

export interface ServiceReference {
  title: string;
  shortLabel: string;
  publisher: string;
  url: string;
}

export interface ServiceStep {
  title: string;
  description: string;
}

export interface ServiceMedicalNote {
  label: string;
  text: string;
}

export interface ServiceWhyMedicalSection {
  eyebrow?: string;
  title: string;
  lead?: string;
  points: string[];
  closingQuote?: string;
}

export interface ServiceLocationSection {
  sectionTitle: string;
  eyebrow: string;
  unitName: string;
  address: string;
  hoursLabel: string;
  hoursValue: string;
  hoursNote?: string;
  phoneLabel: string;
  phoneDisplay: string;
  phoneNote?: string;
  phoneHref: string;
  directionsLabel: string;
  directionsUrl: string;
  secondaryButtonLabel: string;
  mapBadge: string;
  mapEmbedUrl: string;
}

export interface ServiceFaqItem {
  question: string;
  answer: string;
  answerHtml?: string;
}

export interface ServicePageData {
  slug: string;
  kicker?: string;
  title: string;
  subtitle: string;
  publishedAt?: string;
  updatedAt?: string;
  ctaText: string;
  secondaryCtaText?: string;
  secondaryCtaHref?: string;
  heroHighlights?: string[];
  heroImage?: ImageMetadata;
  heroImageAlt?: string;
  heroImageCaption?: string;
  aboutSection?: ServiceAboutSection;
  indicatedForSection?: ServiceIndicatedForSection;
  whatsappMessage: string;
  highlightsTitle: string;
  highlightsSubtitle?: string;
  highlights: ServiceHighlight[];
  referencesIntro?: string;
  references?: ServiceReference[];
  stepsTitle: string;
  stepsSubtitle?: string;
  steps: ServiceStep[];
  stepsMedicalNote?: ServiceMedicalNote;
  whyMedicalSection?: ServiceWhyMedicalSection;
  body: any[];
  faq: ServiceFaqItem[];
  locationSection?: ServiceLocationSection;
  ctaBox: {
    title: string;
    description: string;
    buttonLabel: string;
  };
  disclaimer: string;
  seo?: {
    metaTitle?: string;
    metaDescription?: string;
    ogTitle?: string;
    ogDescription?: string;
    keywords?: string[];
    aboutTopic?: string;
  };
}

export const fallbackServicePages: ServicePageData[] = [
  {
    slug: "emagrecimento-saudavel",
    kicker: "Acompanhamento Médico Individualizado",
    title: "Emagrecimento Saudável baseado na Ciência",
    subtitle:
      "Emagrecimento saudável baseado em ciência é um acompanhamento médico individualizado que investiga sua rotina, histórico e exames antes de montar um plano — sem dieta da moda e sem promessa de resultado rápido. A Dra. Morgana Motta, médica com foco em emagrecimento e ganho de massa muscular, CRM-MG 96204, conduz esse processo em Belo Horizonte e on-line, com foco na sua saúde a longo prazo, não só no peso de hoje.",
    publishedAt: "2026-12-20",
    updatedAt: "2026-12-20",
    ctaText: "Agendar avaliação",
    secondaryCtaText: "Conhecer o método",
    secondaryCtaHref: "#metodo",
    heroHighlights: [
      "Plano personalizado",
      "Base científica",
      "Saúde de longo prazo",
    ],
    heroImage: emagrecimentoSaudavelImg,
    heroImageAlt:
      "Refeição equilibrada com salmão grelhado, folhas verdes, abacate e quinoa ao lado de estetoscópio e caderno clínico, representando emagrecimento saudável baseado na ciência",
    aboutSection: {
      title:
        "O que é o acompanhamento para Emagrecimento Saudável baseado na Ciência",
      quote:
        "Ninguém emagrece do mesmo jeito. Por isso não existe um plano pronto pra te entregar: cada passo sai da sua própria história.",
      columns: [
        "Esse acompanhamento existe pra te ajudar a emagrecer sem fórmula mágica e sem dieta da moda. Nada de prometer resultado rápido.",
        "A ideia é olhar pra sua saúde inteira — rotina, histórico, exames — e, a partir disso, montar um plano que funcione na sua vida real, não só por um mês.",
      ],
    },
    indicatedForSection: {
      eyebrow: "Indicação",
      title: "Emagrecimento saudável é indicado para quem?",
      description:
        "Esse acompanhamento é pra quem quer emagrecer com segurança — seja você alguém que já tentou de tudo sozinho e não conseguiu manter o resultado, seja alguém com excesso de peso que já está pesando na saúde, como pressão alta, diabetes ou dor nas juntas. Também serve pra quem só quer entender se tem algo atrapalhando o emagrecimento, ou simplesmente prefere ter um médico do lado pra fazer isso com mais segurança.",
      closingNote: "Qual desses é o seu caso, a conversa na consulta mostra.",
      profiles: [
        { icon: "repeat", label: "Já tentou sozinho e não manteve" },
        { icon: "heart", label: "Peso impactando a saúde" },
        { icon: "search", label: "Investigar o que atrapalha" },
        { icon: "shield", label: "Segurança com médico ao lado" },
      ],
    },
    whatsappMessage:
      "Olá Dra. Morgana, gostaria de saber mais sobre o acompanhamento de Emagrecimento Saudável Baseado na Ciência e agendar uma avaliação.",
    highlightsTitle: "O que realmente ajuda a emagrecer com saúde?",
    highlightsSubtitle: "Os quatro pilares baseados em evidência científica",
    highlights: [
      {
        icon: "utensils",
        title: "Alimentação",
        description:
          "Comer bem não é proibir nada. É ajustar quantidade e escolha para o corpo gastar mais energia do que recebe, sem passar fome o dia inteiro.",
      },
      {
        icon: "dumbbell",
        title: "Movimento",
        description:
          "Se mexer do jeito que for possível — caminhada, academia ou dança. Ajuda a perder peso e preserva a massa muscular.",
      },
      {
        icon: "moon",
        title: "Sono & Hormônios",
        description:
          "Dormir mal bagunça os hormônios de fome e saciedade. Cuidar do sono faz parte do tratamento médico.",
      },
      {
        icon: "compass",
        title: "Comportamento",
        description:
          "Entender por que você come — ansiedade, rotina, hábitos — é o que faz a mudança durar de verdade.",
      },
    ],
    referencesIntro:
      "A condução clínica deste acompanhamento segue diretrizes públicas e científicas reconhecidas internacionalmente para o manejo seguro do sobrepeso e da obesidade:",
    references: [
      {
        title:
          "Protocolo Clínico e Diretrizes Terapêuticas (PCDT) de Sobrepeso e Obesidade em Adultos",
        shortLabel: "PCDT Sobrepeso e Obesidade em Adultos",
        publisher: "Ministério da Saúde / Conitec (gov.br)",
        url: "https://www.gov.br/conitec/pt-br/midias/protocolos/resumidos/PCDTResumidodeSobrepesoObesidade.pdf.pdf",
      },
      {
        title: "Guia Alimentar para a População Brasileira (2ª edição)",
        shortLabel: "Guia Alimentar para a População Brasileira",
        publisher: "Ministério da Saúde (saude.gov.br)",
        url: "https://bvsms.saude.gov.br/bvs/publicacoes/guia_alimentar_populacao_brasileira_2ed.pdf",
      },
      {
        title: "Obesity and Overweight — Diretrizes e Panorama Global",
        shortLabel: "OMS — Sobrepeso e Obesidade",
        publisher: "Organização Mundial da Saúde (who.int)",
        url: "https://www.who.int/news-room/fact-sheets/detail/obesity-and-overweight",
      },
    ],
    stepsTitle: "Como funciona o acompanhamento para emagrecimento saudável?",
    stepsSubtitle: "As quatro etapas do seu acompanhamento",
    steps: [
      {
        title: "Primeira consulta",
        description:
          "Vamos conversar sobre sua saúde, seus hábitos, seu peso ao longo do tempo e o que você já tentou antes.",
      },
      {
        title: "Exames",
        description:
          "Pedimos alguns exames pra entender melhor sua saúde antes de fechar o plano.",
      },
      {
        title: "Plano individual",
        description:
          "Montamos junto com você um jeito de comer, se mexer e ajustar a rotina que caiba na sua vida — não na de outra pessoa.",
      },
      {
        title: "Acompanhamento",
        description:
          "Encontros frequentes pra ver o que está dando certo, ajustar o que não está e te apoiar nos dias difíceis.",
      },
    ],
    stepsMedicalNote: {
      label: "Nota médica:",
      text: "Se for preciso a utilização de medicamentos, ele só entra com clareza sobre riscos, benefícios e tempo de uso.",
    },
    whyMedicalSection: {
      title: "Por que ter um médico te acompanhando",
      lead: "A diferença de ter acompanhamento médico é simples:",
      points: [
        "O plano é seu, não é copiado de ninguém.",
        "Os exames ajudam a encontrar coisas que atrapalham o emagrecimento e que você não veria sozinho.",
        "Você tem alguém pra tirar dúvida e ajustar o plano quando a vida muda.",
        "E se precisar de remédio, ele entra com segurança, acompanhado de perto — nunca por conta própria.",
      ],
      closingQuote:
        "No fim, o foco é a sua saúde daqui a cinco anos, não só o número na balança hoje.",
    },
    body: [],
    faq: [
      {
        question: "Em quanto tempo vou emagrecer?",
        answer:
          "Cada corpo reage do seu jeito. Não dá pra prometer prazo nem quantidade — o que se busca aqui é um resultado seguro, que você consiga manter.",
      },
      {
        question: "Vou precisar tomar remédio?",
        answer:
          "Nem sempre. A mudança de hábitos é sempre a base do tratamento — princípio adotado no Protocolo Clínico e Diretrizes Terapêuticas (PCDT) de Sobrepeso e Obesidade do Ministério da Saúde — e o medicamento só entra no plano quando há indicação médica, depois de avaliar com calma a sua saúde.",
        answerHtml:
          'Nem sempre. A mudança de hábitos é sempre a base do tratamento — princípio adotado no <a href="https://www.gov.br/conitec/pt-br/midias/protocolos/resumidos/PCDTResumidodeSobrepesoObesidade.pdf.pdf" target="_blank" rel="noopener noreferrer">Protocolo Clínico e Diretrizes Terapêuticas (PCDT) de Sobrepeso e Obesidade do Ministério da Saúde</a> — e o medicamento só entra no plano quando há indicação médica, depois de avaliar com calma a sua saúde.',
      },
      {
        question: "Preciso fazer dieta restritiva?",
        answer:
          "Não. O plano é pensado pra caber na sua rotina — sem cortar tudo de uma vez —, priorizando comida de verdade e hábitos sustentáveis, em linha com o Guia Alimentar para a População Brasileira do Ministério da Saúde.",
        answerHtml:
          'Não. O plano é pensado pra caber na sua rotina — sem cortar tudo de uma vez —, priorizando comida de verdade e hábitos sustentáveis, em linha com o <a href="https://bvsms.saude.gov.br/bvs/publicacoes/guia_alimentar_populacao_brasileira_2ed.pdf" target="_blank" rel="noopener noreferrer">Guia Alimentar para a População Brasileira</a> do Ministério da Saúde.',
      },
      {
        question: "Com que frequência são as consultas de retorno?",
        answer:
          "Varia de pessoa pra pessoa. Isso é combinado com você ao longo do acompanhamento.",
      },
      {
        question: "Esse tratamento serve para quem já tem outras doenças?",
        answer:
          "Serve, sim. Por isso os exames e a conversa inicial importam tanto: o plano leva em conta tudo que afeta sua saúde, incluindo condições associadas ao peso como pressão alta, diabetes e colesterol, que o protocolo do Ministério da Saúde recomenda investigar junto com o emagrecimento.",
        answerHtml:
          'Serve, sim. Por isso os exames e a conversa inicial importam tanto: o plano leva em conta tudo que afeta sua saúde, incluindo condições associadas ao peso como pressão alta, diabetes e colesterol, que o <a href="https://www.gov.br/conitec/pt-br/midias/protocolos/resumidos/PCDTResumidodeSobrepesoObesidade.pdf.pdf" target="_blank" rel="noopener noreferrer">protocolo do Ministério da Saúde</a> recomenda investigar junto com o emagrecimento.',
      },
      {
        question: "Depois dos 40 anos fica mais difícil emagrecer?",
        answer:
          "Pode ficar mais desafiador, porque o metabolismo e os hormônios mudam com a idade — mas não é impossível. É por isso que o acompanhamento avalia seu caso específico, em vez de aplicar a mesma fórmula pra todo mundo.",
      },
      {
        question: "Preciso fazer exercício físico pra emagrecer?",
        answer:
          "Atividade física ajuda bastante, mas o acompanhamento é sempre pensado pro seu caso — rotina, limitações e preferências entram na conta. Não existe exigência única de treino pra todo mundo. Como referência geral, o Guia de Atividade Física para a População Brasileira e a Organização Mundial da Saúde recomendam pelo menos 150 minutos semanais de atividade moderada para adultos, mas o ponto de partida é sempre individual.",
        answerHtml:
          'Atividade física ajuda bastante, mas o acompanhamento é sempre pensado pro seu caso — rotina, limitações e preferências entram na conta. Não existe exigência única de treino pra todo mundo. Como referência geral, o <a href="https://bvsms.saude.gov.br/bvs/publicacoes/guia_atividade_fisica_populacao_brasileira.pdf" target="_blank" rel="noopener noreferrer">Guia de Atividade Física para a População Brasileira</a> e a <a href="https://www.who.int/news-room/fact-sheets/detail/physical-activity" target="_blank" rel="noopener noreferrer">Organização Mundial da Saúde</a> recomendam pelo menos 150 minutos semanais de atividade moderada para adultos, mas o ponto de partida é sempre individual.',
      },
      {
        question: "Onde e quando é realizado o atendimento?",
        answer:
          "O atendimento presencial é realizado na Av. Barbacena, 600, Sala 105 — Santo Agostinho, Belo Horizonte/MG, às terças e sextas-feiras, das 9h às 17h, mediante agendamento prévio pelo WhatsApp. Também há opção de consulta on-line por telemedicina.",
      },
    ],
    locationSection: {
      sectionTitle: "Local de Atendimento",
      eyebrow: "Unidade de Atendimento • Belo Horizonte",
      unitName: "Consultório Dra. Morgana Motta",
      address: "Av. Barbacena, 600 - Sl 105 - Santo Agostinho, Belo Horizonte - MG",
      hoursLabel: "Dias e horários:",
      hoursValue: "Terças e sextas, das 9h às 17h",
      hoursNote: "Presencial e telemedicina com agendamento prévio",
      phoneLabel: "Telefone para contato:",
      phoneDisplay: "(31) 98906-7668",
      phoneNote: "Somente WhatsApp",
      phoneHref: "https://wa.me/5531989067668",
      directionsLabel: "Como chegar",
      directionsUrl:
        "https://www.google.com/maps/dir/?api=1&destination=Av.+Barbacena,+600+-+Santo+Agostinho,+Belo+Horizonte+-+MG",
      secondaryButtonLabel: "Agendar consulta",
      mapBadge: "Santo Agostinho • BH",
      mapEmbedUrl:
        "https://maps.google.com/maps?q=Av.%20Barbacena,%20600%20-%20Santo%20Agostinho,%20Belo%20Horizonte%20-%20MG&t=&z=16&ie=UTF8&iwloc=&output=embed",
    },
    ctaBox: {
      title: "Pronta para iniciar um acompanhamento individualizado?",
      description:
        "Agende sua avaliação com a Dra. Morgana Motta para investigar seu histórico, exames e rotina e construir um plano seguro e sustentável para a sua saúde.",
      buttonLabel: "Agendar Minha Avaliação",
    },
    disclaimer:
      "Este conteúdo possui caráter meramente educativo e informativo. Não substitui consulta médica. Agende uma avaliação médica para orientação individualizada sobre o seu caso.",
    seo: {
      metaTitle:
        "Emagrecimento Saudável em Belo Horizonte",
      metaDescription:
        "Acompanhamento médico para emagrecimento saudável em Belo Horizonte e on-line: avaliação clínica, exames e plano baseado em evidências. Agende sua avaliação.",
      ogTitle:
        "Emagrecimento Saudável em Belo Horizonte",
      ogDescription:
        "Conheça como funciona o acompanhamento médico individualizado para emagrecer com saúde, ciência e manutenção a longo prazo. Agende sua avaliação.",
      keywords: [
        "emagrecimento saudável",
        "emagrecimento baseado na ciência",
        "acompanhamento médico para emagrecer",
        "médica emagrecimento BH",
        "Dra. Morgana Motta",
      ],
      aboutTopic: "Emagrecimento saudável e saúde metabólica",
    },
  },
  {
    slug: "terapia-de-reposicao-hormonal",
    kicker: "Acompanhamento Médico Individualizado",
    title: "Terapia de Reposição Hormonal",
    subtitle:
      "Terapia de reposição hormonal é um acompanhamento médico baseado em ciência para cuidar das mudanças hormonais que aparecem com o tempo — com exames, avaliação individual e segurança, sem fórmula mágica e sem prometer o que ninguém pode garantir. A Dra. Morgana Motta, médica com foco em emagrecimento e ganho de massa muscular, CRM-MG 96204, conduz esse processo em Belo Horizonte e on-line.",
    publishedAt: "2026-12-20",
    updatedAt: "2026-12-20",
    ctaText: "Agendar avaliação",
    secondaryCtaText: "Conhecer o método",
    secondaryCtaHref: "#metodo",
    heroHighlights: [
      "Exames antes de iniciar",
      "Dose individualizada",
      "Acompanhamento contínuo",
    ],
    heroImage: terapiaReposicaoHormonalImg,
    heroImageAlt:
      "Estetoscópio ao lado de caderno clínico aberto, xícara de chá de camomila e flor branca em vaso fosco sob luz natural, representando terapia de reposição hormonal com acompanhamento médico",
    aboutSection: {
      title: "O que é a terapia de reposição hormonal",
      quote:
        "Não é vitamina, não é suplemento de prateleira. É um tratamento sério, que exige exame, avaliação e ajuste fino — feito pra você, não copiado de um protocolo genérico.",
      columns: [
        "Com o passar do tempo, o corpo passa a produzir menos de alguns hormônios — e isso pode mudar bastante como você se sente: energia, humor, sono, disposição, até a pele e o desejo sexual.",
        "A reposição hormonal é um tratamento que ajuda a repor o que o corpo deixou de produzir, sempre sob acompanhamento médico e com base em exames e avaliação clínica individual.",
      ],
    },
    indicatedForSection: {
      eyebrow: "Indicação",
      title: "A terapia de reposição hormonal é indicada para quem?",
      description:
        "Esse tratamento costuma ser indicado pra quem está sentindo os efeitos da queda hormonal que vem com a idade e quer entender se a reposição é uma opção segura pro seu caso — seja homem ou mulher, em qualquer fase dessa transição. Mas nem todo mundo pode fazer: tem gente que tem uma condição de saúde que torna a reposição arriscada, e só o exame e a conversa com o médico vão mostrar isso.",
      closingNote: "Por isso a avaliação vem sempre antes de qualquer decisão.",
      profiles: [
        { icon: "repeat", label: "Sintomas da queda hormonal" },
        { icon: "heart", label: "Homens e mulheres em transição" },
        { icon: "search", label: "Exames e avaliação clínica prévia" },
        { icon: "shield", label: "Contraindicações investigadas antes" },
      ],
    },
    whatsappMessage:
      "Olá Dra. Morgana, gostaria de saber mais sobre a Terapia de Reposição Hormonal e agendar uma avaliação.",
    highlightsTitle: "O que pode melhorar com a reposição hormonal?",
    highlightsSubtitle:
      "Quando bem indicada, a reposição pode ajudar a aliviar sintomas que impactam o dia a dia — cada organismo sente e responde de um jeito",
    highlights: [
      {
        icon: "moon",
        title: "Energia, sono e disposição",
        description:
          "Pode contribuir para aliviar o cansaço persistente e alterações do sono associadas à queda hormonal, sempre respeitando o ritmo de cada pessoa.",
      },
      {
        icon: "heart",
        title: "Calor repentino e conforto físico",
        description:
          "Quando há indicação clínica, pode ajudar a reduzir ondas de calor e ressecamento ligados às transições hormonais.",
      },
      {
        icon: "compass",
        title: "Humor e bem-estar",
        description:
          "Auxilia no equilíbrio diante de oscilações de humor que podem surgir com a queda hormonal, com reavaliação periódica nas consultas.",
      },
      {
        icon: "dumbbell",
        title: "Desejo sexual e vitalidade",
        description:
          "Pode apoiar a melhora da queda de desejo sexual e da disposição geral — sempre com expectativas realistas, já que cada corpo responde diferente.",
      },
    ],
    referencesIntro:
      "A avaliação de indicações, benefícios e riscos da terapia hormonal segue diretrizes clínicas e referências oficiais nacionais e internacionais:",
    references: [
      {
        title: "Manual de Atenção à Mulher no Climatério / Menopausa",
        shortLabel: "Manual Climatério / Menopausa — MS",
        publisher: "Ministério da Saúde (bvsms.saude.gov.br)",
        url: "https://bvsms.saude.gov.br/bvs/publicacoes/manual_atencao_mulher_climaterio.pdf",
      },
      {
        title: "Menopause — Diretrizes e Panorama Global",
        shortLabel: "OMS — Menopausa",
        publisher: "Organização Mundial da Saúde (who.int)",
        url: "https://www.who.int/news-room/fact-sheets/detail/menopause",
      },
      {
        title: "Testosterone Therapy in Men with Hypogonadism — Clinical Practice Guideline",
        shortLabel: "Endocrine Society — Terapia com Testosterona",
        publisher: "Endocrine Society (endocrine.org)",
        url: "https://www.endocrine.org/clinical-practice-guidelines/testosterone-therapy",
      },
    ],
    stepsTitle: "Como funciona o acompanhamento de reposição hormonal?",
    stepsSubtitle: "As quatro etapas do seu acompanhamento",
    steps: [
      {
        title: "Primeira consulta",
        description:
          "Conversamos sobre o que você sente, seu histórico de saúde e o que mudou no seu corpo nos últimos tempos.",
      },
      {
        title: "Exames",
        description:
          "Pedimos exames de sangue pra ver como estão seus hormônios agora, antes de decidir qualquer coisa.",
      },
      {
        title: "Avaliação e decisão conjunta",
        description:
          "Com o resultado em mãos, explicamos o que pode ajudar, os riscos envolvidos, e decidimos juntos se a reposição faz sentido pro seu caso.",
      },
      {
        title: "Acompanhamento contínuo",
        description:
          "Consultas e exames em intervalos regulares, ajustando a dose e conferindo se está tudo bem — reposição hormonal não é 'faz e esquece'.",
      },
    ],
    stepsMedicalNote: {
      label: "Riscos e cuidados:",
      text: "Hormônio não é brincadeira. A reposição tem benefícios, mas também riscos, que variam de pessoa pra pessoa — e é justamente por isso que esse tratamento precisa de acompanhamento médico de perto, com exame regular e dose ajustada. Na consulta, explicamos com calma o que esse tratamento pode e não pode fazer, o que observar durante o uso e quando voltar antes da data marcada. Nada aqui é decidido às pressas.",
    },
    whyMedicalSection: {
      eyebrow: "Segurança no acompanhamento",
      title: "Por que ter um médico te acompanhando",
      lead: "Reposição hormonal por conta própria, sem exame e sem acompanhamento, é um risco real:",
      points: [
        "Cada decisão parte de exame de sangue e avaliação clínica, não de achismo.",
        "A dose é ajustada ao longo do tempo conforme sua resposta, nunca fixa nem copiada de protocolo genérico.",
        "Benefícios, riscos e contraindicações são avaliados antes de começar e monitorados com exames regulares.",
        "Você tem um médico pra te ouvir quando alguma coisa muda ou não está indo bem.",
      ],
      closingQuote:
        "O foco é a sua qualidade de vida com segurança — não só resolver o sintoma de hoje.",
    },
    body: [],
    faq: [
      {
        question: "Reposição hormonal engorda?",
        answer:
          "Depende de cada caso e do tipo de tratamento. É um dos pontos que avaliamos com você antes de começar, e acompanhamos durante o uso.",
      },
      {
        question: "Em quanto tempo vou sentir diferença?",
        answer:
          "Varia de pessoa pra pessoa. Alguns sintomas melhoram mais rápido, outros levam mais tempo — e isso é acompanhado de perto nas consultas de retorno.",
      },
      {
        question: "Reposição hormonal é pra sempre?",
        answer:
          "Não necessariamente. O tempo de uso depende do seu caso, dos benefícios e dos riscos individuais — princípio reforçado pelo Manual de Atenção à Mulher no Climatério do Ministério da Saúde — e é reavaliado com regularidade.",
        answerHtml:
          'Não necessariamente. O tempo de uso depende do seu caso, dos benefícios e dos riscos individuais — princípio reforçado pelo <a href="https://bvsms.saude.gov.br/bvs/publicacoes/manual_atencao_mulher_climaterio.pdf" target="_blank" rel="noopener noreferrer">Manual de Atenção à Mulher no Climatério do Ministério da Saúde</a> — e é reavaliado com regularidade.',
      },
      {
        question: "Preciso fazer exame antes de começar?",
        answer:
          "Sim, sempre. Nenhuma reposição começa sem exame de sangue e sem avaliação médica — seguindo as orientações da Organização Mundial da Saúde e de diretrizes clínicas para confirmar indicação e afastar contraindicações.",
        answerHtml:
          'Sim, sempre. Nenhuma reposição começa sem exame de sangue e sem avaliação médica — seguindo as orientações da <a href="https://www.who.int/news-room/fact-sheets/detail/menopause" target="_blank" rel="noopener noreferrer">Organização Mundial da Saúde</a> e de diretrizes clínicas para confirmar indicação e afastar contraindicações.',
      },
      {
        question: "Homem também pode fazer reposição hormonal?",
        answer:
          "Pode. A queda hormonal com a idade acontece com homens e mulheres, e os dois podem precisar de avaliação médica e exames laboratoriais, conforme critérios clínicos como os da diretriz da Endocrine Society, antes de qualquer decisão.",
        answerHtml:
          'Pode. A queda hormonal com a idade acontece com homens e mulheres, e os dois podem precisar de avaliação médica e exames laboratoriais, conforme critérios clínicos como os da <a href="https://www.endocrine.org/clinical-practice-guidelines/testosterone-therapy" target="_blank" rel="noopener noreferrer">diretriz da Endocrine Society</a>, antes de qualquer decisão.',
      },
      {
        question: "Onde e quando é realizado o atendimento? Aceita convênio?",
        answer:
          "O atendimento é exclusivamente particular e acontece na Av. Barbacena, 600, Sala 105 — Santo Agostinho, Belo Horizonte/MG, às terças e sextas-feiras, das 9h às 17h, além da opção on-line por telemedicina, mediante agendamento prévio pelo WhatsApp (31) 98906-7668.",
      },
    ],
    locationSection: {
      sectionTitle: "Local de Atendimento",
      eyebrow: "Unidade de Atendimento • Belo Horizonte",
      unitName: "Consultório Dra. Morgana Motta",
      address: "Av. Barbacena, 600 - Sl 105 - Santo Agostinho, Belo Horizonte - MG",
      hoursLabel: "Dias e horários:",
      hoursValue: "Terças e sextas, das 9h às 17h",
      hoursNote: "Atendimento particular — presencial e telemedicina com agendamento prévio",
      phoneLabel: "Telefone para contato:",
      phoneDisplay: "(31) 98906-7668",
      phoneNote: "Somente WhatsApp",
      phoneHref: "https://wa.me/5531989067668",
      directionsLabel: "Como chegar",
      directionsUrl:
        "https://www.google.com/maps/dir/?api=1&destination=Av.+Barbacena,+600+-+Santo+Agostinho,+Belo+Horizonte+-+MG",
      secondaryButtonLabel: "Agendar consulta",
      mapBadge: "Santo Agostinho • BH",
      mapEmbedUrl:
        "https://maps.google.com/maps?q=Av.%20Barbacena,%20600%20-%20Santo%20Agostinho,%20Belo%20Horizonte%20-%20MG&t=&z=16&ie=UTF8&iwloc=&output=embed",
    },
    ctaBox: {
      title: "Quer entender se a reposição hormonal faz sentido pro seu caso?",
      description:
        "Chama a gente no WhatsApp para agendar sua avaliação com a Dra. Morgana Motta. Se bater alguma dúvida antes de marcar, pode falar com a equipe.",
      buttonLabel: "Agendar Minha Avaliação",
    },
    disclaimer:
      "Este conteúdo possui caráter meramente educativo e informativo. Não substitui consulta médica. A terapia de reposição hormonal envolve benefícios e riscos individuais e só deve ser considerada após avaliação médica e exames.",
    seo: {
      metaTitle: "Terapia de Reposição Hormonal em Belo Horizonte",
      metaDescription:
        "Acompanhamento médico para terapia de reposição hormonal em Belo Horizonte e on-line: exames, avaliação de riscos e dose individualizada. Agende sua avaliação.",
      ogTitle: "Terapia de Reposição Hormonal em Belo Horizonte",
      ogDescription:
        "Entenda como funciona o acompanhamento médico individualizado em terapia de reposição hormonal com exames e acompanhamento contínuo. Agende sua avaliação.",
      keywords: [
        "terapia de reposição hormonal",
        "reposição hormonal Belo Horizonte",
        "reposição hormonal com acompanhamento médico",
        "queda hormonal exames",
        "Dra. Morgana Motta",
      ],
      aboutTopic: "Terapia de reposição hormonal",
    },
  },
  {
    slug: "ganho-de-massa-muscular",
    kicker: "Acompanhamento Médico Individualizado",
    title: "Tratamento para Ganho de Massa Muscular",
    subtitle:
      "Tratamento médico para ganho de massa muscular é um acompanhamento baseado em ciência que avalia exames, alimentação, sono, treino e saúde hormonal antes de montar um plano seguro — sem fórmula mágica e sem promessa vazia. A Dra. Morgana Motta, médica com foco em emagrecimento e ganho de massa muscular, CRM-MG 96204, conduz esse processo em Belo Horizonte e on-line.",
    publishedAt: "2026-12-21",
    updatedAt: "2026-12-21",
    ctaText: "Agendar avaliação",
    secondaryCtaText: "Conhecer o método",
    secondaryCtaHref: "#metodo",
    heroHighlights: [
      "Avaliação clínica e exames",
      "Plano individualizado",
      "Segurança a longo prazo",
    ],
    heroImage: ganhoMassaMuscularImg,
    heroImageAlt:
      "Halteres minimalistas de madeira e bege ao lado de refeição rica em proteínas, água, estetoscópio e caderno clínico sob luz natural, representando tratamento médico para ganho de massa muscular",
    aboutSection: {
      title: "O que é o tratamento para ganho de massa muscular",
      quote:
        "Não tem fórmula igual pra todo mundo. O plano sai do seu exame, da sua rotina e do seu histórico.",
      columns: [
        "Ganhar massa muscular de verdade não é só malhar mais pesado. Entram fatores como alimentação, sono, hormônios e até questões de saúde que ninguém percebe sozinho.",
        "Esse acompanhamento olha pra tudo isso junto, com avaliação médica, pra te ajudar a ganhar músculo com segurança — sem atalho perigoso e sem promessa vazia.",
      ],
    },
    indicatedForSection: {
      eyebrow: "Indicação",
      title: "O tratamento para ganho de massa muscular é indicado para quem?",
      description:
        "Esse acompanhamento é pra quem já treina ou está começando a treinar e quer entender se tem algo no corpo atrapalhando o ganho de massa — ou simplesmente quer ter respaldo médico nesse processo. Também serve pra quem sente que, mesmo treinando e comendo certo, o resultado não aparece como esperava.",
      closingNote: "Às vezes tem uma causa por trás disso que só exame mostra.",
      profiles: [
        { icon: "repeat", label: "Treina e não vê o resultado esperado" },
        { icon: "heart", label: "Iniciantes ou praticantes de treino" },
        { icon: "search", label: "Investigar exames e possíveis travas" },
        { icon: "shield", label: "Respaldo médico sem atalhos perigosos" },
      ],
    },
    whatsappMessage:
      "Olá Dra. Morgana, gostaria de saber mais sobre o Tratamento para Ganho de Massa Muscular e agendar uma avaliação.",
    highlightsTitle: "O que pode ajudar no ganho de massa muscular?",
    highlightsSubtitle:
      "Um plano bem montado ajuda seu corpo a aproveitar melhor o treino e se recuperar melhor — cada pessoa responde num ritmo diferente",
    highlights: [
      {
        icon: "utensils",
        title: "Alimentação estratégica",
        description:
          "Ajuste individualizado de nutrientes e rotina alimentar para apoiar o treino e a recuperação, sem dietas extremas ou protocolos copiados.",
      },
      {
        icon: "dumbbell",
        title: "Apoio ao treino e recuperação",
        description:
          "Trabalho integrado ao seu educador físico para que o organismo aproveite melhor o estímulo do treino e se recupere com mais eficiência.",
      },
      {
        icon: "moon",
        title: "Sono e saúde hormonal",
        description:
          "Investigação de sono, exames laboratoriais e possíveis alterações hormonais ou deficiências que podem estar travando o ganho de músculo.",
      },
      {
        icon: "compass",
        title: "Progresso real e sustentável",
        description:
          "Sem prometer centímetro de braço ou quilo de músculo em prazo fechado: o foco é evolução sustentada por exame e acompanhamento.",
      },
    ],
    referencesIntro:
      "A condução clínica do acompanhamento para ganho de massa muscular segue diretrizes públicas e normas éticas oficiais sobre atividade física, nutrição e segurança médica:",
    references: [
      {
        title: "Guia de Atividade Física para a População Brasileira",
        shortLabel: "Guia de Atividade Física — MS",
        publisher: "Ministério da Saúde (bvsms.saude.gov.br)",
        url: "https://bvsms.saude.gov.br/bvs/publicacoes/guia_atividade_fisica_populacao_brasileira.pdf",
      },
      {
        title: "Physical Activity — Diretrizes Globais (Fortalecimento Muscular)",
        shortLabel: "OMS — Atividade Física",
        publisher: "Organização Mundial da Saúde (who.int)",
        url: "https://www.who.int/news-room/fact-sheets/detail/physical-activity",
      },
      {
        title:
          "Resolução CFM nº 2.333/2023 — Normas Éticas para Terapias Hormonais e Segurança",
        shortLabel: "Resolução CFM nº 2.333/2023",
        publisher: "Conselho Federal de Medicina (cfm.org.br)",
        url: "https://sistemas.cfm.org.br/normas/arquivos/resolucoes/BR/2023/2333_2023.pdf",
      },
    ],
    stepsTitle: "Como funciona o acompanhamento para ganho de massa muscular?",
    stepsSubtitle: "As quatro etapas do seu acompanhamento",
    steps: [
      {
        title: "Primeira consulta",
        description:
          "Conversamos sobre seu treino, sua alimentação, seu sono e o que você já tentou pra ganhar massa.",
      },
      {
        title: "Exames",
        description:
          "Pedimos exames de sangue pra ver se há algo no seu corpo travando o ganho de músculo, como alguma alteração hormonal.",
      },
      {
        title: "Plano individual",
        description:
          "Com o resultado em mãos, montamos um plano de alimentação e orientações que apoiem o seu treino — sempre dentro do que é seguro pro seu corpo.",
      },
      {
        title: "Acompanhamento contínuo",
        description:
          "Voltamos a nos ver com frequência pra ajustar o plano, acompanhar os exames e ver o que está funcionando.",
      },
    ],
    stepsMedicalNote: {
      label: "Riscos e cuidados:",
      text: "Ganhar massa muscular com segurança exige respeitar os limites do seu corpo. Treino em excesso, alimentação desequilibrada ou uso de substâncias sem indicação médica podem trazer riscos sérios — alguns, irreversíveis. Aqui, nada é feito às pressas: qualquer ajuste no plano passa por exame e conversa, pra equilibrar o que você quer alcançar com o que é seguro pra sua saúde.",
    },
    whyMedicalSection: {
      eyebrow: "Respaldo médico e segurança",
      title: "Por que ter um médico te acompanhando",
      lead: "Treinar sem saber o que está acontecendo por dentro do seu corpo é um tiro no escuro:",
      points: [
        "Cada decisão parte de exame de sangue e avaliação clínica, não de achismo ou do que alguém postou nas redes.",
        "Investigamos fatores ocultos — como deficiências nutricionais, sono ou alterações hormonais — que podem travar o ganho de massa.",
        "Você tem alguém pra tirar dúvida e ajustar o plano quando sua rotina ou seu treino mudam.",
        "Evitamos atalhos e substâncias sem indicação médica que podem trazer riscos graves à saúde.",
      ],
      closingQuote:
        "O foco é o seu ganho de massa com saúde — não resultado a qualquer custo.",
    },
    body: [],
    faq: [
      {
        question: "Vou precisar tomar hormônio pra ganhar massa?",
        answer:
          "Não. A prescrição de hormônios ou esteroides anabolizantes com finalidade estética ou para ganho de massa muscular é proibida pela Resolução CFM nº 2.333/2023. Terapia hormonal só entra em avaliação quando exames comprovam deficiência clínica real, com indicação médica específica.",
        answerHtml:
          'Não. A prescrição de hormônios ou esteroides anabolizantes com finalidade estética ou para ganho de massa muscular é proibida pela <a href="https://sistemas.cfm.org.br/normas/arquivos/resolucoes/BR/2023/2333_2023.pdf" target="_blank" rel="noopener noreferrer">Resolução CFM nº 2.333/2023</a>. Terapia hormonal só entra em avaliação quando exames comprovam deficiência clínica real, com indicação médica específica.',
      },
      {
        question: "Em quanto tempo vejo resultado?",
        answer:
          "Varia de pessoa pra pessoa, do treino, da alimentação e da resposta do seu corpo. Não dá pra prometer prazo.",
      },
      {
        question: "Preciso já estar treinando pra começar?",
        answer:
          "Não. Esse acompanhamento também serve pra quem está começando agora. A Organização Mundial da Saúde recomenda incluir atividades de fortalecimento muscular pelo menos dois dias por semana, mas o ponto de partida é sempre ajustado à sua realidade.",
        answerHtml:
          'Não. Esse acompanhamento também serve pra quem está começando agora. A <a href="https://www.who.int/news-room/fact-sheets/detail/physical-activity" target="_blank" rel="noopener noreferrer">Organização Mundial da Saúde</a> recomenda incluir atividades de fortalecimento muscular pelo menos dois dias por semana, mas o ponto de partida é sempre ajustado à sua realidade.',
      },
      {
        question:
          "Esse tratamento substitui o treino com um profissional de educação física?",
        answer:
          "Não. O acompanhamento médico trabalha junto com quem cuida do seu treino, não no lugar dele — alinhando saúde, exames e orientações conforme as recomendações do Guia de Atividade Física para a População Brasileira.",
        answerHtml:
          'Não. O acompanhamento médico trabalha junto com quem cuida do seu treino, não no lugar dele — alinhando saúde, exames e orientações conforme as recomendações do <a href="https://bvsms.saude.gov.br/bvs/publicacoes/guia_atividade_fisica_populacao_brasileira.pdf" target="_blank" rel="noopener noreferrer">Guia de Atividade Física para a População Brasileira</a>.',
      },
      {
        question: "Preciso fazer exame antes de começar?",
        answer:
          "Sim, sempre. Nenhuma orientação começa sem avaliação da sua saúde.",
      },
      {
        question: "Onde e quando é realizado o atendimento? Aceita convênio?",
        answer:
          "O atendimento é particular (com fornecimento de documentação para solicitação de reembolso junto ao seu plano, conforme regras do convênio) e acontece na Av. Barbacena, 600, Sala 105 — Santo Agostinho, Belo Horizonte/MG, às terças e sextas-feiras, das 9h às 17h, além da opção on-line por telemedicina, mediante agendamento prévio pelo WhatsApp (31) 98906-7668.",
      },
    ],
    locationSection: {
      sectionTitle: "Local de Atendimento",
      eyebrow: "Unidade de Atendimento • Belo Horizonte",
      unitName: "Consultório Dra. Morgana Motta",
      address: "Av. Barbacena, 600 - Sl 105 - Santo Agostinho, Belo Horizonte - MG",
      hoursLabel: "Dias e horários:",
      hoursValue: "Terças e sextas, das 9h às 17h",
      hoursNote:
        "Atendimento particular — presencial e telemedicina com agendamento prévio",
      phoneLabel: "Telefone para contato:",
      phoneDisplay: "(31) 98906-7668",
      phoneNote: "Somente WhatsApp",
      phoneHref: "https://wa.me/5531989067668",
      directionsLabel: "Como chegar",
      directionsUrl:
        "https://www.google.com/maps/dir/?api=1&destination=Av.+Barbacena,+600+-+Santo+Agostinho,+Belo+Horizonte+-+MG",
      secondaryButtonLabel: "Agendar consulta",
      mapBadge: "Santo Agostinho • BH",
      mapEmbedUrl:
        "https://maps.google.com/maps?q=Av.%20Barbacena,%20600%20-%20Santo%20Agostinho,%20Belo%20Horizonte%20-%20MG&t=&z=16&ie=UTF8&iwloc=&output=embed",
    },
    ctaBox: {
      title: "Quer começar seu acompanhamento pra ganho de massa com segurança?",
      description:
        "Chama a gente no WhatsApp para marcar sua avaliação com a Dra. Morgana Motta. Se bater alguma dúvida antes de agendar, pode falar com a equipe.",
      buttonLabel: "Agendar Minha Avaliação",
    },
    disclaimer:
      "Este conteúdo possui caráter meramente educativo e informativo. Não substitui consulta médica. Não há prescrição de esteroides anabolizantes para fins estéticos ou de ganho de massa muscular, conforme a Resolução CFM nº 2.333/2023.",
    seo: {
      metaTitle: "Tratamento para Ganho de Massa Muscular em BH",
      metaDescription:
        "Acompanhamento médico para ganho de massa muscular em Belo Horizonte e on-line: exames, alimentação, sono e respaldo científico. Agende sua avaliação.",
      ogTitle: "Tratamento para Ganho de Massa Muscular em Belo Horizonte",
      ogDescription:
        "Entenda como funciona o acompanhamento médico individualizado para ganhar massa muscular com segurança, exames e sem atalhos perigosos. Agende sua avaliação.",
      keywords: [
        "ganho de massa muscular",
        "tratamento para ganho de massa muscular BH",
        "acompanhamento médico hipertrofia",
        "ganhar massa magra com saúde",
        "Dra. Morgana Motta",
      ],
      aboutTopic: "Ganho de massa muscular e saúde metabólica",
    },
  },
  {
    slug: "suplementacao-orientada",
    kicker: "Acompanhamento Médico Individualizado",
    title: "Suplementação Orientada",
    subtitle:
      "Suplementação orientada é um acompanhamento médico baseado em ciência e exames de sangue para identificar exatamente o que o seu corpo realmente precisa — na dose certa e pelo tempo certo, sem fórmula padrão e sem exagero. A Dra. Morgana Motta, médica com foco em emagrecimento e ganho de massa muscular, CRM-MG 96204, conduz esse processo em Belo Horizonte e on-line.",
    publishedAt: "2026-12-21",
    updatedAt: "2026-12-21",
    ctaText: "Agendar avaliação",
    secondaryCtaText: "Conhecer o método",
    secondaryCtaHref: "#metodo",
    heroHighlights: [
      "Indicação baseada em exames",
      "Sem exagero ou protocolo padrão",
      "Acompanhamento periódico",
    ],
    heroImage: suplementacaoOrientadaImg,
    heroImageAlt:
      "Alimentos naturais como amêndoas, nozes, frutas vermelhas e laranja ao lado de frasco âmbar minimalista, colher com cápsulas, estetoscópio e caderno clínico sob luz natural, representando suplementação orientada por médica",
    aboutSection: {
      title: "O que é a suplementação orientada",
      quote:
        "Não é sobre empilhar frasco em cima de frasco. É sobre repor o que falta, com base no que o exame mostra.",
      columns: [
        "Suplemento não é igual pra todo mundo, e tomar sem necessidade real não ajuda — às vezes até atrapalha.",
        "A suplementação orientada começa com exame, pra saber exatamente o que o seu corpo precisa, na dose certa, pelo tempo certo.",
      ],
    },
    indicatedForSection: {
      eyebrow: "Indicação",
      title: "A suplementação orientada é indicada para quem?",
      description:
        "Esse acompanhamento é pra quem já toma suplemento por conta própria e quer saber se faz sentido, pra quem desconfia de alguma deficiência, ou simplesmente quer ter certeza antes de gastar dinheiro com algo que talvez nem precise.",
      closingNote:
        "Serve tanto pra quem treina pesado quanto pra quem só quer cuidar melhor da saúde no dia a dia.",
      profiles: [
        { icon: "repeat", label: "Já usa suplementos por conta própria" },
        { icon: "search", label: "Desconfia de alguma deficiência" },
        { icon: "heart", label: "Treina ou cuida da saúde diária" },
        { icon: "shield", label: "Quer evitar gastos e doses sem critério" },
      ],
    },
    whatsappMessage:
      "Olá Dra. Morgana, gostaria de saber mais sobre a Suplementação Orientada e agendar uma avaliação.",
    highlightsTitle: "O que a suplementação orientada pode ajudar a melhorar?",
    highlightsSubtitle:
      "Quando bem indicada a partir de exames, ela complementa a alimentação — o efeito varia de pessoa pra pessoa",
    highlights: [
      {
        icon: "utensils",
        title: "Complemento à alimentação",
        description:
          "Atua junto de uma alimentação equilibrada — nunca no lugar dela — cobrindo lacunas nutricionais reais identificadas na avaliação.",
      },
      {
        icon: "heart",
        title: "Suporte ao funcionamento diário",
        description:
          "Ajuda a repor nutrientes que realmente estão em falta para dar suporte à disposição e ao funcionamento adequado do organismo.",
      },
      {
        icon: "dumbbell",
        title: "Apoio ao treino e recuperação",
        description:
          "Para quem pratica atividade física, orienta escolhas baseadas em evidência que dialogam com a rotina de treinos e recuperação.",
      },
      {
        icon: "compass",
        title: "Dose certa pelo tempo certo",
        description:
          "Reavaliações periódicas definem quando manter, ajustar a dose ou suspender — evitando uso contínuo desnecessário.",
      },
    ],
    referencesIntro:
      "As orientações sobre segurança, indicação e limites da suplementação alimentar seguem referências regulatórias e científicas oficiais:",
    references: [
      {
        title:
          "Suplementos Alimentares — Marco Regulatório e Segurança Sanitária (RDC nº 243/2018)",
        shortLabel: "ANVISA — Suplementos Alimentares",
        publisher: "ANVISA / Ministério da Saúde (gov.br)",
        url: "https://www.gov.br/anvisa/pt-br/assuntos/alimentos/suplementos-alimentares",
      },
      {
        title: "Guia Alimentar para a População Brasileira (2ª edição)",
        shortLabel: "Guia Alimentar — MS",
        publisher: "Ministério da Saúde (bvsms.saude.gov.br)",
        url: "https://bvsms.saude.gov.br/bvs/publicacoes/guia_alimentar_populacao_brasileira_2ed.pdf",
      },
      {
        title: "Dietary Supplements — Benefícios, Segurança e Riscos",
        shortLabel: "MedlinePlus / NIH — Suplementos",
        publisher: "National Library of Medicine / NIH (medlineplus.gov)",
        url: "https://medlineplus.gov/dietarysupplements.html",
      },
    ],
    stepsTitle: "Como funciona o acompanhamento em suplementação orientada?",
    stepsSubtitle: "As quatro etapas do seu acompanhamento",
    steps: [
      {
        title: "Primeira consulta",
        description:
          "Conversamos sobre sua alimentação, sua rotina, seu treino e o que você já toma hoje.",
      },
      {
        title: "Exames",
        description:
          "Pedimos exames de sangue pra ver o que realmente está em falta no seu corpo.",
      },
      {
        title: "Plano individual",
        description:
          "Com o resultado, indicamos só o que faz sentido pro seu caso — nem mais, nem menos.",
      },
      {
        title: "Acompanhamento",
        description:
          "Reavaliamos de tempos em tempos pra ver se ainda faz sentido continuar, ajustar a dose ou parar.",
      },
    ],
    stepsMedicalNote: {
      label: "Riscos e cuidados:",
      text: "Suplemento em excesso também faz mal — alguns, em dose alta, podem sobrecarregar órgãos como fígado e rim. Por isso nada aqui é indicado sem exame, e a dose é sempre pensada pro seu caso, não copiada de rótulo ou de rede social.",
    },
    whyMedicalSection: {
      eyebrow: "Critério clínico e segurança",
      title: "Por que ter um médico te acompanhando",
      lead: "Comprar suplemento por conta própria é decidir no escuro:",
      points: [
        "Cada indicação parte do seu exame de sangue e da sua história clínica, não de propaganda ou rede social.",
        "Você evita gastar dinheiro com frascos desnecessários ou combinações sem comprovação.",
        "As doses respeitam limites seguros para proteger fígado, rins e interações com outros medicamentos.",
        "Há acompanhamento periódico para conferir se está realmente fazendo efeito — e saber a hora certa de ajustar ou parar.",
      ],
      closingQuote:
        "O foco é o que o seu corpo precisa — nem mais, nem menos.",
    },
    body: [],
    faq: [
      {
        question: "Suplemento substitui alimentação?",
        answer:
          "Não. Ele entra como complemento, nunca no lugar de uma alimentação equilibrada — princípio central do Guia Alimentar para a População Brasileira do Ministério da Saúde.",
        answerHtml:
          'Não. Ele entra como complemento, nunca no lugar de uma alimentação equilibrada — princípio central do <a href="https://bvsms.saude.gov.br/bvs/publicacoes/guia_alimentar_populacao_brasileira_2ed.pdf" target="_blank" rel="noopener noreferrer">Guia Alimentar para a População Brasileira</a> do Ministério da Saúde.',
      },
      {
        question: "Posso continuar tomando o que já uso?",
        answer:
          "Só depois da avaliação. Alguns suplementos podem não fazer sentido pro seu caso, interagir com medicamentos ou precisar de ajuste de dose, como alertam as orientações da MedlinePlus (NIH).",
        answerHtml:
          'Só depois da avaliação. Alguns suplementos podem não fazer sentido pro seu caso, interagir com medicamentos ou precisar de ajuste de dose, como alertam as orientações da <a href="https://medlineplus.gov/dietarysupplements.html" target="_blank" rel="noopener noreferrer">MedlinePlus (NIH)</a>.',
      },
      {
        question: "Toda pessoa precisa de suplemento?",
        answer:
          "Não. Só quando o exame e a avaliação clínica mostram uma necessidade real.",
      },
      {
        question: "Com que frequência preciso repetir o exame?",
        answer:
          "Varia de pessoa pra pessoa, e isso é combinado com você durante o acompanhamento.",
      },
      {
        question: "Suplemento manipulado é mais seguro que o de prateleira?",
        answer:
          "Depende da indicação, da procedência e da regularização sanitária conforme as normas da ANVISA para suplementos alimentares. O que importa é que seja indicado e acompanhado por um médico.",
        answerHtml:
          'Depende da indicação, da procedência e da regularização sanitária conforme as <a href="https://www.gov.br/anvisa/pt-br/assuntos/alimentos/suplementos-alimentares" target="_blank" rel="noopener noreferrer">normas da ANVISA para suplementos alimentares</a>. O que importa é que seja indicado e acompanhado por um médico.',
      },
      {
        question: "Onde e quando é realizado o atendimento? Aceita convênio?",
        answer:
          "O atendimento é particular (com fornecimento de documentação para solicitação de reembolso junto ao seu plano, conforme regras do convênio) e acontece na Av. Barbacena, 600, Sala 105 — Santo Agostinho, Belo Horizonte/MG, às terças e sextas-feiras, das 9h às 17h, além da opção on-line por telemedicina, mediante agendamento prévio pelo WhatsApp (31) 98906-7668.",
      },
    ],
    locationSection: {
      sectionTitle: "Local de Atendimento",
      eyebrow: "Unidade de Atendimento • Belo Horizonte",
      unitName: "Consultório Dra. Morgana Motta",
      address: "Av. Barbacena, 600 - Sl 105 - Santo Agostinho, Belo Horizonte - MG",
      hoursLabel: "Dias e horários:",
      hoursValue: "Terças e sextas, das 9h às 17h",
      hoursNote:
        "Atendimento particular — presencial e telemedicina com agendamento prévio",
      phoneLabel: "Telefone para contato:",
      phoneDisplay: "(31) 98906-7668",
      phoneNote: "Somente WhatsApp",
      phoneHref: "https://wa.me/5531989067668",
      directionsLabel: "Como chegar",
      directionsUrl:
        "https://www.google.com/maps/dir/?api=1&destination=Av.+Barbacena,+600+-+Santo+Agostinho,+Belo+Horizonte+-+MG",
      secondaryButtonLabel: "Agendar consulta",
      mapBadge: "Santo Agostinho • BH",
      mapEmbedUrl:
        "https://maps.google.com/maps?q=Av.%20Barbacena,%20600%20-%20Santo%20Agostinho,%20Belo%20Horizonte%20-%20MG&t=&z=16&ie=UTF8&iwloc=&output=embed",
    },
    ctaBox: {
      title: "Quer começar seu acompanhamento em suplementação orientada?",
      description:
        "Chama a gente no WhatsApp para marcar sua avaliação com a Dra. Morgana Motta. Se bater alguma dúvida antes de agendar, pode falar com a equipe.",
      buttonLabel: "Agendar Minha Avaliação",
    },
    disclaimer:
      "Este conteúdo possui caráter meramente educativo e informativo. Não substitui consulta médica. Não utilize suplementos em doses elevadas ou sem avaliação médica e exames.",
    seo: {
      metaTitle: "Suplementação Orientada em Belo Horizonte",
      metaDescription:
        "Acompanhamento médico em suplementação orientada em Belo Horizonte e on-line: exames, dose individualizada e uso seguro sem excessos. Agende sua avaliação.",
      ogTitle: "Suplementação Orientada em Belo Horizonte",
      ogDescription:
        "Descubra o que seu corpo realmente precisa de suplemento com base em exames e acompanhamento médico individualizado. Agende sua avaliação.",
      keywords: [
        "suplementação orientada",
        "suplementação orientada BH",
        "suplementação com acompanhamento médico",
        "exames para suplementação",
        "Dra. Morgana Motta",
      ],
      aboutTopic: "Suplementação orientada e saúde nutricional",
    },
  },
  {
    slug: "obesidade-e-sobrepeso",
    kicker: "Acompanhamento Médico Individualizado",
    title: "Tratamento de Obesidade e Sobrepeso",
    subtitle:
      "Tratamento médico de obesidade e sobrepeso é um acompanhamento baseado em ciência que investiga causas hormonais, metabólicas e comportamentais, rastreia condições associadas e monta um plano seguro para a sua saúde a longo prazo — não só para o peso na balança. A Dra. Morgana Motta, médica com foco em emagrecimento e ganho de massa muscular, CRM-MG 96204, atende em Belo Horizonte e on-line.",
    publishedAt: "2026-12-21",
    updatedAt: "2026-12-21",
    ctaText: "Agendar avaliação",
    secondaryCtaText: "Conhecer o método",
    secondaryCtaHref: "#metodo",
    heroHighlights: [
      "Investigação clínica das causas",
      "Rastreio de doenças associadas",
      "Acompanhamento contínuo",
    ],
    heroImage: obesidadeSobrepesoImg,
    heroImageAlt:
      "Consultório iluminado por luz natural com estetoscópio, caderno clínico aberto com caneta, xícara de chá, copo de água e pera fatiada com nozes, representando acompanhamento médico acolhedor no tratamento de obesidade e sobrepeso",
    aboutSection: {
      title: "O que é o tratamento de obesidade e sobrepeso",
      quote:
        "Não é dieta da moda nem fórmula pronta. É tratamento sério, pensado pro seu caso.",
      columns: [
        "Obesidade é reconhecida como uma doença, não só uma questão de estética. Esse tratamento olha pra causa do excesso de peso — hormonal, metabólica, comportamental.",
        "A partir dessa investigação clínica e de exames, tratamos o que for preciso, sempre com acompanhamento médico de perto e foco na sua saúde inteira.",
      ],
    },
    indicatedForSection: {
      eyebrow: "Indicação",
      title: "O tratamento de obesidade e sobrepeso é indicado para quem?",
      description:
        "Esse tratamento é indicado pra quem tem diagnóstico de obesidade ou sobrepeso, principalmente quando isso já está afetando a saúde — pressão alta, diabetes, dor nas articulações, apneia do sono, entre outros. Também serve pra quem já tentou emagrecer sozinho várias vezes sem sucesso e quer um acompanhamento médico de verdade.",
      closingNote:
        "Tratar a causa e acompanhar de perto muda completamente a segurança do processo.",
      profiles: [
        { icon: "heart", label: "Diagnóstico de obesidade ou sobrepeso" },
        { icon: "search", label: "Pressão alta, diabetes ou apneia do sono" },
        { icon: "repeat", label: "Tentou emagrecer sozinho sem manter" },
        { icon: "shield", label: "Busca acompanhamento médico contínuo" },
      ],
    },
    whatsappMessage:
      "Olá Dra. Morgana, gostaria de saber mais sobre o Tratamento de Obesidade e Sobrepeso e agendar uma avaliação.",
    highlightsTitle: "O que o tratamento de obesidade e sobrepeso pode ajudar a melhorar?",
    highlightsSubtitle:
      "O foco é reduzir o excesso de peso e melhorar ou prevenir condições associadas — cada corpo responde no seu próprio ritmo",
    highlights: [
      {
        icon: "heart",
        title: "Saúde cardiovascular e metabólica",
        description:
          "Busca melhorar ou prevenir condições ligadas ao excesso de peso, como pressão alta, diabetes tipo 2 e alterações de colesterol.",
      },
      {
        icon: "dumbbell",
        title: "Articulações e mobilidade",
        description:
          "A redução segura do peso corporal ajuda a aliviar a sobrecarga e as dores nas articulações, favorecendo a disposição no dia a dia.",
      },
      {
        icon: "moon",
        title: "Sono e energia",
        description:
          "Acompanhamento voltado também para fatores como apneia do sono, fadiga e qualidade do descanso que interferem diretamente no peso.",
      },
      {
        icon: "compass",
        title: "Saúde e manutenção a longo prazo",
        description:
          "Sem promessa de quilo perdido em prazo fechado: o objetivo é construir resultados seguros e sustentáveis para a sua saúde inteira.",
      },
    ],
    referencesIntro:
      "O diagnóstico, o rastreamento de comorbidades e o plano terapêutico seguem diretrizes médicas oficiais nacionais e internacionais:",
    references: [
      {
        title:
          "Protocolo Clínico e Diretrizes Terapêuticas (PCDT) de Sobrepeso e Obesidade em Adultos",
        shortLabel: "PCDT Sobrepeso e Obesidade — MS",
        publisher: "Ministério da Saúde / Conitec (gov.br)",
        url: "https://www.gov.br/conitec/pt-br/midias/protocolos/resumidos/PCDTResumidodeSobrepesoObesidade.pdf.pdf",
      },
      {
        title: "Diretrizes Brasileiras de Obesidade",
        shortLabel: "Diretrizes Brasileiras — ABESO",
        publisher: "ABESO (abeso.org.br)",
        url: "https://abeso.org.br/wp-content/uploads/2019/12/Diretrizes-Download-Diretrizes-Brasileiras-de-Obesidade-2016.pdf",
      },
      {
        title: "Obesity and Overweight — Diretrizes e Panorama Global",
        shortLabel: "OMS — Obesidade e Sobrepeso",
        publisher: "Organização Mundial da Saúde (who.int)",
        url: "https://www.who.int/news-room/fact-sheets/detail/obesity-and-overweight",
      },
    ],
    stepsTitle: "Como funciona o tratamento médico de obesidade e sobrepeso?",
    stepsSubtitle: "As quatro etapas do seu acompanhamento",
    steps: [
      {
        title: "Primeira consulta",
        description:
          "Avaliamos seu histórico de peso, suas tentativas anteriores e como a obesidade ou o sobrepeso estão afetando sua saúde.",
      },
      {
        title: "Exames",
        description:
          "Pedimos exames pra entender a causa por trás do excesso de peso e rastrear outras condições ligadas a ele, como pressão alta e diabetes.",
      },
      {
        title: "Plano de tratamento",
        description:
          "Montamos um plano que pode incluir alimentação, atividade física e, quando indicado, medicação — sempre explicando riscos e benefícios.",
      },
      {
        title: "Acompanhamento contínuo",
        description:
          "Consultas regulares pra ajustar o tratamento e cuidar da sua saúde como um todo, não só do peso.",
      },
    ],
    stepsMedicalNote: {
      label: "Riscos e cuidados:",
      text: "Obesidade não tratada aumenta o risco de várias doenças, mas o tratamento também precisa de cuidado: mudança de rotina muito brusca, dieta extrema ou medicação sem indicação podem trazer riscos. Por isso cada passo do tratamento é acompanhado de perto, com exame e consulta, nunca por conta própria.",
    },
    whyMedicalSection: {
      eyebrow: "Cuidado clínico completo",
      title: "Por que ter um médico te acompanhando",
      lead: "Tratar obesidade sozinho, sem entender a causa, é tentar apagar incêndio sem saber de onde vem o fogo:",
      points: [
        "O tratamento parte de exame e investigação clínica das causas, não só de dieta restritiva.",
        "Rastreamos e cuidamos junto das doenças associadas ao excesso de peso, como pressão alta, diabetes e alterações de sono.",
        "Qualquer ajuste de hábito ou medicação é explicado com transparência sobre benefícios e riscos, nunca por conta própria.",
        "Você tem acompanhamento contínuo para adaptar o plano e sustentar os resultados após a perda de peso.",
      ],
      closingQuote: "O foco é a sua saúde inteira — não só o peso.",
    },
    body: [],
    faq: [
      {
        question: "Obesidade é só uma questão de alimentação?",
        answer:
          "Não necessariamente. A Organização Mundial da Saúde e o PCDT do Ministério da Saúde reconhecem a obesidade como uma condição crônica multifatorial, em que fatores hormonais, genéticos, comportamentais e metabólicos também entram — por isso o exame ajuda a entender a causa no seu caso.",
        answerHtml:
          'Não necessariamente. A <a href="https://www.who.int/news-room/fact-sheets/detail/obesity-and-overweight" target="_blank" rel="noopener noreferrer">Organização Mundial da Saúde</a> e o <a href="https://www.gov.br/conitec/pt-br/midias/protocolos/resumidos/PCDTResumidodeSobrepesoObesidade.pdf.pdf" target="_blank" rel="noopener noreferrer">PCDT do Ministério da Saúde</a> reconhecem a obesidade como uma condição crônica multifatorial, em que fatores hormonais, genéticos, comportamentais e metabólicos também entram — por isso o exame ajuda a entender a causa no seu caso.',
      },
      {
        question: "O tratamento inclui remédio?",
        answer:
          "Pode incluir, quando há indicação médica — seguindo critérios clínicos como os das Diretrizes Brasileiras de Obesidade (ABESO) —, sempre somado às mudanças de hábitos e explicando riscos e benefícios antes de começar.",
        answerHtml:
          'Pode incluir, quando há indicação médica — seguindo critérios clínicos como os das <a href="https://abeso.org.br/wp-content/uploads/2019/12/Diretrizes-Download-Diretrizes-Brasileiras-de-Obesidade-2016.pdf" target="_blank" rel="noopener noreferrer">Diretrizes Brasileiras de Obesidade (ABESO)</a> —, sempre somado às mudanças de hábitos e explicando riscos e benefícios antes de começar.',
      },
      {
        question: "Em quanto tempo vou perder peso?",
        answer:
          "Varia de pessoa pra pessoa. Não dá pra prometer prazo ou quantidade exata.",
      },
      {
        question: "Preciso fazer cirurgia?",
        answer:
          "Não necessariamente. A cirurgia é uma opção avaliada caso a caso, não o ponto de partida do tratamento.",
      },
      {
        question: "O tratamento continua depois que eu emagrecer?",
        answer:
          "Sim. Manter o resultado faz parte do acompanhamento, não só perder peso.",
      },
      {
        question: "Onde e quando é realizado o atendimento? Aceita convênio?",
        answer:
          "O atendimento é particular (com fornecimento de documentação para solicitação de reembolso junto ao seu plano, conforme regras do convênio) e acontece na Av. Barbacena, 600, Sala 105 — Santo Agostinho, Belo Horizonte/MG, às terças e sextas-feiras, das 9h às 17h, além da opção on-line por telemedicina, mediante agendamento prévio pelo WhatsApp (31) 98906-7668.",
      },
    ],
    locationSection: {
      sectionTitle: "Local de Atendimento",
      eyebrow: "Unidade de Atendimento • Belo Horizonte",
      unitName: "Consultório Dra. Morgana Motta",
      address: "Av. Barbacena, 600 - Sl 105 - Santo Agostinho, Belo Horizonte - MG",
      hoursLabel: "Dias e horários:",
      hoursValue: "Terças e sextas, das 9h às 17h",
      hoursNote:
        "Atendimento particular — presencial e telemedicina com agendamento prévio",
      phoneLabel: "Telefone para contato:",
      phoneDisplay: "(31) 98906-7668",
      phoneNote: "Somente WhatsApp",
      phoneHref: "https://wa.me/5531989067668",
      directionsLabel: "Como chegar",
      directionsUrl:
        "https://www.google.com/maps/dir/?api=1&destination=Av.+Barbacena,+600+-+Santo+Agostinho,+Belo+Horizonte+-+MG",
      secondaryButtonLabel: "Agendar consulta",
      mapBadge: "Santo Agostinho • BH",
      mapEmbedUrl:
        "https://maps.google.com/maps?q=Av.%20Barbacena,%20600%20-%20Santo%20Agostinho,%20Belo%20Horizonte%20-%20MG&t=&z=16&ie=UTF8&iwloc=&output=embed",
    },
    ctaBox: {
      title: "Quer começar seu tratamento de obesidade e sobrepeso com segurança?",
      description:
        "Chama a gente no WhatsApp para marcar sua avaliação com a Dra. Morgana Motta. Se bater alguma dúvida antes de agendar, pode falar com a equipe.",
      buttonLabel: "Agendar Minha Avaliação",
    },
    disclaimer:
      "Este conteúdo possui caráter meramente educativo e informativo. Não substitui consulta médica. Agende uma avaliação médica para diagnóstico, investigação de comorbidades e conduta individualizada.",
    seo: {
      metaTitle: "Tratamento de Obesidade e Sobrepeso em Belo Horizonte",
      metaDescription:
        "Tratamento médico de obesidade e sobrepeso em Belo Horizonte e on-line: investigação de causas, exames, comorbidades e acompanhamento contínuo. Agende sua avaliação.",
      ogTitle: "Tratamento de Obesidade e Sobrepeso em Belo Horizonte",
      ogDescription:
        "Acompanhamento médico baseado em ciência para tratar obesidade e sobrepeso com foco na causa e na sua saúde a longo prazo. Agende sua avaliação.",
      keywords: [
        "tratamento de obesidade",
        "tratamento de sobrepeso Belo Horizonte",
        "médica obesidade BH",
        "acompanhamento médico obesidade",
        "Dra. Morgana Motta",
      ],
      aboutTopic: "Tratamento clínico da obesidade e sobrepeso",
    },
  },
  {
    slug: "deficiencias-vitaminicas",
    kicker: "Acompanhamento Médico Individualizado",
    title: "Tratamento de Deficiências Vitamínicas",
    subtitle:
      "Tratamento médico de deficiências vitamínicas é um acompanhamento baseado em ciência e exames de sangue para identificar com precisão quais vitaminas ou minerais estão em falta e repor na dose e no tempo certos — sem achismo e sem excessos. A Dra. Morgana Motta, médica com foco em emagrecimento e ganho de massa muscular, CRM-MG 96204, atende em Belo Horizonte e on-line.",
    publishedAt: "2026-12-21",
    updatedAt: "2026-12-21",
    ctaText: "Agendar avaliação",
    secondaryCtaText: "Conhecer o método",
    secondaryCtaHref: "#metodo",
    heroHighlights: [
      "Diagnóstico por exames de sangue",
      "Reposição na dose certa",
      "Reavaliação dos níveis",
    ],
    heroImage: deficienciasVitaminicasImg,
    heroImageAlt:
      "Prato de cerâmica com laranja, kiwi, espinafre, figos, castanhas-do-pará e sementes de abóbora ao lado de água, estetoscópio e caderno clínico sob luz natural, representando o tratamento médico de deficiências vitamínicas",
    aboutSection: {
      title: "O que é o tratamento de deficiências vitamínicas",
      quote:
        "Cada deficiência pede uma reposição diferente, por isso não existe fórmula pronta.",
      columns: [
        "Cansaço, queda de cabelo, unha fraca, imunidade baixa — às vezes esses sinais têm uma explicação simples: falta de alguma vitamina ou mineral.",
        "Esse tratamento começa com exame, pra confirmar o que está em falta e repor do jeito certo, na dose e pelo tempo adequados ao seu caso.",
      ],
    },
    indicatedForSection: {
      eyebrow: "Indicação",
      title: "O tratamento de deficiências vitamínicas é indicado para quem?",
      description:
        "Esse tratamento é pra quem sente sintomas que podem vir de uma deficiência — cansaço, queda de cabelo, imunidade baixa — ou pra quem está num grupo mais propenso a isso, como quem segue uma dieta restritiva ou tem alguma condição que atrapalha a absorção de nutrientes.",
      closingNote:
        "Também serve pra quem só quer confirmar, com exame, se está tudo certo.",
      profiles: [
        { icon: "heart", label: "Cansaço, queda de cabelo ou imunidade baixa" },
        { icon: "repeat", label: "Dietas restritivas ou menor absorção" },
        { icon: "search", label: "Quer confirmar níveis com exames" },
        { icon: "shield", label: "Evitar excessos e uso por conta própria" },
      ],
    },
    whatsappMessage:
      "Olá Dra. Morgana, gostaria de saber mais sobre o Tratamento de Deficiências Vitamínicas e agendar uma avaliação.",
    highlightsTitle: "O que corrigir deficiências vitamínicas pode ajudar a melhorar?",
    highlightsSubtitle:
      "Corrigir uma falta real confirmada por exame pode aliviar sintomas — nem todo sinal vem de falta de vitamina, e o exame ajuda a esclarecer",
    highlights: [
      {
        icon: "moon",
        title: "Cansaço e disposição diária",
        description:
          "Quando a fadiga está ligada à falta de vitaminas ou minerais específicos, a reposição orientada pode contribuir para a melhora da energia.",
      },
      {
        icon: "heart",
        title: "Cabelos, unhas e pele",
        description:
          "Deficiências nutricionais podem se refletir em queda de cabelo e unhas frágeis — a investigação identifica se essa é realmente a causa.",
      },
      {
        icon: "compass",
        title: "Imunidade e proteção",
        description:
          "Níveis adequados de micronutrientes apoiam o funcionamento do sistema imunológico, sempre respeitando os limites seguros do organismo.",
      },
      {
        icon: "utensils",
        title: "Clareza antes de suplementar",
        description:
          "Evita sair tomando polivitamínicos por conta própria: primeiro esclarecemos com exame o que falta e o que está normal.",
      },
    ],
    referencesIntro:
      "A investigação laboratorial e a correção segura de deficiências de vitaminas e minerais seguem orientações científicas e referências oficiais:",
    references: [
      {
        title: "Micronutrients — Deficiências de Vitaminas e Minerais",
        shortLabel: "OMS — Micronutrientes",
        publisher: "Organização Mundial da Saúde (who.int)",
        url: "https://www.who.int/health-topics/micronutrients",
      },
      {
        title: "Vitamins — Funções, Deficiências e Riscos do Excesso",
        shortLabel: "MedlinePlus / NIH — Vitaminas",
        publisher: "National Library of Medicine / NIH (medlineplus.gov)",
        url: "https://medlineplus.gov/vitamins.html",
      },
      {
        title: "Guia Alimentar para a População Brasileira (2ª edição)",
        shortLabel: "Guia Alimentar — MS",
        publisher: "Ministério da Saúde (bvsms.saude.gov.br)",
        url: "https://bvsms.saude.gov.br/bvs/publicacoes/guia_alimentar_populacao_brasileira_2ed.pdf",
      },
    ],
    stepsTitle: "Como funciona o tratamento de deficiências vitamínicas?",
    stepsSubtitle: "As quatro etapas do seu acompanhamento",
    steps: [
      {
        title: "Primeira consulta",
        description:
          "Conversamos sobre os sintomas que você sente e seu histórico de saúde.",
      },
      {
        title: "Exames",
        description:
          "Pedimos exames de sangue pra confirmar quais vitaminas ou minerais estão em falta.",
      },
      {
        title: "Plano de reposição",
        description:
          "Com o resultado, indicamos a reposição certa, na dose certa, pelo tempo certo.",
      },
      {
        title: "Acompanhamento",
        description:
          "Repetimos o exame depois de um tempo pra ver se os níveis já normalizaram.",
      },
    ],
    stepsMedicalNote: {
      label: "Riscos e cuidados:",
      text: "Vitamina em excesso também faz mal — tomar sem necessidade pode acumular no corpo e causar problema, principalmente as que o corpo não elimina fácil. Por isso a reposição aqui é sempre guiada por exame, nunca por conta própria.",
    },
    whyMedicalSection: {
      eyebrow: "Precisão diagnóstica e segurança",
      title: "Por que ter um médico te acompanhando",
      lead: "Tomar vitamina por conta própria, sem saber se realmente falta, é desperdício na melhor das hipóteses — e risco, na pior:",
      points: [
        "O diagnóstico parte de exames laboratoriais e avaliação clínica, não de suposição pelos sintomas.",
        "Cada reposição é definida na dose certa e pelo tempo certo para a sua necessidade real.",
        "Evitamos acúmulo e toxicidade por excesso de vitaminas, especialmente as lipossolúveis.",
        "Repetimos exames no acompanhamento para confirmar que os níveis normalizaram com segurança.",
      ],
      closingQuote:
        "O foco é corrigir o que realmente está em falta no seu corpo.",
    },
    body: [],
    faq: [
      {
        question: "Preciso de exame pra saber se tenho deficiência?",
        answer:
          "Sim. Sintoma sozinho não confirma — só o exame de sangue junto com a avaliação médica mostra quais micronutrientes realmente estão em falta, como orienta a Organização Mundial da Saúde.",
        answerHtml:
          'Sim. Sintoma sozinho não confirma — só o exame de sangue junto com a avaliação médica mostra quais micronutrientes realmente estão em falta, como orienta a <a href="https://www.who.int/health-topics/micronutrients" target="_blank" rel="noopener noreferrer">Organização Mundial da Saúde</a>.',
      },
      {
        question: "Posso tomar vitamina por conta própria enquanto isso?",
        answer:
          "O ideal é esperar o exame. Tomar antes pode mascarar o resultado e, em doses excessivas, trazer riscos à saúde — como alertam as orientações da MedlinePlus (NIH) sobre vitaminas.",
        answerHtml:
          'O ideal é esperar o exame. Tomar antes pode mascarar o resultado e, em doses excessivas, trazer riscos à saúde — como alertam as orientações da <a href="https://medlineplus.gov/vitamins.html" target="_blank" rel="noopener noreferrer">MedlinePlus (NIH) sobre vitaminas</a>.',
      },
      {
        question: "Em quanto tempo os sintomas melhoram?",
        answer:
          "Varia de pessoa pra pessoa e do tipo de deficiência. Isso é acompanhado nas consultas de retorno.",
      },
      {
        question: "Preciso repetir o exame depois?",
        answer:
          "Sim, pra confirmar se os níveis já normalizaram e se ainda precisa continuar a reposição.",
      },
      {
        question: "Alimentação sozinha resolve a deficiência?",
        answer:
          "Uma alimentação variada baseada em alimentos in natura — como recomenda o Guia Alimentar para a População Brasileira — ajuda muito na prevenção, mas em muitos casos de deficiência instalada a reposição direta é necessária; isso o exame e a consulta vão mostrar.",
        answerHtml:
          'Uma alimentação variada baseada em alimentos in natura — como recomenda o <a href="https://bvsms.saude.gov.br/bvs/publicacoes/guia_alimentar_populacao_brasileira_2ed.pdf" target="_blank" rel="noopener noreferrer">Guia Alimentar para a População Brasileira</a> — ajuda muito na prevenção, mas em muitos casos de deficiência instalada a reposição direta é necessária; isso o exame e a consulta vão mostrar.',
      },
      {
        question: "Onde e quando é realizado o atendimento? Aceita convênio?",
        answer:
          "O atendimento é particular (com fornecimento de documentação para solicitação de reembolso junto ao seu plano, conforme regras do convênio) e acontece na Av. Barbacena, 600, Sala 105 — Santo Agostinho, Belo Horizonte/MG, às terças e sextas-feiras, das 9h às 17h, além da opção on-line por telemedicina, mediante agendamento prévio pelo WhatsApp (31) 98906-7668.",
      },
    ],
    locationSection: {
      sectionTitle: "Local de Atendimento",
      eyebrow: "Unidade de Atendimento • Belo Horizonte",
      unitName: "Consultório Dra. Morgana Motta",
      address: "Av. Barbacena, 600 - Sl 105 - Santo Agostinho, Belo Horizonte - MG",
      hoursLabel: "Dias e horários:",
      hoursValue: "Terças e sextas, das 9h às 17h",
      hoursNote:
        "Atendimento particular — presencial e telemedicina com agendamento prévio",
      phoneLabel: "Telefone para contato:",
      phoneDisplay: "(31) 98906-7668",
      phoneNote: "Somente WhatsApp",
      phoneHref: "https://wa.me/5531989067668",
      directionsLabel: "Como chegar",
      directionsUrl:
        "https://www.google.com/maps/dir/?api=1&destination=Av.+Barbacena,+600+-+Santo+Agostinho,+Belo+Horizonte+-+MG",
      secondaryButtonLabel: "Agendar consulta",
      mapBadge: "Santo Agostinho • BH",
      mapEmbedUrl:
        "https://maps.google.com/maps?q=Av.%20Barbacena,%20600%20-%20Santo%20Agostinho,%20Belo%20Horizonte%20-%20MG&t=&z=16&ie=UTF8&iwloc=&output=embed",
    },
    ctaBox: {
      title: "Quer investigar e tratar deficiências vitamínicas com segurança?",
      description:
        "Chama a gente no WhatsApp para marcar sua avaliação com a Dra. Morgana Motta. Se bater alguma dúvida antes de agendar, pode falar com a equipe.",
      buttonLabel: "Agendar Minha Avaliação",
    },
    disclaimer:
      "Este conteúdo possui caráter meramente educativo e informativo. Não substitui consulta médica. Não inicie reposição de vitaminas ou minerais em altas doses sem avaliação médica e exames laboratoriais.",
    seo: {
      metaTitle: "Tratamento de Deficiências Vitamínicas em BH",
      metaDescription:
        "Acompanhamento médico para deficiências vitamínicas em Belo Horizonte e on-line: diagnóstico por exames, reposição segura e reavaliação. Agende sua avaliação.",
      ogTitle: "Tratamento de Deficiências Vitamínicas em Belo Horizonte",
      ogDescription:
        "Identifique e trate a falta de vitaminas e minerais com exames, dose certa e acompanhamento médico individualizado. Agende sua avaliação.",
      keywords: [
        "tratamento de deficiências vitamínicas",
        "reposição de vitaminas Belo Horizonte",
        "falta de vitaminas exames",
        "deficiência vitamínica médica BH",
        "Dra. Morgana Motta",
      ],
      aboutTopic: "Diagnóstico e tratamento de deficiências vitamínicas",
    },
  },
];

