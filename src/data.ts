export const openingData = {
  titlePrefix: "Retrospectiva 2026 & Planejamento",
  titleHighlight: "2027",
  client: "Grupo Intec"
};

export interface PerformanceBarMetric {
  label: string;
  metaValue: string;
  googleValue: string;
  metaShare: number; // 0-100 visual share for comparative bar
}

export interface PerformanceCardMetric {
  label: string;
  value: string;
  detail: string;
  fillPercent: number;
  subLabel?: string;
}

export const performance2026Data = {
  eyebrow: "01 · Resultados & Mídia 2026",
  title: "Faturamento & Mídia 2026",
  subtitle: "Consolidado de 18/09 a 04/12/2026 · Meta Ads, Google Ads e faturamento.",
  featuredRevenue: {
    eyebrow: "Arujá (desde 30/09) · Grupo ~R$ 9 mi/ano",
    numericValue: 45,
    decimals: 0,
    prefix: "R$ ",
    suffix: " mil",
    unitNote: "Apontado no funil de Arujá desde a 1ª campanha (30/09).",
    goalPercent: 45,
    goalLabel: "45% da meta mensal de R$ 100 mil/mês"
  },
  channelComparison: {
    title: "Meta Ads × Google Ads (18/09–04/12)",
    subtitle: "Total investido: R$ 6,9 mil · ~579 contatos gerados",
    rows: [
      {
        label: "Investimento",
        metaValue: "R$ 4.389,15",
        googleValue: "R$ 2.499,05",
        metaShare: 64
      },
      {
        label: "Impressões",
        metaValue: "~827,4 mil",
        googleValue: "22,3 mil",
        metaShare: 97
      },
      {
        label: "Cliques",
        metaValue: "1.472 (CTR 0,18%)",
        googleValue: "1.040 (CTR 4,66%)",
        metaShare: 59
      },
      {
        label: "Conversões",
        metaValue: "226 (R$ 15,68)",
        googleValue: "353 (R$ 7,08)",
        metaShare: 39
      }
    ] as PerformanceBarMetric[]
  },
  cards: [
    {
      label: "Investimento",
      value: "R$ 6,9 mil",
      detail: "Meta 64% · Google 36%",
      fillPercent: 64,
      subLabel: "R$ 4.389 vs R$ 2.499"
    },
    {
      label: "Impressões",
      value: "~849,7 mil",
      detail: "Meta ~827,4 mil · Google 22,3 mil",
      fillPercent: 97
    },
    {
      label: "Alcance Meta",
      value: "211.358",
      detail: "Freq. 3,91 · +158,9 mil em marca",
      fillPercent: 78
    },
    {
      label: "Cliques / CTR",
      value: "2.512",
      detail: "Meta 0,18% · Google 4,66%",
      fillPercent: 59
    },
    {
      label: "Conversões Meta",
      value: "226",
      detail: "R$ 15,68 por conversa",
      fillPercent: 39,
      subLabel: "39% dos contatos"
    },
    {
      label: "Conversões Google",
      value: "353",
      detail: "R$ 7,08 por conversão",
      fillPercent: 61,
      subLabel: "61% dos contatos"
    }
  ] as PerformanceCardMetric[],
  milestonesSummary:
    "Próxima etapa de leitura: consolidação do faturamento mensal por loja, vendas atribuídas a anúncio e fechamento de dezembro."
};

export interface CreativeWin {
  id: string;
  badge: string;
  title: string;
  offerTested: string;
  visualStat: string;
  visualPercent: number;
  imageSrc?: string;
  imageAlt?: string;
  strategyHighlights?: { title: string; text: string }[];
  metrics: { label: string; value: string }[];
}

