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

export interface AngularConcept {
  readonly slug: string;
  readonly label: string;
  readonly title: string;
  readonly description: string;
  readonly implementation: string;
  readonly file: string;
  readonly code: string;
  readonly bindingNote: string;
}

export const navItems: readonly NavItem[] = [
  { href: '#home', label: 'Home' },
  { href: '#angular', label: 'Angular' },
  { href: '#html', label: 'HTML e Acessibilidade' },
  { href: '#css', label: 'CSS e Layout' },
  { href: '#referencias', label: 'Referências' },
];

export const headerStats: readonly StatCard[] = [
  { value: '6', text: 'Conceitos iniciais de Angular aplicados' },
  { value: '4', text: 'Camadas de organização: layout, features, shared e data' },
  { value: '21', text: 'Versão principal do Angular usada na migração' },
];

export const heroTags: readonly string[] = [
  'Angular',
  'Componentes',
  'Templates',
  'Data binding',
  'Semântica',
  'Acessibilidade',
];

export const planSteps: readonly string[] = [
  'Apresentar como o projeto Angular foi criado e configurado.',
  'Mostrar a estrutura inicial em src, app, layout, features, shared e data.',
  'Explicar componentes, templates e data binding com exemplos reais.',
  'Manter os conceitos anteriores de HTML semântico, CSS responsivo e acessibilidade.',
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
    title: 'Projeto migrado para Angular com componentização inicial',
    description:
      'O HTML monolítico foi reorganizado em componentes standalone, conteúdo tipado e templates separados. Isso reduz repetição, melhora leitura e deixa o projeto mais fácil de evoluir.',
  },
];

export const angularConcepts: readonly AngularConcept[] = [
  {
    slug: 'criacao',
    label: 'Criação',
    title: 'Criação de projetos Angular',
    description:
      'Um projeto Angular começa com uma configuração de workspace, scripts de execução e um ponto de entrada que inicializa a aplicação no navegador.',
    implementation:
      'Este projeto foi criado a partir de uma estrutura Angular standalone, com scripts npm para desenvolvimento e build de produção.',
    file: 'package.json, angular.json, src/main.ts',
    code: 'npm start\nnpm run build',
    bindingNote:
      'Este card é renderizado a partir de um array TypeScript, mostrando como dados do componente alimentam o template.',
  },
  {
    slug: 'estrutura',
    label: 'Estrutura',
    title: 'Estrutura básica de um projeto',
    description:
      'A aplicação separa entrada, configuração, componentes, dados e estilos para que cada parte tenha uma responsabilidade clara.',
    implementation:
      'A pasta src/app foi dividida em layout, features, shared e data, seguindo uma organização simples para uma aplicação inicial.',
    file: 'src/app/',
    code: 'src/app\n  layout/\n  features/\n  shared/\n  data/',
    bindingNote:
      'A lista de conceitos usa @for no template e um track estável para renderizar os cards de forma previsível.',
  },
  {
    slug: 'componentes',
    label: 'Componentes',
    title: 'Componentes',
    description:
      'Componentes dividem a interface em partes menores, reutilizáveis e fáceis de manter.',
    implementation:
      'Cabeçalho, rodapé, seções principais, headings, cards e lista de tags foram separados em componentes standalone.',
    file: 'src/app/layout/, src/app/features/, src/app/shared/',
    code: '<app-site-header></app-site-header>\n<app-home-section></app-home-section>',
    bindingNote:
      'O componente app-root importa apenas os componentes necessários para montar a página final.',
  },
  {
    slug: 'templates',
    label: 'Templates',
    title: 'Templates',
    description:
      'Templates definem a marcação HTML do componente e permitem renderização condicional, repetição e composição de componentes.',
    implementation:
      'Os arquivos .component.html usam @for, @if, @switch, interpolação e bindings para transformar dados em interface.',
    file: 'src/app/features/*/*.component.html',
    code: '@for (item of navItems; track item.href) {\n  <a [href]="item.href">{{ item.label }}</a>\n}',
    bindingNote:
      'Este exemplo combina diretiva de repetição, property binding e interpolação dentro do template.',
  },
  {
    slug: 'binding',
    label: 'Binding',
    title: 'Data binding',
    description:
      'Data binding conecta propriedades e ações do TypeScript com o HTML renderizado no navegador.',
    implementation:
      'A seção Angular usa interpolação, property binding, class binding e event binding no botão Detalhar de cada card.',
    file: 'angular-section.component.ts/html',
    code: '(click)="selectConcept(concept.slug)"\n[class.is-active]="selectedConcept.slug === concept.slug"',
    bindingNote:
      'Clique em Detalhar nos cards para trocar este painel usando event binding e estado do componente.',
  },
  {
    slug: 'organizacao',
    label: 'Organização',
    title: 'Organização inicial de aplicações',
    description:
      'Uma boa organização inicial facilita manutenção, crescimento e apresentação do projeto para outras pessoas.',
    implementation:
      'Componentes de layout ficam separados de seções de conteúdo, componentes reutilizáveis e dados estáticos tipados.',
    file: 'src/app/layout, src/app/features, src/app/shared, src/app/data',
    code: 'layout: estrutura global\nfeatures: seções da página\nshared: peças reutilizáveis\ndata: conteúdo tipado',
    bindingNote:
      'A organização evita duplicação: a navegação, os cards e as referências são montados a partir de dados centralizados.',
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
    title: 'Angular',
    items: [
      { label: 'Angular: documentação oficial', href: 'https://angular.dev/overview' },
      {
        label: 'Angular CLI: comandos e criação de projetos',
        href: 'https://angular.dev/tools/cli',
      },
      { label: 'Angular: componentes', href: 'https://angular.dev/guide/components' },
      { label: 'Angular: templates', href: 'https://angular.dev/guide/templates' },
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
