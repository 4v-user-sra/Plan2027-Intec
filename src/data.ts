export const openingData = {
  kicker: "INTEC ELÉTRICA & HIDRÁULICA × V4 COMPANY",
  titlePrefix: "Retrospectiva 2026 & Planejamento",
  titleHighlight: "2027",
  client: "Grupo Intec",
  periodLabel: "Janeiro a Junho",
  subtitle:
    "Materiais elétricos, hidráulicos e ferramentas · 4 lojas (Santa Isabel, Bom Jesus dos Perdões, Igaratá, Arujá — inaugurada em set/26) · Apresentação para Tiago Oliveira · Katiane (ponto focal) · gerentes de loja."
};

export interface PerformanceCardMetric {
  label: string;
  value: string;
  detail: string;
}

export const performance2026Data = {
  eyebrow: "01 · Faturamento, Contas de Mídia & Resultados de 2026",
  title: "Faturamento, Contas de Mídia & Resultados de 2026",
  subtitle:
    "Indicadores consolidados de 18/09 a 04/12/2026 nas contas Meta Ads (Grupo Intec) e Google Ads (INTEC), além dos resultados comerciais de Arujá e do Grupo.",
  featuredRevenue: {
    eyebrow: "Arujá (30 dias até 23/11) · Grupo ~R$ 9 mi/ano",
    numericValue: 27,
    decimals: 0,
    prefix: "R$ ",
    suffix: " mil",
    unitNote:
      "Arujá: R$ 27 mil nos 30 dias até 23/11 (CRM registrou só R$ 38 — venda no balcão sem origem) · Grupo: ~R$ 9 mi/ano.",
    highlightTag:
      "Total em mídia (18/09–04/12): R$ 6,9 mil · ~579 contatos (226 conversas no Meta Ads + 353 conversões no Google Ads).",
    contextTitle: "Meta Ads (Grupo Intec) × Google Ads (INTEC) · 18/09–04/12",
    startDate:
      "Meta Ads (Grupo Intec): R$ 4.389,15 inv. · ~827.400 impressões · 211.358 alcance (freq. 3,91) · 1.472 cliques / CTR 0,18% (leads 0,54%)",
    periodRange:
      "Google Ads (INTEC): R$ 2.499,05 inv. · 22.307 impressões · 1.040 cliques / CTR 4,66% · 353 conversões a R$ 7,08",
    attributionNote:
      "Meta Ads Conversões: 226 conversas a R$ 15,68 + 158.941 alcançados em marca."
  },
  cards: [
    {
      label: "Investimento (18/09–04/12)",
      value: "R$ 6,9 mil",
      detail: "Meta Ads (Grupo Intec): R$ 4.389,15 · Google Ads (INTEC): R$ 2.499,05"
    },
    {
      label: "Impressões",
      value: "~849,7 mil",
      detail: "Meta Ads (Grupo Intec): ~827.400 · Google Ads (INTEC): 22.307"
    },
    {
      label: "Alcance (Meta Ads)",
      value: "211.358",
      detail: "Meta Ads (Grupo Intec): 211.358 (freq. 3,91) · Google Ads (INTEC): —"
    },
    {
      label: "Cliques / CTR",
      value: "2.512 cliques",
      detail: "Meta Ads: 1.472 / 0,18% (leads 0,54%) · Google Ads: 1.040 / 4,66%"
    },
    {
      label: "Conversões Meta Ads",
      value: "226 conversas",
      detail: "226 conversas a R$ 15,68 + 158.941 alcançados em marca"
    },
    {
      label: "Conversões Google Ads",
      value: "353 conversões",
      detail: "353 conversões a R$ 7,08 (~579 contatos no total)"
    }
  ] as PerformanceCardMetric[],
  milestonesSummary:
    "Falta levantar/confirmar: faturamento mensal por loja (out–dez); vendas de Arujá com origem \"anúncio\"; ticket e volume de vendas; dezembro."
};

export interface CreativeWin {
  id: string;
  badge: string;
  title: string;
  offerTested: string;
  visualHighlight: string;
  metrics: { label: string; value: string }[];
}

