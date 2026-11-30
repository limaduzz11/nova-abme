/**
 * Conteúdo textual do site por idioma (pt / en / es).
 * Dados neutros (links, e-mails, repositórios, ícones) ficam em `site.ts`.
 */

export type Lang = 'pt' | 'en' | 'es';

export interface StackItemContent {
  number: string;
  label: string;
  title: string;
  description: string;
  context: string;
  highlights: readonly string[];
}

export interface ResultItemContent {
  metric: string;
  title: string;
  description: string;
  result: string;
}

export interface TrajectoryItemContent {
  period: string;
  role: string;
  company: string;
  context: string;
  current: boolean;
  promotion?: string;
  highlights: readonly string[];
}

export interface ProjectSiteContent {
  name: string;
  description: string;
  href: string;
}

export interface ProjectTextContent {
  name?: string;
  category: string;
  title: string;
  description: string;
  diagramCaption: string;
  metrics: readonly { value: string; label: string }[];
  note?: string;
  sites?: readonly ProjectSiteContent[];
}

export interface LabItemContent {
  badge: string;
  name: string;
  description: string;
}

export interface CaseStudyContent {
  role: string;
  period: string;
  summary: string;
  problem: string;
  contribution: readonly string[];
  architectureNote: string;
  decisions: readonly { title: string; text: string }[];
  security: string;
  validation: readonly string[];
  limits: string;
}

export interface SiteContent {
  meta: { title: string; description: string };
  heroTitle: readonly string[];
  navLabel: string;
  nav: readonly { label: string; href: string }[];
  hero: {
    eyebrow: string;
    role: string;
    name: string;
    availability: string;
    lede: string;
    actionsLabel: string;
    ctaCv: string;
    ctaCvShort: string;
    ctaProjects: string;
    ctaContact: string;
    ctaLinkedin: string;
    ctaWhatsapp: string;
    projectsLink: string;
    scroll: string;
    captureAlt: string;
    captureCaption: string;
    stats: readonly { value: string; label: string }[];
  };
  engineering: {
    eyebrow: string;
    title: string;
    intro: string;
    stackHeading: string;
    topicsLabel: string;
    stack: readonly StackItemContent[];
    results: {
      eyebrow: string;
      title: string;
      note: string;
      resultLabel: string;
      items: readonly ResultItemContent[];
      ctaQuestion: string;
      ctaLink: string;
    };
  };
  trajectory: {
    eyebrow: string;
    title: string;
    intro: string;
    items: readonly TrajectoryItemContent[];
  };
  work: {
    eyebrow: string;
    headingA: string;
    headingB: string;
    intro: string;
    toolsLabel: string;
    archLabel: string;
    prevLabel: string;
    nextLabel: string;
    linkLabel: string;
    allRepos: string;
    captureAlt: string;
    captureLabel: string;
    diagramLabel: string;
    zoomLabel: string;
    closeLabel: string;
    openSite: string;
    galleryLabel: string;
    carouselLabel: string;
    slideLabel: string;
    selectorLabel: string;
    caseLabel: string;
    caseCta: string;
    hint: string;
    status: Record<'live' | 'demo' | 'development' | 'lab', string>;
    links: Record<'github' | 'site' | 'product', string>;
    creditsSummary: string;
    credits: string;
    projects: Record<string, ProjectTextContent>;
  };
  techstack: {
    eyebrow: string;
    headingA: string;
    headingB: string;
    subtitle: string;
    levels: { advanced: string; intermediate: string; basic: string };
    groups: Record<'core' | 'build' | 'projects', string>;
    note: string;
    usesLabel: string;
    uses: Record<string, readonly string[]>;
  };
  about: {
    eyebrow: string;
    title: string;
    paragraphs: readonly string[];
    principlesLabel: string;
    principles: readonly string[];
    meta: readonly string[];
    linksLabel: string;
  };
  lab: {
    eyebrow: string;
    title: string;
    intro: string;
    action: string;
    conceptNote: string;
    items: Record<string, LabItemContent>;
  };
  business: {
    eyebrow: string;
    title: string;
    recruiterLabel: string;
    companyLabel: string;
    cvCta: string;
    cards: {
      role: { title: string; description: string; note: string; cta: string };
      elp: { title: string; description: string; note: string; cta: string; ctaEmail: string };
    };
  };
  connect: {
    eyebrow: string;
    title: string;
    lead: string;
    availability: string;
    note: string;
    secondaryLabel: string;
    introBefore: string;
    introAfter: string;
    copy: string;
    channels: Record<string, { label: string; detail: string; action: string }>;
  };
  footer: {
    role: string;
    location: string;
    quickLinks: string;
    navLabel: string;
    socialLabel: string;
    backToTop: string;
    copyright: string;
    note: string;
  };
  caseStudy: {
    eyebrow: string;
    back: string;
    role: string;
    period: string;
    overview: string;
    problem: string;
    contribution: string;
    architecture: string;
    decisions: string;
    security: string;
    validation: string;
    results: string;
    limits: string;
    links: string;
    stack: string;
    captureLabel: string;
    nextProject: string;
    allProjects: string;
  };
  caseStudies: Record<string, CaseStudyContent>;
  langSwitch: { ariaLabel: string; switchingTo: string };
  command: { eyebrow: string; title: string; home: string; menuLabel: string; closeLabel: string; search: string; empty: string };
  notFound: { eyebrow: string; title: string; text: string; cta: string; pageTitle: string; description: string };
}