export const winsSectionData = {
  eyebrow: "02 · Criativos & Estratégias",
  title: "Criativos Campeões & Estratégias",
  subtitle: "Formatos e alavancas com maior eficiência em 2026.",
  creatives: [
    {
      id: "win-video-aruja",
      badge: "Criativo #01",
      title: "Vídeo na fachada da loja — Arujá",
      offerTested: "Captação real apresentando a fachada e o acesso da unidade de Arujá.",
      visualStat: "62 conversões",
      visualPercent: 88,
      imageSrc: "/assets/aistudio/image_0c332701.png",
      imageAlt: "Criativo em vídeo na fachada da loja Intec em Arujá",
      metrics: [
        { label: "CTR", value: "0,52%" },
        { label: "CPL", value: "R$ 7,39" },
        { label: "Conversões", value: "62" }
      ]
    },
    {
      id: "win-catalogo-preco",
      badge: "Criativo #02",
      title: "Kit Infraestrutura Elétrica",
      offerTested: "Peça estática com oferta fechada do kit e preço visível (R$ 100,95).",
      visualStat: "CTR 0,73%",
      visualPercent: 73,
      imageSrc: "/assets/aistudio/image_e98e9236.png",
      imageAlt: "Criativo estático Kit Infraestrutura Elétrica R$ 100,95",
      metrics: [
        { label: "CTR", value: "0,73%" },
        { label: "CPL", value: "R$ 7,80" },
        { label: "Conversões", value: "6" }
      ]
    },
    {
      id: "win-estrategias-aruja",
      badge: "Estratégias #03",
      title: "Vídeos da Fachada & Segmentação Arujá",
      offerTested:
        "Uso de vídeos nas campanhas apresentando principalmente a fachada da loja para a segmentação de Arujá.",
      visualStat: "Segmentação Arujá",
      visualPercent: 85,
      strategyHighlights: [
        {
          title: "Fachada em destaque",
          text: "Mostrar a loja real e a fachada gera reconhecimento imediato no bairro."
        },
        {
          title: "Segmentação local",
          text: "Entrega concentrada em Arujá maximiza a relevância e eficiência de mídia."
        }
      ],
      metrics: [
        { label: "Formato-chave", value: "Vídeos da fachada da loja" },
        { label: "Segmentação", value: "Arujá" },
        { label: "Efeito", value: "Reconhecimento local" }
      ]
    }
  ] as CreativeWin[],
  businessContext: {
    eyebrow: "Próximas Validações",
    title: "Provas Visuais & Segmentação",
    highlights: [
      {
        label: "Acervo Visual",
        value: "Definir uma agenda e constância de captação de materiais visuais com antecedência."
      },
      {
        label: "Bairros-Chave",
        value: "Mapeamento de regiões com menor CPL"
      }
    ]
  }
};

export interface LearningFailureItem {
  tag: string;
  title: string;
  worked: string;
  avoid: string;
  newRule: string;
}

export const learningsSectionData = {
  eyebrow: "03 · Aprendizados",
  title: "O Que Funcionou × Ajustes",
  subtitle: "Diretrizes práticas consolidadas a partir dos testes de 2026.",
  items: [
    {
      tag: "Geografia",
      title: "Foco em uma loja × 4 cidades",
      worked: "Hiperfoco em Arujá trouxe o menor CPL.",
      avoid: "Verba espalhada em 4 cidades elevou o CPL até R$ 42.",
      newRule: "Concentrar mídia em Arujá · apurar custos multicidade."
    },
    {
      tag: "Criativos",
      title: "Captação real × Imagens de IA",
      worked: "Fotos e vídeos reais geraram 64% dos leads de nov.",
      avoid: "Imagens de IA apresentaram erros técnicos.",
      newRule: "Zero imagens de IA em 2027 — apenas fotos e vídeos reais."
    },
    {
      tag: "Atribuição",
      title: "Tag de origem × Venda sem rastreio",
      worked: "Tag \"Como conheceu a loja?\" rastreia vendas no caixa.",
      avoid: "Venda no balcão sem origem registrada impede medir o retorno das campanhas.",
      newRule: "Tag no CRM/caixa · integrar CPF/telefone no ERP Bessan."
    },
    {
      tag: "Oferta & Logística",
      title: "Kits Curva ABC × Entrega mesmo dia",
      worked: "5 kits em venda casada elevaram o ticket sem desconto.",
      avoid: "Promessa de entrega no mesmo dia gerou atrito.",
      newRule: "Priorizar kits e entrega em até 24h · medir vendas por kit."
    }
  ] as LearningFailureItem[]
};

