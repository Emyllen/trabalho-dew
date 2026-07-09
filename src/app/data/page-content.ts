export interface NavItem {
  readonly href: string;
  readonly label: string;
}

export interface StatCard {
  readonly value: string;
  readonly text: string;
}

export interface LabeledCard {
  readonly label: string;
  readonly title: string;
  readonly description: string;
}

export interface SemanticTag {
  readonly tag: string;
  readonly description: string;
}

export interface MeasureCard extends LabeledCard {
  readonly code: string;
}

export interface ComparisonCard {
  readonly title: string;
  readonly description: string;
  readonly items: readonly string[];
}

export type DemoKind = 'button' | 'transform' | 'keyframes';

export interface DemoCard {
  readonly title: string;
  readonly description: string;
  readonly kind: DemoKind;
}

export interface ReferenceItem {
  readonly label: string;
  readonly href?: string;
}

export interface ReferenceGroup {
  readonly title: string;
  readonly items: readonly ReferenceItem[];
}

export const navItems: readonly NavItem[] = [
  { href: '#home', label: 'Home' },
  { href: '#html', label: 'HTML e Acessibilidade' },
  { href: '#css', label: 'CSS e Layout' },
  { href: '#referencias', label: 'Referências' },
];

export const headerStats: readonly StatCard[] = [
  { value: '6', text: 'Tópicos obrigatórios demonstrados' },
  { value: '2', text: 'Breakpoints mobile-first em 48rem e 75rem' },
  { value: '0', text: 'Dependências de JavaScript para navegação ou layout' },
];

export const heroTags: readonly string[] = [
  'Semântica',
  'Acessibilidade',
  'Flexbox',
  'Grid',
  'Mobile First',
  'Animações',
];

export const planSteps: readonly string[] = [
  'Explicar por que a estrutura HTML semântica melhora leitura e manutenção.',
  'Mostrar como a navegação por teclado foi tratada com skip link e foco visível.',
  'Comparar Flexbox e Grid com exemplos reais da própria página.',
  'Demonstrar medidas fixas e relativas, responsividade e animações.',
];

export const newsCards: readonly LabeledCard[] = [
  {
    label: 'HTML',
    title: 'Semântica que organiza conteúdo sem depender de gambiarra',
    description:
      'Cabeçalho, navegação, conteúdo principal, seções, artigos, destaque e rodapé foram separados com tags apropriadas para deixar o documento mais claro para pessoas e tecnologias assistivas.',
  },
  {
    label: 'CSS',
    title: 'Layout flexível com medidas relativas e breakpoints claros',
    description:
      'A interface nasce para telas pequenas e evolui com media queries. O uso de rem, %, vw, vh e clamp() ajuda a manter leitura, escala e adaptação visual.',
  },
  {
    label: 'Prática',
    title: 'Código autoral, navegável e preparado para manutenção',
    description:
      'O CSS foi dividido em módulos menores e o HTML foi reorganizado em componentes. Isso reduz código morto, melhora leitura e deixa o projeto mais fácil de evoluir.',
  },
];

export const semanticTags: readonly SemanticTag[] = [
  { tag: '<header>', description: 'Representa o cabeçalho da página ou de uma seção.' },
  { tag: '<nav>', description: 'Indica a área de navegação com links para partes do site.' },
  { tag: '<main>', description: 'Delimita o conteúdo principal e único da página.' },
  { tag: '<section>', description: 'Agrupa um tema específico dentro do conteúdo.' },
  {
    tag: '<article>',
    description: 'Isola um bloco independente, como notícia, card ou texto próprio.',
  },
  { tag: '<aside>', description: 'Mostra conteúdo complementar ao fluxo principal.' },
  { tag: '<figure>', description: 'Agrupa uma mídia, ilustração ou exemplo visual relacionado.' },
  { tag: '<figcaption>', description: 'Fornece legenda contextual para a figura.' },
  { tag: '<time>', description: 'Marca datas e horários de forma compreensível para máquinas.' },
  { tag: '<mark>', description: 'Destaca trechos importantes sem perder o contexto do texto.' },
  { tag: '<footer>', description: 'Encapsula o rodapé de uma página ou de uma seção.' },
];

