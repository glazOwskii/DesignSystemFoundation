export type ComponentEntry = {
  slug: string
  name: string
  category: string
  status: 'Stable' | 'Beta'
  description: string
  products: string[]
}

export const components: ComponentEntry[] = [
  {
    slug: 'modal',
    name: 'Modal',
    category: 'Overlays',
    status: 'Stable',
    description: 'A focused overlay for short tasks and important decisions.',
    products: ['Shared', 'Saga', 'Mimir'],
  },
  {
    slug: 'drawer',
    name: 'Drawer',
    category: 'Layout',
    status: 'Stable',
    description: 'A side panel for secondary content and multi-step editing without leaving the page.',
    products: ['Shared', 'Saga', 'Mimir'],
  },
  {
    slug: 'popover',
    name: 'Popover',
    category: 'Overlays',
    status: 'Stable',
    description: 'Lightweight contextual content anchored to a trigger.',
    products: ['Shared', 'Saga', 'Mimir'],
  },
  {
    slug: 'alert-dialog',
    name: 'Alert dialog',
    category: 'Overlays',
    status: 'Stable',
    description: 'Interrupts the user to confirm a destructive or irreversible action.',
    products: ['Shared', 'Saga'],
  },
]