export interface TimelinePhaseItem {
  label: string;
  value: string;
  detail: string;
}

export const projectTimeline2026Data = {
  eyebrow: "04 · Volume de Entregas 2026",
  title: "Volume de Entregas 2026",
  subtitle: "Entregas e rituais realizados ao longo do projeto em 2026.",
  phases: [
    {
      label: "Check-ins & Visita",
      value: "5 + 1 visita",
      detail: "5 reuniões de check-in e 1 visita presencial realizada durante o projeto."
    },
    {
      label: "Criativos",
      value: "10 entregues",
      detail: "10 criativos criados e entregues para as campanhas."
    },
    {
      label: "Landing Page",
      value: "1 entregue",
      detail: "1 landing page entregue para captação e conversão."
    },
    {
      label: "CRM",
      value: "1 estruturação",
      detail: "1 estruturação de CRM implementada no projeto."
    }
  ] as TimelinePhaseItem[]
};

export interface MediaScaleStage {
  stage: string;
  budget: string;
  leadsRange: string;
  qualification: string;
  barPercent: number;
}

export interface NewIdeaItem {
  id: string;
  title: string;
  impact: string;
  detail: string;
}

export const goals2027Data = {
  eyebrow: "05 · Visão 2027, Metas & Novas Ideias",
  title: "Visão 2027, Metas & Novas Ideias",
  expansion: {
    arujaCurrent: 45,
    arujaTarget: 100,
    arujaCurrentLabel: "R$ 45 mil (funil desde 30/09)",
    arujaTargetLabel: "R$ 100 mil/mês (~2.000 vendas)",
    arujaPercent: 45,
    groupCurrent: "~R$ 9 mi/ano",
    groupTarget: "R$ 10,6 mi/ano (+18%)",
    groupPercent: 85
  },
  mediaScale: {
    eyebrow: "Escala de Mídia & Projeção",
    title: "Projeção de Volume de Leads & Qualificação",
    subtitle: "Evolução estimada considerando CPL-alvo < R$ 15 em Arujá e qualificação via preço + kits.",
    stages: [
      {
        stage: "Base Histórica (Q4/26)",
        budget: "~R$ 2.300/mês",
        leadsRange: "~190 leads/mês",
        qualification: "CPL médio R$ 11,90 · sem filtro de loja única no início",
        barPercent: 52
      },
      {
        stage: "Q1 2027 · Consolidação Arujá",
        budget: "R$ 3.000/mês",
        leadsRange: "230–300 leads/mês",
        qualification: "Consolidação do patamar de R$ 3 mil/mês · CPL < R$ 15 + vídeos reais",
        barPercent: 78
      },
      {
        stage: "Q2 2027 · Escala Qualificada",
        budget: "~R$ 3.500/mês",
        leadsRange: "270–350 leads/mês",
        qualification: "Réguas CRM + Parceiro Intec",
        barPercent: 95
      }
    ] as MediaScaleStage[]
  },
  scaleAndTrends: {
    eyebrow: "Diretrizes de Escala",
    title: "Gatilho de Expansão & Tendências",
    items: [
      {
        label: "Critério de Escala de Lojas",
        value: "Abrir conversão em mais uma loja após Arujá manter CPL < R$ 15 por 30 dias."
      },
      {
        label: "Tendências da Política de Entrega",
        value: "Entrega em até 24h como diferencial e avaliação de mesmo dia acima de R$ 300."
      },
      {
        label: "Regras do Parceiro Intec",
        value: "Parametrização de cashback e crédito para profissionais direto no ERP Bessan."
      }
    ]
  },
  newIdeasSection: {
    eyebrow: "Alavancas de Crescimento 2027",
    title: "Novas Ideias Para 2027",
    subtitle: "Frentes táticas para acelerar profissionais, recorrência, ticket e prova social.",
    ideas: [
      {
        id: "parceiro-intec",
        title: "Parceiro Intec (Cashback)",
        impact: "Recorrência B2B · Eletricistas & Encanadores",
        detail: "Crédito progressivo por compra no balcão para fidelizar instaladores e multiplicar indicações."
      },
      {
        id: "resolve-video",
        title: "\"Resolve em 1 Vídeo\"",
        impact: "Demanda Orgânica & Autoridade Técnica",
        detail: "Tutoriais curtos de 30–60s mostrando aplicação real de produtos da loja para problemas do dia a dia."
      },
      {
        id: "orcamento-express",
        title: "Orçamento Express para Obras",
        impact: "Agilidade Comercial · Entrega até 24h",
        detail: "Atendimento rápido de listas de materiais elétricos e hidráulicos para reformas e obras locais."
      },
      {
        id: "qr-rfv",
        title: "QR de Avaliação & Matriz RFV",
        impact: "Prova Social Local & Recompra",
        detail: "QR Code no caixa para avaliações no Google + segmentação RFV da base de 2.800+ clientes."
      }
    ] as NewIdeaItem[]
  }
};

