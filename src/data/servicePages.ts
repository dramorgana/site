import type { ImageMetadata } from "astro";
import emagrecimentoSaudavelImg from "../assets/Tratamentos/emagrecimento-saudavel.jpg";
import terapiaReposicaoHormonalImg from "../assets/Tratamentos/terapia-de-reposicao-hormonal.jpg";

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
];