export const winsSectionData = {
  eyebrow: "02 · Criativos Campeões, Provas Visuais & Estratégias",
  title: "Criativos Campeões, Provas Visuais & Estratégias Que Deram Certo",
  subtitle:
    "Os formatos criativos e alavancas comerciais que geraram os melhores custos e resultados em 2026.",
  creatives: [
    {
      id: "win-video-aruja",
      badge: "Criativo Campeão #01",
      title: "Vídeo real da loja de Arujá",
      offerTested:
        "Captação real da unidade de Arujá (inaugurada em set/26), respondendo por 42 de 65 conversas registradas no mês de novembro.",
      visualHighlight: "Vídeo real da loja de Arujá · 42 de 65 conversas em novembro",
      metrics: [
        { label: "Resultado", value: "64% dos leads de novembro" },
        { label: "Volume em novembro", value: "42 de 65 conversas" }
      ]
    },
    {
      id: "win-catalogo-preco",
      badge: "Criativo Campeão #02",
      title: "Catálogo estático com preço",
      offerTested:
        "Peças estáticas de catálogo exibindo o preço diretamente no criativo, qualificando o interesse antes do clique e reduzindo o custo por aquisição.",
      visualHighlight: "Catálogo estático com preço · Transparência e eficiência de mídia",
      metrics: [
        { label: "Resultado", value: "CPA R$ 19,55" },
        { label: "Comparativo", value: "Metade do custo dos sem preço" }
      ]
    },
    {
      id: "win-estrategias-aruja",
      badge: "Estratégias Vencedoras #03",
      title: "Hiperfoco em Arujá, Kits da Curva ABC & Entrega em até 24h",
      offerTested:
        "Concentração de 100% da conversão em Arujá, montagem de 5 kits da Curva ABC e posicionamento com \"Entrega em até 24h\" frente à concorrência.",
      visualHighlight: "Hiperfoco em Arujá · 5 kits da Curva ABC · \"Entrega em até 24h\"",
      metrics: [
        { label: "Hiperfoco em Arujá", value: "Menor custo por lead" },
        { label: "Kits da Curva ABC", value: "Aumento de ticket sem desconto" },
        { label: "\"Entrega em até 24h\"", value: "Diferencial sobre concorrentes (48h)" }
      ]
    }
  ] as CreativeWin[],
  businessContext: {
    eyebrow: "Falta Levantar / Confirmar · Seção 02",
    title: "Provas Visuais, Métricas Granulares & Levantamento Geográfico",
    description:
      "Itens pendentes de levantamento e confirmação para consolidar as provas visuais e refinar a segmentação local.",
    highlights: [
      {
        label: "Provas Visuais",
        value: "Prints/links do vídeo de Arujá e dos kits"
      },
      {
        label: "Performance Criativa",
        value: "Métricas por criativo"
      },
      {
        label: "Micro-Segmentação",
        value: "Bairros/condomínios com menor custo"
      }
    ]
  }
};

export interface LearningFailureItem {
  tag: string;
  title: string;
  whatHappened: string;
  newRule: string;
}