export const content: Record<Lang, SiteContent> = {
  pt: {
    heroTitle: ['Software que funciona', 'no mundo real.'],
    navLabel: 'Navegação principal',
    meta: {
      title: 'Eduardo Paranhos — Desenvolvedor de Software | TOTVS Protheus, ADVPL e SQL Server',
      description:
        'Desenvolvedor de software em sistemas corporativos, integrações e automação. Especialização em TOTVS Protheus, ADVPL/TL++, APIs REST/SOAP e SQL Server. São Paulo, remoto.',
    },
    nav: [
      { label: 'Projetos', href: '#work' },
      { label: 'Experiência', href: '#trajectory' },
      { label: 'Especialidades', href: '#engineering' },
      { label: 'Sobre', href: '#about' },
      { label: 'Contato', href: '#connect' },
    ],
    hero: {
      eyebrow: 'DESENVOLVEDOR DE SOFTWARE · TOTVS PROTHEUS',
      role: 'Desenvolvedor de Software',
      name: 'Eduardo Paranhos.',
      availability: 'Disponível para CLT/PJ · Remoto & São Paulo',
      actionsLabel: 'Ações principais',
      lede: 'Desenvolvo sistemas corporativos, integrações e automações — com foco em TOTVS Protheus, ADVPL/TL++ e SQL Server.',
      ctaCv: 'Baixar currículo (PDF)',
      ctaCvShort: 'Currículo',
      ctaProjects: 'Ver projetos',
      ctaContact: 'Falar comigo',
      ctaLinkedin: 'LinkedIn',
      ctaWhatsapp: 'WhatsApp',
      projectsLink: 'Explorar projetos',
      scroll: 'Explorar',
      captureAlt: 'Captura real do painel NOVA HUB, módulo LINK, com telemetria e terminal',
      captureCaption: 'NOVA HUB · painel privado de operações — captura real, dados de demonstração.',
      stats: [
        { value: '5+', label: 'anos em produção' },
        { value: '4', label: 'módulos no NOVA HUB' },
        { value: '6', label: 'módulos ERP atendidos' },
        { value: '216', label: 'testes no VANTA Reader' },
      ],
    },
    engineering: {
      eyebrow: 'ESPECIALIDADES',
      title: 'Onde a engenharia acontece.',
      intro:
        'Seis frentes de atuação, todas ligadas a sistemas que precisam funcionar em produção.',
      stackHeading: 'ESPECIALIDADES DE ATUAÇÃO',
      topicsLabel: 'Tópicos & Módulos:',
      stack: [
        {
          number: '01',
          label: 'ADVPL / TL++',
          title: 'Regras de negócio, customizações e processamento em lote',
          description:
            'Pontos de Entrada (PE), User Functions, rotinas MVC (FWFormModel / FWFormView), gatilhos e validações transacionais.',
          context: 'ERP / regras de negócio',
          highlights: ['Pontos de Entrada', 'MVC Protheus', 'Rotinas Automáticas', 'Jobs & Schedules'],
        },
        {
          number: '02',
          label: 'TOTVS PROTHEUS',
          title: 'Domínio funcional em módulos operacionais e financeiros',
          description:
            'Regras de negócio e rotinas em Financeiro (SIGAFIN), Faturamento (SIGAFAT), Compras (SIGACOM), Estoque (SIGAEST), Contábil (SIGACTB) e APSDU.',
          context: 'ERP / módulos corporativos',
          highlights: ['Financeiro (SIGAFIN)', 'Faturamento (SIGAFAT)', 'Compras (SIGACOM)', 'Estoque (SIGAEST) · Contábil (SIGACTB) & APSDU'],
        },
        {
          number: '03',
          label: 'APIs REST & WEBSERVICES',
          title: 'Criação, manutenção e melhoria de integrações',
          description:
            'Integrações REST/JSON e SOAP/XML entre o Protheus e sistemas externos, com resiliência transacional e tratamento de falhas.',
          context: 'integração / contratos HTTP',
          highlights: ['Criação de APIs REST', 'Manutenção & Melhorias', 'Webservices SOAP', 'Webhooks & Payloads'],
        },
        {
          number: '04',
          label: 'SQL SERVER & T-SQL',
          title: 'Consultas, procedures e diagnósticos relacionais',
          description:
            'Queries complexas, views, procedures e índices sobre o modelo de dados do Protheus, com análise de planos de execução.',
          context: 'dados / diagnóstico & performance',
          highlights: ['T-SQL', 'Planos de Execução', 'Índices Estratégicos', 'DBAccess / Profiler'],
        },
        {
          number: '05',
          label: 'PO-UI / ANGULAR',
          title: 'Interfaces corporativas modernas e intuitivas',
          description:
            'Aplicações com o design system TOTVS sobre Angular, integradas via REST ao Protheus.',
          context: 'frontend / modernização',
          highlights: ['Design System PO-UI', 'Angular', 'Componentes TOTVS', 'Consumo de REST'],
        },
        {
          number: '06',
          label: 'SUSTENTAÇÃO & AUTOMAÇÃO',
          title: 'Rotinas agendadas, versionamento e qualidade de código',
          description:
            'Jobs e Schedules no AppServer, versionamento Git, build controlado de RPO e documentação técnica.',
          context: 'engenharia / operação',
          highlights: ['Jobs & Schedules', 'Git / RPO', 'Refatoração Segura', 'Documentação Técnica'],
        },
      ],
      results: {
        eyebrow: 'IMPACTO',
        title: 'Resultados em produção.',
        note: 'Trabalho corporativo protegido por NDA. Os padrões abaixo descrevem entregas reais; nomes de clientes e volumes específicos não são publicados.',
        resultLabel: 'Resultado',
        items: [
          {
            metric: 'Integração REST',
            title: 'ERP conectado a plataforma externa',
            description:
              'Consumo de dados de sistema externo via API REST, persistência em tabela temporária, validação transacional e geração de Cliente (SA1), Pedido de Venda (SC5/SC6) e Faturamento (SF2/SD2) no Protheus.',
            result: 'Cadastro, pedido e faturamento gerados no ERP a partir de uma origem externa.',
          },
          {
            metric: 'ADVPL nativo (.prw)',
            title: 'Relatórios analíticos customizados',
            description:
              'Relatórios em ADVPL puro (.prw): consolidação financeira de títulos, extratos de movimentações e análise gerencial com filtros dinâmicos e consultas diretas ao banco do ERP.',
            result: 'Leitura financeira e gerencial com filtros próprios, sem depender de extração manual.',
          },
          {
            metric: 'Marketplaces',
            title: 'Operação integrada a hubs de venda',
            description:
              'Integrações com Anymarket, Shopee, Magalu e Casas Bahia: recebimento de pedidos, conciliação de pagamentos e emissão no Protheus a partir das plataformas conectadas.',
            result: 'Pedido recebido, pagamento conciliado e documento fiscal emitido no fluxo do ERP.',
          },
          {
            metric: 'SQL Server',
            title: 'Queries críticas em tabelas volumosas',
            description:
              'Refatoração de queries e criação de índices sobre tabelas de alto volume (SIGAFIN/SIGAFAT/SIGACOM), com análise de planos de execução aplicada a rotinas de fechamento e conciliação.',
            result: 'Rotinas de fechamento e conciliação com plano de execução revisado e gargalos tratados.',
          },
        ],
        ctaQuestion: 'Quer avaliar se meu perfil atende à necessidade da sua equipe?',
        ctaLink: 'Baixar currículo completo (PDF)',
      },
    },
    trajectory: {
      eyebrow: 'TRAJETÓRIA',
      title: 'Experiência em produção.',
      intro: 'Da sustentação ao desenvolvimento de integrações e regras de negócio no ecossistema Protheus.',
      items: [
        {
          period: 'JUN 2024 — ATUAL',
          role: 'Analista Desenvolvedor',
          company: 'COMM',
          context: 'Sistemas corporativos · integrações · sustentação',
          current: true,
          highlights: [
            'ADVPL/TL++ com ExecAuto e Pontos de Entrada.',
            'Integrações REST/SOAP com marketplaces e gateways.',
            'Jobs, Schedules e diagnóstico SQL Server.',
          ],
        },
        {
          period: 'NOV 2023 — JUN 2024',
          role: 'Estagiário de TI',
          company: 'COMM',
          context: 'Suporte a incidentes · monitoramento de integrações',
          current: false,
          promotion: 'Promovido a Analista Desenvolvedor em 7 meses.',
          highlights: [
            'Suporte a incidentes e monitoramento de integrações.',
            'Contato direto com rotinas de produção e diagnóstico.',
          ],
        },
        {
          period: 'ABR 2021 — NOV 2023',
          role: 'Desenvolvedor ADVPL / Protheus',
          company: 'Freelancer',
          context: 'Relatórios · customizações · tratamento de dados',
          current: false,
          highlights: [
            'Relatórios ADVPL/TReport e SQL Server (SIGAFIN).',
            'Rotinas, Pontos de Entrada e tratamento de dados no Protheus.',
          ],
        },
      ],
    },
    work: {
      eyebrow: 'TRABALHO SELECIONADO',
      headingA: 'Projetos',
      headingB: 'selecionados.',
      intro:
        'Produtos, sites e laboratórios que mostram decisões reais de arquitetura e entrega. As capturas são das interfaces reais; dados sensíveis foram mascarados.',
      toolsLabel: 'Tecnologias',
      archLabel: 'Arquitetura técnica',
      prevLabel: 'Projeto anterior',
      nextLabel: 'Próximo projeto',
      linkLabel: 'Ver no GitHub',
      allRepos: 'Explorar todos os repositórios no GitHub',
      captureAlt: 'captura real da interface',
      captureLabel: 'Captura real',
      diagramLabel: 'Diagrama',
      zoomLabel: 'Ampliar captura',
      closeLabel: 'Fechar',
      openSite: 'Abrir site',
      galleryLabel: 'Sites em destaque',
      carouselLabel: 'Carrossel de projetos',
      slideLabel: 'Projeto',
      selectorLabel: 'Selecionar projeto',
      caseLabel: 'Estudo de caso',
      caseCta: 'Ler estudo de caso',
      hint: 'Use as setas, o índice ao lado ou deslize para navegar.',
      status: {
        live: 'Em produção',
        demo: 'Protótipo funcional',
        development: 'Em evolução',
        lab: 'Laboratório',
      },
      links: {
        github: 'Ver no GitHub',
        site: 'Abrir site',
        product: 'Conhecer o projeto',
      },
      creditsSummary: 'Sobre as capturas e a transparência',
      credits:
        'NOVA HUB, VANTA Reader, OpenPantheon, ELP Tecnologia e NOVA CRM usam capturas reais das interfaces. Dados sensíveis foram mascarados. As capturas do NOVA HUB mostram os módulos com dados de demonstração. protheus-research e protheus-rest-lab são servidores e bibliotecas sem interface gráfica; o template PO-UI depende de um pacote TOTVS não público e teve a captura registrada como pendência.',
      projects: {
        'nova-hub': {
          category: 'Operações & infraestrutura',
          diagramCaption: 'Fluxo: navegador ↔ API Express ↔ host Linux; módulos LINK, NEXUS, ARCADIA e N.A.H.I sob malha privada Tailscale.',
          title: 'Dashboard web de operações: telemetria, terminal remoto e orquestração',
          description:
            'Painel web privado para operar infraestrutura: telemetria, terminal SSH no navegador e orquestração de tarefas. Quatro módulos — LINK, NEXUS, ARCADIA e N.A.H.I, a nova camada de estado da arquitetura NOVA — em Node.js + Express, sob malha Tailscale sem porta pública.',
          note: 'Capturas reais dos módulos; dados de demonstração e host mascarado.',
          metrics: [
            { value: '4 módulos', label: 'LINK · NEXUS · ARCADIA · N.A.H.I' },
            { value: 'Privado', label: 'malha Tailscale, sem porta pública' },
          ],
        },
        'vanta-reader': {
          category: 'Leitura digital · Flutter',
          diagramCaption: 'Fluxo: biblioteca local ↔ leitores EPUB/TXT/CBZ ↔ catálogo público opcional.',
          title: 'Biblioteca local-first com leitura offline e catálogo online',
          description:
            'Aplicativo Flutter para Android e desktop que reúne livros e quadrinhos em uma biblioteca local, com progresso de leitura, downloads e leitura sem distrações. A rede é apenas um canal opcional de descoberta.',
          note: 'Captura real da interface desktop; catálogo público carregado e obra de domínio público na biblioteca local.',
          metrics: [
            { value: 'Offline-first', label: 'biblioteca e progresso locais' },
            { value: '216 testes', label: 'suíte Flutter validada' },
          ],
        },
        'web-platforms': {
          name: 'Desenvolvimento Web',
          category: 'Sites & plataformas',
          diagramCaption: 'Entrega: conteúdo editorial → build estático → borda global → leitura pública.',
          title: 'Sites e plataformas em produção',
          description:
            'Projetos digitais que projetei, implementei e publiquei: uma publicação editorial independente e o site institucional da ELP Tecnologia.',
          note: 'Capturas reais das páginas iniciais; nenhuma imagem gerada por IA.',
          sites: [
            {
              name: 'OpenPantheon',
              description:
                'Publicação independente de tecnologia com artigos, busca, RSS e operação editorial própria. Site Astro na borda, coletor em Go e identidade visual autoral.',
              href: 'https://openpantheon.com.br/',
            },
            {
              name: 'ELP Tecnologia',
              description:
                'Site institucional da consultoria: posicionamento, soluções, cases, conteúdo técnico e contato. Astro, SEO técnico e identidade visual própria.',
              href: 'https://elptecnologia.com.br/',
            },
          ],
          metrics: [
            { value: '2 sites', label: 'em produção' },
            { value: 'Reais', label: 'capturas das interfaces' },
          ],
        },
        'nova-crm': {
          category: 'CRM · ERP',
          diagramCaption: 'Fluxo: interface Astro → API PHP → SQLite/SQL Server → Protheus.',
          title: 'CRM comercial single-tenant integrado ao Protheus',
          description:
            'Protótipo funcional de CRM com visão de pipeline, gestão de oportunidades, atividades e relatórios. A arquitetura prevê ambiente isolado por cliente e integração idempotente com o ERP.',
          note: 'Captura real do protótipo em homologação; nome do cliente e dados pessoais mascarados.',
          metrics: [
            { value: 'Single-tenant', label: 'isolamento por cliente' },
            { value: 'Pipeline Kanban', label: 'oportunidades e etapas' },
          ],
        },
        'protheus-research': {
          category: 'MCP server / IA',
          diagramCaption: 'Fluxo: cliente MCP → servidor TypeScript → base indexada do ecossistema Protheus.',
          title: 'Pesquisa técnica estruturada no ecossistema Protheus',
          description:
            'Servidor MCP em TypeScript que indexa sintaxe, rotinas, tabelas e regras do Protheus para consultas técnicas de agentes de IA.',
          note: 'Servidor MCP via stdio — projeto sem interface gráfica.',
          metrics: [
            { value: 'MCP', label: 'servidor TypeScript' },
            { value: 'Local', label: 'índice do ecossistema Protheus' },
          ],
        },
        'protheus-rest-lab': {
          category: 'Arquitetura / backend',
          diagramCaption: 'Fluxo: cliente HTTP → WSRESTFUL (ADVPL) → dados do ERP com envelope e status corretos.',
          title: 'Laboratório de padrões para APIs REST no Protheus',
          description:
            'Implementação de referência para endpoints REST no Protheus: paginação, status HTTP, JSON e tratamento de exceções.',
          note: 'Laboratório de padrões ADVPL/REST — projeto sem interface gráfica.',
          metrics: [
            { value: 'REST', label: 'paginação e status HTTP' },
            { value: 'ADVPL', label: 'WSRESTFUL / WSMETHOD' },
          ],
        },
        'protheus-po-ui-template': {
          category: 'Portal / PO-UI',
          diagramCaption: 'Fluxo: portal Angular + PO-UI → REST → rotinas Protheus de consulta e operação.',
          title: 'Template de portal corporativo em Angular e PO-UI',
          description:
            'Base de portal corporativo com PO-UI sobre Angular, pronta para integração REST com o Protheus.',
          note: 'Template arquitetural; o build executável depende de um pacote TOTVS não público. Captura de interface pendente.',
          metrics: [
            { value: 'PO-UI', label: 'design system TOTVS' },
            { value: 'Angular', label: 'portal REST-ready' },
          ],
        },
      },
    },
    techstack: {
      eyebrow: 'STACK',
      headingA: 'Ferramentas',
      headingB: 'por domínio.',
      subtitle: 'Agrupadas por onde são usadas de verdade, não por uma lista única.',
      levels: { advanced: 'Avançado', intermediate: 'Intermediário', basic: 'Básico' },
      groups: {
        core: 'Atuação profissional',
        build: 'Engenharia & interfaces',
        projects: 'Projetos & pesquisa',
      },
      note: 'Níveis indicam profundidade de uso profissional, não certificação. Cada tecnologia aparece associada aos projetos em que foi aplicada.',
      usesLabel: 'Onde aplico',
      uses: {
        advpl: ['Relatórios financeiros (.prw) no SIGAFIN', 'Rotinas com ExecAuto e Pontos de Entrada', 'Padrões REST no protheus-rest-lab'],
        protheus: ['Módulos FIN · FAT · COM · EST · CTB · APSDU', 'Faturamento SF2/SD2 · Pedidos SC5/SC6 · Clientes SA1'],
        sqlserver: ['Queries e índices em tabelas volumosas', 'Diagnóstico de fechamento e conciliação'],
        github: ['Organização de repositórios e releases', 'CI Quality nos projetos públicos'],
        git: ['Branches de sustentação e feature', 'Compilação controlada de pacotes RPO'],
        jobs: ['Lotes e fechamentos noturnos', 'Integrações e sincronizações agendadas'],
        rest: ['Integração com hubs de marketplaces', 'protheus-rest-lab · endpoints padronizados'],
        soap: ['Webservices de NF-e e parceiros', 'Análise de requisições SOAP/XML'],
        poui: ['protheus-po-ui-template · portal Angular', 'Telas de consulta e operação'],
        angular: ['Portal REST-ready com PO-UI', 'Consumo de APIs do Protheus'],
        javascript: ['nova-hub · frontend Vanilla JS + xterm.js', 'Automação de scripts no dia a dia'],
        linux: ['nova-hub · malha Tailscale privada', 'Builds e servidores de homologação'],
        typescript: ['protheus-research · servidor MCP', 'Tipagem em ferramentas internas'],
        nodejs: ['nova-hub · API Express', 'protheus-research · runtime MCP'],
        flutter: ['Protótipos multiplataforma (NOVA Hub V4)'],
        docker: ['Ambientes locais de desenvolvimento'],
        python: ['Scripts de automação e análise de dados'],
        cpp: ['Estudos de runtime e baixo nível (XNOVA)'],
      },
    },
    about: {
      eyebrow: 'SOBRE',
      title: 'Além do código.',
      paragraphs: [
        'Sou desenvolvedor de software com atuação em sistemas corporativos, integrações e automação de processos. Minha experiência está concentrada no ecossistema TOTVS Protheus, conectando regras de negócio, engenharia e operações reais.',
        'Fora do ambiente corporativo, desenvolvo projetos autorais de infraestrutura, software local-first e ferramentas de pesquisa com IA. O objetivo é o mesmo: transformar problemas concretos em sistemas que alguém consegue operar e manter.',
      ],
      principlesLabel: 'Princípios de engenharia',
      principles: [
        'Evidência antes de opinião.',
        'Simplicidade operacional acima de novidade.',
        'Documentação e testes fazem parte da entrega.',
      ],
      meta: ['São Paulo, Brasil', 'Remoto & híbrido (GMT-3)', 'Sistemas corporativos · engenharia de software'],
      linksLabel: 'Perfis',
    },
    lab: {
      eyebrow: 'VANTA LABZ · LABORATÓRIO',
      title: 'Laboratório de engenharia.',
      intro:
        'Projetos autorais para explorar infraestrutura, software local-first e autonomia de dados. Sem promessa de SLA ou uso comercial.',
      action: 'Ver ecossistema no GitHub',
      conceptNote: 'VANTA Feed e VANTA Scan & Doc Toolkit seguem em ideação, sem código publicado.',
      items: {
        'vanta-reader': {
          badge: 'EM EVOLUÇÃO',
          name: 'VANTA Reader',
          description:
            'Leitor e organizador de conteúdo offline-first: catálogo local, armazenamento sob controle do usuário e leitura sem distrações.',
        },
        'xnova-runtime': {
          badge: 'EM DESENVOLVIMENTO',
          name: 'XNOVA Runtime',
          description:
            'Runtime experimental em C/C++ e UWP para Xbox Series em Dev Mode, investigando a execução de binários Win32 no console.',
        },
        'vanta-feed': {
          badge: 'CONCEITO',
          name: 'VANTA Feed',
          description:
            'Conceito de organizador de feeds e fontes de informação técnica com prioridade para privacidade e leitura limpa.',
        },
        'vanta-scan': {
          badge: 'CONCEITO',
          name: 'VANTA Scan & Doc Toolkit',
          description:
            'Conceito de utilitários locais para digitalização, tratamento e extração estruturada de documentos.',
        },
      },
    },
    business: {
      eyebrow: 'CONTRATAÇÃO',
      title: 'Como podemos trabalhar juntos.',
      recruiterLabel: 'Para recrutadores',
      companyLabel: 'Para empresas',
      cvCta: 'Baixar currículo',
      cards: {
        role: {
          title: 'Desenvolvedor de Software | TOTVS Protheus',
          description:
            'Alocação em squads: ADVPL/TL++, MVC Protheus, integrações REST/SOAP e sustentação em Financeiro, Compras, Contábil, Faturamento, Estoque e APSDU.',
          note: 'CLT ou PJ · Remoto & São Paulo',
          cta: 'Falar comigo',
        },
        elp: {
          title: 'ELP Tecnologia',
          description:
            'Projetos PJ sob escopo: integrações ERP, relatórios ADVPL (.prw) e diagnósticos SQL Server.',
          note: 'Projetos & consultoria B2B',
          cta: 'Conhecer a ELP',
          ctaEmail: 'E-mail B2B',
        },
      },
    },
    connect: {
      eyebrow: 'CONTATO',
      title: 'Vamos conversar.',
      lead: 'Oportunidades profissionais, projetos e conversas técnicas são bem-vindos. Respondo pelo e-mail ou WhatsApp.',
      availability: 'Disponível para CLT/PJ · Remoto & São Paulo',
      note: 'Demandas corporativas também podem seguir pela ELP Tecnologia.',
      secondaryLabel: 'Outros canais',
      introBefore: 'Recrutamento (CLT/PJ) e demandas corporativas via',
      introAfter: '.',
      copy: 'Copiar',
      channels: {
        whatsapp: { label: 'WhatsApp', detail: '+55 11 94466-5292', action: 'Conversar' },
        email: { label: 'E-mail', detail: 'contatoeduardoparanhos@gmail.com', action: 'Enviar' },
        cv: { label: 'Currículo (PDF)', detail: 'PDF em português', action: 'Baixar' },
        linkedin: { label: 'LinkedIn', detail: 'Trajetória e recomendações', action: 'Abrir' },
        github: { label: 'GitHub', detail: 'Código público e projetos', action: 'Abrir' },
        vcard: { label: 'Contato (vCard)', detail: 'Adicionar ao celular', action: 'Salvar' },
      },
    },
    footer: {
      role: 'DESENVOLVEDOR DE SOFTWARE | TOTVS PROTHEUS',
      location: 'SÃO PAULO · BRASIL',
      quickLinks: 'Links rápidos do rodapé',
      navLabel: 'Navegação do rodapé',
      socialLabel: 'Perfis profissionais',
      backToTop: 'Voltar ao topo',
      copyright: '© 2026 Eduardo Paranhos. Todos os direitos reservados.',
      note: 'Portfólio construído com Astro, sem trackers e sem backend.',
    },
    caseStudy: {
      eyebrow: 'ESTUDO DE CASO',
      back: 'Voltar aos projetos',
      role: 'Meu papel',
      period: 'Período',
      overview: 'Visão geral',
      problem: 'Problema',
      contribution: 'Minha contribuição',
      architecture: 'Arquitetura',
      decisions: 'Decisões técnicas',
      security: 'Segurança e privacidade',
      validation: 'Validação',
      results: 'Resultados',
      limits: 'Limites e transparência',
      links: 'Links',
      stack: 'Stack',
      captureLabel: 'Captura real',
      nextProject: 'Próximo projeto',
      allProjects: 'Ver todos os projetos',
    },
    caseStudies: {
      'nova-hub': {
        role: 'Arquitetura, backend e interface',
        period: '2025 — atual',
        summary:
          'Painel privado para operar infraestrutura Linux: telemetria, terminal SSH no navegador e orquestração de tarefas, distribuído em quatro módulos.',
        problem:
          'Operações em Linux exigiam alternar entre SSH, leitura de sensores e scripts isolados. Faltava uma superfície única, acessível de qualquer dispositivo da malha privada, para observar o host e agir sobre ele sem abrir portas públicas.',
        contribution: [
          'Arquitetura do backend Express e do canal PTY via WebSocket.',
          'Interface dos módulos LINK, NEXUS, ARCADIA e N.A.H.I.',
          'Empacotamento em systemd e acesso restrito pela malha Tailscale.',
        ],
        architectureNote:
          'Navegador → API Express → host Linux. O terminal usa node-pty sobre WebSocket; a exposição ocorre apenas dentro da malha privada.',
        decisions: [
          {
            title: 'WebSocket + PTY nativo',
            text: 'O terminal precisava se comportar como um shell real, com sinais e redimensionamento. node-pty e WebSocket resolvem isso sem um gateway adicional.',
          },
          {
            title: 'Sem porta pública',
            text: 'A superfície de ataque foi reduzida ao acesso pela malha Tailscale, sem exposição direta do host à internet.',
          },
          {
            title: 'Frontend sem framework',
            text: 'Vanilla JS e xterm.js mantêm o pacote leve e o comportamento previsível para uma ferramenta operacional.',
          },
        ],
        security:
          'Sessão autenticada, proteção CSRF, comandos restritos ao host e exposição apenas pela malha privada. As capturas usam dados de demonstração e host mascarado.',
        validation: [
          'Navegação, galeria e ampliação validadas no portfólio.',
          'Testes de acessibilidade e responsividade executados no site.',
          'Operação do painel em ambiente de homologação.',
        ],
        limits:
          'O painel é privado e não possui URL pública de demonstração. As imagens mostram dados de demonstração; não substituem uma auditoria de segurança independente.',
      },
      'vanta-reader': {
        role: 'Produto, arquitetura e desenvolvimento',
        period: '2026 — atual',
        summary:
          'Aplicativo Flutter para Android e desktop que reúne livros e quadrinhos em uma biblioteca local, com progresso de leitura, downloads e leitura sem distrações.',
        problem:
          'Leitores digitais costumam depender da nuvem para biblioteca, progresso e catálogo. Sem conexão, a experiência desaparece. O VANTA Reader parte do princípio oposto: o acervo e o progresso pertencem ao usuário.',
        contribution: [
          'Modelo local de biblioteca, progresso e downloads.',
          'Leitores de EPUB, TXT e CBZ com foco em leitura limpa.',
          'Suíte de testes automatizados para os fluxos principais.',
        ],
        architectureNote:
          'Biblioteca local ↔ leitores EPUB/TXT/CBZ ↔ catálogo público opcional. A rede é um canal de descoberta, não uma dependência de leitura.',
        decisions: [
          {
            title: 'Local-first',
            text: 'Biblioteca e progresso ficam no dispositivo. O aplicativo continua útil sem rede e sem conta.',
          },
          {
            title: 'SQLite',
            text: 'Um banco local simples cobre catálogo, progresso e metadados sem introduzir um backend.',
          },
          {
            title: 'Rede opcional',
            text: 'O catálogo público é consultado apenas quando o usuário escolhe descobrir novas obras.',
          },
        ],
        security:
          'Os dados de leitura permanecem no dispositivo. Não há conta obrigatória, telemetria ou sincronização automática de biblioteca.',
        validation: [
          '216 testes automatizados na suíte Flutter.',
          'Build para Android e desktop.',
          'Leitura offline e persistência de progresso validadas.',
        ],
        limits:
          'O aplicativo está em evolução. A captura mostra o catálogo público e uma obra de domínio público; não representa todos os formatos ou dispositivos suportados.',
      },
      'nova-crm': {
        role: 'Arquitetura, frontend e integração',
        period: '2025 — atual',
        summary:
          'CRM comercial single-tenant com pipeline, oportunidades, atividades e relatórios, desenhado para operar ao lado do Protheus.',
        problem:
          'Times comerciais precisavam acompanhar oportunidades e atividades sem criar uma planilha paralela ou sair do fluxo do ERP. O desafio era separar a experiência comercial da complexidade do Protheus sem perder rastreabilidade.',
        contribution: [
          'Modelo de dados e API PHP do protótipo.',
          'Pipeline Kanban, atividades e relatórios de conversão.',
          'Integração com SQL Server e desenho de idempotência com o ERP.',
        ],
        architectureNote:
          'Interface Astro → API PHP → SQLite/SQL Server → Protheus. O protótipo usa dados de homologação e mantém o ERP como sistema de registro.',
        decisions: [
          {
            title: 'Single-tenant',
            text: 'Cada cliente recebe um ambiente isolado, reduzindo risco de vazamento entre operações.',
          },
          {
            title: 'Idempotência',
            text: 'A integração com o ERP precisa tolerar reprocessamento sem duplicar pedidos ou clientes.',
          },
          {
            title: 'Dados mascarados',
            text: 'As capturas usam dados fictícios ou mascarados para demonstrar o fluxo sem expor informações pessoais.',
          },
        ],
        security:
          'Ambiente isolado por cliente, validação no servidor e capturas com dados pessoais mascarados. O protótipo não é uma oferta comercial nem uma integração de produção.',
        validation: [
          'Fluxos de pipeline, atividades e relatórios exercitados em homologação.',
          'Build e acessibilidade do portfólio validados.',
          'Integração com SQL Server em ambiente controlado.',
        ],
        limits:
          'Protótipo funcional em homologação. Não há SLA, cliente real ou URL de produção associada a esta demonstração.',
      },
      'web-platforms': {
        role: 'Design, frontend e publicação',
        period: '2025 — atual',
        summary:
          'Dois sites em produção: uma publicação editorial independente e o site institucional da ELP Tecnologia.',
        problem:
          'Publicações pequenas precisam de identidade própria, SEO técnico e operação editorial sem carregar um CMS pesado ou depender de um servidor de aplicação.',
        contribution: [
          'Arquitetura Astro e componentes reutilizáveis.',
          'SEO técnico, sitemap, canonical e metadados por página.',
          'Identidade visual, publicação e validação em produção.',
        ],
        architectureNote:
          'Conteúdo versionado → build estático → borda global → leitura pública. Sem banco de dados no caminho da requisição.',
        decisions: [
          {
            title: 'Astro SSG',
            text: 'Conteúdo e layout geram HTML estático, reduzindo superfície de runtime e custo de operação.',
          },
          {
            title: 'Borda global',
            text: 'A entrega em CDN aproxima o conteúdo do leitor e simplifica TLS e cache.',
          },
          {
            title: 'Conteúdo versionado',
            text: 'Textos e páginas vivem no repositório, com revisão e histórico em vez de um painel administrativo.',
          },
        ],
        security:
          'Sem backend de conteúdo. Headers de segurança e formulário isolado no site institucional; nenhum segredo no cliente.',
        validation: [
          'Build estático com sitemap e canonical por página.',
          'HTTP 200 nas rotas principais e assets.',
          'Validação de acessibilidade e responsividade no portfólio.',
        ],
        limits:
          'Cada site tem operação e conteúdo próprios. Esta página resume a frente de trabalho; detalhes editoriais variam entre OpenPantheon e ELP Tecnologia.',
      },
    },
    langSwitch: { ariaLabel: 'Escolher idioma', switchingTo: 'Mudando para' },
    command: {
      eyebrow: 'EDUARDO PARANHOS · NAVEGAÇÃO RÁPIDA',
      title: 'COMANDOS_',
      home: 'Início / Topo',
      menuLabel: 'Menu de navegação',
      closeLabel: 'Fechar',
      search: 'Digite um comando, tecnologia ou destino...',
      empty: 'Nenhum comando encontrado.',
    },
    notFound: {
      eyebrow: 'EDUARDO PARANHOS · PORTFÓLIO',
      title: 'CAMINHO_\nNÃO ENCONTRADO.',
      text: 'Esse endereço não leva a uma página do perfil de Eduardo Paranhos.',
      cta: 'Voltar ao início',
      pageTitle: '404 — Caminho não encontrado',
      description: 'O caminho solicitado não existe neste portfólio.',
    },
  },
  en: {
    heroTitle: ['Software that works', 'in the real world.'],
    navLabel: 'Main navigation',
    meta: {
      title: 'Eduardo Paranhos — Software Developer | TOTVS Protheus, ADVPL and SQL Server',
      description:
        'Software developer focused on business systems, integrations and automation. Specialized in TOTVS Protheus, ADVPL/TL++, REST/SOAP APIs and SQL Server. São Paulo, remote.',
    },
    nav: [
      { label: 'Projects', href: '#work' },
      { label: 'Experience', href: '#trajectory' },
      { label: 'Specialties', href: '#engineering' },
      { label: 'About', href: '#about' },
      { label: 'Contact', href: '#connect' },
    ],
    hero: {
      eyebrow: 'SOFTWARE DEVELOPER · TOTVS PROTHEUS',
      role: 'Software Developer',
      name: 'Eduardo Paranhos.',
      availability: 'Available for full-time or contract · Remote & São Paulo',
      actionsLabel: 'Primary actions',
      lede: 'I build business systems, integrations and automation — focused on TOTVS Protheus, ADVPL/TL++ and SQL Server.',
      ctaCv: 'Download resume (PDF)',
      ctaCvShort: 'Resume',
      ctaProjects: 'View projects',
      ctaContact: 'Get in touch',
      ctaLinkedin: 'LinkedIn',
      ctaWhatsapp: 'WhatsApp',
      projectsLink: 'Explore projects',
      scroll: 'Explore',
      captureAlt: 'Real capture of the NOVA HUB dashboard, LINK module, with telemetry and terminal',
      captureCaption: 'NOVA HUB · private operations dashboard — real capture, demo data.',
      stats: [
        { value: '5+', label: 'years in production' },
        { value: '4', label: 'NOVA HUB modules' },
        { value: '6', label: 'ERP modules supported' },
        { value: '216', label: 'VANTA Reader tests' },
      ],
    },
    engineering: {
      eyebrow: 'SPECIALTIES',
      title: 'Where engineering happens.',
      intro:
        'Six areas of practice, all connected to systems that must work in production.',
      stackHeading: 'CORE SPECIALTIES',
      topicsLabel: 'Topics & modules:',
      stack: [
        {
          number: '01',
          label: 'ADVPL / TL++',
          title: 'Business rules, customizations and batch processing',
          description:
            'Entry Points (PE), User Functions, MVC routines (FWFormModel / FWFormView), triggers and transactional validations.',
          context: 'ERP / business rules',
          highlights: ['Entry Points', 'Protheus MVC', 'Scheduled Routines', 'Jobs & Schedules'],
        },
        {
          number: '02',
          label: 'TOTVS PROTHEUS',
          title: 'Functional expertise across operational and financial modules',
          description:
            'Business rules and routines in Finance (SIGAFIN), Billing (SIGAFAT), Purchasing (SIGACOM), Inventory (SIGAEST), Accounting (SIGACTB) and APSDU.',
          context: 'ERP / business modules',
          highlights: ['Finance (SIGAFIN)', 'Billing (SIGAFAT)', 'Purchasing (SIGACOM)', 'Inventory (SIGAEST) · Accounting (SIGACTB) & APSDU'],
        },
        {
          number: '03',
          label: 'REST APIS & WEB SERVICES',
          title: 'Building, maintaining and improving integrations',
          description:
            'REST/JSON and SOAP/XML integrations between Protheus and external systems, with transactional resilience and failure handling.',
          context: 'integration / HTTP contracts',
          highlights: ['Building REST APIs', 'Maintenance & Improvements', 'SOAP Web Services', 'Webhooks & Payloads'],
        },
        {
          number: '04',
          label: 'SQL SERVER & T-SQL',
          title: 'Queries, procedures and relational diagnostics',
          description:
            'Complex queries, views, procedures and indexes on the Protheus data model, with execution plan analysis.',
          context: 'data / diagnostics & performance',
          highlights: ['T-SQL', 'Execution Plans', 'Strategic Indexes', 'DBAccess / Profiler'],
        },
        {
          number: '05',
          label: 'PO-UI / ANGULAR',
          title: 'Modern, intuitive corporate interfaces',
          description:
            'Applications with the TOTVS design system on Angular, REST-integrated with Protheus.',
          context: 'frontend / modernization',
          highlights: ['PO-UI Design System', 'Angular', 'TOTVS Components', 'REST Consumption'],
        },
        {
          number: '06',
          label: 'SUPPORT & AUTOMATION',
          title: 'Scheduled routines, versioning and code quality',
          description:
            'AppServer Jobs and Schedules, Git versioning, controlled RPO builds and technical documentation.',
          context: 'engineering / operations',
          highlights: ['Jobs & Schedules', 'Git / RPO', 'Safe Refactoring', 'Technical Docs'],
        },
      ],
      results: {
        eyebrow: 'IMPACT',
        title: 'Results in production.',
        note: 'Corporate work protected by NDA. The patterns below describe real deliveries; client names and specific volumes are not published.',
        resultLabel: 'Result',
        items: [
          {
            metric: 'REST integration',
            title: 'ERP connected to an external platform',
            description:
              'External system data consumption via REST API, staging-table persistence, transactional validation and generation of Customer (SA1), Sales Order (SC5/SC6) and Billing (SF2/SD2) in Protheus.',
            result: 'Customer, order and billing generated in the ERP from an external source.',
          },
          {
            metric: 'Native ADVPL (.prw)',
            title: 'Custom analytical reports',
            description:
              'Pure ADVPL reports (.prw): financial consolidation of receivables/payables, movement statements and managerial analysis with dynamic filters and direct ERP database queries.',
            result: 'Financial and managerial reading with custom filters, without manual extraction.',
          },
          {
            metric: 'Marketplaces',
            title: 'Operations integrated with sales hubs',
            description:
              'Integrations with Anymarket, Shopee, Magalu and Casas Bahia: order intake, payment reconciliation and invoicing in Protheus from connected platforms.',
            result: 'Order received, payment reconciled and fiscal document issued in the ERP flow.',
          },
          {
            metric: 'SQL Server',
            title: 'Critical queries on high-volume tables',
            description:
              'Query refactoring and index creation on high-volume tables (SIGAFIN/SIGAFAT/SIGACOM), applying execution plan analysis to closing and reconciliation routines.',
            result: 'Closing and reconciliation routines with reviewed execution plans and treated bottlenecks.',
          },
        ],
        ctaQuestion: 'Want to assess whether my profile fits your team?',
        ctaLink: 'Download full resume (PDF)',
      },
    },
    trajectory: {
      eyebrow: 'CAREER PATH',
      title: 'Production experience.',
      intro: 'From support to integration and business-rule development in the Protheus ecosystem.',
      items: [
        {
          period: 'JUN 2024 — PRESENT',
          role: 'Developer Analyst',
          company: 'COMM',
          context: 'Business systems · integrations · support',
          current: true,
          highlights: [
            'ADVPL/TL++ with ExecAuto and Entry Points.',
            'REST/SOAP integrations with marketplaces and gateways.',
            'Jobs, Schedules and SQL Server diagnostics.',
          ],
        },
        {
          period: 'NOV 2023 — JUN 2024',
          role: 'IT Intern',
          company: 'COMM',
          context: 'Incident support · integration monitoring',
          current: false,
          promotion: 'Promoted to Developer Analyst within 7 months.',
          highlights: [
            'Incident support and integration monitoring.',
            'Direct contact with production routines and diagnostics.',
          ],
        },
        {
          period: 'APR 2021 — NOV 2023',
          role: 'ADVPL / Protheus Developer',
          company: 'Freelancer',
          context: 'Reports · customizations · data handling',
          current: false,
          highlights: [
            'ADVPL/TReport and SQL Server reports (SIGAFIN).',
            'Routines, Entry Points and data handling in Protheus.',
          ],
        },
      ],
    },
    work: {
      eyebrow: 'SELECTED WORK',
      headingA: 'Selected',
      headingB: 'projects.',
      intro:
        'Products, sites and labs that show real architecture and delivery decisions. Screenshots show the real interfaces; sensitive data has been masked.',
      toolsLabel: 'Technologies',
      archLabel: 'Technical architecture',
      prevLabel: 'Previous project',
      nextLabel: 'Next project',
      linkLabel: 'View on GitHub',
      allRepos: 'Explore all repositories on GitHub',
      captureAlt: 'real interface screenshot',
      captureLabel: 'Real capture',
      diagramLabel: 'Diagram',
      zoomLabel: 'Enlarge screenshot',
      closeLabel: 'Close',
      openSite: 'Open site',
      galleryLabel: 'Featured sites',
      carouselLabel: 'Project carousel',
      slideLabel: 'Project',
      selectorLabel: 'Select a project',
      caseLabel: 'Case study',
      caseCta: 'Read case study',
      hint: 'Use the arrows, the index beside the project or swipe to navigate.',
      status: {
        live: 'In production',
        demo: 'Working prototype',
        development: 'Evolving',
        lab: 'Lab',
      },
      links: {
        github: 'View on GitHub',
        site: 'Open site',
        product: 'Explore the project',
      },
      creditsSummary: 'About the screenshots and transparency',
      credits:
        'NOVA HUB, VANTA Reader, OpenPantheon, ELP Tecnologia and NOVA CRM use real interface screenshots. Sensitive data has been masked. The NOVA HUB captures show the modules with demo data. protheus-research and protheus-rest-lab are servers and libraries without a graphical interface; the PO-UI template depends on a non-public TOTVS package and its screenshot is recorded as pending.',
      projects: {
        'nova-hub': {
          category: 'Operations & infrastructure',
          diagramCaption: 'Flow: browser ↔ Express API ↔ Linux host; LINK, NEXUS, ARCADIA and N.A.H.I modules over a private Tailscale mesh.',
          title: 'Web operations dashboard: telemetry, remote terminal and orchestration',
          description:
            'Private web panel to operate infrastructure: telemetry, in-browser SSH terminal and task orchestration. Four modules — LINK, NEXUS, ARCADIA and N.A.H.I, the new architecture state layer for NOVA — built with Node.js + Express over a Tailscale mesh, no public port.',
          note: 'Real module captures; demo data and host masked.',
          metrics: [
            { value: '4 modules', label: 'LINK · NEXUS · ARCADIA · N.A.H.I' },
            { value: 'Private', label: 'Tailscale mesh, no public port' },
          ],
        },
        'vanta-reader': {
          category: 'Digital reading · Flutter',
          diagramCaption: 'Flow: local library ↔ EPUB/TXT/CBZ readers ↔ optional public catalog.',
          title: 'Local-first library with offline reading and online catalog',
          description:
            'Flutter app for Android and desktop that brings books and comics into a local library, with reading progress, downloads and distraction-free reading. The network is only an optional discovery channel.',
          note: 'Real desktop interface capture; public catalog loaded and a public-domain work in the local library.',
          metrics: [
            { value: 'Offline-first', label: 'local library and progress' },
            { value: '216 tests', label: 'validated Flutter suite' },
          ],
        },
        'web-platforms': {
          name: 'Web Development',
          category: 'Websites & platforms',
          diagramCaption: 'Delivery: editorial content → static build → global edge → public reading.',
          title: 'Websites and platforms in production',
          description:
            'Digital projects I designed, implemented and published: an independent editorial publication and the ELP Tecnologia corporate website.',
          note: 'Real homepage captures; no AI-generated imagery.',
          sites: [
            {
              name: 'OpenPantheon',
              description:
                'Independent technology publication with articles, search, RSS and its own editorial operation. Static Astro site on the edge, Go collector and original visual identity.',
              href: 'https://openpantheon.com.br/',
            },
            {
              name: 'ELP Tecnologia',
              description:
                'Corporate website for the consultancy: positioning, solutions, cases, technical content and contact. Astro, technical SEO and original visual identity.',
              href: 'https://elptecnologia.com.br/',
            },
          ],
          metrics: [
            { value: '2 sites', label: 'in production' },
            { value: 'Real', label: 'interface captures' },
          ],
        },
        'nova-crm': {
          category: 'CRM · ERP',
          diagramCaption: 'Flow: Astro interface → PHP API → SQLite/SQL Server → Protheus.',
          title: 'Single-tenant commercial CRM integrated with Protheus',
          description:
            'Working CRM prototype with pipeline overview, opportunity management, activities and reports. The architecture targets an isolated environment per client and idempotent ERP integration.',
          note: 'Real capture of the staging prototype; client name and personal data masked.',
          metrics: [
            { value: 'Single-tenant', label: 'per-client isolation' },
            { value: 'Kanban pipeline', label: 'opportunities and stages' },
          ],
        },
        'protheus-research': {
          category: 'MCP server / AI',
          diagramCaption: 'Flow: MCP client → TypeScript server → indexed Protheus ecosystem base.',
          title: 'Structured technical research in the Protheus ecosystem',
          description:
            'MCP server in TypeScript indexing Protheus syntax, routines, tables and rules for structured AI-agent queries.',
          note: 'MCP server over stdio — project without a graphical interface.',
          metrics: [
            { value: 'MCP', label: 'TypeScript server' },
            { value: 'Local', label: 'Protheus ecosystem index' },
          ],
        },
        'protheus-rest-lab': {
          category: 'Architecture / backend',
          diagramCaption: 'Flow: HTTP client → WSRESTFUL (ADVPL) → ERP data with correct envelope and status codes.',
          title: 'Pattern laboratory for REST APIs in Protheus',
          description:
            'Reference implementation for Protheus REST endpoints: pagination, HTTP status, JSON and exception handling.',
          note: 'ADVPL/REST pattern lab — project without a graphical interface.',
          metrics: [
            { value: 'REST', label: 'pagination and HTTP status' },
            { value: 'ADVPL', label: 'WSRESTFUL / WSMETHOD' },
          ],
        },
        'protheus-po-ui-template': {
          category: 'Portal / PO-UI',
          diagramCaption: 'Flow: Angular + PO-UI portal → REST → Protheus query and operation routines.',
          title: 'Corporate portal template with Angular and PO-UI',
          description:
            'Corporate portal base with PO-UI on Angular, ready for REST integration with Protheus.',
          note: 'Architectural template; the executable build depends on a non-public TOTVS package. Interface capture pending.',
          metrics: [
            { value: 'PO-UI', label: 'TOTVS design system' },
            { value: 'Angular', label: 'REST-ready portal' },
          ],
        },
      },
    },
    techstack: {
      eyebrow: 'STACK',
      headingA: 'Tools',
      headingB: 'by domain.',
      subtitle: 'Grouped by where they are actually used, not as a single list.',
      levels: { advanced: 'Advanced', intermediate: 'Intermediate', basic: 'Basic' },
      groups: {
        core: 'Professional practice',
        build: 'Engineering & interfaces',
        projects: 'Projects & research',
      },
      note: 'Levels indicate depth of professional use, not certification. Each technology is associated with the projects where it was applied.',
      usesLabel: 'Where I apply it',
      uses: {
        advpl: ['Financial reports (.prw) in SIGAFIN', 'Routines with ExecAuto and Entry Points', 'REST patterns in protheus-rest-lab'],
        protheus: ['Modules FIN · FAT · COM · EST · CTB · APSDU', 'Billing SF2/SD2 · Orders SC5/SC6 · Customers SA1'],
        sqlserver: ['Queries and indexes on high-volume tables', 'Closing and reconciliation diagnostics'],
        github: ['Repository and release organization', 'CI Quality on public projects'],
        git: ['Sustainment and feature branches', 'Controlled RPO package builds'],
        jobs: ['Nightly batches and closings', 'Scheduled integrations and syncs'],
        rest: ['Marketplace hub integrations', 'protheus-rest-lab · standardized endpoints'],
        soap: ['Invoice and partner web services', 'SOAP/XML request analysis'],
        poui: ['protheus-po-ui-template · Angular portal', 'Query and operation screens'],
        angular: ['REST-ready portal with PO-UI', 'Protheus API consumption'],
        javascript: ['nova-hub · Vanilla JS + xterm.js frontend', 'Day-to-day script automation'],
        linux: ['nova-hub · private Tailscale mesh', 'Builds and staging servers'],
        typescript: ['protheus-research · MCP server', 'Typing in internal tools'],
        nodejs: ['nova-hub · Express API', 'protheus-research · MCP runtime'],
        flutter: ['Cross-platform prototypes (NOVA Hub V4)'],
        docker: ['Local development environments'],
        python: ['Automation scripts and data analysis'],
        cpp: ['Runtime and low-level studies (XNOVA)'],
      },
    },
    about: {
      eyebrow: 'ABOUT',
      title: 'Beyond code.',
      paragraphs: [
        'I am a software developer working with business systems, integrations and process automation. My experience is concentrated in the TOTVS Protheus ecosystem, connecting business rules, software engineering and real operations.',
        'Outside corporate work, I build independent projects around infrastructure, local-first software and AI research tools. The goal is the same: turn concrete problems into systems someone can operate and maintain.',
      ],
      principlesLabel: 'Engineering principles',
      principles: [
        'Evidence before opinion.',
        'Operational simplicity over novelty.',
        'Documentation and tests are part of delivery.',
      ],
      meta: ['São Paulo, Brazil', 'Remote & hybrid (GMT-3)', 'Business systems · software engineering'],
      linksLabel: 'Profiles',
    },
    lab: {
      eyebrow: 'VANTA LABZ · LAB',
      title: 'Engineering lab.',
      intro:
        'Independent projects exploring infrastructure, local-first software and data autonomy. No SLA or commercial availability promised.',
      action: 'View ecosystem on GitHub',
      conceptNote: 'VANTA Feed and VANTA Scan & Doc Toolkit remain ideas, with no published code.',
      items: {
        'vanta-reader': {
          badge: 'EVOLVING',
          name: 'VANTA Reader',
          description:
            'Offline-first content reader and organizer: local catalog, user-controlled storage and distraction-free reading.',
        },
        'xnova-runtime': {
          badge: 'IN DEVELOPMENT',
          name: 'XNOVA Runtime',
          description:
            'Experimental C/C++ and UWP runtime for Xbox Series in Dev Mode, researching Win32 binary execution on console.',
        },
        'vanta-feed': {
          badge: 'CONCEPT',
          name: 'VANTA Feed',
          description:
            'Concept for a feed and technical-source organizer prioritizing privacy and clean reading.',
        },
        'vanta-scan': {
          badge: 'CONCEPT',
          name: 'VANTA Scan & Doc Toolkit',
          description:
            'Concept for local utilities for document scanning, processing and structured extraction.',
        },
      },
    },
    business: {
      eyebrow: 'WORK TOGETHER',
      title: 'How we can work together.',
      recruiterLabel: 'For recruiters',
      companyLabel: 'For companies',
      cvCta: 'Download resume',
      cards: {
        role: {
          title: 'Software Developer | TOTVS Protheus',
          description:
            'Team allocation: ADVPL/TL++, Protheus MVC, REST/SOAP integrations and support across Finance, Purchasing, Accounting, Billing, Inventory and APSDU.',
          note: 'CLT or PJ · Remote & São Paulo',
          cta: 'Get in touch',
        },
        elp: {
          title: 'ELP Tecnologia',
          description:
            'PJ projects under scope: ERP integrations, ADVPL reports (.prw) and SQL Server diagnostics.',
          note: 'Projects & B2B consulting',
          cta: 'Visit ELP',
          ctaEmail: 'B2B e-mail',
        },
      },
    },
    connect: {
      eyebrow: 'CONTACT',
      title: "Let's talk.",
      lead: 'Professional opportunities, projects and technical conversations are welcome. I reply by e-mail or WhatsApp.',
      availability: 'Available for full-time or contract · Remote & São Paulo',
      note: 'Corporate demands can also go through ELP Tecnologia.',
      secondaryLabel: 'Other channels',
      introBefore: 'Hiring (CLT/PJ) and corporate demands via',
      introAfter: '.',
      copy: 'Copy',
      channels: {
        whatsapp: { label: 'WhatsApp', detail: '+55 11 94466-5292', action: 'Chat' },
        email: { label: 'E-mail', detail: 'contatoeduardoparanhos@gmail.com', action: 'Send' },
        cv: { label: 'Resume (PDF)', detail: 'English PDF', action: 'Download' },
        linkedin: { label: 'LinkedIn', detail: 'Career path and recommendations', action: 'Open' },
        github: { label: 'GitHub', detail: 'Public code and projects', action: 'Open' },
        vcard: { label: 'Contact (vCard)', detail: 'Add to your phone', action: 'Save' },
      },
    },
    footer: {
      role: 'SOFTWARE DEVELOPER | TOTVS PROTHEUS',
      location: 'SÃO PAULO · BRAZIL',
      quickLinks: 'Footer quick links',
      navLabel: 'Footer navigation',
      socialLabel: 'Professional profiles',
      backToTop: 'Back to top',
      copyright: '© 2026 Eduardo Paranhos. All rights reserved.',
      note: 'Portfolio built with Astro, no trackers and no backend.',
    },
    caseStudy: {
      eyebrow: 'CASE STUDY',
      back: 'Back to projects',
      role: 'My role',
      period: 'Period',
      overview: 'Overview',
      problem: 'Problem',
      contribution: 'My contribution',
      architecture: 'Architecture',
      decisions: 'Technical decisions',
      security: 'Security and privacy',
      validation: 'Validation',
      results: 'Results',
      limits: 'Limits and transparency',
      links: 'Links',
      stack: 'Stack',
      captureLabel: 'Real capture',
      nextProject: 'Next project',
      allProjects: 'View all projects',
    },
    caseStudies: {
      'nova-hub': {
        role: 'Architecture, backend and interface',
        period: '2025 — present',
        summary:
          'Private panel to operate Linux infrastructure: telemetry, in-browser SSH terminal and task orchestration, split into four modules.',
        problem:
          'Linux operations required switching between SSH, sensor reading and isolated scripts. There was no single surface, reachable from any device on the private mesh, to observe the host and act on it without opening public ports.',
        contribution: [
          'Express backend architecture and the PTY channel over WebSocket.',
          'Interface for the LINK, NEXUS, ARCADIA and N.A.H.I modules.',
          'systemd packaging and access restricted to the Tailscale mesh.',
        ],
        architectureNote:
          'Browser → Express API → Linux host. The terminal uses node-pty over WebSocket; exposure is limited to the private mesh.',
        decisions: [
          {
            title: 'WebSocket + native PTY',
            text: 'The terminal had to behave like a real shell, with signals and resizing. node-pty and WebSocket deliver that without an extra gateway.',
          },
          {
            title: 'No public port',
            text: 'The attack surface was reduced to access through the Tailscale mesh, with no direct host exposure to the internet.',
          },
          {
            title: 'No frontend framework',
            text: 'Vanilla JS and xterm.js keep the bundle light and the behavior predictable for an operational tool.',
          },
        ],
        security:
          'Authenticated session, CSRF protection, commands restricted to the host and exposure only through the private mesh. Captures use demo data and a masked host.',
        validation: [
          'Navigation, gallery and zoom validated on the portfolio.',
          'Accessibility and responsiveness tests executed on the site.',
          'Panel operated in a staging environment.',
        ],
        limits:
          'The panel is private and has no public demo URL. Images show demo data and do not replace an independent security audit.',
      },
      'vanta-reader': {
        role: 'Product, architecture and development',
        period: '2026 — present',
        summary:
          'Flutter app for Android and desktop that brings books and comics into a local library, with reading progress, downloads and distraction-free reading.',
        problem:
          'Digital readers often depend on the cloud for library, progress and catalog. Without a connection, the experience disappears. VANTA Reader starts from the opposite principle: the collection and progress belong to the user.',
        contribution: [
          'Local library, progress and download model.',
          'EPUB, TXT and CBZ readers focused on clean reading.',
          'Automated test suite for the main flows.',
        ],
        architectureNote:
          'Local library ↔ EPUB/TXT/CBZ readers ↔ optional public catalog. The network is a discovery channel, not a reading dependency.',
        decisions: [
          {
            title: 'Local-first',
            text: 'Library and progress stay on the device. The app remains useful without network or account.',
          },
          {
            title: 'SQLite',
            text: 'A simple local database covers catalog, progress and metadata without introducing a backend.',
          },
          {
            title: 'Optional network',
            text: 'The public catalog is queried only when the user chooses to discover new works.',
          },
        ],
        security:
          'Reading data remains on the device. There is no mandatory account, telemetry or automatic library sync.',
        validation: [
          '216 automated tests in the Flutter suite.',
          'Android and desktop builds.',
          'Offline reading and progress persistence validated.',
        ],
        limits:
          'The app is evolving. The capture shows the public catalog and a public-domain work; it does not represent every supported format or device.',
      },
      'nova-crm': {
        role: 'Architecture, frontend and integration',
        period: '2025 — present',
        summary:
          'Single-tenant CRM with pipeline, opportunities, activities and reports, designed to operate alongside Protheus.',
        problem:
          'Sales teams needed to track opportunities and activities without creating a parallel spreadsheet or leaving the ERP flow. The challenge was separating the commercial experience from Protheus complexity without losing traceability.',
        contribution: [
          'Prototype data model and PHP API.',
          'Kanban pipeline, activities and conversion reports.',
          'SQL Server integration and idempotency design with the ERP.',
        ],
        architectureNote:
          'Astro interface → PHP API → SQLite/SQL Server → Protheus. The prototype uses staging data and keeps the ERP as the system of record.',
        decisions: [
          {
            title: 'Single-tenant',
            text: 'Each client receives an isolated environment, reducing the risk of leakage between operations.',
          },
          {
            title: 'Idempotency',
            text: 'ERP integration must tolerate reprocessing without duplicating orders or customers.',
          },
          {
            title: 'Masked data',
            text: 'Captures use fictional or masked data to demonstrate the flow without exposing personal information.',
          },
        ],
        security:
          'Environment isolated per client, server-side validation and captures with masked personal data. The prototype is not a commercial offer or a production integration.',
        validation: [
          'Pipeline, activity and report flows exercised in staging.',
          'Portfolio build and accessibility validated.',
          'SQL Server integration in a controlled environment.',
        ],
        limits:
          'Functional prototype in staging. There is no SLA, real client or production URL associated with this demo.',
      },
      'web-platforms': {
        role: 'Design, frontend and publishing',
        period: '2025 — present',
        summary:
          'Two sites in production: an independent editorial publication and the ELP Tecnologia institutional site.',
        problem:
          'Small publications need their own identity, technical SEO and editorial operation without a heavy CMS or an application server.',
        contribution: [
          'Astro architecture and reusable components.',
          'Technical SEO, sitemap, canonical and per-page metadata.',
          'Visual identity, publishing and production validation.',
        ],
        architectureNote:
          'Versioned content → static build → global edge → public reading. No database in the request path.',
        decisions: [
          {
            title: 'Astro SSG',
            text: 'Content and layout generate static HTML, reducing runtime surface and operational cost.',
          },
          {
            title: 'Global edge',
            text: 'CDN delivery brings content closer to readers and simplifies TLS and caching.',
          },
          {
            title: 'Versioned content',
            text: 'Texts and pages live in the repository, with review and history instead of an admin panel.',
          },
        ],
        security:
          'No content backend. Security headers and an isolated form on the institutional site; no secrets in the client.',
        validation: [
          'Static build with sitemap and per-page canonical.',
          'HTTP 200 on main routes and assets.',
          'Accessibility and responsiveness validation on the portfolio.',
        ],
        limits:
          'Each site has its own operation and content. This page summarizes the workstream; editorial details vary between OpenPantheon and ELP Tecnologia.',
      },
    },
    langSwitch: { ariaLabel: 'Choose language', switchingTo: 'Switching to' },
    command: {
      eyebrow: 'EDUARDO PARANHOS · QUICK NAVIGATION',
      title: 'COMMANDS_',
      home: 'Home',
      menuLabel: 'Navigation menu',
      closeLabel: 'Close',
      search: 'Type a command, technology or destination...',
      empty: 'No command found.',
    },
    notFound: {
      eyebrow: 'EDUARDO PARANHOS · PORTFOLIO',
      title: 'PATH_\nNOT FOUND.',
      text: 'This address does not lead to a page of Eduardo Paranhos\u2019 profile.',
      cta: 'Back to home',
      pageTitle: '404 — Path not found',
      description: 'The requested path does not exist in this portfolio.',
    },
  },
  es: {
    heroTitle: ['Software que funciona', 'en el mundo real.'],
    navLabel: 'Navegación principal',
    meta: {
      title: 'Eduardo Paranhos — Desarrollador de Software | TOTVS Protheus, ADVPL y SQL Server',
      description:
        'Desarrollador de software enfocado en sistemas corporativos, integraciones y automatización. Especialización en TOTVS Protheus, ADVPL/TL++, APIs REST/SOAP y SQL Server. São Paulo, remoto.',
    },
    nav: [
      { label: 'Proyectos', href: '#work' },
      { label: 'Experiencia', href: '#trajectory' },
      { label: 'Especialidades', href: '#engineering' },
      { label: 'Sobre mí', href: '#about' },
      { label: 'Contacto', href: '#connect' },
    ],
    hero: {
      eyebrow: 'DESARROLLADOR DE SOFTWARE · TOTVS PROTHEUS',
      role: 'Desarrollador de Software',
      name: 'Eduardo Paranhos.',
      availability: 'Disponible para CLT/PJ · Remoto y São Paulo',
      actionsLabel: 'Acciones principales',
      lede: 'Desarrollo sistemas corporativos, integraciones y automatizaciones — con foco en TOTVS Protheus, ADVPL/TL++ y SQL Server.',
      ctaCv: 'Descargar CV (PDF)',
      ctaCvShort: 'CV',
      ctaProjects: 'Ver proyectos',
      ctaContact: 'Hablemos',
      ctaLinkedin: 'LinkedIn',
      ctaWhatsapp: 'WhatsApp',
      projectsLink: 'Explorar proyectos',
      scroll: 'Explorar',
      captureAlt: 'Captura real del panel NOVA HUB, módulo LINK, con telemetría y terminal',
      captureCaption: 'NOVA HUB · panel privado de operaciones — captura real, datos de demostración.',
      stats: [
        { value: '5+', label: 'años en producción' },
        { value: '4', label: 'módulos en NOVA HUB' },
        { value: '6', label: 'módulos ERP atendidos' },
        { value: '216', label: 'pruebas en VANTA Reader' },
      ],
    },
    engineering: {
      eyebrow: 'ESPECIALIDADES',
      title: 'Dónde ocurre la ingeniería.',
      intro:
        'Seis frentes de actuación, todas ligadas a sistemas que deben funcionar en producción.',
      stackHeading: 'ESPECIALIDADES PRINCIPALES',
      topicsLabel: 'Temas y módulos:',
      stack: [
        {
          number: '01',
          label: 'ADVPL / TL++',
          title: 'Reglas de negocio, personalizaciones y procesamiento por lotes',
          description:
            'Puntos de Entrada (PE), User Functions, rutinas MVC (FWFormModel / FWFormView), triggers y validaciones transaccionales.',
          context: 'ERP / reglas de negocio',
          highlights: ['Puntos de Entrada', 'MVC Protheus', 'Rutinas Automáticas', 'Jobs & Schedules'],
        },
        {
          number: '02',
          label: 'TOTVS PROTHEUS',
          title: 'Dominio funcional en módulos operativos y financieros',
          description:
            'Reglas de negocio y rutinas en Financiero (SIGAFIN), Facturación (SIGAFAT), Compras (SIGACOM), Inventario (SIGAEST), Contabilidad (SIGACTB) y APSDU.',
          context: 'ERP / módulos corporativos',
          highlights: ['Financiero (SIGAFIN)', 'Facturación (SIGAFAT)', 'Compras (SIGACOM)', 'Inventario (SIGAEST) · Contabilidad (SIGACTB) & APSDU'],
        },
        {
          number: '03',
          label: 'APIS REST & WEB SERVICES',
          title: 'Creación, mantenimiento y mejora de integraciones',
          description:
            'Integraciones REST/JSON y SOAP/XML entre Protheus y sistemas externos, con resiliencia transaccional y manejo de fallos.',
          context: 'integración / contratos HTTP',
          highlights: ['Creación de APIs REST', 'Mantenimiento y Mejoras', 'Web Services SOAP', 'Webhooks y Payloads'],
        },
        {
          number: '04',
          label: 'SQL SERVER & T-SQL',
          title: 'Consultas, procedimientos y diagnósticos relacionales',
          description:
            'Consultas complejas, vistas, procedimientos e índices sobre el modelo de datos de Protheus, con análisis de planes de ejecución.',
          context: 'datos / diagnóstico y rendimiento',
          highlights: ['T-SQL', 'Planes de Ejecución', 'Índices Estratégicos', 'DBAccess / Profiler'],
        },
        {
          number: '05',
          label: 'PO-UI / ANGULAR',
          title: 'Interfaces corporativas modernas e intuitivas',
          description:
            'Aplicaciones con el design system TOTVS sobre Angular, integradas vía REST con Protheus.',
          context: 'frontend / modernización',
          highlights: ['Design System PO-UI', 'Angular', 'Componentes TOTVS', 'Consumo de REST'],
        },
        {
          number: '06',
          label: 'SOPORTE Y AUTOMATIZACIÓN',
          title: 'Rutinas programadas, versionado y calidad de código',
          description:
            'Jobs y Schedules en AppServer, versionado Git, build controlado de RPO y documentación técnica.',
          context: 'ingeniería / operación',
          highlights: ['Jobs & Schedules', 'Git / RPO', 'Refactorización Segura', 'Documentación Técnica'],
        },
      ],
      results: {
        eyebrow: 'IMPACTO',
        title: 'Resultados en producción.',
        note: 'Trabajo corporativo protegido por NDA. Los patrones siguientes describen entregas reales; nombres de clientes y volúmenes específicos no se publican.',
        resultLabel: 'Resultado',
        items: [
          {
            metric: 'Integración REST',
            title: 'ERP conectado a plataforma externa',
            description:
              'Consumo de datos de sistema externo vía API REST, persistencia en tabla temporal, validación transaccional y generación de Cliente (SA1), Pedido de Venta (SC5/SC6) y Facturación (SF2/SD2) en Protheus.',
            result: 'Cliente, pedido y facturación generados en el ERP desde un origen externo.',
          },
          {
            metric: 'ADVPL nativo (.prw)',
            title: 'Informes analíticos personalizados',
            description:
              'Informes en ADVPL puro (.prw): consolidación financiera de títulos, extractos de movimientos y análisis gerencial con filtros dinámicos y consultas directas a la base del ERP.',
            result: 'Lectura financiera y gerencial con filtros propios, sin extracción manual.',
          },
          {
            metric: 'Marketplaces',
            title: 'Operación integrada con hubs de venta',
            description:
              'Integraciones con Anymarket, Shopee, Magalu y Casas Bahia: recepción de pedidos, conciliación de pagos y emisión en Protheus desde las plataformas conectadas.',
            result: 'Pedido recibido, pago conciliado y documento fiscal emitido en el flujo del ERP.',
          },
          {
            metric: 'SQL Server',
            title: 'Consultas críticas en tablas voluminosas',
            description:
              'Refactorización de consultas y creación de índices sobre tablas de alto volumen (SIGAFIN/SIGAFAT/SIGACOM), con análisis de planes de ejecución aplicado a rutinas de cierre y conciliación.',
            result: 'Rutinas de cierre y conciliación con plan de ejecución revisado y cuellos de botella tratados.',
          },
        ],
        ctaQuestion: '¿Quieres evaluar si mi perfil se ajusta a tu equipo?',
        ctaLink: 'Descargar CV completo (PDF)',
      },
    },
    trajectory: {
      eyebrow: 'TRAYECTORIA',
      title: 'Experiencia en producción.',
      intro: 'Del soporte al desarrollo de integraciones y reglas de negocio en el ecosistema Protheus.',
      items: [
        {
          period: 'JUN 2024 — ACTUAL',
          role: 'Analista Desarrollador',
          company: 'COMM',
          context: 'Sistemas corporativos · integraciones · soporte',
          current: true,
          highlights: [
            'ADVPL/TL++ con ExecAuto y Puntos de Entrada.',
            'Integraciones REST/SOAP con marketplaces y gateways.',
            'Jobs, Schedules y diagnóstico SQL Server.',
          ],
        },
        {
          period: 'NOV 2023 — JUN 2024',
          role: 'Pasante de TI',
          company: 'COMM',
          context: 'Soporte de incidentes · monitoreo de integraciones',
          current: false,
          promotion: 'Promovido a Analista Desarrollador en 7 meses.',
          highlights: [
            'Soporte de incidentes y monitoreo de integraciones.',
            'Contacto directo con rutinas de producción y diagnóstico.',
          ],
        },
        {
          period: 'ABR 2021 — NOV 2023',
          role: 'Desarrollador ADVPL / Protheus',
          company: 'Freelancer',
          context: 'Informes · personalizaciones · tratamiento de datos',
          current: false,
          highlights: [
            'Informes ADVPL/TReport y SQL Server (SIGAFIN).',
            'Rutinas, Puntos de Entrada y tratamiento de datos en Protheus.',
          ],
        },
      ],
    },
    work: {
      eyebrow: 'TRABAJO SELECCIONADO',
      headingA: 'Proyectos',
      headingB: 'seleccionados.',
      intro:
        'Productos, sitios y laboratorios que muestran decisiones reales de arquitectura y entrega. Las capturas son de interfaces reales; los datos sensibles fueron enmascarados.',
      toolsLabel: 'Tecnologías',
      archLabel: 'Arquitectura técnica',
      prevLabel: 'Proyecto anterior',
      nextLabel: 'Proyecto siguiente',
      linkLabel: 'Ver en GitHub',
      allRepos: 'Explorar todos los repositorios en GitHub',
      captureAlt: 'captura real de la interfaz',
      captureLabel: 'Captura real',
      diagramLabel: 'Diagrama',
      zoomLabel: 'Ampliar captura',
      closeLabel: 'Cerrar',
      openSite: 'Abrir sitio',
      galleryLabel: 'Sitios destacados',
      carouselLabel: 'Carrusel de proyectos',
      slideLabel: 'Proyecto',
      selectorLabel: 'Seleccionar proyecto',
      caseLabel: 'Estudio de caso',
      caseCta: 'Leer estudio de caso',
      hint: 'Usa las flechas, el índice junto al proyecto o desliza para navegar.',
      status: {
        live: 'En producción',
        demo: 'Prototipo funcional',
        development: 'En evolución',
        lab: 'Laboratorio',
      },
      links: {
        github: 'Ver en GitHub',
        site: 'Abrir sitio',
        product: 'Conocer el proyecto',
      },
      creditsSummary: 'Sobre las capturas y la transparencia',
      credits:
        'NOVA HUB, VANTA Reader, OpenPantheon, ELP Tecnologia y NOVA CRM usan capturas reales de las interfaces. Los datos sensibles fueron enmascarados. Las capturas de NOVA HUB muestran los módulos con datos de demostración. protheus-research y protheus-rest-lab son servidores y bibliotecas sin interfaz gráfica; la plantilla PO-UI depende de un paquete TOTVS no público y su captura queda registrada como pendiente.',
      projects: {
        'nova-hub': {
          category: 'Operaciones e infraestructura',
          diagramCaption: 'Flujo: navegador ↔ API Express ↔ host Linux; módulos LINK, NEXUS, ARCADIA y N.A.H.I sobre malla privada Tailscale.',
          title: 'Panel web de operaciones: telemetría, terminal remoto y orquestación',
          description:
            'Panel web privado para operar infraestructura: telemetría, terminal SSH en el navegador y orquestación de tareas. Cuatro módulos — LINK, NEXUS, ARCADIA y N.A.H.I, la nueva capa de estado de la arquitectura NOVA — con Node.js + Express, en malla Tailscale sin puerto público.',
          note: 'Capturas reales de los módulos; datos de demostración y host enmascarado.',
          metrics: [
            { value: '4 módulos', label: 'LINK · NEXUS · ARCADIA · N.A.H.I' },
            { value: 'Privado', label: 'malla Tailscale, sin puerto público' },
          ],
        },
        'vanta-reader': {
          category: 'Lectura digital · Flutter',
          diagramCaption: 'Flujo: biblioteca local ↔ lectores EPUB/TXT/CBZ ↔ catálogo público opcional.',
          title: 'Biblioteca local-first con lectura offline y catálogo online',
          description:
            'Aplicación Flutter para Android y escritorio que reúne libros y cómics en una biblioteca local, con progreso de lectura, descargas y lectura sin distracciones. La red es solo un canal opcional de descubrimiento.',
          note: 'Captura real de la interfaz de escritorio; catálogo público cargado y una obra de dominio público en la biblioteca local.',
          metrics: [
            { value: 'Offline-first', label: 'biblioteca y progreso locales' },
            { value: '216 pruebas', label: 'suite Flutter validada' },
          ],
        },
        'web-platforms': {
          name: 'Desarrollo Web',
          category: 'Sitios y plataformas',
          diagramCaption: 'Entrega: contenido editorial → build estático → borde global → lectura pública.',
          title: 'Sitios y plataformas en producción',
          description:
            'Proyectos digitales que diseñé, implementé y publiqué: una publicación editorial independiente y el sitio institucional de ELP Tecnologia.',
          note: 'Capturas reales de las páginas iniciales; ninguna imagen generada por IA.',
          sites: [
            {
              name: 'OpenPantheon',
              description:
                'Publicación independiente de tecnología con artículos, búsqueda, RSS y operación editorial propia. Sitio Astro en el borde, colector en Go e identidad visual original.',
              href: 'https://openpantheon.com.br/',
            },
            {
              name: 'ELP Tecnologia',
              description:
                'Sitio institucional de la consultoría: posicionamiento, soluciones, casos, contenido técnico y contacto. Astro, SEO técnico e identidad visual propia.',
              href: 'https://elptecnologia.com.br/',
            },
          ],
          metrics: [
            { value: '2 sitios', label: 'en producción' },
            { value: 'Reales', label: 'capturas de las interfaces' },
          ],
        },
        'nova-crm': {
          category: 'CRM · ERP',
          diagramCaption: 'Flujo: interfaz Astro → API PHP → SQLite/SQL Server → Protheus.',
          title: 'CRM comercial single-tenant integrado con Protheus',
          description:
            'Prototipo funcional de CRM con visión de pipeline, gestión de oportunidades, actividades e informes. La arquitectura prevé un entorno aislado por cliente e integración idempotente con el ERP.',
          note: 'Captura real del prototipo en homologación; nombre del cliente y datos personales enmascarados.',
          metrics: [
            { value: 'Single-tenant', label: 'aislamiento por cliente' },
            { value: 'Pipeline Kanban', label: 'oportunidades y etapas' },
          ],
        },
        'protheus-research': {
          category: 'Servidor MCP / IA',
          diagramCaption: 'Flujo: cliente MCP → servidor TypeScript → base indexada del ecosistema Protheus.',
          title: 'Investigación técnica estructurada en el ecosistema Protheus',
          description:
            'Servidor MCP en TypeScript que indexa sintaxis, rutinas, tablas y reglas de Protheus para consultas técnicas de agentes de IA.',
          note: 'Servidor MCP vía stdio — proyecto sin interfaz gráfica.',
          metrics: [
            { value: 'MCP', label: 'servidor TypeScript' },
            { value: 'Local', label: 'índice del ecosistema Protheus' },
          ],
        },
        'protheus-rest-lab': {
          category: 'Arquitectura / backend',
          diagramCaption: 'Flujo: cliente HTTP → WSRESTFUL (ADVPL) → datos del ERP con envelope y estados correctos.',
          title: 'Laboratorio de patrones para APIs REST en Protheus',
          description:
            'Implementación de referencia para endpoints REST en Protheus: paginación, estado HTTP, JSON y manejo de excepciones.',
          note: 'Laboratorio de patrones ADVPL/REST — proyecto sin interfaz gráfica.',
          metrics: [
            { value: 'REST', label: 'paginación y estado HTTP' },
            { value: 'ADVPL', label: 'WSRESTFUL / WSMETHOD' },
          ],
        },
        'protheus-po-ui-template': {
          category: 'Portal / PO-UI',
          diagramCaption: 'Flujo: portal Angular + PO-UI → REST → rutinas Protheus de consulta y operación.',
          title: 'Plantilla de portal corporativo con Angular y PO-UI',
          description:
            'Base de portal corporativo con PO-UI sobre Angular, lista para integración REST con Protheus.',
          note: 'Plantilla arquitectónica; el build ejecutable depende de un paquete TOTVS no público. Captura de interfaz pendiente.',
          metrics: [
            { value: 'PO-UI', label: 'design system TOTVS' },
            { value: 'Angular', label: 'portal REST-ready' },
          ],
        },
      },
    },
    techstack: {
      eyebrow: 'STACK',
      headingA: 'Herramientas',
      headingB: 'por dominio.',
      subtitle: 'Agrupadas por donde se usan de verdad, no como una lista única.',
      levels: { advanced: 'Avanzado', intermediate: 'Intermedio', basic: 'Básico' },
      groups: {
        core: 'Actuación profesional',
        build: 'Ingeniería e interfaces',
        projects: 'Proyectos e investigación',
      },
      note: 'Los niveles indican profundidad de uso profesional, no certificación. Cada tecnología se asocia a los proyectos donde fue aplicada.',
      usesLabel: 'Dónde lo aplico',
      uses: {
        advpl: ['Informes financieros (.prw) en SIGAFIN', 'Rutinas con ExecAuto y Puntos de Entrada', 'Patrones REST en protheus-rest-lab'],
        protheus: ['Módulos FIN · FAT · COM · EST · CTB · APSDU', 'Facturación SF2/SD2 · Pedidos SC5/SC6 · Clientes SA1'],
        sqlserver: ['Consultas e índices en tablas voluminosas', 'Diagnóstico de cierre y conciliación'],
        github: ['Organización de repositorios y releases', 'CI Quality en proyectos públicos'],
        git: ['Ramas de soporte y feature', 'Compilación controlada de paquetes RPO'],
        jobs: ['Lotes y cierres nocturnos', 'Integraciones y sincronizaciones programadas'],
        rest: ['Integración con hubs de marketplaces', 'protheus-rest-lab · endpoints estandarizados'],
        soap: ['Web services de facturas y socios', 'Análisis de solicitudes SOAP/XML'],
        poui: ['protheus-po-ui-template · portal Angular', 'Pantallas de consulta y operación'],
        angular: ['Portal REST-ready con PO-UI', 'Consumo de APIs de Protheus'],
        javascript: ['nova-hub · frontend Vanilla JS + xterm.js', 'Automatización de scripts diarios'],
        linux: ['nova-hub · malla Tailscale privada', 'Builds y servidores de homologación'],
        typescript: ['protheus-research · servidor MCP', 'Tipado en herramientas internas'],
        nodejs: ['nova-hub · API Express', 'protheus-research · runtime MCP'],
        flutter: ['Prototipos multiplataforma (NOVA Hub V4)'],
        docker: ['Entornos locales de desarrollo'],
        python: ['Scripts de automatización y análisis de datos'],
        cpp: ['Estudios de runtime y bajo nivel (XNOVA)'],
      },
    },
    about: {
      eyebrow: 'SOBRE MÍ',
      title: 'Más allá del código.',
      paragraphs: [
        'Soy desarrollador de software con actuación en sistemas corporativos, integraciones y automatización de procesos. Mi experiencia se concentra en el ecosistema TOTVS Protheus, conectando reglas de negocio, ingeniería y operaciones reales.',
        'Fuera del entorno corporativo, desarrollo proyectos autorales de infraestructura, software local-first y herramientas de investigación con IA. El objetivo es el mismo: transformar problemas concretos en sistemas que alguien pueda operar y mantener.',
      ],
      principlesLabel: 'Principios de ingeniería',
      principles: [
        'Evidencia antes que opinión.',
        'Simplicidad operativa por encima de la novedad.',
        'Documentación y pruebas forman parte de la entrega.',
      ],
      meta: ['São Paulo, Brasil', 'Remoto e híbrido (GMT-3)', 'Sistemas corporativos · ingeniería de software'],
      linksLabel: 'Perfiles',
    },
    lab: {
      eyebrow: 'VANTA LABZ · LABORATORIO',
      title: 'Laboratorio de ingeniería.',
      intro:
        'Proyectos autorales para explorar infraestructura, software local-first y autonomía de datos. Sin SLA ni disponibilidad comercial prometida.',
      action: 'Ver ecosistema en GitHub',
      conceptNote: 'VANTA Feed y VANTA Scan & Doc Toolkit siguen en ideación, sin código publicado.',
      items: {
        'vanta-reader': {
          badge: 'EN EVOLUCIÓN',
          name: 'VANTA Reader',
          description:
            'Lector y organizador de contenido offline-first: catálogo local, almacenamiento bajo control del usuario y lectura sin distracciones.',
        },
        'xnova-runtime': {
          badge: 'EN DESARROLLO',
          name: 'XNOVA Runtime',
          description:
            'Runtime experimental en C/C++ y UWP para Xbox Series en Dev Mode, investigando la ejecución de binarios Win32 en la consola.',
        },
        'vanta-feed': {
          badge: 'CONCEPTO',
          name: 'VANTA Feed',
          description:
            'Concepto de organizador de feeds y fuentes de información técnica con prioridad en privacidad y lectura limpia.',
        },
        'vanta-scan': {
          badge: 'CONCEPTO',
          name: 'VANTA Scan & Doc Toolkit',
          description:
            'Concepto de utilidades locales para digitalización, procesamiento y extracción estructurada de documentos.',
        },
      },
    },
    business: {
      eyebrow: 'CONTRATACIÓN',
      title: 'Cómo podemos trabajar juntos.',
      recruiterLabel: 'Para reclutadores',
      companyLabel: 'Para empresas',
      cvCta: 'Descargar CV',
      cards: {
        role: {
          title: 'Desarrollador de Software | TOTVS Protheus',
          description:
            'Asignación en squads: ADVPL/TL++, MVC Protheus, integraciones REST/SOAP y soporte en Financiero, Compras, Contabilidad, Facturación, Inventario y APSDU.',
          note: 'CLT o PJ · Remoto y São Paulo',
          cta: 'Hablemos',
        },
        elp: {
          title: 'ELP Tecnologia',
          description:
            'Proyectos PJ bajo alcance: integraciones ERP, informes ADVPL (.prw) y diagnósticos SQL Server.',
          note: 'Proyectos y consultoría B2B',
          cta: 'Conocer ELP',
          ctaEmail: 'E-mail B2B',
        },
      },
    },
    connect: {
      eyebrow: 'CONTACTO',
      title: 'Hablemos.',
      lead: 'Oportunidades profesionales, proyectos y conversaciones técnicas son bienvenidos. Respondo por e-mail o WhatsApp.',
      availability: 'Disponible para CLT/PJ · Remoto y São Paulo',
      note: 'Las demandas corporativas también pueden seguir por ELP Tecnologia.',
      secondaryLabel: 'Otros canales',
      introBefore: 'Contratación (CLT/PJ) y demandas corporativas vía',
      introAfter: '.',
      copy: 'Copiar',
      channels: {
        whatsapp: { label: 'WhatsApp', detail: '+55 11 94466-5292', action: 'Conversar' },
        email: { label: 'E-mail', detail: 'contatoeduardoparanhos@gmail.com', action: 'Enviar' },
        cv: { label: 'CV (PDF)', detail: 'PDF en inglés', action: 'Descargar' },
        linkedin: { label: 'LinkedIn', detail: 'Trayectoria y recomendaciones', action: 'Abrir' },
        github: { label: 'GitHub', detail: 'Código público y proyectos', action: 'Abrir' },
        vcard: { label: 'Contacto (vCard)', detail: 'Agregar al teléfono', action: 'Guardar' },
      },
    },
    footer: {
      role: 'DESARROLLADOR DE SOFTWARE | TOTVS PROTHEUS',
      location: 'SÃO PAULO · BRASIL',
      quickLinks: 'Enlaces rápidos del pie de página',
      navLabel: 'Navegación del pie de página',
      socialLabel: 'Perfiles profesionales',
      backToTop: 'Volver arriba',
      copyright: '© 2026 Eduardo Paranhos. Todos los derechos reservados.',
      note: 'Portafolio construido con Astro, sin rastreadores y sin backend.',
    },
    caseStudy: {
      eyebrow: 'ESTUDIO DE CASO',
      back: 'Volver a los proyectos',
      role: 'Mi papel',
      period: 'Período',
      overview: 'Visión general',
      problem: 'Problema',
      contribution: 'Mi contribución',
      architecture: 'Arquitectura',
      decisions: 'Decisiones técnicas',
      security: 'Seguridad y privacidad',
      validation: 'Validación',
      results: 'Resultados',
      limits: 'Límites y transparencia',
      links: 'Enlaces',
      stack: 'Stack',
      captureLabel: 'Captura real',
      nextProject: 'Siguiente proyecto',
      allProjects: 'Ver todos los proyectos',
    },
    caseStudies: {
      'nova-hub': {
        role: 'Arquitectura, backend e interfaz',
        period: '2025 — actual',
        summary:
          'Panel privado para operar infraestructura Linux: telemetría, terminal SSH en el navegador y orquestación de tareas, distribuido en cuatro módulos.',
        problem:
          'Las operaciones en Linux exigían alternar entre SSH, lectura de sensores y scripts aislados. Faltaba una superficie única, accesible desde cualquier dispositivo de la malla privada, para observar el host y actuar sobre él sin abrir puertos públicos.',
        contribution: [
          'Arquitectura del backend Express y del canal PTY vía WebSocket.',
          'Interfaz de los módulos LINK, NEXUS, ARCADIA y N.A.H.I.',
          'Empaquetado en systemd y acceso restringido a la malla Tailscale.',
        ],
        architectureNote:
          'Navegador → API Express → host Linux. La terminal usa node-pty sobre WebSocket; la exposición ocurre solo dentro de la malla privada.',
        decisions: [
          {
            title: 'WebSocket + PTY nativo',
            text: 'La terminal debía comportarse como un shell real, con señales y redimensionamiento. node-pty y WebSocket lo resuelven sin un gateway adicional.',
          },
          {
            title: 'Sin puerto público',
            text: 'La superficie de ataque se redujo al acceso por la malla Tailscale, sin exponer el host directamente a internet.',
          },
          {
            title: 'Frontend sin framework',
            text: 'Vanilla JS y xterm.js mantienen el paquete ligero y el comportamiento predecible para una herramienta operativa.',
          },
        ],
        security:
          'Sesión autenticada, protección CSRF, comandos restringidos al host y exposición solo por la malla privada. Las capturas usan datos de demostración y host enmascarado.',
        validation: [
          'Navegación, galería y ampliación validadas en el portafolio.',
          'Pruebas de accesibilidad y responsividad ejecutadas en el sitio.',
          'Operación del panel en un entorno de homologación.',
        ],
        limits:
          'El panel es privado y no tiene URL pública de demostración. Las imágenes muestran datos de demostración y no sustituyen una auditoría de seguridad independiente.',
      },
      'vanta-reader': {
        role: 'Producto, arquitectura y desarrollo',
        period: '2026 — actual',
        summary:
          'Aplicación Flutter para Android y escritorio que reúne libros y cómics en una biblioteca local, con progreso de lectura, descargas y lectura sin distracciones.',
        problem:
          'Los lectores digitales suelen depender de la nube para biblioteca, progreso y catálogo. Sin conexión, la experiencia desaparece. VANTA Reader parte del principio opuesto: el acervo y el progreso pertenecen al usuario.',
        contribution: [
          'Modelo local de biblioteca, progreso y descargas.',
          'Lectores de EPUB, TXT y CBZ enfocados en lectura limpia.',
          'Suite de pruebas automatizadas para los flujos principales.',
        ],
        architectureNote:
          'Biblioteca local ↔ lectores EPUB/TXT/CBZ ↔ catálogo público opcional. La red es un canal de descubrimiento, no una dependencia de lectura.',
        decisions: [
          {
            title: 'Local-first',
            text: 'Biblioteca y progreso permanecen en el dispositivo. La aplicación sigue siendo útil sin red y sin cuenta.',
          },
          {
            title: 'SQLite',
            text: 'Una base local simple cubre catálogo, progreso y metadatos sin introducir un backend.',
          },
          {
            title: 'Red opcional',
            text: 'El catálogo público se consulta solo cuando el usuario elige descubrir nuevas obras.',
          },
        ],
        security:
          'Los datos de lectura permanecen en el dispositivo. No hay cuenta obligatoria, telemetría ni sincronización automática de biblioteca.',
        validation: [
          '216 pruebas automatizadas en la suite Flutter.',
          'Build para Android y escritorio.',
          'Lectura offline y persistencia de progreso validadas.',
        ],
        limits:
          'La aplicación está en evolución. La captura muestra el catálogo público y una obra de dominio público; no representa todos los formatos o dispositivos soportados.',
      },
      'nova-crm': {
        role: 'Arquitectura, frontend e integración',
        period: '2025 — actual',
        summary:
          'CRM comercial single-tenant con pipeline, oportunidades, actividades e informes, diseñado para operar junto a Protheus.',
        problem:
          'Los equipos comerciales necesitaban seguir oportunidades y actividades sin crear una planilla paralela ni salir del flujo del ERP. El desafío era separar la experiencia comercial de la complejidad de Protheus sin perder trazabilidad.',
        contribution: [
          'Modelo de datos y API PHP del prototipo.',
          'Pipeline Kanban, actividades e informes de conversión.',
          'Integración con SQL Server y diseño de idempotencia con el ERP.',
        ],
        architectureNote:
          'Interfaz Astro → API PHP → SQLite/SQL Server → Protheus. El prototipo usa datos de homologación y mantiene el ERP como sistema de registro.',
        decisions: [
          {
            title: 'Single-tenant',
            text: 'Cada cliente recibe un entorno aislado, reduciendo el riesgo de fuga entre operaciones.',
          },
          {
            title: 'Idempotencia',
            text: 'La integración con el ERP debe tolerar reprocesamiento sin duplicar pedidos o clientes.',
          },
          {
            title: 'Datos enmascarados',
            text: 'Las capturas usan datos ficticios o enmascarados para demostrar el flujo sin exponer información personal.',
          },
        ],
        security:
          'Entorno aislado por cliente, validación en el servidor y capturas con datos personales enmascarados. El prototipo no es una oferta comercial ni una integración de producción.',
        validation: [
          'Flujos de pipeline, actividades e informes ejercitados en homologación.',
          'Build y accesibilidad del portafolio validados.',
          'Integración con SQL Server en un entorno controlado.',
        ],
        limits:
          'Prototipo funcional en homologación. No hay SLA, cliente real ni URL de producción asociada a esta demostración.',
      },
      'web-platforms': {
        role: 'Diseño, frontend y publicación',
        period: '2025 — actual',
        summary:
          'Dos sitios en producción: una publicación editorial independiente y el sitio institucional de ELP Tecnologia.',
        problem:
          'Las publicaciones pequeñas necesitan identidad propia, SEO técnico y operación editorial sin un CMS pesado ni un servidor de aplicaciones.',
        contribution: [
          'Arquitectura Astro y componentes reutilizables.',
          'SEO técnico, sitemap, canonical y metadatos por página.',
          'Identidad visual, publicación y validación en producción.',
        ],
        architectureNote:
          'Contenido versionado → build estático → borde global → lectura pública. Sin base de datos en el camino de la solicitud.',
        decisions: [
          {
            title: 'Astro SSG',
            text: 'Contenido y layout generan HTML estático, reduciendo la superficie de runtime y el costo operativo.',
          },
          {
            title: 'Borde global',
            text: 'La entrega en CDN acerca el contenido al lector y simplifica TLS y caché.',
          },
          {
            title: 'Contenido versionado',
            text: 'Textos y páginas viven en el repositorio, con revisión e historial en lugar de un panel administrativo.',
          },
        ],
        security:
          'Sin backend de contenido. Headers de seguridad y formulario aislado en el sitio institucional; ningún secreto en el cliente.',
        validation: [
          'Build estático con sitemap y canonical por página.',
          'HTTP 200 en las rutas principales y assets.',
          'Validación de accesibilidad y responsividad en el portafolio.',
        ],
        limits:
          'Cada sitio tiene su propia operación y contenido. Esta página resume la línea de trabajo; los detalles editoriales varían entre OpenPantheon y ELP Tecnologia.',
      },
    },
    langSwitch: { ariaLabel: 'Elegir idioma', switchingTo: 'Cambiando a' },
    command: {
      eyebrow: 'EDUARDO PARANHOS · NAVEGACIÓN RÁPIDA',
      title: 'COMANDOS_',
      home: 'Inicio',
      menuLabel: 'Menú de navegación',
      closeLabel: 'Cerrar',
      search: 'Escribe un comando, tecnología o destino...',
      empty: 'No se encontró ningún comando.',
    },
    notFound: {
      eyebrow: 'EDUARDO PARANHOS · PORTAFOLIO',
      title: 'RUTA_\nNO ENCONTRADA.',
      text: 'Esta dirección no lleva a una página del perfil de Eduardo Paranhos.',
      cta: 'Volver al inicio',
      pageTitle: '404 — Ruta no encontrada',
      description: 'La ruta solicitada no existe en este portafolio.',
    },
  },
};

export const langLabels: Record<Lang, string> = { pt: 'PT', en: 'EN', es: 'ES' };
export const langHtml: Record<Lang, string> = { pt: 'pt-BR', en: 'en', es: 'es' };
export const langPaths: Record<Lang, string> = { pt: '/', en: '/en/', es: '/es/' };
export const otherLangs: Record<Lang, Lang[]> = {
  pt: ['en', 'es'],
  en: ['pt', 'es'],
  es: ['pt', 'en'],
};

export function altLangPath(lang: Lang, path: string): string {
  // Troca o prefixo de idioma preservando o restante do caminho (âncoras, etc.)
  const clean = path.replace(/^\/(en|es)(?=\/|$)/, '') || '/';
  if (lang === 'pt') return clean.startsWith('/') ? clean : `/${clean}`;
  const base = clean === '/' ? '' : clean;
  return `/${lang}${base}`;
}
