# DESIGN.md — NOVA Abme / Portfólio Eduardo Paranhos

> Memória visual do projeto. Consultar antes de qualquer alteração de interface.
> Atualizado: 2026-11-30 (redesign V2 "Engineering Editorial").

## Identidade e personalidade

- **Produto**: portfólio profissional de Eduardo de Lima Paranhos.
- **Público**: recrutadores técnicos, tech leads, gestores de contratação (CLT/PJ) e clientes B2B (ELP Tecnologia).
- **Personalidade**: engenharia editorial, sóbria, precisa, autoral. O site deve parecer um portfólio de engenharia bem composto — não uma documentação técnica, um template de marketing ou um site gerado por IA.
- **Tom**: direto, verificável, sem adjetivos inflados.

## Direção estética (nomeada)

**"Engineering Editorial — Dark Minimalism"**

- Base escura em camadas (`--ink`, `--ink-2`, `--ink-3`), com alternância de superfícies entre seções.
- Tipografia editorial: Archivo para display, Inter para corpo e metadados, mono do sistema para labels técnicos.
- Acento âmbar autoral (`#ddb86b`) usado com disciplina: ação primária, estado ativo, resultado e marcadores. Nunca como decoração de fundo.
- Capturas reais em moldura de navegador; diagramas técnicos autorais apenas quando não há interface gráfica.
- O elemento memorável: o índice de projetos sempre visível + a captura real em destaque + os estudos de caso com problema → contribuição → decisão → resultado.
- Sem gradientes decorativos, glassmorphism, glow, partículas, cursor customizado ou animação contínua.

### O que o design deliberadamente NÃO faz (restraint)

- Não usa foto de fundo, neon ou estética hacker.
- Não usa mais de um acento de cor.
- Não usa ícones circulares idênticos para tecnologias de pesos diferentes.
- Não usa carrossel com projetos identificados apenas por números.
- Não inventa métricas de impacto; usa apenas números verificáveis ou resultados qualitativos.
- Não usa caixa alta em títulos; caixa alta fica restrita a eyebrows, labels e botões.

## Tokens (fonte única: `:root` em `src/styles/global.css`)

| Token | Valor | Papel semântico |
|---|---|---|
| `--ink` | `#0d0f12` | Superfície base |
| `--ink-2` | `#14171b` | Superfície elevada / seção alternada |
| `--ink-3` | `#1b1f24` | Cards, painéis, hover |
| `--ink-4` | `#23272d` | Estados ativos e chips |
| `--paper` | `#f0f0ec` | Texto principal (16,8:1 no `--ink`) |
| `--quiet` | `#a6a8ae` | Texto secundário (8,1:1) |
| `--muted` | `#8a8d94` | Labels e texto terciário (5,8:1 no `--ink`) |
| `--line` | `#30343a` | Divisórias decorativas |
| `--line-strong` | `#6e7279` | Bordas interativas (3,9:1) |
| `--accent` | `#ddb86b` | Ação, destaque e estado (10,2:1) |
| `--accent-strong` | `#f0c97a` | Hover do acento |
| `--accent-soft` | `rgba(221,184,107,.14)` | Fundo sutil de destaque |
| `--font-display` | Archivo (self-hosted) | Títulos |
| `--font-body` | Inter (self-hosted) | Corpo e UI |
| `--font-mono` | mono do sistema | Labels e metadados |
| `--measure` | `80rem` (1280px) | Container máximo |
| `--radius` | `8px` | Cards, botões e chips |
| `--section-space` | `clamp(4.5rem, 8vw, 7.5rem)` | Ritmo vertical |

## Tipografia

- H1: `clamp(2.8rem, 5.6vw, 4.9rem)`, `line-height: .98`, tracking `-.035em`; nome em `0.42em`.
- H2: `clamp(2.1rem, 4.2vw, 3.35rem)`.
- H3: `clamp(1.2rem, 1.8vw, 1.5rem)`.
- Corpo: `1.0625rem` (17px), `line-height: 1.65`.
- Secundário: `0.9–1.02rem`; labels mono `0.7rem` (12px) ou mais.
- Parágrafos longos limitados a `~62ch`.
- Duas famílias baixadas (Archivo + Inter); mono do sistema não é download.

## Grid, espaço e composição

- Container: `min(calc(100% - 2*gutter), 1280px)`; gutter `clamp(1.25rem, 4vw, 4rem)`.
- Hero em 2 colunas no desktop; 1 coluna até 960px.
- Projetos: índice de 16rem à esquerda + palco; índice horizontal no tablet e lista de uma coluna no mobile.
- Especialidades: 3×2 no desktop, 2×3 no tablet, 1 coluna no mobile.
- Stack: 3 grupos no desktop, 2 + 1 no tablet, 1 no mobile.
- Case studies: hero editorial, captura full-width, corpo com índice numérico + conteúdo.
- Raio único de 8px; sombra apenas nas capturas principais.

## Arquitetura de seções

1. Header sticky com nav visível, idioma, atalho de comando e CTA de contato.
2. Hero: nome, posicionamento, disponibilidade, CTAs, faixa de números e captura real do NOVA HUB.
3. Projetos selecionados: índice com os sete nomes, um projeto por vez, moldura de navegador, métricas, stack e link para estudo de caso.
4. Experiência: timeline vertical com cargo atual destacado e promoção.
5. Impacto: quatro padrões de entrega com problema, solução e resultado; NDA explícito.
6. Especialidades: seis cards visíveis, sem clique obrigatório.
7. Stack: três grupos por domínio, com nível de uso.
8. Sobre: identidade, princípios e perfis.
9. Laboratório: VANTA Reader e XNOVA Runtime; conceitos apenas em nota.
10. Contratação: card de recrutadores primário; ELP Tecnologia secundário.
11. Contato: WhatsApp e e-mail em destaque, canais secundários em linha.
12. Footer: identidade, navegação, perfis, copyright e retorno ao topo.

