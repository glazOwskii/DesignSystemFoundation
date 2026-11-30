export type Scope = 'Shared' | 'Saga' | 'Mimir'

export type FoundationKind =
  | 'color'
  | 'typography'
  | 'spacing'
  | 'layout'
  | 'shape'
  | 'elevation'
  | 'icon'
  | 'motion'

export type Token = {
  slug: string
  name: string
  /** Design token path, e.g. `color.action.primary`. */
  token: string
  value: string
  description: string
  scope?: Scope
  /** Extra key/value specs shown on the detail page. */
  specs?: { label: string; value: string }[]
  use?: string[]
  avoid?: string[]
}

export type TokenGroup = {
  id: string
  name: string
  description: string
  tokens: Token[]
}

export type Foundation = {
  slug: string
  kind: FoundationKind
  name: string
  summary: string
  intro: string
  owner: string
  updated: string
  rules: { title: string; text: string }[]
  groups: TokenGroup[]
}

export const principles = [
  {
    title: 'Shared before special',
    text: 'Start from the shared foundation. A product-specific value is an exception that needs a reason, not a preference.',
  },
  {
    title: 'Calm surfaces, clear actions',
    text: 'Neutral surfaces carry the structure. Cyan is reserved for what people can act on or have selected.',
  },
  {
    title: 'Accessible by default',
    text: 'Every text and surface pairing meets WCAG 2.2 AA. If a token cannot pass contrast, it does not ship.',
  },
  {
    title: 'Tokens, never raw values',
    text: 'Reference a token instead of a hex code or pixel value, so one change reaches Saga and Mimir at the same time.',
  },
]

export const cssVar = (token: string) => `--tdm-${token.replace(/\./g, '-')}`

