import { useMemo, useState } from 'react'
import { createBuiltInSiteRegistry } from '../blocks'
import { productLaunchRecipe } from '../recipes/productLaunch'
import { SitePageRenderer } from '../SitePageRenderer'

export function ProductLaunchShowcase() {
  const [motionEnabled, setMotionEnabled] = useState(true)
  const registry = useMemo(() => createBuiltInSiteRegistry(), [])

  return (
    <main className="launch-showcase">
      <header className="launch-site-nav">
        <a className="launch-site-brand" href="#launch-hero">
          <span>AETHER</span>
          <small>OBJECTS / 2027</small>
        </a>
        <nav aria-label="产品发布页面导航">
          <a href="#aether-object">Object</a>
          <a href="#aether-system">System</a>
          <a href="#aether-story">Story</a>
        </nav>
        <div className="launch-site-actions">
          <button
            type="button"
            aria-pressed={motionEnabled}
            onClick={() => setMotionEnabled((current) => !current)}
          >
            {motionEnabled ? 'Motion on' : 'Motion off'}
          </button>
          <a href="#aether-contact">Enquire ↗</a>
        </div>
      </header>

      <div className="launch-showcase-scroll">
        <SitePageRenderer
          recipe={productLaunchRecipe}
          registry={registry}
          motionEnabled={motionEnabled}
        />
      </div>
    </main>
  )
}

