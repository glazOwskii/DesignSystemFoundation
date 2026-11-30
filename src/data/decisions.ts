export type DecisionStatus = 'Decided' | 'Proposed' | 'Open'

export type Decision = {
  id: string
  title: string
  /** The question raised, usually from the Saga/Mimir comparison. */
  question: string
  status: DecisionStatus
  context: string
  options?: string[]
  /** The decision, or the current proposal when not decided. */
  outcome?: string
  consequences?: string[]
  owner: string
  date: string
  links: { label: string; path: string }[]
}

export const decisions: Decision[] = [
  {
    id: 'D-001',
    title: 'One background for both products',
    question: 'Saga is darker and Mimir is lighter. Unify the backgrounds, or keep them different to tell the apps apart?',
    status: 'Decided',
    context: 'In the old UI both products used the same background. The new Saga UI went darker while Mimir stayed lighter, which is one of the main reasons the apps feel like they come from different companies.',
    options: ['Keep separate backgrounds per product', 'One shared neutral scale; products differ only by accent'],
    outcome: 'One shared neutral scale for both products. Saga and Mimir are told apart by the product accent and product mark, never by the background.',
    consequences: ['Saga moves from its near-black background to color.surface.sidebar', 'Mimir moves to the same surface steps', 'Product identity lives in Colors → Product accents'],
    owner: 'Core UI',
    date: '12 Nov',
    links: [
      { label: 'Surfaces', path: '/foundations/colors?section=surfaces' },
      { label: 'Product accents', path: '/foundations/colors?section=brand' },
      { label: 'Legacy color map', path: '/foundations/colors?section=legacy' },
    ],
  },
  {
    id: 'D-002',
    title: 'Product accent replaces product highlights',
    question: 'Saga highlights in blue and Mimir in cyan. Should selected and primary states share one color?',
    status: 'Decided',
    context: 'Highlights differ between the products and are used for selection, focus and primary actions.',
    outcome: 'Keep one semantic “product accent” role. Components use the role; each product sets its value (Saga blue, Mimir cyan).',
    consequences: ['Components never reference Saga blue or Mimir cyan directly', 'Previews in Tandem can switch accent per product'],
    owner: 'Core UI',
    date: '12 Nov',
    links: [
      { label: 'Saga blue', path: '/foundations/colors/brand-saga' },
      { label: 'Mimir', path: '/foundations/colors/brand-mimir' },
    ],
  },
  {
    id: 'D-003',
    title: 'Orange means warning — nothing else',
    question: 'Why is one of the items in the Saga top bar orange?',
    status: 'Decided',
    context: 'Saga uses orange for the remote clock, for required fields and for warnings. Mimir does not use orange.',
    outcome: 'Orange (color.status.warning) is reserved for warnings and P1 priority. Clocks use text colors; required fields use the required label and the invalid state.',
    consequences: ['Remove orange from the Saga clock', 'Required fields follow Colors → Form states'],
    owner: 'Core UI',
    date: '13 Nov',
    links: [
      { label: 'Warning', path: '/foundations/colors/status-warning' },
      { label: 'Form states', path: '/foundations/colors?section=form' },
      { label: 'App top bar', path: '/components/navigation/app-top-bar' },
    ],
  },
  {
    id: 'D-004',
    title: 'One secondary purple in Saga',
    question: 'Saga uses three different purples. Which one is right?',
    status: 'Decided',
    context: 'The Documentation bar, badges and highlights use three different purples.',
    outcome: 'Saga purple (color.accent.saga.purple) is the only secondary accent. Badges use its tinted badge tone.',
    owner: 'Core UI',
    date: '13 Nov',
    links: [
      { label: 'Saga purple', path: '/foundations/colors/accent-saga-purple' },
      { label: 'Status badge', path: '/components/data-display/status-badge' },
    ],
  },
  {
    id: 'D-005',
    title: 'Primary buttons use the product accent',
    question: 'Mimir’s “Create new…” dialog suddenly uses white buttons. What should the primary action look like?',
    status: 'Decided',
    context: 'Saga’s dialog uses a blue primary button; Mimir’s uses white “Publish” and “Create item” buttons.',
    outcome: 'Every dialog has exactly one primary button in the product accent, placed last in the footer after Cancel.',
    owner: 'Core UI',
    date: '14 Nov',
    links: [
      { label: 'Form dialog', path: '/components/layout/form-dialog' },
      { label: 'Primary Button', path: '/components/buttons/primary-button' },
    ],
  },
  {
    id: 'D-006',
    title: 'One scrim behind every dialog',
    question: 'Mimir darkens and blurs the page behind dialogs; Saga does not. Which one do we use?',
    status: 'Decided',
    context: 'The two products do the opposite of what they do on the main screens: Mimir is darker here.',
    outcome: 'All modals, drawers and form dialogs use elevation.scrim: rgba(11, 27, 37, 0.6) with an 8 px blur.',
    owner: 'Core UI',
    date: '14 Nov',
    links: [
      { label: 'Scrim', path: '/foundations/elevation/scrim' },
      { label: 'Form dialog', path: '/components/layout/form-dialog' },
    ],
  },
  {
    id: 'D-007',
    title: 'Default density',
    question: 'Mimir has more space around icons and fields; the new Saga is compressed. Which density is the default?',
    status: 'Proposed',
    context: 'Different icon and text sizes and spacing are one of the reasons the products feel different. The user menus show it most clearly.',
    options: ['Comfortable everywhere', 'Compact everywhere', 'Compact for tool views, comfortable for forms and settings'],
    outcome: 'Proposal: compact (28 px controls, 16 px icons) for lists, widgets and toolbars; comfortable (36 px, 20 px icons) for forms, dialogs and settings.',
    consequences: ['Mimir’s top bar and filters become compact', 'Saga’s dialogs become comfortable'],
    owner: 'Core UI · Saga · Mimir',
    date: '15 Nov',
    links: [{ label: 'Density tokens', path: '/foundations/spacing?section=density' }],
  },
  {
    id: 'D-008',
    title: 'Embedded widgets inherit the host font',
    question: 'A Mimir widget inside Saga clearly uses a different font than Saga’s own widgets.',
    status: 'Decided',
    context: 'Widgets from one product are shown inside the other. Today they bring their own font and sizes.',
    outcome: 'Widgets never bundle fonts or colors. They use the Widget shell and read type and color tokens from the host app.',
    owner: 'Core UI',
    date: '15 Nov',
    links: [
      { label: 'Widget shell', path: '/components/layout/widget-shell' },
      { label: 'Typography', path: '/foundations/typography' },
    ],
  },
  {
    id: 'D-009',
    title: 'Shared user menu structure',
    question: 'The user menus look and behave very differently. Should they match?',
    status: 'Decided',
    context: 'Saga’s menu is large with a red log out button; Mimir’s is compact with initials, email and a plain log out row.',
    outcome: 'One menu: profile, settings, help and feedback, change log, then a neutral “Log out” row and the version. Product-specific items go inside the existing sections.',
    owner: 'Core UI',
    date: '16 Nov',
    links: [{ label: 'User menu', path: '/components/navigation/user-menu' }],
  },
  {
    id: 'D-010',
    title: 'One search component, two widths',
    question: 'Mimir centers a wide search in the top bar; Saga has a search icon and searches inside widgets.',
    status: 'Decided',
    context: 'Global search is the most consistent control across the products, but placement differs.',
    outcome: 'Use the same Search field everywhere: wide in the App top bar, compact inside widgets.',
    owner: 'Core UI',
    date: '16 Nov',
    links: [
      { label: 'Search Field', path: '/components/inputs/search-field' },
      { label: 'App top bar', path: '/components/navigation/app-top-bar' },
    ],
  },
  {
    id: 'D-011',
    title: 'Adopt shared components in Saga’s remaining redesign',
    question: 'Saga’s main area with feeds and tabs has not been redesigned yet. Should it use the shared components?',
    status: 'Open',
    context: 'The new Saga UI changed backgrounds, icons and contrast, but the main section with all the feeds and tabs is unchanged.',
    options: ['Finish the Saga redesign first, then migrate', 'Build the remaining screens with the Widget shell and Workspace tabs now'],
    owner: 'Saga team',
    date: '18 Nov',
    links: [
      { label: 'Widget shell', path: '/components/layout/widget-shell' },
      { label: 'Workspace tabs', path: '/components/navigation/workspace-tabs' },
    ],
  },
]