export const foundations: Foundation[] = [
  {
    slug: 'colors',
    kind: 'color',
    name: 'Colors',
    summary: 'Neutral surfaces for structure, cyan for action and selection, and status colors for feedback.',
    intro:
      'Our palette is deliberately quiet. Shared neutrals create depth and hierarchy, a single accent marks what is interactive, and status colors are used only to communicate state. Each product swaps in its own accent: cyan for Mimir, blue and purple for Saga.',
    owner: 'Core UI',
    updated: '4 days ago',
    rules: [
      { title: 'One accent per view', text: 'Use action.primary for the single most important action. Secondary actions use outlines.' },
      { title: 'Never rely on color alone', text: 'Pair status colors with an icon or label so meaning survives color blindness.' },
      { title: 'Layer, do not outline', text: 'Separate regions with surface steps first; add borders only when surfaces touch.' },
      { title: 'One neutral scale, two accents', text: 'Saga and Mimir share every surface and text color. Only the product accent differs — never the background.' },
      { title: 'Name colors by role', text: 'Use critical, warning, positive and info — not “Saga red” or “Mimir green”. Orange means warning and nothing else.' },
      { title: 'One secondary accent', text: 'Saga purple is the only secondary accent. Channel and tag colors use it instead of new purples.' },
    ],
    groups: [
      {
        id: 'surfaces',
        name: 'Surfaces',
        description: 'Background layers from the deepest frame to raised content.',
        tokens: [
          {
            slug: 'surface-sidebar',
            name: 'Sidebar',
            token: 'color.surface.sidebar',
            value: '#0B1B25',
            description: 'The deepest layer. Anchors persistent navigation.',
            use: ['Primary navigation and app frame', 'Full-bleed media backgrounds'],
            avoid: ['Content cards or form fields'],
          },
          {
            slug: 'surface-canvas',
            name: 'Canvas',
            token: 'color.surface.canvas',
            value: '#1F2A34',
            description: 'The default page background behind all content.',
            use: ['Page backgrounds', 'Empty states'],
            avoid: ['Placing canvas-colored cards on the canvas without a border'],
          },
          {
            slug: 'surface-sunken',
            name: 'Sunken',
            token: 'color.surface.sunken',
            value: '#202F39',
            description: 'Recessed areas that accept input.',
            use: ['Text inputs, selects and text areas', 'Code blocks'],
          },
          {
            slug: 'surface-raised',
            name: 'Raised',
            token: 'color.surface.raised',
            value: '#34434E',
            description: 'Grouped content that sits one step above the canvas.',
            use: ['Panels, side panels and list containers'],
          },
          {
            slug: 'surface-card',
            name: 'Card',
            token: 'color.surface.card',
            value: '#465560',
            description: 'Interactive cards and the highest content layer.',
            use: ['Clickable cards', 'Featured content'],
            avoid: ['Large areas of body text'],
          },
        ],
      },
      {
        id: 'text',
        name: 'Text',
        description: 'Foreground colors tuned for contrast on every surface.',
        tokens: [
          {
            slug: 'text-primary',
            name: 'Primary text',
            token: 'color.text.primary',
            value: '#EFF2F4',
            description: 'Headings, body copy and values.',
            use: ['Headings and body text', 'Input values'],
          },
          {
            slug: 'text-secondary',
            name: 'Secondary text',
            token: 'color.text.secondary',
            value: '#AEB9C0',
            description: 'Descriptions and supporting copy.',
            use: ['Descriptions under headings', 'Helper text'],
            avoid: ['Primary actions or critical information'],
          },
          {
            slug: 'text-muted',
            name: 'Muted text',
            token: 'color.text.muted',
            value: '#8E9DA6',
            description: 'Metadata, timestamps and placeholders.',
            use: ['Metadata and timestamps', 'Placeholders'],
            avoid: ['Text smaller than 12 px on card surfaces'],
          },
          {
            slug: 'text-on-action',
            name: 'On action',
            token: 'color.text.on-action',
            value: '#061B24',
            description: 'Text and icons placed on the primary action color.',
            use: ['Labels on primary buttons'],
          },
        ],
      },
      {
        id: 'accent',
        name: 'Action & accent',
        description: 'The cyan family. Reserved for interaction and selection.',
        tokens: [
          {
            slug: 'action-primary',
            name: 'Primary action',
            token: 'color.action.primary',
            value: '#00B9CC',
            description: 'The main call to action on a screen.',
            use: ['Primary buttons', 'Active toggles and checkboxes', 'Progress indicators'],
            avoid: ['Decorative illustrations', 'More than one primary button per view'],
          },
          {
            slug: 'accent-soft',
            name: 'Soft cyan',
            token: 'color.accent.soft',
            value: '#61D3DD',
            description: 'Eyebrows, links and accent icons.',
            use: ['Text links', 'Section eyebrows', 'Accent icons'],
          },
          {
            slug: 'accent-selected',
            name: 'Selected state',
            token: 'color.accent.selected',
            value: '#39D7E7',
            description: 'Foreground for selected navigation and focus rings.',
            use: ['Selected navigation label', 'Focus outlines'],
          },
          {
            slug: 'accent-surface',
            name: 'Accent surface',
            token: 'color.accent.surface',
            value: '#003F49',
            description: 'Background for selected items.',
            use: ['Selected navigation rows', 'Selected table rows'],
          },
          {
            slug: 'accent-subtle',
            name: 'Subtle accent',
            token: 'color.accent.subtle',
            value: '#174C51',
            description: 'Low-emphasis pills and counters.',
            use: ['Count pills', 'Informational badges'],
          },
        ],
      },
      {
        id: 'status',
        name: 'Status',
        description: 'Feedback colors. Always paired with an icon or a label.',
        tokens: [
          {
            slug: 'status-positive',
            name: 'Positive',
            token: 'color.status.positive',
            value: '#2ADFB1',
            description: 'Success, stable and completed states.',
            use: ['Success toasts', 'Stable component badges'],
          },
          {
            slug: 'status-warning',
            name: 'Warning',
            token: 'color.status.warning',
            value: '#F5B94A',
            description: 'Situations that need attention but are not blocking. The only orange in the system.',
            use: ['Warning banners', 'Deprecated badges', 'Priority P1 badges'],
            avoid: ['Decoration or highlights', 'Required fields — use the required marker and text instead', 'Clocks or time zones'],
          },
          {
            slug: 'status-critical',
            name: 'Critical',
            token: 'color.status.critical',
            value: '#FF5580',
            description: 'Errors and destructive actions.',
            use: ['Validation errors', 'Destructive buttons'],
            avoid: ['Marketing highlights'],
          },
          {
            slug: 'status-info',
            name: 'Info',
            token: 'color.status.info',
            value: '#6BC9D6',
            description: 'Neutral information and tips.',
            use: ['Informational callouts'],
          },
        ],
      },
      {
        id: 'form',
        name: 'Form states',
        description: 'One set of field colors for both products. Replaces Saga orange required fields and Mimir dark fields.',
        tokens: [
          { slug: 'field-background', name: 'Field', token: 'color.field.background', value: '#202F39', description: 'Background of text fields, selects and text areas.', use: ['Inputs in forms and dialogs'] },
          { slug: 'field-border', name: 'Field border', token: 'color.field.border', value: '#63727C', description: 'Default field outline. Meets 3:1 against the field and form surface.' },
          { slug: 'field-focus', name: 'Focus', token: 'color.field.focus', value: '#39D7E7', description: 'Focused field border and focus ring. Product accent may override.', specs: [{ label: 'Alias of', value: 'color.accent.selected' }] },
          { slug: 'field-invalid', name: 'Invalid', token: 'color.field.invalid', value: '#FF5580', description: 'Border and message for fields with an error, including empty required fields after submit.', specs: [{ label: 'Alias of', value: 'color.status.critical' }], avoid: ['Showing errors before the user has interacted'] },
          { slug: 'field-disabled', name: 'Disabled', token: 'color.field.disabled', value: '#2A3843', description: 'Background for disabled and read-only fields. Text uses color.text.muted.' },
        ],
      },
      {
        id: 'brand',
        name: 'Product accents',
        description: 'Semantic product accent. Mimir uses cyan, Saga uses blue with a purple secondary. The only colors that differ between the products.',
        tokens: [
          {
            slug: 'brand-mimir',
            name: 'Mimir',
            token: 'color.accent.mimir',
            value: '#42ADC1',
            scope: 'Mimir',
            description: 'Mimir product accent. Selected states, focus and the primary action inside Mimir.',
            specs: [{ label: 'Replaces', value: 'color.brand.mimir' }],
            use: ['Primary actions in Mimir', 'Selected rows and active tabs in Mimir', 'Mimir product mark'],
            avoid: ['Inside Saga screens', 'Large background areas'],
          },
          {
            slug: 'accent-mimir-subtle',
            name: 'Mimir light',
            token: 'color.accent.mimir.subtle',
            value: '#82C7D3',
            scope: 'Mimir',
            description: 'Lighter Mimir accent for text links, icons and badges on dark surfaces.',
            use: ['Links and icon accents in Mimir', 'Media-type badges'],
            avoid: ['Button backgrounds'],
          },
          {
            slug: 'brand-saga',
            name: 'Saga blue',
            token: 'color.accent.saga.blue',
            value: '#1479E8',
            scope: 'Saga',
            description: 'Saga product accent. Selected states, focus and the primary action inside Saga.',
            specs: [{ label: 'Replaces', value: 'color.brand.saga' }, { label: 'Text on top', value: '#FFFFFF' }],
            use: ['Primary actions in Saga', 'Active planning tabs', 'Saga product mark'],
            avoid: ['Inside Mimir screens', 'Dark text on top — use white'],
          },
          {
            slug: 'accent-saga-purple',
            name: 'Saga purple',
            token: 'color.accent.saga.purple',
            value: '#8B18EE',
            scope: 'Saga',
            description: 'Secondary Saga accent for channels, tags and highlights.',
            use: ['Channel badges such as TV', 'Highlights in planning views'],
            avoid: ['Primary actions', 'Status — use status colors'],
          },
        ],
      },
    ],
  },
  {
    slug: 'typography',
    kind: 'typography',
    name: 'Typography',
    summary: 'Inter in three weights and a nine-step scale for every heading, paragraph and label.',
    intro:
      'Inter is our only typeface. A tight scale and three weights keep both products consistent, and every step has a line height on the 4 px grid.',
    owner: 'Core UI',
    updated: '2 weeks ago',
    rules: [
      { title: 'One H1 per page', text: 'Use Heading 1 once. Use lower heading steps to build hierarchy, not bold body text.' },
      { title: 'Keep lines readable', text: 'Limit body text to 60–75 characters per line.' },
      { title: 'Sentence case', text: 'Write headings, buttons and labels in sentence case. Only overlines are uppercase.' },
      { title: 'Embedded widgets inherit', text: 'A Mimir widget inside Saga (and the other way round) uses the host’s font tokens. Never bundle a font with a widget.' },
    ],
    groups: [
      {
        id: 'families',
        name: 'Typeface',
        description: 'Inter, loaded as a variable font.',
        tokens: [
          {
            slug: 'weight-regular',
            name: 'Inter Regular',
            token: 'font.weight.regular',
            value: '400',
            description: 'Body text, descriptions and input values.',
            specs: [{ label: 'Family', value: 'Inter, system-ui, sans-serif' }],
          },
          {
            slug: 'weight-semibold',
            name: 'Inter Semi Bold',
            token: 'font.weight.semibold',
            value: '600',
            description: 'Headings, labels and buttons.',
            specs: [{ label: 'Family', value: 'Inter, system-ui, sans-serif' }],
          },
          {
            slug: 'weight-bold',
            name: 'Inter Bold',
            token: 'font.weight.bold',
            value: '700',
            description: 'Page titles, overlines and emphasis in dense data.',
            specs: [{ label: 'Family', value: 'Inter, system-ui, sans-serif' }],
          },
        ],
      },
      {
        id: 'scale',
        name: 'Type scale',
        description: 'Size / line height · weight. Use the role, not the size.',
        tokens: [
          { slug: 'display', name: 'Display', token: 'type.display', value: '40/48', description: 'Marketing and empty-state headlines.', specs: [{ label: 'Weight', value: 'Semi Bold 600' }, { label: 'Letter spacing', value: '-1%' }] },
          { slug: 'heading-1', name: 'Heading 1', token: 'type.heading.1', value: '32/40', description: 'Page titles. Once per page.', specs: [{ label: 'Weight', value: 'Bold 700' }, { label: 'Letter spacing', value: '-0.5%' }] },
          { slug: 'heading-2', name: 'Heading 2', token: 'type.heading.2', value: '24/32', description: 'Section titles.', specs: [{ label: 'Weight', value: 'Semi Bold 600' }, { label: 'Letter spacing', value: '-0.5%' }] },
          { slug: 'heading-3', name: 'Heading 3', token: 'type.heading.3', value: '20/28', description: 'Card and panel titles.', specs: [{ label: 'Weight', value: 'Semi Bold 600' }, { label: 'Letter spacing', value: '0' }] },
          { slug: 'body-large', name: 'Body large', token: 'type.body.large', value: '18/28', description: 'Intro paragraphs and lead text.', specs: [{ label: 'Weight', value: 'Regular 400' }, { label: 'Letter spacing', value: '0' }] },
          { slug: 'body', name: 'Body', token: 'type.body.default', value: '16/24', description: 'Default paragraph text.', specs: [{ label: 'Weight', value: 'Regular 400' }, { label: 'Letter spacing', value: '0' }] },
          { slug: 'label', name: 'Label', token: 'type.label', value: '14/20', description: 'Form labels, buttons and tabs.', specs: [{ label: 'Weight', value: 'Semi Bold 600' }, { label: 'Letter spacing', value: '+0.5%' }] },
          { slug: 'caption', name: 'Caption', token: 'type.caption', value: '12/16', description: 'Metadata, helper text and timestamps.', specs: [{ label: 'Weight', value: 'Regular 400' }, { label: 'Letter spacing', value: '+1%' }] },
          { slug: 'dense-body', name: 'Dense body', token: 'type.dense.body', value: '13/20', description: 'Default text in tool views: lists, tables, widgets and inspectors.', specs: [{ label: 'Weight', value: 'Regular 400' }, { label: 'Letter spacing', value: '0' }] },
          { slug: 'dense-label', name: 'Dense label', token: 'type.dense.label', value: '13/18', description: 'Labels, tabs and buttons in compact density.', specs: [{ label: 'Weight', value: 'Semi Bold 600' }, { label: 'Letter spacing', value: '+0.5%' }] },
          { slug: 'overline', name: 'Overline', token: 'type.overline', value: '11/16', description: 'Section eyebrows. Always uppercase.', specs: [{ label: 'Weight', value: 'Bold 700' }, { label: 'Letter spacing', value: '+8%' }] },
        ],
      },
    ],
  },
  {
    slug: 'spacing',
    kind: 'spacing',
    name: 'Spacing',
    summary: 'A 4-point scale for gaps, padding and rhythm, with semantic aliases for common layouts.',
    intro:
      'All spacing is a multiple of 4 px. Use the semantic aliases when one fits, so intent stays readable in code and design files.',
    owner: 'Core UI',
    updated: '1 month ago',
    rules: [
      { title: 'Related things sit closer', text: 'Space inside a group is always smaller than space between groups.' },
      { title: 'Stay on the scale', text: 'If a value is not on the scale, round to the nearest step rather than inventing one.' },
      { title: 'Prefer gap over margin', text: 'Use flex or grid gap so spacing is owned by the parent, not the child.' },
      { title: 'Pick a density, not a size', text: 'Choose compact or comfortable for a view and let the tokens set heights, icons and padding. Do not shrink single components.' },
    ],
    groups: [
      {
        id: 'scale',
        name: 'Scale',
        description: 'Base steps. Token number × 4 = pixels.',
        tokens: [
          { slug: 'space-1', name: 'Space 1', token: 'space.1', value: '4px', description: 'Icon-to-label gaps and tight inline spacing.' },
          { slug: 'space-2', name: 'Space 2', token: 'space.2', value: '8px', description: 'Gaps between related controls.' },
          { slug: 'space-3', name: 'Space 3', token: 'space.3', value: '12px', description: 'Control padding and list item gaps.' },
          { slug: 'space-4', name: 'Space 4', token: 'space.4', value: '16px', description: 'Card padding and form field gaps.' },
          { slug: 'space-6', name: 'Space 6', token: 'space.6', value: '24px', description: 'Panel padding and gaps between cards.' },
          { slug: 'space-8', name: 'Space 8', token: 'space.8', value: '32px', description: 'Gaps between page sections.' },
          { slug: 'space-12', name: 'Space 12', token: 'space.12', value: '48px', description: 'Large section breaks.' },
          { slug: 'space-16', name: 'Space 16', token: 'space.16', value: '64px', description: 'Page-level top and bottom padding.' },
        ],
      },
      {
        id: 'semantic',
        name: 'Semantic aliases',
        description: 'Named by intent. They point to a scale step.',
        tokens: [
          { slug: 'inset-control', name: 'Control inset', token: 'space.inset.control', value: '12px', description: 'Horizontal padding inside buttons and inputs.', specs: [{ label: 'Alias of', value: 'space.3' }] },
          { slug: 'inset-card', name: 'Card inset', token: 'space.inset.card', value: '16px', description: 'Padding inside cards.', specs: [{ label: 'Alias of', value: 'space.4' }] },
          { slug: 'inset-panel', name: 'Panel inset', token: 'space.inset.panel', value: '24px', description: 'Padding inside panels, dialogs and drawers.', specs: [{ label: 'Alias of', value: 'space.6' }] },
          { slug: 'gap-stack', name: 'Stack gap', token: 'space.gap.stack', value: '8px', description: 'Vertical gap between stacked related items.', specs: [{ label: 'Alias of', value: 'space.2' }] },
          { slug: 'gap-section', name: 'Section gap', token: 'space.gap.section', value: '32px', description: 'Vertical gap between page sections.', specs: [{ label: 'Alias of', value: 'space.8' }] },
        ],
      },
      {
        id: 'density',
        name: 'Density',
        description: 'Control sizes for the two densities. Compact is the default for tool views in both products; comfortable is for forms and settings.',
        tokens: [
          { slug: 'control-compact', name: 'Control height · compact', token: 'size.control.compact', value: '28px', description: 'Buttons, inputs and tabs in lists, toolbars and widgets.', specs: [{ label: 'Icon size', value: '16px' }, { label: 'Type', value: 'type.dense.label' }] },
          { slug: 'control-comfortable', name: 'Control height · comfortable', token: 'size.control.comfortable', value: '36px', description: 'Buttons and inputs in forms, dialogs and settings.', specs: [{ label: 'Icon size', value: '20px' }, { label: 'Type', value: 'type.label' }] },
          { slug: 'row-compact', name: 'Row height · compact', token: 'size.row.compact', value: '40px', description: 'Rows in feeds, rundowns and asset lists.' },
          { slug: 'row-comfortable', name: 'Row height · comfortable', token: 'size.row.comfortable', value: '56px', description: 'Rows with a thumbnail or two lines of metadata.' },
          { slug: 'icon-compact', name: 'Icon · compact', token: 'icon.size.compact', value: '16px', description: 'Icons in compact controls and the top bar.', specs: [{ label: 'Alias of', value: 'icon.size.md' }] },
          { slug: 'icon-comfortable', name: 'Icon · comfortable', token: 'icon.size.comfortable', value: '20px', description: 'Icons in comfortable controls and the rail.', specs: [{ label: 'Alias of', value: 'icon.size.lg' }] },
        ],
      },
    ],
  },
  {
    slug: 'layout',
    kind: 'layout',
    name: 'Layout & grid',
    summary: 'Breakpoints, a 12-column grid and content widths that keep screens aligned across products.',
    intro:
      'Both products use the same responsive grid. Content snaps to 12 columns with fixed gutters, and the sidebar collapses below the large breakpoint.',
    owner: 'Core UI',
    updated: '3 weeks ago',
    rules: [
      { title: 'Design mobile last, test it first', text: 'Every screen must work at the small breakpoint before it ships.' },
      { title: 'Respect the max width', text: 'Text-heavy pages never exceed the content max width, even on wide screens.' },
    ],
    groups: [
      {
        id: 'breakpoints',
        name: 'Breakpoints',
        description: 'Minimum viewport widths.',
        tokens: [
          { slug: 'bp-sm', name: 'Small', token: 'breakpoint.sm', value: '640px', description: 'Large phones. Single column.' },
          { slug: 'bp-md', name: 'Medium', token: 'breakpoint.md', value: '768px', description: 'Tablets. Two-column layouts begin.' },
          { slug: 'bp-lg', name: 'Large', token: 'breakpoint.lg', value: '1024px', description: 'Laptops. Persistent sidebar appears.' },
          { slug: 'bp-xl', name: 'Extra large', token: 'breakpoint.xl', value: '1280px', description: 'Desktops. Full multi-column layouts.' },
        ],
      },
      {
        id: 'grid',
        name: 'Grid & widths',
        description: 'Column structure and fixed widths.',
        tokens: [
          { slug: 'grid-columns', name: 'Columns', token: 'grid.columns', value: '12', description: 'Columns at medium and up. Four at small.' },
          { slug: 'grid-gutter', name: 'Gutter', token: 'grid.gutter', value: '24px', description: 'Space between columns. 16 px at small.' },
          { slug: 'content-max', name: 'Content max width', token: 'layout.content.max', value: '1200px', description: 'Maximum width of page content.' },
          { slug: 'sidebar-width', name: 'Sidebar width', token: 'layout.sidebar.width', value: '240px', description: 'Expanded navigation sidebar.' },
          { slug: 'rail-width', name: 'Rail width', token: 'layout.rail.width', value: '64px', description: 'Collapsed navigation rail with icon-only nav items. Shared by Saga and Mimir.' },
          { slug: 'inspector-width', name: 'Inspector width', token: 'layout.inspector.width', value: '360px', description: 'Detail panel for metadata (Mimir) and story planning (Saga).' },
        ],
      },
    ],
  },
  {
    slug: 'shape',
    kind: 'shape',
    name: 'Corners & borders',
    summary: 'Corner radii by element size and border widths for dividers, outlines and focus.',
    intro:
      'Radius grows with the size of the element: small parts are crisp, large containers are soft. Borders are thin and low contrast, except for focus.',
    owner: 'Core UI',
    updated: '1 month ago',
    rules: [
      { title: 'Nest radii correctly', text: 'An inner radius equals the outer radius minus the padding between them.' },
      { title: 'Focus is never optional', text: 'Every interactive element shows the 2 px focus ring on keyboard focus.' },
    ],
    groups: [
      {
        id: 'radius',
        name: 'Radius',
        description: 'Choose by element size.',
        tokens: [
          { slug: 'radius-sm', name: 'Small', token: 'radius.sm', value: '4px', description: 'Tags, badges and checkboxes.' },
          { slug: 'radius-md', name: 'Medium', token: 'radius.md', value: '8px', description: 'Buttons, inputs and selects.' },
          { slug: 'radius-lg', name: 'Large', token: 'radius.lg', value: '12px', description: 'Cards and list containers.' },
          { slug: 'radius-xl', name: 'Extra large', token: 'radius.xl', value: '16px', description: 'Panels, dialogs and drawers.' },
          { slug: 'radius-full', name: 'Full', token: 'radius.full', value: '999px', description: 'Pills, avatars and status dots.' },
        ],
      },
      {
        id: 'borders',
        name: 'Border widths',
        description: 'Stroke weights for lines and outlines.',
        tokens: [
          { slug: 'border-default', name: 'Default', token: 'border.width.default', value: '1px', description: 'Dividers, card and input borders.', specs: [{ label: 'Color', value: 'color.border.default' }] },
          { slug: 'border-outline', name: 'Outline', token: 'border.width.outline', value: '1.5px', description: 'Secondary buttons and selected cards.', specs: [{ label: 'Color', value: '#B5C3CD at 32% opacity' }] },
          { slug: 'border-focus', name: 'Focus ring', token: 'border.width.focus', value: '2px', description: 'Keyboard focus indicator, offset by 2 px.', specs: [{ label: 'Color', value: 'color.accent.selected' }] },
        ],
      },
    ],
  },
  {
    slug: 'elevation',
    kind: 'elevation',
    name: 'Elevation',
    summary: 'Shadow levels and z-index layers that explain what sits above what.',
    intro:
      'On dark surfaces, elevation comes mostly from lighter surfaces. Shadows support the effect for floating elements, and z-index layers keep stacking predictable.',
    owner: 'Core UI',
    updated: '2 months ago',
    rules: [
      { title: 'Lighter means higher', text: 'Raise an element by stepping up a surface color before reaching for a shadow.' },
      { title: 'Use the layer tokens', text: 'Never hard-code z-index values. Pick the layer that describes the element.' },
      { title: 'One scrim for every dialog', text: 'Dim and blur the page behind every modal the same way in both products.' },
    ],
    groups: [
      {
        id: 'shadows',
        name: 'Shadows',
        description: 'From resting to modal.',
        tokens: [
          { slug: 'elevation-0', name: 'Flat', token: 'elevation.0', value: 'none', description: 'Content resting on its surface.' },
          { slug: 'elevation-1', name: 'Raised', token: 'elevation.1', value: '0 1px 2px rgba(0,0,0,0.24)', description: 'Cards that respond to hover.' },
          { slug: 'elevation-2', name: 'Floating', token: 'elevation.2', value: '0 8px 24px rgba(0,0,0,0.32)', description: 'Popovers, menus and tooltips.' },
          { slug: 'elevation-3', name: 'Modal', token: 'elevation.3', value: '0 16px 40px rgba(0,0,0,0.40)', description: 'Dialogs and drawers.' },
        ],
      },
      {
        id: 'layers',
        name: 'Layers',
        description: 'z-index values for stacking contexts.',
        tokens: [
          { slug: 'layer-dropdown', name: 'Dropdown', token: 'layer.dropdown', value: '1000', description: 'Menus and select lists.' },
          { slug: 'layer-sticky', name: 'Sticky', token: 'layer.sticky', value: '1100', description: 'Sticky headers and toolbars.' },
          { slug: 'layer-modal', name: 'Modal', token: 'layer.modal', value: '1300', description: 'Dialogs and their backdrop.' },
          { slug: 'layer-toast', name: 'Toast', token: 'layer.toast', value: '1400', description: 'Notifications above everything else.' },
        ],
      },
      {
        id: 'overlay',
        name: 'Overlay',
        description: 'The backdrop behind dialogs and drawers. Replaces the different Saga and Mimir treatments.',
        tokens: [
          { slug: 'scrim', name: 'Scrim', token: 'elevation.scrim', value: 'rgba(11, 27, 37, 0.6) · blur 8px', description: 'Dims and blurs the page behind modals, drawers and the form dialog.', specs: [{ label: 'Color', value: 'rgba(11, 27, 37, 0.6)' }, { label: 'Backdrop filter', value: 'blur(8px)' }, { label: 'Layer', value: 'layer.modal' }], use: ['Form dialogs', 'Modals and alert dialogs', 'Drawers'], avoid: ['Popovers and menus — they need no scrim'] },
        ],
      },
    ],
  },
  {
    slug: 'iconography',
    kind: 'icon',
    name: 'Iconography',
    summary: 'A curated library of Lucide outline icons, one meaning per icon, in four sizes with one stroke weight.',
    intro:
      'Saga and Mimir share one curated set of Lucide outline icons. Each icon has a single meaning in both products, so the same action always looks the same. Icons support labels; they rarely replace them.',
    owner: 'Core UI',
    updated: '3 weeks ago',
    rules: [
      { title: 'Label icon-only buttons', text: 'Every icon-only button needs an accessible name and a tooltip.' },
      { title: 'Match text color', text: 'Icons inherit the color of the text next to them unless they show status.' },
      { title: 'One icon, one meaning', text: 'Use the approved icon for a meaning in both products. Request a new icon instead of reusing one for something else.' },
      { title: 'Logos are not icons', text: 'Product marks and channel logos keep their own colors and are never redrawn in the icon style.' },
    ],
    groups: [
      {
        id: 'sizes',
        name: 'Sizes',
        description: 'Pick the size that matches the adjacent text.',
        tokens: [
          { slug: 'icon-sm', name: 'Small', token: 'icon.size.sm', value: '14px', description: 'Inside tags, captions and dense tables.' },
          { slug: 'icon-md', name: 'Medium', token: 'icon.size.md', value: '16px', description: 'Default. Buttons, inputs and navigation. Used by compact density.', specs: [{ label: 'Alias', value: 'icon.size.compact' }] },
          { slug: 'icon-lg', name: 'Large', token: 'icon.size.lg', value: '20px', description: 'Card headers, empty states and comfortable density.', specs: [{ label: 'Alias', value: 'icon.size.comfortable' }] },
          { slug: 'icon-xl', name: 'Extra large', token: 'icon.size.xl', value: '24px', description: 'Feature highlights only.' },
        ],
      },
      {
        id: 'stroke',
        name: 'Stroke',
        description: 'One weight for the whole set.',
        tokens: [
          { slug: 'icon-stroke', name: 'Stroke width', token: 'icon.stroke', value: '1.7px', description: 'Measured on the 24 px grid; scales with the icon.' },
        ],
      },
    ],
  },
  {
    slug: 'motion',
    kind: 'motion',
    name: 'Motion',
    summary: 'Durations and easing curves that make transitions feel quick, calm and purposeful.',
    intro:
      'Motion explains change. It should be fast enough to never block, and it must respect the reduced-motion setting.',
    owner: 'Core UI',
    updated: '2 months ago',
    rules: [
      { title: 'Respect reduced motion', text: 'With prefers-reduced-motion, replace movement with an instant change or a fade.' },
      { title: 'Enter slower, exit faster', text: 'Elements that appear use base duration; elements that leave use fast.' },
    ],
    groups: [
      {
        id: 'duration',
        name: 'Duration',
        description: 'How long a transition takes.',
        tokens: [
          { slug: 'duration-fast', name: 'Fast', token: 'motion.duration.fast', value: '120ms', description: 'Hover, press and exit transitions.' },
          { slug: 'duration-base', name: 'Base', token: 'motion.duration.base', value: '200ms', description: 'Most enter transitions and toggles.' },
          { slug: 'duration-slow', name: 'Slow', token: 'motion.duration.slow', value: '320ms', description: 'Dialogs, drawers and page-level change.' },
        ],
      },
      {
        id: 'easing',
        name: 'Easing',
        description: 'How a transition accelerates.',
        tokens: [
          { slug: 'ease-standard', name: 'Standard', token: 'motion.ease.standard', value: 'cubic-bezier(0.2, 0, 0, 1)', description: 'Elements moving within the screen.' },
          { slug: 'ease-enter', name: 'Enter', token: 'motion.ease.enter', value: 'cubic-bezier(0, 0, 0.2, 1)', description: 'Elements appearing on screen.' },
          { slug: 'ease-exit', name: 'Exit', token: 'motion.ease.exit', value: 'cubic-bezier(0.4, 0, 1, 1)', description: 'Elements leaving the screen.' },
        ],
      },
    ],
  },
]