export interface CampaignDetailField {
  label: string;
  value: string;
  highlight?: boolean;
}

export interface CampaignCardItem {
  title: string;
  period: string;
  previewImageSrc?: string;
  previewImageAlt?: string;
  fields: CampaignDetailField[];
}

export interface MonthQuadrantPlan {
  index: string;
  month: string;
  quarterLabel: string;
  focusTitle: string;
  campaigns: CampaignCardItem[];
}

export const q1CampaignsSchedule: MonthQuadrantPlan[] = [
  {
    index: "01",
    month: "Janeiro",
    quarterLabel: "Q1 · 2027",
    focusTitle: "Kits de Calor",
    campaigns: [
      {
        title: "Kit Calor Intec",
        period: "jan–fev",
        previewImageSrc: "/assets/aistudio/image_509a49b6.png",
        previewImageAlt: "Prévia de criativo da campanha Kit Calor Intec — Até 10x sem juros",
        fields: [
          { label: "Oferta", value: "Ventiladores, extensões, tomadas, ar-condicionado." },
          { label: "Canal", value: "Meta catálogo + Google local (raio Arujá)." },
          { label: "Criativo", value: "Atendente montando o kit + 10x." },
          { label: "Verba", value: "R$ 700/mês" },
          { label: "Meta esperada", value: "150 kits/mês", highlight: true }
        ]
      }
    ]
  },
  {
    index: "02",
    month: "Fevereiro",
    quarterLabel: "Q1 · 2027",
    focusTitle: "Lançamento Parceiro Intec",
    campaigns: [
      {
        title: "Parceiro Intec",
        period: "lançamento fev",
        fields: [
          { label: "Oferta", value: "Cashback/crédito para profissionais." },
          { label: "Canal", value: "Meta (profissionais) + QR no balcão." },
          { label: "Criativo", value: "Eletricista real." },
          { label: "Verba", value: "R$ 300/mês" },
          { label: "Meta esperada", value: "80 profissionais cadastrados", highlight: true }
        ]
      }
    ]
  },
  {
    index: "03",
    month: "Março",
    quarterLabel: "Q1 · 2027",
    focusTitle: "Água & Estudo de Expansão",
    campaigns: [
      {
        title: "Dia Mundial da Água",
        period: "15–22/03",
        fields: [
          { label: "Oferta", value: "Reparos de vazamento, arejadores, caixas d'água." },
          { label: "Canal", value: "Meta + Google." },
          { label: "Criativo", value: "\"O reparo custa menos que a conta\"." },
          { label: "Verba", value: "R$ 300" },
          { label: "Meta esperada", value: "80 vendas", highlight: true }
        ]
      },
      {
        title: "Estudo & Plano de Mídia (Expansão)",
        period: "março",
        fields: [
          { label: "Oferta", value: "Mapeamento de nova região/loja para expansão." },
          { label: "Canal", value: "Estudo de mercado & geolocalização." },
          { label: "Criativo", value: "Planejamento de comunicação regional." },
          { label: "Verba", value: "Não se aplica" },
          { label: "Meta esperada", value: "Plano de mídia concluído", highlight: true }
        ]
      }
    ]
  },
  {
    index: "04",
    month: "Abril",
    quarterLabel: "Q2 · 2027",
    focusTitle: "Trabalhador & Veiculação Nova Região",
    campaigns: [
      {
        title: "Dia do Trabalhador / Profissional",
        period: "25/04–01/05",
        fields: [
          { label: "Oferta", value: "Ferramentas e condição para profissionais." },
          { label: "Canal", value: "Meta." },
          { label: "Criativo", value: "Profissional na obra." },
          { label: "Verba", value: "R$ 400" },
          { label: "Meta esperada", value: "100 vendas", highlight: true }
        ]
      },
      {
        title: "Veiculação & Funnel Tracking (Expansão)",
        period: "abr–jun",
        fields: [
          { label: "Oferta", value: "Campanha piloto na nova praça mapeada." },
          { label: "Canal", value: "Meta + Google local (foco unidade)." },
          { label: "Criativo", value: "Comunicação e criativos locais." },
          { label: "Verba", value: "Verba piloto" },
          { label: "Meta esperada", value: "Trackeamento e CPL validados", highlight: true }
        ]
      }
    ]
  },
  {
    index: "05",
    month: "Maio",
    quarterLabel: "Q2 · 2027",
    focusTitle: "Dia das Mães & Acompanhamento Expansão",
    campaigns: [
      {
        title: "Dia das Mães Intec",
        period: "25/04–09/05",
        fields: [
          { label: "Oferta", value: "Presentes práticos (organização, iluminação)." },
          { label: "Canal", value: "Meta." },
          { label: "Criativo", value: "Casa organizada." },
          { label: "Verba", value: "R$ 300" },
          { label: "Meta esperada", value: "50 vendas", highlight: true }
        ]
      },
      {
        title: "Otimização & Acompanhamento (Expansão)",
        period: "maio",
        fields: [
          { label: "Oferta", value: "Ajuste de criativos e escala local." },
          { label: "Canal", value: "Meta/Google Ads." },
          { label: "Criativo", value: "Refinamento de oferta regional." },
          { label: "Verba", value: "Escala piloto" },
          { label: "Meta esperada", value: "Estabilização de leads", highlight: true }
        ]
      }
    ]
  },
  {
    index: "06",
    month: "Junho",
    quarterLabel: "Q2 · 2027",
    focusTitle: "Inverno & Consolidação Expansão",
    campaigns: [
      {
        title: "Inverno sem banho frio",
        period: "abr–jun",
        fields: [
          { label: "Oferta", value: "Resistências, chuveiros, fiação." },
          { label: "Canal", value: "Meta + Google." },
          { label: "Criativo", value: "Chuveiro trocado em 5 min." },
          { label: "Verba", value: "R$ 800/mês" },
          { label: "Meta esperada", value: "Pico de chuveiros do ano", highlight: true }
        ]
      },
      {
        title: "Fechamento & Análise de Unidade (Expansão)",
        period: "junho",
        fields: [
          { label: "Oferta", value: "Avaliação de resultados da nova praça." },
          { label: "Canal", value: "Funil integrado CRM." },
          { label: "Criativo", value: "Relatório de performance regional." },
          { label: "Verba", value: "Análise" },
          { label: "Meta esperada", value: "Consolidação do modelo", highlight: true }
        ]
      }
    ]
  }
];

