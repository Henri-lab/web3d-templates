import type {
  ObjectDefinition,
  SceneBuildContext,
  SceneDefinition,
  SceneModuleDefinition,
} from './types'

export class Web3DRegistry {
  private readonly modules = new Map<string, SceneModuleDefinition>()
  private readonly objects = new Map<string, ObjectDefinition>()
  private readonly builtInObjects = new Map<string, ObjectDefinition>()
  private readonly moduleObjects = new Map<string, ObjectDefinition[]>()

  constructor(modules: SceneModuleDefinition[], builtInObjects: ObjectDefinition[] = []) {
    for (const definition of builtInObjects) {
      this.registerObject(definition)
      this.builtInObjects.set(definition.kind, definition)
    }
    for (const module of modules) this.registerModule(module)
  }

  registerModule(module: SceneModuleDefinition) {
    if (this.modules.has(module.id)) {
      throw new Error(`Duplicate Web3D module: ${module.id}`)
    }
    this.modules.set(module.id, module)
    const moduleDefinitions = module.objectDefinitions ?? []
    this.moduleObjects.set(module.id, moduleDefinitions)
    for (const definition of moduleDefinitions) {
      this.registerObject(definition)
    }
  }

  registerObject(definition: ObjectDefinition) {
    if (this.objects.has(definition.kind)) {
      throw new Error(`Duplicate object kind: ${definition.kind}`)
    }
    this.objects.set(definition.kind, definition)
  }

  getModules() {
    return [...this.modules.values()]
  }

  getModule(id: string) {
    return this.modules.get(id)
  }

  getObjectDefinition(kind: string) {
    return this.objects.get(kind)
  }

  getObjectDefinitions() {
    return [...this.objects.values()]
  }

  getObjectCategories() {
    return [...new Set(this.getObjectDefinitions().map((item) => item.category))]
  }

  getObjectDefinitionsForModule(moduleId: string) {
    return [
      ...this.builtInObjects.values(),
      ...(this.moduleObjects.get(moduleId) ?? []),
    ]
  }

  getObjectCategoriesForModule(moduleId: string) {
    return [
      ...new Set(
        this.getObjectDefinitionsForModule(moduleId).map((item) => item.category),
      ),
    ]
  }

  createObject(kind: string, overrides?: Parameters<ObjectDefinition['create']>[0]) {
    const definition = this.getObjectDefinition(kind)
    if (!definition) throw new Error(`Unknown Web3D object kind: ${kind}`)
    return definition.create(overrides)
  }

  createScene(moduleId: string): SceneDefinition {
    const module = this.getModule(moduleId)
    if (!module) throw new Error(`Unknown Web3D module: ${moduleId}`)

    const context: SceneBuildContext = {
      createObject: (kind, overrides) => this.createObject(kind, overrides),
    }
    return module.createScene(context)
  }
}