export const learningsSectionData = {
  eyebrow: "03 · Aprendizados",
  title: "O Que Funcionou × O Que Não Funcionou",
  subtitle:
    "Lições práticas de 2026 sobre segmentação geográfica, formato criativo, atribuição de vendas, margem e promessa de entrega.",
  items: [
    {
      tag: "Aprendizado #01 · Geografia",
      title: "Foco geográfico em uma loja × Conversão espalhada em 4 cidades",
      whatHappened:
        "Funcionou: Foco geográfico em uma loja (hiperfoco em Arujá trouxe menor custo por lead). Não funcionou: Conversão espalhada em 4 cidades (CPL até R$ 42).",
      newRule:
        "Manter foco geográfico em uma loja por vez. Falta levantar/confirmar: custo das campanhas multicidade."
    },
    {
      tag: "Aprendizado #02 · Criativos",
      title: "Fotos e vídeos reais × Imagens de IA com erros técnicos",
      whatHappened:
        "Funcionou: Fotos e vídeos reais (vídeo real da loja de Arujá gerou 64% dos leads de novembro). Não funcionou: Imagens de IA com erros técnicos.",
      newRule:
        "Diretriz para 2027: nada de imagens de IA — produzir exclusivamente com fotos e vídeos reais das lojas e equipe."
    },
    {
      tag: "Aprendizado #03 · Atribuição & Margem",
      title: "Tag \"Como conheceu a loja?\" × Desconto horizontal",
      whatHappened:
        "Funcionou: Tag \"Como conheceu a loja?\" para rastrear origem das vendas. Não funcionou: Desconto horizontal (corrói margem de 10%).",
      newRule:
        "Implantar atribuição no CRM + tag no caixa em Arujá. Falta levantar/confirmar: limitações do ERP Bessan (CPF/telefone no checkout)."
    },
    {
      tag: "Aprendizado #04 · Oferta & Logística",
      title: "Venda casada em kits × Promessa de entrega no mesmo dia",
      whatHappened:
        "Funcionou: Venda casada em kits (5 kits da Curva ABC aumentaram o ticket sem desconto). Não funcionou: Promessa de entrega no mesmo dia.",
      newRule:
        "Priorizar kits e diferencial \"Entrega em até 24h\" (frente a 48h dos concorrentes). Falta levantar/confirmar: vendas por kit."
    }
  ] as LearningFailureItem[]
};

export interface TimelinePhaseItem {
  label: string;
  value: string;
  detail: string;
}

export const projectTimeline2026Data = {
  eyebrow: "04 · Volume de Entregas 2026 & Linha do Tempo",
  title: "Volume de Entregas 2026 & Ficha do Projeto",
  subtitle:
    "Consolidado das entregas conhecidas por frente em 2026, evolução mensal de setembro a dezembro e governança do projeto.",
  phases: [
    {
      label: "Campanhas",
      value: "77 campanhas",
      detail: "77 campanhas na conta Meta (inclui histórico) + Google topo/meio/fundo"
    },
    {
      label: "Social media",
      value: "20 posts/mês",
      detail: "20 posts/mês (nov–dez) + datas comemorativas"
    },
    {
      label: "Encartes",
      value: "Semanais + folhetos",
      detail: "Encartes semanais até 04/12 + folhetos"
    },
    {
      label: "Kits",
      value: "19 opções → 5 kits",
      detail: "19 opções avaliadas → 5 kits da Curva ABC"
    },
    {
      label: "Reuniões",
      value: "Kickoff + check-ins",
      detail:
        "Kickoff, visita às lojas (06/10), check-ins 20/10, 03/11, 23/11 + treinamentos do Kommo. Falta levantar (eKyte): totais de posts, encartes, criativos e reuniões."
    }
  ] as TimelinePhaseItem[],
  projectSheet: {
    eyebrow: "0. Ficha do Projeto e Linha do Tempo (Set–Dez/2026)",
    items: [
      {
        label: "Cliente & Decisor",
        value:
          "Grupo Intec — materiais elétricos, hidráulicos e ferramentas; 4 lojas (Santa Isabel, Bom Jesus dos Perdões, Igaratá, Arujá — inaugurada em set/26). Decisor: Tiago Oliveira · Katiane (ponto focal) · gerentes de loja."
      },
      {
        label: "Squad V4 & Início",
        value:
          "Squad V4: Andreas, Manu, Paloma (Social), Giovanna e Diego (Design), Duda (CRM), Stefanato. Início: Handover 18/09/2026; kickoff 22/09; mídia desde 01/10."
      },
      {
        label: "Escopo & Set–Out",
        value:
          "Escopo: Meta e Google, Kommo, social media, planejamento. Set — Fundação: contas regularizadas; Kommo nas 4 lojas. Out — Foco em Arujá: 100% da conversão em Arujá; encartes semanais; social media assumido."
      },
      {
        label: "Nov–Dez & eKyte",
        value:
          "Nov — Kits e vídeos reais: 5 kits da Curva ABC; vídeo real de Arujá = 42 de 65 conversas; Black Friday 10% + 10x. Dez — Atribuição: tag de origem no CRM; roteiros para captação. Falta levantar (eKyte): totais de posts, encartes, criativos e reuniões."
      }
    ]
  }
};