export const measureCards: readonly MeasureCard[] = [
  {
    label: 'px',
    title: 'Medida fixa',
    description: 'Boa para bordas, sombras, ícones e pequenos detalhes que precisam de precisão.',
    code: 'border: 2px solid;',
  },
  {
    label: 'rem',
    title: 'Escala a partir da raiz',
    description:
      'Excelente para tipografia e espaçamentos porque respeita o tamanho base do usuário.',
    code: 'padding: 1.5rem;',
  },
  {
    label: '%',
    title: 'Proporcional ao pai',
    description: 'Ajuda a criar larguras flexíveis em grids, colunas e blocos fluídos.',
    code: 'width: 100%;',
  },
  {
    label: 'vw / vh',
    title: 'Relativas à viewport',
    description: 'Úteis em seções de destaque, respiros grandes e composições ligadas à tela.',
    code: 'min-height: 100vh;',
  },
  {
    label: 'clamp()',
    title: 'Escala controlada',
    description:
      'Combina valor mínimo, fluido e máximo para evitar exageros em telas muito grandes.',
    code: 'font-size: clamp(1rem, 2vw, 1.2rem);',
  },
];

export const comparisonCards: readonly ComparisonCard[] = [
  {
    title: 'Flexbox',
    description:
      'Ideal para distribuir elementos em uma dimensão: linha ou coluna. Nesta página, ele ajuda no menu, nos grupos de tags e em blocos que precisam alinhar itens rapidamente.',
    items: ['Menu', 'Cards', 'Tags'],
  },
  {
    title: 'Grid',
    description:
      'Ideal para estruturas mais amplas em duas dimensões. Ele foi aplicado nas grades de cards e nos agrupamentos de conteúdo que mudam de uma coluna para várias colunas conforme a largura da tela aumenta.',
    items: ['A', 'B', 'C', 'D'],
  },
];

export const demoCards: readonly DemoCard[] = [
  {
    title: 'Transition',
    description: 'Suaviza a mudança de estado em interações como hover e foco.',
    kind: 'button',
  },
  {
    title: 'Transform',
    description: 'Move, gira ou escala elementos para reforçar resposta visual.',
    kind: 'transform',
  },
  {
    title: '@keyframes',
    description: 'Cria animações contínuas para destacar elementos importantes.',
    kind: 'keyframes',
  },
];

export const referenceGroups: readonly ReferenceGroup[] = [
  {
    title: 'Material da disciplina',
    items: [
      {
        label: 'PDF: Medidas, Responsividade e Animações',
        href: 'medidas-responsividade-animacoes.pdf',
      },
      { label: 'Imagens com requisitos da apresentação e conteúdos obrigatórios.' },
    ],
  },
  {
    title: 'HTML e acessibilidade',
    items: [
      {
        label: 'MDN: Semântica',
        href: 'https://developer.mozilla.org/pt-BR/docs/Glossary/Semantics',
      },
      {
        label: 'MDN: Acessibilidade na Web',
        href: 'https://developer.mozilla.org/pt-BR/docs/Web/Accessibility',
      },
      {
        label: 'W3C WAI: Introdução à acessibilidade',
        href: 'https://www.w3.org/WAI/fundamentals/accessibility-intro/',
      },
    ],
  },
  {
    title: 'CSS responsivo',
    items: [
      {
        label: 'MDN: Valores e unidades',
        href: 'https://developer.mozilla.org/pt-BR/docs/Learn/CSS/Building_blocks/Values_and_units',
      },
      {
        label: 'MDN: Media queries',
        href: 'https://developer.mozilla.org/pt-BR/docs/Web/CSS/CSS_media_queries/Using_media_queries',
      },
      {
        label: 'MDN: Flexbox',
        href: 'https://developer.mozilla.org/pt-BR/docs/Web/CSS/CSS_flexible_box_layout/Basic_concepts_of_flexbox',
      },
      {
        label: 'MDN: CSS Grid',
        href: 'https://developer.mozilla.org/pt-BR/docs/Web/CSS/CSS_grid_layout',
      },
    ],
  },
  {
    title: 'Transições e animações',
    items: [
      {
        label: 'MDN: transition',
        href: 'https://developer.mozilla.org/pt-BR/docs/Web/CSS/transition',
      },
      {
        label: 'MDN: transform',
        href: 'https://developer.mozilla.org/pt-BR/docs/Web/CSS/transform',
      },
      {
        label: 'MDN: @keyframes',
        href: 'https://developer.mozilla.org/pt-BR/docs/Web/CSS/@keyframes',
      },
    ],
  },
];
