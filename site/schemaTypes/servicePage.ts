import {defineField, defineType} from 'sanity'

export default defineType({
  name: 'servicePage',
  title: 'Página de Tratamento',
  type: 'document',
  groups: [
    {name: 'hero', title: 'Hero e Identificação', default: true},
    {name: 'conteudo', title: 'Seções de Conteúdo'},
    {name: 'faqLocal', title: 'FAQ, Local e CTA'},
    {name: 'seoGeo', title: 'SEO e GEO'},
  ],
  fields: [
    // --- HERO & IDENTIFICAÇÃO ---
    defineField({
      name: 'title',
      title: 'Título da Página (H1)',
      type: 'string',
      group: 'hero',
      validation: (Rule: any) => Rule.required(),
    }),
    defineField({
      name: 'slug',
      title: 'Slug (URL em /tratamentos/[slug])',
      type: 'slug',
      group: 'hero',
      options: {
        source: 'title',
        maxLength: 96,
      },
      validation: (Rule: any) => Rule.required(),
    }),
    defineField({
      name: 'author',
      title: 'Médica Responsável',
      type: 'reference',
      to: [{type: 'author'}],
      group: 'hero',
      description: 'Exibe avatar, nome e CRM no topo da página e alimenta os schemas Physician / MedicalWebPage.',
    }),
    defineField({
      name: 'doctorFocus',
      title: 'Área de Atuação Exibida no Topo',
      type: 'string',
      group: 'hero',
      initialValue: 'Emagrecimento e Ganho de Massa Muscular',
      description: 'Linha exibida abaixo do nome da médica (sem usar termo de especialidade sem RQE).',
    }),
    defineField({
      name: 'publishedAt',
      title: 'Data de Publicação (Schema.org datePublished)',
      type: 'date',
      group: ['hero', 'seoGeo'],
      options: {dateFormat: 'DD/MM/YYYY'},
      description: 'Usada no JSON-LD MedicalWebPage (não exibida visualmente na página).',
    }),
    defineField({
      name: 'updatedAt',
      title: 'Data de Atualização Visível (Schema.org dateModified)',
      type: 'date',
      group: ['hero', 'seoGeo'],
      options: {dateFormat: 'DD/MM/YYYY'},
      description: 'Exibida no topo direito da página ("Atualizado em...") e usada em dateModified / lastReviewed.',
    }),
    defineField({
      name: 'subtitle',
      title: 'Resposta-resumo logo após o H1 (GEO: 40–60 palavras)',
      type: 'text',
      rows: 4,
      group: 'hero',
      description: 'Definição direta em formato de pirâmide invertida para leitores e motores de IA.',
      validation: (Rule: any) => Rule.required(),
    }),
    defineField({
      name: 'ctaText',
      title: 'Texto do Botão Principal',
      type: 'string',
      group: 'hero',
      initialValue: 'Agendar avaliação',
    }),
    defineField({
      name: 'secondaryCtaText',
      title: 'Texto do Botão Secundário',
      type: 'string',
      group: 'hero',
      initialValue: 'Conhecer o método',
    }),
    defineField({
      name: 'secondaryCtaHref',
      title: 'Link / Âncora do Botão Secundário',
      type: 'string',
      group: 'hero',
      initialValue: '#metodo',
    }),
    defineField({
      name: 'whatsappMessage',
      title: 'Mensagem Pré-preenchida no WhatsApp',
      type: 'text',
      rows: 2,
      group: 'hero',
    }),
    defineField({
      name: 'heroHighlights',
      title: 'Diferenciais abaixo dos Botões (com checkmark)',
      type: 'array',
      of: [{type: 'string'}],
      group: 'hero',
      description: 'Ex: Plano personalizado, Base científica, Saúde de longo prazo.',
    }),
    defineField({
      name: 'heroImage',
      title: 'Imagem Principal do Hero (Lado Direito)',
      type: 'image',
      group: 'hero',
      options: {hotspot: true},
      fields: [
        defineField({
          name: 'alt',
          title: 'Descrição da Imagem (Acessibilidade)',
          type: 'string',
          description: 'Texto alternativo para leitores de tela e SEO.',
          validation: (Rule: any) => Rule.required(),
        }),
        defineField({
          name: 'caption',
          title: 'Legenda da Imagem',
          type: 'string',
          description: 'Legenda opcional exibida abaixo da imagem.',
        }),
      ],
    }),

    // --- SEÇÕES DE CONTEÚDO ---
    defineField({
      name: 'aboutSection',
      title: 'Seção: O que é o acompanhamento',
      type: 'object',
      group: 'conteudo',
      fields: [
        defineField({
          name: 'title',
          title: 'Título (H2)',
          type: 'string',
        }),
        defineField({
          name: 'quote',
          title: 'Frase Central em Destaque (Itálico)',
          type: 'text',
          rows: 3,
        }),
        defineField({
          name: 'columns',
          title: 'Parágrafos em 2 Colunas',
          type: 'array',
          of: [{type: 'text', rows: 3}],
        }),
      ],
    }),
    defineField({
      name: 'indicatedForSection',
      title: 'Seção: Para quem é indicado',
      type: 'object',
      group: 'conteudo',
      fields: [
        defineField({
          name: 'eyebrow',
          title: 'Selo / Sobretítulo',
          type: 'string',
          initialValue: 'Indicação',
        }),
        defineField({
          name: 'title',
          title: 'Título (H2 — formato de pergunta recomendado para GEO)',
          type: 'string',
        }),
        defineField({
          name: 'description',
          title: 'Texto Principal',
          type: 'text',
          rows: 5,
        }),
        defineField({
          name: 'closingNote',
          title: 'Frase de Fechamento (Itálico)',
          type: 'string',
        }),
        defineField({
          name: 'profiles',
          title: 'Perfis Resumidos (Cards com Ícone)',
          type: 'array',
          of: [
            {
              type: 'object',
              fields: [
                defineField({
                  name: 'icon',
                  title: 'Ícone',
                  type: 'string',
                  options: {
                    list: [
                      {title: 'Ciclo / Tentativas (repeat)', value: 'repeat'},
                      {title: 'Saúde / Coração (heart)', value: 'heart'},
                      {title: 'Investigação / Lupa (search)', value: 'search'},
                      {title: 'Segurança / Escudo (shield)', value: 'shield'},
                    ],
                  },
                }),
                defineField({
                  name: 'label',
                  title: 'Texto do Perfil',
                  type: 'string',
                }),
              ],
              preview: {
                select: {title: 'label', subtitle: 'icon'},
              },
            },
          ],
        }),
      ],
    }),
    defineField({
      name: 'stepsTitle',
      title: 'Seção Como Funciona — Título (H2)',
      type: 'string',
      group: 'conteudo',
    }),
    defineField({
      name: 'stepsSubtitle',
      title: 'Seção Como Funciona — Subtítulo',
      type: 'string',
      group: 'conteudo',
    }),
    defineField({
      name: 'steps',
      title: 'Seção Como Funciona — Etapas (Timeline)',
      type: 'array',
      group: 'conteudo',
      of: [
        {
          type: 'object',
          fields: [
            defineField({name: 'title', title: 'Título da Etapa', type: 'string'}),
            defineField({name: 'description', title: 'Descrição', type: 'text', rows: 3}),
          ],
          preview: {
            select: {title: 'title', subtitle: 'description'},
          },
        },
      ],
    }),
    defineField({
      name: 'stepsMedicalNote',
      title: 'Seção Como Funciona — Nota Médica',
      type: 'object',
      group: 'conteudo',
      fields: [
        defineField({name: 'label', title: 'Rótulo', type: 'string', initialValue: 'Nota médica:'}),
        defineField({name: 'text', title: 'Texto da Nota', type: 'text', rows: 2}),
      ],
    }),
    defineField({
      name: 'highlightsTitle',
      title: 'Seção Pilares — Título (H2)',
      type: 'string',
      group: 'conteudo',
    }),
    defineField({
      name: 'highlightsSubtitle',
      title: 'Seção Pilares — Subtítulo',
      type: 'string',
      group: 'conteudo',
    }),
    defineField({
      name: 'highlights',
      title: 'Seção Pilares — Cards (2×2)',
      type: 'array',
      group: 'conteudo',
      of: [
        {
          type: 'object',
          fields: [
            defineField({
              name: 'icon',
              title: 'Ícone',
              type: 'string',
              options: {
                list: [
                  {title: 'Alimentação (utensils)', value: 'utensils'},
                  {title: 'Movimento (dumbbell)', value: 'dumbbell'},
                  {title: 'Sono & Hormônios (moon)', value: 'moon'},
                  {title: 'Comportamento (compass)', value: 'compass'},
                  {title: 'Saúde / Bem-estar (heart)', value: 'heart'},
                ],
              },
            }),
            defineField({name: 'title', title: 'Título do Pilar', type: 'string'}),
            defineField({name: 'description', title: 'Descrição', type: 'text', rows: 3}),
          ],
          preview: {
            select: {title: 'title', subtitle: 'description'},
          },
        },
      ],
    }),
    defineField({
      name: 'referencesIntro',
      title: 'Diretrizes Oficiais — Texto Introdutório (GEO)',
      type: 'text',
      rows: 2,
      group: ['conteudo', 'seoGeo'],
    }),
    defineField({
      name: 'references',
      title: 'Diretrizes e Fontes Oficiais (GEO + Schema.org citation)',
      type: 'array',
      group: ['conteudo', 'seoGeo'],
      description: 'Exibidas abaixo dos pilares e injetadas automaticamente no campo citation do MedicalWebPage.',
      of: [
        {
          type: 'object',
          fields: [
            defineField({name: 'title', title: 'Título Oficial da Diretriz', type: 'string', validation: (Rule: any) => Rule.required()}),
            defineField({name: 'shortLabel', title: 'Rótulo Curto', type: 'string'}),
            defineField({name: 'publisher', title: 'Instituição / Órgão Publicador', type: 'string', validation: (Rule: any) => Rule.required()}),
            defineField({name: 'url', title: 'URL Oficial (HTTP 200)', type: 'url', validation: (Rule: any) => Rule.required()}),
          ],
          preview: {
            select: {title: 'title', subtitle: 'publisher'},
          },
        },
      ],
    }),
    defineField({
      name: 'whyMedicalSection',
      title: 'Seção Destaque: Por que ter um médico te acompanhando',
      type: 'object',
      group: 'conteudo',
      fields: [
        defineField({name: 'eyebrow', title: 'Selo Superior', type: 'string', initialValue: 'Diferencial do acompanhamento'}),
        defineField({name: 'title', title: 'Título (H2)', type: 'string'}),
        defineField({name: 'lead', title: 'Subtítulo Introdutório', type: 'string'}),
        defineField({
          name: 'points',
          title: 'Pontos de Destaque (Cards)',
          type: 'array',
          of: [{type: 'text', rows: 2}],
        }),
        defineField({name: 'closingQuote', title: 'Frase Final em Destaque (Itálico)', type: 'text', rows: 2}),
      ],
    }),
    defineField({
      name: 'body',
      title: 'Conteúdo Editorial Adicional (Opcional)',
      type: 'array',
      group: 'conteudo',
      of: [
        {
          type: 'block',
          styles: [
            {title: 'Normal', value: 'normal'},
            {title: 'H2', value: 'h2'},
            {title: 'H3', value: 'h3'},
            {title: 'Quote', value: 'blockquote'},
          ],
          lists: [
            {title: 'Bullet', value: 'bullet'},
            {title: 'Numbered', value: 'number'},
          ],
          marks: {
            decorators: [
              {title: 'Strong', value: 'strong'},
              {title: 'Emphasis', value: 'em'},
              {title: 'Underline', value: 'underline'},
            ],
            annotations: [
              {
                name: 'link',
                type: 'object',
                title: 'Link',
                fields: [
                  {name: 'href', type: 'url', title: 'URL'},
                  {name: 'openInNewTab', type: 'boolean', title: 'Abrir em nova aba', initialValue: true},
                ],
              },
            ],
          },
        },
        {
          type: 'image',
          options: {hotspot: true},
          fields: [
            {
              name: 'alt',
              title: 'Descrição da Imagem (Acessibilidade)',
              type: 'string',
              validation: (Rule: any) => Rule.required(),
            },
            {
              name: 'caption',
              title: 'Legenda da Imagem',
              type: 'string',
            },
          ],
        },
        {type: 'tableBlock'},
      ],
    }),

    // --- FAQ, LOCAL E CTA ---
    defineField({
      name: 'faq',
      title: 'Perguntas Frequentes (Gera schema FAQPage automaticamente)',
      type: 'array',
      group: 'faqLocal',
      description: 'Cada pergunta e resposta preenche automaticamente o FAQ visual e o JSON-LD FAQPage. Você pode inserir links oficiais diretamente no texto da resposta.',
      of: [
        {
          type: 'object',
          name: 'serviceFaqItem',
          fields: [
            defineField({
              name: 'question',
              title: 'Pergunta',
              type: 'string',
              validation: (Rule: any) => Rule.required(),
            }),
            defineField({
              name: 'answer',
              title: 'Resposta (suporta links clicáveis)',
              type: 'array',
              of: [
                {
                  type: 'block',
                  styles: [{title: 'Normal', value: 'normal'}],
                  lists: [],
                  marks: {
                    decorators: [
                      {title: 'Negrito', value: 'strong'},
                      {title: 'Itálico', value: 'em'},
                    ],
                    annotations: [
                      {
                        name: 'link',
                        type: 'object',
                        title: 'Link Externo / Referência',
                        fields: [
                          {
                            name: 'href',
                            type: 'url',
                            title: 'URL',
                            validation: (Rule: any) =>
                              Rule.uri({scheme: ['http', 'https', 'mailto', 'tel']}),
                          },
                          {
                            name: 'openInNewTab',
                            type: 'boolean',
                            title: 'Abrir em nova aba',
                            initialValue: true,
                          },
                        ],
                      },
                    ],
                  },
                },
              ],
              validation: (Rule: any) => Rule.required(),
            }),
          ],
          preview: {
            select: {title: 'question'},
          },
        },
      ],
    }),
    defineField({
      name: 'locationSection',
      title: 'Seção: Local de Atendimento',
      type: 'object',
      group: 'faqLocal',
      fields: [
        defineField({name: 'sectionTitle', title: 'Título da Seção (H2)', type: 'string', initialValue: 'Local de Atendimento'}),
        defineField({name: 'eyebrow', title: 'Sobretítulo da Unidade', type: 'string', initialValue: 'Unidade de Atendimento • Belo Horizonte'}),
        defineField({name: 'unitName', title: 'Nome do Consultório', type: 'string', initialValue: 'Consultório Dra. Morgana Motta'}),
        defineField({name: 'address', title: 'Endereço Completo', type: 'string'}),
        defineField({name: 'hoursLabel', title: 'Rótulo dos Horários', type: 'string', initialValue: 'Dias e horários:'}),
        defineField({name: 'hoursValue', title: 'Dias e Horários', type: 'string'}),
        defineField({name: 'hoursNote', title: 'Observação dos Horários', type: 'string'}),
        defineField({name: 'phoneLabel', title: 'Rótulo do Telefone', type: 'string', initialValue: 'Telefone para contato:'}),
        defineField({name: 'phoneDisplay', title: 'Número Exibido', type: 'string'}),
        defineField({name: 'phoneNote', title: 'Observação do Telefone', type: 'string', initialValue: 'Somente WhatsApp'}),
        defineField({name: 'phoneHref', title: 'Link do Telefone / WhatsApp', type: 'url'}),
        defineField({name: 'directionsLabel', title: 'Texto do Botão de Rota', type: 'string', initialValue: 'Como chegar'}),
        defineField({name: 'directionsUrl', title: 'URL de Rota no Google Maps', type: 'url'}),
        defineField({name: 'secondaryButtonLabel', title: 'Texto do Botão Secundário', type: 'string', initialValue: 'Agendar consulta'}),
        defineField({name: 'mapBadge', title: 'Selo Flutuante no Mapa', type: 'string', initialValue: 'Santo Agostinho • BH'}),
        defineField({name: 'mapEmbedUrl', title: 'URL Embed do Google Maps', type: 'url'}),
      ],
    }),
    defineField({
      name: 'ctaBox',
      title: 'Caixa de CTA Final',
      type: 'object',
      group: 'faqLocal',
      fields: [
        defineField({name: 'title', title: 'Título', type: 'string'}),
        defineField({name: 'description', title: 'Descrição', type: 'text', rows: 3}),
        defineField({name: 'buttonLabel', title: 'Texto do Botão', type: 'string'}),
      ],
    }),
    defineField({
      name: 'disclaimer',
      title: 'Aviso Médico (Rodapé da Página)',
      type: 'text',
      rows: 3,
      group: 'faqLocal',
    }),

    // --- SEO & GEO ---
    defineField({
      name: 'seo',
      title: 'SEO e Metatags (Referência)',
      type: 'reference',
      to: [{type: 'seo'}],
      group: 'seoGeo',
      description:
        'Selecione ou crie o documento de SEO (Meta Title, Meta Description, Open Graph, Keywords, Revisor, aboutTopic, medicalAudience e inLanguage).',
    }),
    defineField({
      name: 'medicalReviewedAt',
      title: 'Data da Revisão Médica (Schema.org lastReviewed)',
      type: 'date',
      group: 'seoGeo',
      options: {dateFormat: 'DD/MM/YYYY'},
      description: 'Opcional. Se não preenchida, usa a Data de Atualização.',
    }),
    defineField({
      name: 'areaServed',
      title: 'Cidade / Região Atendida (Schema.org areaServed)',
      type: 'string',
      group: 'seoGeo',
      initialValue: 'Belo Horizonte',
    }),
    defineField({
      name: 'breadcrumbParentLabel',
      title: 'Rótulo Pai no Breadcrumb (BreadcrumbList)',
      type: 'string',
      group: 'seoGeo',
      initialValue: 'Tratamentos',
    }),
    defineField({
      name: 'llmsSummary',
      title: 'Resumo para /llms.txt (GEO)',
      type: 'text',
      rows: 3,
      group: 'seoGeo',
      description: 'Opcional. Se vazio, /llms.txt usa automaticamente a Meta Description ou a resposta-resumo do Hero.',
    }),
  ],
  preview: {
    select: {
      title: 'title',
      slug: 'slug.current',
      media: 'heroImage',
    },
    prepare({title, slug, media}) {
      return {
        title: title || 'Tratamento sem título',
        subtitle: slug ? `/tratamentos/${slug}` : 'Sem slug',
        media,
      }
    },
  },
})