## Componentes e estados

- **Header**: brand EP + nome, nav central, seletor de idioma, `⌘K` e CTA. Mobile: disclosure com `aria-expanded`, fecha no Esc, clique em link e clique fora. Scrollspy marca a seção atual com `aria-current="location"`.
- **Botões**: `.button` (outline), `.button--accent` (âmbar), `.button--small`; foco visível `2px` âmbar.
- **Projetos**: índice `[data-work-dot]` com nome completo; palco com setas, contador, progresso e swipe; slides inativos com `inert`; galeria interna com tabs; lightbox `<dialog>` nativo.
- **Case study**: rotas `/projetos/{slug}/`, `/en/projects/{slug}/`, `/es/proyectos/{slug}/`; canonical e hreflang próprios; 10 seções; links para GitHub/site.
- **Command palette**: `<dialog>`, filtro, setas, Enter, Esc e retorno de foco.
- **Contato**: copiar e-mail com feedback; WhatsApp e e-mail como ações principais; currículo e vCard com `download`; seta `↗` apenas para externo/mailto, `↓` apenas para download.
- **Reveal**: apenas conteúdo abaixo da dobra; hero nunca é ocultado (LCP). `prefers-reduced-motion` desativa transições.

## Responsividade

- Matriz validada: 320 / 375 / 390 / 430 / 768 / 1024 / 1280 / 1440 / 1920 sem overflow horizontal.
- Nav colapsa em ≤960px; header compacto em ≤480px (marca EP, idioma, menu).
- Projetos: índice horizontal até 960px; lista de uma coluna em ≤480px para exibir nomes completos.
- Timeline, grids de impacto, laboratório, contratação e contato passam a uma coluna em ≤820px.
- Case studies: meta em 2 colunas ≤820px e 1 coluna ≤680px; galeria em 1 coluna.

## Acessibilidade

- Baseline WCAG 2.2 AA: contraste de texto ≥4,5:1; bordas interativas ≥3:1; alvos ≥44px nos controles principais.
- Skip link; landmarks; headings hierárquicos; `lang` por rota; `alt` descritivo; nomes acessíveis em botões e links.
- `aria-live` para o carrossel; `aria-current` no índice; `inert` nos slides inativos.
- `prefers-reduced-motion` respeitado; sem animação contínua.
- Evidência automatizada: axe (Playwright) sem violações em PT/EN/ES e na página de case; Lighthouse mobile 100 em Acessibilidade.
- Pendente de gate manual: leitor de tela (NVDA/VoiceOver), zoom 200%/400%, reflow e teste com participantes.

## Performance

- HTML estático, CSS externo, JS de ~9KB; sem frameworks de cliente.
- Fontes self-hosted, WOFF2, preload de Archivo e Inter.
- Imagens AVIF/WebP com `srcset`, `sizes`, dimensões explícitas e `loading="lazy"` (exceto hero).
- Servidor de preview local com gzip para paridade com a borda.
- Baseline Lighthouse mobile (simulado, local com gzip): Performance 98, Acessibilidade 100, Boas práticas 100, SEO 100; LCP 0,9s; CLS 0; TBT 170ms.
- Desktop simulado: Performance 90; LCP 1,4s; TBT 0ms; CLS 0. A diferença de score vem de FCP/SI sob throttling de CPU/rede; validar em produção com dados reais.

## Estudos de caso

- `NOVA HUB WEB`, `VANTA Reader`, `NOVA CRM` e `Desenvolvimento Web`.
- Cada página contém: visão geral, problema, contribuição, arquitetura, decisões técnicas, segurança, validação, resultados, limites e links.
- Projetos sem página de case (protheus-research, protheus-rest-lab, protheus-po-ui-template) permanecem no índice com link para GitHub ou diagrama declarado.
- Nenhuma captura de interface é mockup gerado por IA; dados sensíveis são mascarados.

## Referências e decisões

- Auditoria UI/UX de 2026-11-30 (documento recebido pelo usuário): identidade preservada, mas com camadas, tipografia, navegação visível, hero em duas colunas, índice nominal de projetos e cases.
- Referências conceituais: Linear/Vercel (precisão e hierarquia), Rasmus Andersson (personalidade tipográfica), Brittany Chiang (leitura de experiência).
- Decisões: manter Astro + Cloudflare Pages; não introduzir framework de UI; não usar CDN de fontes; não usar `unsafe-inline` no CSP.

## Restrições a preservar

1. Sem dependências de runtime além de Astro + sitemap.
2. Fontes self-hosted; sem CDN de terceiros. Archivo e Inter sob SIL OFL, com licenças em `public/fonts/OFL-*.txt`.
3. Headers de segurança do Cloudflare Pages (`_headers`) intocados; `style-src 'self'` impede CSS inline.
4. Conteúdo PT-BR como padrão; EN/ES com paridade editorial.
5. Nenhuma métrica inventada; resultados não medidos ficam qualitativos ou são omitidos.
6. Toda captura de interface deve ser real e mascarada quando necessário.
