export type IconCategory = 'Navigation' | 'Actions' | 'Media' | 'Newsroom' | 'Status' | 'People'

export const iconCategories: IconCategory[] = ['Navigation', 'Actions', 'Media', 'Newsroom', 'Status', 'People']

export type LibraryIcon = {
  slug: string
  name: string
  /** Semantic token, e.g. `icon.publish`. */
  token: string
  /** Lucide component name (lucide-react export). */
  lucide: string
  category: IconCategory
  /** What the icon means in Saga and Mimir. */
  meaning: string
  avoid?: string[]
  keywords?: string[]
  /** How each product uses it today, when it differed before unifying. */
  saga?: string
  mimir?: string
  /** True when Saga and Mimir used different icons for this meaning before unifying. */
  differed?: boolean
}

/** Meanings where Saga and Mimir used different icons (from the product comparison). */
const DIFFERED = new Set(['search', 'more', 'filter', 'assets', 'clock', 'settings', 'logout'])

const i = (
  slug: string,
  name: string,
  lucide: string,
  category: IconCategory,
  meaning: string,
  extra: Partial<Pick<LibraryIcon, 'avoid' | 'keywords' | 'saga' | 'mimir'>> = {},
): LibraryIcon => ({ slug, name, token: `icon.${slug.replace(/-/g, '.')}`, lucide, category, meaning, differed: DIFFERED.has(slug), ...extra })