export const goals2027Data = {
  eyebrow: "05 · Visão 2027, Metas & Novas Ideias",
  title: "Visão 2027, Metas, Desdobramento & Novas Ideias",
  expansion: {
    current: "Arujá R$ 27 mil/mês · Grupo ~R$ 9 mi/ano",
    target: "Arujá R$ 100 mil/mês (~2.000 vendas) · Grupo R$ 10,6 mi/ano",
    numericTarget: 100,
    delta: "+18% no Grupo (R$ 10,6 mi/ano)",
    januaryGoalLabel: "Critério de Escala (Lojas)",
    januaryGoal:
      "Abrir conversão em mais uma loja quando Arujá mantiver CPL < R$ 15 por 30 dias.",
    mediaBudget: "Verba Q1 R$ 2.000/mês → Verba Q2 R$ 3.000/mês."
  },
  pillars: [
    {
      number: "01",
      title: "Kits & Verão/Inverno",
      detail: "R$ 45 mil/mês em Arujá com kits e itens de verão/inverno."
    },
    {
      number: "02",
      title: "Parceiro Intec",
      detail: "R$ 30 mil/mês em Arujá com profissionais (eletricistas e encanadores)."
    },
    {
      number: "03",
      title: "Recompra da Base",
      detail: "R$ 25 mil/mês em Arujá com réguas de reativação e base de clientes."
    },
    {
      number: "04",
      title: "Grupo R$ 10,6 mi/ano",
      detail: "Crescimento de +18% sobre o patamar atual do Grupo (~R$ 9 mi/ano)."
    },
    {
      number: "05",
      title: "Escala Controlada",
      detail: "Verba Q1 R$ 2.000 → Q2 R$ 3.000/mês; nova loja só após CPL < R$ 15 por 30 dias em Arujá."
    }
  ],
  seasonalityEyebrow: "Desdobramento & Pendências",
  seasonalityTitle: "Desdobramento Proposto (Arujá) & Falta Levantar/Confirmar",
  seasonalityBullets: [
    {
      month: "Desdobramento proposto (Arujá · R$ 100 mil/mês)",
      detail:
        "R$ 45 mil kits e itens de verão/inverno · R$ 30 mil profissionais (Parceiro Intec) · R$ 25 mil recompra da base (~2.000 vendas)."
    },
    {
      month: "Critério de escala & Verba",
      detail:
        "Abrir conversão em mais uma loja quando Arujá mantiver CPL < R$ 15 por 30 dias. Verba Q1 R$ 2.000 → Q2 R$ 3.000/mês."
    },
    {
      month: "Falta levantar/confirmar",
      detail:
        "Regras do Parceiro Intec no ERP; política de entrega (24h ou mesmo dia acima de R$ 300?)."
    }
  ],
  newIdeasTitle: "Novas Ideias Para 2027",
  newIdeas: [
    {
      title: "Parceiro Intec",
      detail: "Cashback para eletricistas e encanadores."
    },
    {
      title: "\"Resolve em 1 vídeo\"",
      detail: "Tutoriais práticos em vídeo para geração de demanda e autoridade."
    },
    {
      title: "Encarte digital no WhatsApp",
      detail: "Disparo recorrente toda sexta-feira para a base."
    },
    {
      title: "QR de avaliação no caixa & Matriz RFV",
      detail: "QR de avaliação no caixa para prova social no Google + matriz RFV da base."
    }
  ]
};

export interface CampaignDetailField {
  label: string;
  value: string;
  highlight?: boolean;
}

export interface CampaignCardItem {
  title: string;
  period: string;
  fields: CampaignDetailField[];
}

