import { useMemo } from 'react'
import type { SiteBlockRegistry } from './registry'
import type { SitePageRecipe } from './types'
import './styles/site.scss'

export function SitePageRenderer({
  recipe,
  registry,
  motionEnabled = true,
}: {
  recipe: SitePageRecipe
  registry: SiteBlockRegistry
  motionEnabled?: boolean
}) {
  const page = useMemo(
    () => registry.resolvePage(recipe),
    [recipe, registry],
  )

  return (
    <article
      className={`site-page site-page--${recipe.mode}`}
      aria-label={recipe.name}
    >
      {page.blocks.map((block) => {
        const Block = block.definition.component
        return (
          <section
            key={block.id}
            id={block.id}
            className={[
              'site-block',
              `site-block--${block.kind}`,
              `site-block--${block.variant}`,
            ].join(' ')}
            aria-label={block.definition.label}
          >
            <Block
              id={block.id}
              variant={block.variant}
              content={block.content}
              motionEnabled={motionEnabled}
            />
          </section>
        )
      })}
    </article>
  )
}

