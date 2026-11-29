import { useEffect, useState } from 'react'
import { components } from './data/components'
import { Header } from './components/shell/Header'
import { Sidebar, type Product } from './components/shell/Sidebar'
import { GUIDE_KEY, GettingStartedPanel } from './components/GettingStarted'
import { Breadcrumbs, Page, PageHeader, PrimaryButton } from './components/ui'
import { findFoundation, findToken, type Scope } from './data/foundations'
import { href, useRoute, type Route } from './lib/router'
import { recordVisit, useStored } from './lib/storage'
import { Components } from './pages/Components'
import { Contribute } from './pages/Contribute'
import { Home } from './pages/Home'
import { Placeholder } from './pages/Placeholder'
import { FoundationPage } from './pages/foundations/FoundationPage'
import { FoundationsOverview } from './pages/foundations/FoundationsOverview'
import { TokenPage } from './pages/foundations/TokenPage'

function NotFound() {
  return (
    <Page>
      <Breadcrumbs items={[{ label: 'Foundations', href: href('/foundations') }, { label: 'Not found' }]} />
      <PageHeader eyebrow="404" title="We could not find that page" description="It may have moved or been renamed. Head back to the foundations to keep exploring." />
      <div className="pt-[16px]">
        <PrimaryButton href={href('/foundations')}>Back to foundations</PrimaryButton>
      </div>
    </Page>
  )
}

/** Remembers component, foundation and token pages for the homepage "Recently viewed" list. */
function trackVisit(route: Route) {
  const [first, second, third] = route.segments
  if (first === 'components') {
    const c = components.find((x) => x.slug === route.query.get('c'))
    if (c) recordVisit({ path: `/components?c=${c.slug}`, label: c.name, meta: `Component · ${c.category}`, kind: 'Component' })
    return
  }
  if (first !== 'foundations' || !second) return
  const foundation = findFoundation(second)
  if (!foundation) return
  if (!third) {
    recordVisit({ path: `/foundations/${foundation.slug}`, label: foundation.name, meta: 'Foundation', kind: 'Foundation' })
    return
  }
  const found = findToken(foundation, third)
  if (found)
    recordVisit({
      path: `/foundations/${foundation.slug}/${found.token.slug}`,
      label: found.token.name,
      meta: `${foundation.name} · ${found.token.token}`,
      kind: 'Token',
      swatch: foundation.kind === 'color' ? found.token.value : undefined,
    })
}

function HelpPage() {
  const [dismissed, setDismissed] = useStored<boolean>(GUIDE_KEY, false)
  return (
    <Placeholder title="Help & support">
      <GettingStartedPanel dismissed={dismissed} onRestore={() => setDismissed(false)} />
    </Placeholder>
  )
}

function renderRoute(route: Route, product: Product) {
  const [first, second, third] = route.segments
  const scope: Scope = product === 'saga' ? 'Saga' : 'Mimir'
  switch (first) {
    case undefined:
      return <Home product={product} />
    case 'components':
      return <Components key={route.query.get('c') ?? ''} initial={route.query.get('c')} product={scope} />
    case 'contribute':
      return <Contribute key={route.query.toString()} query={route.query} />
    case 'templates':
      return <Placeholder title="Templates" />
    case 'settings':
      return <Placeholder title="Settings" />
    case 'help':
      return <HelpPage />
    case 'foundations': {
      if (!second) return <FoundationsOverview />
      const foundation = findFoundation(second)
      if (!foundation) return <NotFound />
      if (!third) return <FoundationPage foundation={foundation} section={route.query.get('section')} product={scope} />
      const found = findToken(foundation, third)
      if (!found) return <NotFound />
      return <TokenPage key={third} foundation={foundation} group={found.group} token={found.token} product={scope} />
    }
    default:
      return <NotFound />
  }
}

export default function App() {
  const route = useRoute()
  const [product, setProduct] = useStored<Product>('tandem.product', 'saga')
  const [menuOpen, setMenuOpen] = useState(false)

  useEffect(() => {
    const titles: Record<string, string> = { components: 'Components', foundations: 'Foundations', contribute: 'Contribute' }
    document.title = `${titles[route.segments[0] ?? ''] ?? 'Home'} · Tandem`
    trackVisit(route)
  }, [route])

  return (
    <div className="min-h-dvh bg-canvas">
      {/* Persistent sidebar on large screens */}
      <div className="fixed inset-y-0 left-0 z-[1100] hidden lg:block">
        <Sidebar current={route.path} product={product} onProductChange={setProduct} />
      </div>

      {/* Drawer on smaller screens */}
      {menuOpen ? (
        <div className="fixed inset-0 z-[1300] lg:hidden" role="dialog" aria-modal="true" aria-label="Navigation">
          <button type="button" aria-label="Close navigation" className="absolute inset-0 bg-black/50" onClick={() => setMenuOpen(false)} />
          <div className="animate-fade-up relative h-full w-[155px]">
            <Sidebar current={route.path} product={product} onProductChange={setProduct} onNavigate={() => setMenuOpen(false)} />
          </div>
        </div>
      ) : null}

      <div className="lg:pl-[155px]">
        <Header onOpenMenu={() => setMenuOpen(true)} showSearch={route.path !== '/'} />
        <main key={route.path} className="animate-fade-up">
          {renderRoute(route, product)}
        </main>
      </div>
    </div>
  )
}
