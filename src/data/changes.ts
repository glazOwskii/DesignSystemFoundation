import type { Scope } from './foundations'

export type ChangeKind = 'New' | 'Updated' | 'Deprecated'

export type Change = {
  id: string
  kind: ChangeKind
  title: string
  detail: string
  scope: Scope
  area: 'Component' | 'Token' | 'Foundation'
  date: string
  path: string
}

/** Release notes for the shared library, newest first. */
export const changes: Change[] = [
  {
    id: 'modal-progress',
    kind: 'New',
    title: 'Modal · Progress variant',
    detail: 'Non-blocking progress for long-running tasks.',
    scope: 'Shared',
    area: 'Component',
    date: '2 days ago',
    path: '/components?c=modal',
  },
  {
    id: 'status-warning',
    kind: 'New',
    title: 'color.status.warning',
    detail: 'Amber for non-blocking warnings and deprecations.',
    scope: 'Shared',
    area: 'Token',
    date: '4 days ago',
    path: '/foundations/colors/status-warning',
  },
  {
    id: 'saga-mark',
    kind: 'Updated',
    title: 'Saga mark',
    detail: 'Tile color aligned with action.primary.',
    scope: 'Saga',
    area: 'Token',
    date: '5 days ago',
    path: '/foundations/colors/brand-saga',
  },
  {
    id: 'mimir-mark',
    kind: 'Updated',
    title: 'Mimir mark',
    detail: 'Lighter cyan for better contrast on the sidebar.',
    scope: 'Mimir',
    area: 'Token',
    date: '6 days ago',
    path: '/foundations/colors/brand-mimir',
  },
  {
    id: 'alert-danger',
    kind: 'Deprecated',
    title: 'Alert dialog · “danger” variant',
    detail: 'Use color.status.critical instead. Removal in v4.',
    scope: 'Shared',
    area: 'Component',
    date: '1 week ago',
    path: '/components?c=alert-dialog',
  },
  {
    id: 'drawer-mimir',
    kind: 'New',
    title: 'Drawer · Side-sheet layout',
    detail: 'Wide editing drawer used in Mimir workspaces.',
    scope: 'Mimir',
    area: 'Component',
    date: '2 weeks ago',
    path: '/components?c=drawer',
  },
  {
    id: 'spacing-aliases',
    kind: 'Updated',
    title: 'Spacing · Semantic aliases',
    detail: 'Control, card and panel insets now have named tokens.',
    scope: 'Shared',
    area: 'Foundation',
    date: '2 weeks ago',
    path: '/foundations/spacing',
  },
  {
    id: 'saga-alert',
    kind: 'Updated',
    title: 'Alert dialog · Saga confirmation copy',
    detail: 'Saga uses “Discard changes” instead of “Delete”.',
    scope: 'Saga',
    area: 'Component',
    date: '3 weeks ago',
    path: '/components?c=alert-dialog',
  },
]

export const systemVersion = 'v3.2'