export const premisesAndRisksData = {
  eyebrow: "07 · Premissas & Riscos",
  title: "Responsabilidades Lado Intec & Lado V4",
  subtitle: "Compromissos contínuos para garantir atribuição, margem e escala.",
  clientSide: {
    title: "Lado Intec",
    points: [
      "Registrar 100% das vendas no CRM com tag \"Como conheceu a loja?\" no caixa.",
      "Enviar fotos e vídeos reais da loja, equipe e obras (5 roteiros e tutoriais).",
      "Manter estoque e preço dos kits da Curva ABC sem desconto horizontal de 10%.",
      "Operar regras do Parceiro Intec no ERP, entrega em 24h e reporte mensal por loja."
    ]
  },
  agencySide: {
    title: "Lado V4",
    points: [
      "Zero imagens de IA — produzir apenas com fotos reais e catálogo com preço.",
      "Manter foco em Arujá até sustentar CPL < R$ 15 por 30 dias antes de expandir.",
      "Operar funil no Kommo, réguas de recompra (2.800+ clientes) e matriz RFV."
    ]
  }
};

export interface DeliveryRowItem {
  when: string;
  what: string;
  who: string;
}

export const deliveriesTableData = {
  eyebrow: "08 · Rotina de Execução — O Quê, Quem & Quando",
  title: "Cadência de Execução Mês a Mês (Jan–Jun/2027)",
  subtitle: "Entregas, responsáveis e marcos conectados ao plano de campanhas e expansão.",
  rows: [
    {
      when: "Janeiro / 2027",
      what:
        "Campanha 'Kit Calor Intec' (ventiladores, extensões e climatização) · Implantação de tag de origem no caixa (CRM) e regras do Parceiro Intec no ERP Bessan.",
      who: "Squad V4 + Gerentes (Luzia) + Duda"
    },
    {
      when: "Fevereiro / 2027",
      what:
        "Lançamento da campanha 'Parceiro Intec' (cashback/crédito para eletricistas e instaladores) · Ativação de réguas de recompra na base de 2.800+ clientes.",
      who: "Squad V4 + Katiane + Tiago"
    },
    {
      when: "Março / 2027",
      what:
        "Campanha 'Dia Mundial da Água' (reparos e caixas d'água) · Estudo de mercado e desenvolvimento de plano de mídia para expansão em nova região · Fechamento do Q1.",
      who: "Squad V4 + Tiago e Katiane"
    },
    {
      when: "Abril / 2027",
      what:
        "Campanha 'Dia do Trabalhador / Profissional' (ferramentas e condições) · Início da veiculação piloto e trackeamento do funil da unidade em expansão.",
      who: "Squad V4 + Equipe Intec"
    },
    {
      when: "Maio / 2027",
      what:
        "Campanha 'Dia das Mães Intec' (presentes práticos e iluminação) · Otimização de criativos regionais e acompanhamento de leads na praça de expansão.",
      who: "Squad V4 + Katiane"
    },
    {
      when: "Junho / 2027",
      what:
        "Campanha 'Inverno sem banho frio' (resistências e chuveiros) · Fechamento do semestre, análise consolidada de performance e resultados da praça de expansão.",
      who: "Squad V4 + Tiago, Katiane e gerentes"
    }
  ] as DeliveryRowItem[]
};

export const closingData = {
  headline: "Muito obrigado!",
  subheadline: "Nos vemos em 2027 rumo à nossa meta de R$ 100.000/mês em Arujá.",
  subtext:
    "Grupo Intec × V4 Company · ~2.000 vendas/mês em Arujá e R$ 10,6 milhões/ano (+18%) no Grupo."
};