/** True when a token belongs only to the product the user is not building for. */
export function isOtherProduct(token: Token, product: Scope) {
  return Boolean(token.scope && token.scope !== 'Shared' && token.scope !== product)
}

export const tokenCount = (f: Foundation) => f.groups.reduce((n, g) => n + g.tokens.length, 0)

export function findFoundation(slug: string) {
  return foundations.find((f) => f.slug === slug)
}

export function findToken(foundation: Foundation, slug: string) {
  for (const group of foundation.groups) {
    const token = group.tokens.find((t) => t.slug === slug)
    if (token) return { group, token }
  }
  return undefined
}

/* Legacy color map ---------------------------------------------------- */

export type LegacyColor = {
  product: 'Saga' | 'Mimir'
  name: string
  /** Approximate value sampled from screenshots of the current apps. */
  legacy: string
  /** Foundation token slug in Colors that replaces it. */
  replacement: string
  note?: string
}

/** Current product colors and the Tandem token that replaces each one. Values are approximate. */
export const legacyColors: LegacyColor[] = [
  { product: 'Saga', name: 'Saga bg', legacy: '#0D1117', replacement: 'surface-sidebar', note: 'Use the shared surface scale; Saga is no longer darker than Mimir.' },
  { product: 'Mimir', name: 'Mimir bg', legacy: '#111A22', replacement: 'surface-sidebar' },
  { product: 'Mimir', name: 'Mimir grå', legacy: '#222A33', replacement: 'surface-canvas' },
  { product: 'Mimir', name: 'Mimir lys grå', legacy: '#4E5964', replacement: 'surface-card' },
  { product: 'Saga', name: 'Saga Ikon', legacy: '#B9BABC', replacement: 'text-secondary', note: 'Icons use text colors, not a separate icon gray.' },
  { product: 'Mimir', name: 'Mimir grå tekst', legacy: '#B4BEC6', replacement: 'text-secondary' },
  { product: 'Mimir', name: 'Mimir hvit tekst', legacy: '#EEF0F0', replacement: 'text-primary' },
  { product: 'Saga', name: 'Saga Highlight', legacy: '#0076F5', replacement: 'brand-saga', note: 'Saga accent. Primary buttons, selection and focus in Saga.' },
  { product: 'Mimir', name: 'Mimir highlight', legacy: '#38AFC7', replacement: 'brand-mimir', note: 'Mimir accent. Replaces white primary buttons in Mimir dialogs.' },
  { product: 'Mimir', name: 'Mimir cyan tekst', legacy: '#88CAD6', replacement: 'accent-mimir-subtle' },
  { product: 'Mimir', name: 'Mimir lys cyan', legacy: '#78E7FA', replacement: 'accent-selected' },
  { product: 'Mimir', name: 'Mimir mørk cyan', legacy: '#0D3540', replacement: 'accent-surface' },
  { product: 'Saga', name: 'Saga Rød', legacy: '#FF3A4B', replacement: 'status-critical', note: 'One critical red for both products.' },
  { product: 'Mimir', name: 'Mimir rød', legacy: '#F96582', replacement: 'status-critical' },
  { product: 'Saga', name: 'Saga varsel', legacy: '#FF9100', replacement: 'status-warning', note: 'Orange is only for warnings — not for clocks, required fields or decoration.' },
  { product: 'Mimir', name: 'Mimir grønn', legacy: '#6EDBB4', replacement: 'status-positive' },
  { product: 'Saga', name: 'Saga lilla (Documentation bar)', legacy: '#8B00FF', replacement: 'accent-saga-purple', note: 'Three Saga purples become one secondary accent.' },
  { product: 'Saga', name: 'Saga lilla (badges)', legacy: '#66347E', replacement: 'accent-saga-purple' },
  { product: 'Saga', name: 'Saga lilla (highlight)', legacy: '#B42EF7', replacement: 'accent-saga-purple' },
]