export interface MonthQuadrantPlan {
  index: string;
  month: string;
  quarterLabel: string;
  focusTitle: string;
  budgetNote: string;
  campaigns: CampaignCardItem[];
}

export const q1CampaignsSchedule: MonthQuadrantPlan[] = [
  {
    index: "01",
    month: "Janeiro",
    quarterLabel: "Q1 · 2027",
    focusTitle: "Verão, Emergências de Chuva & Reformas em 10x",
    budgetNote: "Frentes #1, #2 e #3 · Verba Q1 R$ 2.000/mês",
    campaigns: [
      {
        title: "1 — Kit Calor Intec",
        period: "jan–fev",
        fields: [
          { label: "Objetivo e oferta", value: "Ventiladores, extensões, tomadas, ar-condicionado." },
          { label: "Canal / segmentação", value: "Meta catálogo + Google local; raio de Arujá." },
          { label: "Criativo", value: "Atendente montando o kit + 10x." },
          { label: "Verba", value: "R$ 700/mês" },
          { label: "Meta esperada", value: "150 kits/mês", highlight: true }
        ]
      },
      {
        title: "2 — Chuva Forte? A Intec Resolve",
        period: "jan–mar",
        fields: [
          { label: "Objetivo e oferta", value: "DPS, disjuntor, fios, calhas." },
          { label: "Canal / segmentação", value: "Google sempre ativo + Meta em dia de temporal." },
          { label: "Criativo", value: "\"Queimou? Vazou? Entrega em 24h\"." },
          { label: "Verba", value: "R$ 400/mês" },
          { label: "Meta esperada", value: "Demanda de emergência", highlight: true }
        ]
      },
      {
        title: "3 — Reforma de Verão em 10x",
        period: "jan",
        fields: [
          { label: "Objetivo e oferta", value: "Kits hidráulicos e de jardim." },
          { label: "Canal / segmentação", value: "Meta." },
          { label: "Criativo", value: "Checklist da reforma." },
          { label: "Verba", value: "R$ 300" },
          { label: "Meta esperada", value: "60 vendas", highlight: true }
        ]
      }
    ]
  },
  {
    index: "02",
    month: "Fevereiro & Março",
    quarterLabel: "Q1 · 2027",
    focusTitle: "Lançamento Parceiro Intec & Dia Mundial da Água",
    budgetNote: "Frentes #4 e #6 · Profissionais & Reparos Hidráulicos",
    campaigns: [
      {
        title: "4 — Parceiro Intec",
        period: "lançamento fev",
        fields: [
          { label: "Objetivo e oferta", value: "Cashback/crédito para profissionais." },
          { label: "Canal / segmentação", value: "Meta (profissionais) + QR no balcão." },
          { label: "Criativo", value: "Eletricista real." },
          { label: "Verba", value: "R$ 300/mês" },
          { label: "Meta esperada", value: "80 profissionais cadastrados", highlight: true }
        ]
      },
      {
        title: "6 — Dia Mundial da Água",
        period: "15–22/03",
        fields: [
          { label: "Objetivo e oferta", value: "Reparos de vazamento, arejadores, caixas d'água." },
          { label: "Canal / segmentação", value: "Meta + Google." },
          { label: "Criativo", value: "\"O reparo custa menos que a conta\"." },
          { label: "Verba", value: "R$ 300" },
          { label: "Meta esperada", value: "80 vendas", highlight: true }
        ]
      }
    ]
  },
  {
    index: "03",
    month: "Abril a Junho",
    quarterLabel: "Q2 · 2027",
    focusTitle: "Inverno, Dia do Trabalhador / Profissional & Dia das Mães",
    budgetNote: "Frentes #8, #9 e #10 · Verba Q2 R$ 3.000/mês",
    campaigns: [
      {
        title: "8 — Inverno sem banho frio",
        period: "abr–jun",
        fields: [
          { label: "Objetivo e oferta", value: "Resistências, chuveiros, fiação." },
          { label: "Canal / segmentação", value: "Meta + Google." },
          { label: "Criativo", value: "Chuveiro trocado em 5 min." },
          { label: "Verba", value: "R$ 800/mês" },
          { label: "Meta esperada", value: "Pico de chuveiros do ano", highlight: true }
        ]
      },
      {
        title: "9 — Dia do Trabalhador / Profissional",
        period: "25/04–01/05",
        fields: [
          { label: "Objetivo e oferta", value: "Ferramentas e condição para profissionais." },
          { label: "Canal / segmentação", value: "Meta." },
          { label: "Criativo", value: "Profissional na obra." },
          { label: "Verba", value: "R$ 400" },
          { label: "Meta esperada", value: "100 vendas", highlight: true }
        ]
      },
      {
        title: "10 — Dia das Mães Intec",
        period: "25/04–09/05",
        fields: [
          { label: "Objetivo e oferta", value: "Presentes práticos (organização, iluminação)." },
          { label: "Canal / segmentação", value: "Meta." },
          { label: "Criativo", value: "Casa organizada." },
          { label: "Verba", value: "R$ 300" },
          { label: "Meta esperada", value: "50 vendas", highlight: true }
        ]
      }
    ]
  },
  {
    index: "04",
    month: "Contínuas & Base",
    quarterLabel: "Always-On · Jan–Jun/2027",
    focusTitle: "Reativação de Base (CRM/WhatsApp) & Loja do Bairro",
    budgetNote: "Frentes #5 e #7 · Recompra e Prova Social",
    campaigns: [
      {
        title: "5 — Volta à Rotina (base)",
        period: "a partir de 15/01",
        fields: [
          { label: "Objetivo e oferta", value: "Réguas de recompra para 2.800+ clientes." },
          { label: "Canal / segmentação", value: "WhatsApp/CRM." },
          { label: "Criativo", value: "Encarte personalizado." },
          { label: "Verba", value: "Orgânico" },
          { label: "Meta esperada", value: "10% de reativação", highlight: true }
        ]
      },
      {
        title: "7 — Intec Arujá, sua loja do bairro",
        period: "contínua",
        fields: [
          { label: "Objetivo e oferta", value: "Avaliações e prova social." },
          { label: "Canal / segmentação", value: "Meta + Perfil da Empresa." },
          { label: "Criativo", value: "Equipe da loja." },
          { label: "Verba", value: "R$ 300/mês" },
          { label: "Meta esperada", value: "100 avaliações no Google", highlight: true }
        ]
      }
    ]
  }
];