/** Curated, approved icons. Each icon has one meaning in both products. */
export const libraryIcons: LibraryIcon[] = [
  // Navigation
  i('home', 'Home', 'House', 'Navigation', 'The start page of the product.', { avoid: ['Organization or system settings'] }),
  i('search', 'Search', 'Search', 'Navigation', 'Search, both global and inside a widget.', {
    keywords: ['find', 'lookup'],
    saga: 'Was a separate icon in the top bar; now part of the search field.',
    mimir: 'Already a centered search field in the top bar.',
  }),
  i('menu', 'Menu', 'Menu', 'Navigation', 'Opens the navigation drawer on small screens.', { avoid: ['Lists or rundowns — use rundown'] }),
  i('more', 'More actions', 'Ellipsis', 'Navigation', 'Opens a menu with more actions for an item.', {
    keywords: ['dots', 'overflow', 'kebab'],
    saga: 'Used vertical dots (⋮) on widgets; now horizontal everywhere.',
    mimir: 'Uses horizontal dots (•••).',
  }),
  i('chevron-right', 'Chevron right', 'ChevronRight', 'Navigation', 'Goes to a detail page or the next level.', { avoid: ['Expanding in place — use chevron down'] }),
  i('chevron-down', 'Chevron down', 'ChevronDown', 'Navigation', 'Expands a section or opens a dropdown.', { keywords: ['expand', 'collapse', 'dropdown'] }),
  i('back', 'Back', 'ArrowLeft', 'Navigation', 'Returns to the previous page or step.'),
  i('external', 'External link', 'ExternalLink', 'Navigation', 'Opens a page outside the product in a new tab.'),
  i('sidebar', 'Sidebar', 'PanelLeft', 'Navigation', 'Shows or hides the left rail or a side panel.', { keywords: ['rail', 'panel'] }),
  i('grid-view', 'Grid view', 'LayoutGrid', 'Navigation', 'Switches a list to a grid of cards.', { keywords: ['layout', 'cards'] }),

  // Actions
  i('create', 'Create', 'Plus', 'Actions', 'Creates a new item, workspace or row.', { keywords: ['add', 'new'], avoid: ['Zooming in'] }),
  i('edit', 'Edit', 'Pencil', 'Actions', 'Edits the selected item.', { keywords: ['rename', 'change'] }),
  i('delete', 'Delete', 'Trash', 'Actions', 'Deletes an item. Always confirm with an alert dialog.', { keywords: ['remove', 'bin'], avoid: ['Removing a filter or chip — use close'] }),
  i('duplicate', 'Duplicate', 'Copy', 'Actions', 'Copies an item or copies a value to the clipboard.', { keywords: ['copy', 'clone'] }),
  i('share', 'Share', 'Share2', 'Actions', 'Shares an item with people or teams.'),
  i('download', 'Download', 'Download', 'Actions', 'Downloads a file to the device.'),
  i('upload', 'Upload', 'Upload', 'Actions', 'Uploads a file into the archive or a story.', {
    keywords: ['import'],
    mimir: 'Used per asset type in the filter list.',
  }),
  i('save', 'Save', 'Save', 'Actions', 'Saves changes when saving is not automatic.'),
  i('refresh', 'Refresh', 'RefreshCw', 'Actions', 'Reloads a widget, feed or list.', { keywords: ['reload', 'sync'] }),
  i('filter', 'Filter', 'ListFilter', 'Actions', 'Opens or applies filters.', {
    saga: 'Used a sliders icon on widgets; now the same filter icon.',
    mimir: 'Filter panel on the left of search results.',
  }),
  i('sort', 'Sort', 'ArrowUpDown', 'Actions', 'Changes the sort order of a list or column.'),
  i('close', 'Close', 'X', 'Actions', 'Closes a dialog or panel, or removes a chip.', { keywords: ['dismiss', 'remove'], avoid: ['Deleting content — use delete'] }),
  i('link', 'Link', 'Link', 'Actions', 'Copies or adds a link.'),
  i('undo', 'Undo', 'Undo2', 'Actions', 'Reverts the last action.'),

  // Media
  i('video', 'Video', 'Video', 'Media', 'A video asset or the video media type.', { keywords: ['clip', 'film'] }),
  i('image', 'Image', 'Image', 'Media', 'An image asset or the image media type.', { keywords: ['photo', 'picture'] }),
  i('audio', 'Audio', 'AudioLines', 'Media', 'An audio asset or the audio media type.', { keywords: ['sound', 'radio clip'] }),
  i('file', 'File', 'File', 'Media', 'A generic file or document asset.'),
  i('folder', 'Folder', 'Folder', 'Media', 'A folder in the archive.'),
  i('play', 'Play', 'Play', 'Media', 'Plays media or a preview.'),
  i('pause', 'Pause', 'Pause', 'Media', 'Pauses playing media.'),
  i('duration', 'Duration', 'Timer', 'Media', 'The duration of a clip or rundown item.', { keywords: ['length', 'time'] }),
  i('camera', 'Camera', 'Camera', 'Media', 'A camera source or capture.'),
  i('live', 'Live', 'Radio', 'Media', 'A live source or live broadcast.', { keywords: ['broadcast', 'on air'] }),

  // Newsroom
  i('story', 'Story', 'FileText', 'Newsroom', 'A story or article.', { saga: 'Main content type in Saga.' }),
  i('rundown', 'Rundown', 'ListOrdered', 'Newsroom', 'A rundown or running order.', { saga: 'Rundowns widget and Daily Rundowns workspace.' }),
  i('feed', 'Feed', 'Rss', 'Newsroom', 'An incoming news feed such as Reuters.', { saga: 'Feed widget.' }),
  i('assets', 'Assets', 'Library', 'Newsroom', 'A collection of media assets.', {
    saga: 'Assets widget had its own icon; now the same as Mimir.',
    mimir: 'Assets section in the filter list.',
  }),
  i('publish', 'Publish', 'Send', 'Newsroom', 'Publishes a story or asset to its channels.'),
  i('instance', 'Instance', 'Megaphone', 'Newsroom', 'A publishing instance or channel of a story.', { keywords: ['channel', 'distribution'] }),
  i('planning', 'Planning', 'CalendarDays', 'Newsroom', 'The planning calendar or a planned date.', { keywords: ['calendar', 'schedule'] }),
  i('task', 'Task', 'SquareCheckBig', 'Newsroom', 'A task or booking requirement.', { saga: 'Tasks widget.' }),
  i('breaking', 'Breaking', 'Zap', 'Newsroom', 'Breaking news and urgent stories.', { avoid: ['Performance or speed'] }),
  i('pitch', 'Pitch', 'Lightbulb', 'Newsroom', 'A story pitch or idea.'),
  i('archive', 'Archive', 'Archive', 'Newsroom', 'The archive, or archiving an item.', { mimir: 'Main content area in Mimir.' }),
  i('widget', 'Widget', 'LayoutDashboard', 'Newsroom', 'A dashboard or widget.'),
  i('clock', 'Clock', 'Clock', 'Newsroom', 'Time, deadlines and time zones.', { saga: 'Clocks used orange for remote time; now text colors.' }),

  // Status
  i('success', 'Success', 'CircleCheck', 'Status', 'A completed or successful state.', { avoid: ['Selected state — use a checkbox'] }),
  i('warning', 'Warning', 'TriangleExclamationPoint', 'Status', 'Needs attention but is not blocking. Paired with color.status.warning.'),
  i('error', 'Error', 'CircleX', 'Status', 'Something failed and needs action. Paired with color.status.critical.'),
  i('info', 'Info', 'Info', 'Status', 'Neutral information or a tip.'),
  i('locked', 'Locked', 'Lock', 'Status', 'Restricted access or a locked item.', { keywords: ['private', 'restricted'] }),
  i('loading', 'Loading', 'LoaderCircle', 'Status', 'Work in progress. Spins while loading.', { keywords: ['spinner', 'progress'] }),
  i('offline', 'Offline', 'WifiOff', 'Status', 'No connection or a source is offline.'),
  i('priority', 'Priority', 'Flag', 'Status', 'Marks priority, together with a P1–P3 badge.'),

  // People
  i('user', 'User', 'User', 'People', 'A person or user profile.'),
  i('team', 'Team', 'Users', 'People', 'A team, department or group of members.'),
  i('notifications', 'Notifications', 'Bell', 'People', 'Notifications, with an unread count when needed.', {
    saga: 'Bell with count in the top bar.',
    mimir: 'Bell in the top bar. Same icon and count style.',
  }),
  i('comment', 'Comment', 'MessageSquare', 'People', 'Comments and discussion.'),
  i('mention', 'Mention', 'AtSign', 'People', 'Mentions of a person.'),
  i('settings', 'Settings', 'Settings', 'People', 'User or system settings.', {
    saga: 'Filled cog in the user menu; now outline.',
    mimir: 'Outline cog in the user menu.',
  }),
  i('help', 'Help', 'CircleQuestionMark', 'People', 'Help center and support.'),
  i('logout', 'Log out', 'LogOut', 'People', 'Signs the user out. Shown as a neutral menu row.', { saga: 'Was a red button; now a neutral row.' }),
]

