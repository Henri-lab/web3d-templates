import type {
  RegisteredSiteBlockDefinition,
  ResolvedSiteBlock,
  ResolvedSitePage,
  SiteBlockDefinition,
  SiteBlockContent,
  SitePageRecipe,
} from './types'

export function defineSiteBlock<TContent extends SiteBlockContent>(
  definition: SiteBlockDefinition<TContent>,
): RegisteredSiteBlockDefinition {
  if (!definition.variants.includes(definition.defaultVariant)) {
    throw new Error(
      `Default variant "${definition.defaultVariant}" is not registered for block "${definition.kind}"`,
    )
  }
  return definition as unknown as RegisteredSiteBlockDefinition
}

export class SiteBlockRegistry {
  private readonly definitions = new Map<string, RegisteredSiteBlockDefinition>()

  constructor(definitions: readonly RegisteredSiteBlockDefinition[] = []) {
    for (const definition of definitions) this.register(definition)
  }

  register(definition: RegisteredSiteBlockDefinition) {
    if (this.definitions.has(definition.kind)) {
      throw new Error(`Duplicate site block kind: ${definition.kind}`)
    }
    this.definitions.set(definition.kind, definition)
  }

  get(kind: string) {
    return this.definitions.get(kind)
  }

  getAll() {
    return [...this.definitions.values()]
  }

  getCategories() {
    return [...new Set(this.getAll().map((definition) => definition.category))]
  }

  resolvePage(recipe: SitePageRecipe): ResolvedSitePage {
    const blockIds = new Set<string>()
    const blocks = recipe.blocks.map<ResolvedSiteBlock>((instance) => {
      if (blockIds.has(instance.id)) {
        throw new Error(`Duplicate site block instance id: ${instance.id}`)
      }
      blockIds.add(instance.id)

      const definition = this.get(instance.kind)
      if (!definition) {
        throw new Error(`Unknown site block kind: ${instance.kind}`)
      }

      const variant = instance.variant ?? definition.defaultVariant
      if (!definition.variants.includes(variant)) {
        throw new Error(
          `Unknown variant "${variant}" for site block "${definition.kind}"`,
        )
      }

      return {
        id: instance.id,
        kind: instance.kind,
        variant,
        content: {
          ...definition.createDefaultContent(),
          ...instance.content,
        },
        motionPackId: instance.motionPackId,
        definition,
      }
    })

    return { recipe, blocks }
  }
}