export const premisesAndRisksData = {
  eyebrow: "07 · Premissas & Riscos",
  title: "Premissas & Riscos — Lado Intec & Lado V4",
  subtitle:
    "Condições operacionais e compromissos de execução para sustentar a atribuição de vendas, a qualidade dos criativos e a escala com margem.",
  clientSide: {
    title: "Lado Intec",
    points: [
      "Registro de cada venda no CRM.",
      "CPF/telefone no checkout.",
      "Fotos reais.",
      "Estoque dos kits."
    ]
  },
  agencySide: {
    title: "Lado V4",
    points: [
      "Nada de imagens de IA.",
      "Foco geográfico.",
      "Encartes semanais no prazo."
    ]
  }
};

export interface DeliveryRowItem {
  stage: string;
  when: string;
  intec: string;
  v4: string;
}

export const deliveriesTableData = {
  eyebrow: "07 · Roadmap de Entregas, Premissas & Riscos — Jan–Jun/2027",
  title: "Roadmap por Etapa: Entregas Recorrentes, Premissas & Riscos",
  subtitle:
    "O que precisa estar ajustado em cada etapa do projeto e a rotina recorrente do Lado Intec e do Lado V4 para sustentar margem, atribuição e escala.",
  recurringCommitments: {
    intec: {
      title: "Lado Intec — Entregas Recorrentes",
      items: [
        "Registrar 100% das vendas no CRM e aplicar a tag \"Como conheceu a loja?\" no caixa/balcão.",
        "Coletar CPF/telefone em todo checkout no ERP Bessan para alimentar recompra e matriz RFV.",
        "Enviar fotos e vídeos reais da loja, equipe e produtos (zero dependência de IA) e validar preços dos encartes.",
        "Garantir estoque contínuo dos kits da Curva ABC e alinhamento operacional para entrega em até 24h."
      ]
    },
    v4: {
      title: "Lado V4 — Entregas Recorrentes",
      items: [
        "Produzir 100% dos criativos com fotos e vídeos reais (nada de imagens de IA).",
        "Manter foco geográfico rigoroso em Arujá até sustentar CPL < R$ 15 por 30 dias antes de abrir outra loja.",
        "Entregar encartes semanais no prazo, manter 20 posts/mês e disparar encarte digital no WhatsApp toda sexta.",
        "Operar réguas de recompra no CRM, otimizar Meta/Google Ads e reportar atribuição e metas mensalmente."
      ]
    }
  },
  rows: [
    {
      stage: "Etapa 1 · Janeiro (Fundação & Verão)",
      when: "08/01 a 15/01",
      intec:
        "Ajustar tag no caixa de Arujá (Luzia até 10/01) e regras do Parceiro Intec no ERP Bessan (Tiago até 08/01); gravar os 5 roteiros (Katiane e Mateus até 15/01); confirmar preços/estoque dos kits e política de entrega (24h); iniciar coleta obrigatória de CPF/telefone e origem no balcão.",
      v4:
        "Implantar atribuição no CRM + tag em Arujá (Duda até 10/01) e desenhar benefícios do Parceiro Intec (08/01); subir Kit Calor, Chuva Forte e Reforma de Verão em 10x com foco em Arujá e peças reais; ativar Volta à Rotina (15/01) e encartes semanais no prazo."
    },
    {
      stage: "Etapa 2 · Fevereiro (Parceiro Intec & Cadência)",
      when: "Durante fev",
      intec:
        "Liberar operação de cashback/crédito do Parceiro Intec no balcão/ERP e incentivar QR de avaliação no caixa; manter aprovação semanal dos encartes no prazo e reposição dos kits sem recorrer a desconto horizontal (que corrói 10% de margem).",
      v4:
        "Lançar campanha Parceiro Intec (meta de 80 profissionais cadastrados) com criativo real; rodar réguas de recompra e encarte semanal no WhatsApp às sextas; monitorar CPL de Arujá (meta < R$ 15) sem dispersar verba."
    },
    {
      stage: "Etapa 3 · Março (Água, RFV & Fechamento Q1)",
      when: "15/03 a 31/03",
      intec:
        "Assegurar histórico limpo no CRM (CPF/telefone + origem) para gerar a matriz RFV; consolidar faturamento mensal por loja e vendas com origem \"anúncio\"; validar estoque e logística antes de escalar a verba no Q2.",
      v4:
        "Rodar Dia Mundial da Água (15–22/03); construir e apresentar matriz RFV da base; fechar Q1 (31/03) validando escala da verba para R$ 3 mil/mês e critério de abertura de conversão em mais uma loja."
    },
    {
      stage: "Etapa 4 · Abr–Jun (Q2 & Semestre)",
      when: "25/04 a 30/06",
      intec:
        "Garantir estoque antecipado de chuveiros, resistências, fiação, ferramentas e presentes práticos; enviar captações reais de equipe e obras; manter rotina diária de CRM, tag de caixa, CPF/telefone e aprovação dos encartes.",
      v4:
        "Executar Inverno sem banho frio (abr–jun), Dia do Trabalhador/Profissional (25/04–01/05) e Dia das Mães Intec (25/04–09/05) com R$ 3 mil/mês; manter encartes semanais, 20 posts/mês, avaliações e fechamento do semestre (30/06)."
    }
  ] as DeliveryRowItem[]
};

export const closingData = {
  headline: "Muito obrigado! Nos vemos em 2027",
  subtext:
    "Intec Elétrica & Hidráulica × V4 Company · Juntos rumo aos R$ 100 mil/mês (~2.000 vendas) em Arujá e R$ 10,6 mi/ano (+18%) no Grupo em 2027."
};