export function findIcon(slug: string | undefined) {
  return libraryIcons.find((x) => x.slug === slug)
}

/** Brand marks and channel logos. Placeholders until the real files are added. */
export const brandMarks: { name: string; kind: 'Product' | 'Channel'; glyph: string; bg: string; note: string }[] = [
  { name: 'Saga', kind: 'Product', glyph: 'S', bg: '#1479E8', note: 'Product mark on Saga blue.' },
  { name: 'Mimir', kind: 'Product', glyph: 'M', bg: '#42ADC1', note: 'Product mark on Mimir cyan.' },
  { name: 'X', kind: 'Channel', glyph: 'X', bg: '#000000', note: 'Channel logo.' },
  { name: 'TikTok', kind: 'Channel', glyph: 'T', bg: '#111111', note: 'Channel logo.' },
  { name: 'CMS', kind: 'Channel', glyph: 'C', bg: '#C2410C', note: 'Internal channel mark.' },
  { name: 'Instagram', kind: 'Channel', glyph: 'I', bg: '#C13584', note: 'Channel logo.' },
  { name: 'Facebook', kind: 'Channel', glyph: 'f', bg: '#1877F2', note: 'Channel logo.' },
  { name: 'Bluesky', kind: 'Channel', glyph: 'B', bg: '#0A7AFF', note: 'Channel logo.' },
  { name: 'Linear', kind: 'Channel', glyph: 'L', bg: '#E11D48', note: 'Linear TV channel mark.' },
  { name: 'Audio', kind: 'Channel', glyph: 'A', bg: '#8B18EE', note: 'Audio / radio channel mark.' },
]
