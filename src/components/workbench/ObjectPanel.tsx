import { useWorkbenchStore } from '@/stores'
import { WEB3D_MODULES } from '@/modules'
import { web3dRegistry } from '@/web3d'

export function ObjectPanel() {
  const objects = useWorkbenchStore((state) => state.objects)
  const selectedId = useWorkbenchStore((state) => state.selectedId)
  const activeModuleId = useWorkbenchStore((state) => state.activeModuleId)
  const addObject = useWorkbenchStore((state) => state.addObject)
  const selectObject = useWorkbenchStore((state) => state.selectObject)
  const toggleVisibility = useWorkbenchStore((state) => state.toggleVisibility)
  const setActiveModule = useWorkbenchStore((state) => state.setActiveModule)
  const activeModule = WEB3D_MODULES.find((module) => module.id === activeModuleId)
  const categories = web3dRegistry.getObjectCategoriesForModule(activeModuleId)

  return (
    <aside className="side-panel left-panel">
      <section className="panel-section module-section">
        <div className="section-heading">
          <span>场景模块</span>
          <span className="section-hint">可插拔</span>
        </div>
        <div className="module-list">
          {WEB3D_MODULES.map((module) => (
            <button
              type="button"
              key={module.id}
              className={`module-card ${module.id === activeModuleId ? 'module-card-active' : ''}`}
              onClick={() => setActiveModule(module.id)}
            >
              <span className="module-icon">{module.icon}</span>
              <span className="module-copy">
                <strong>{module.name}</strong>
                <small>{module.description}</small>
              </span>
            </button>
          ))}
        </div>
        {activeModule && (
          <div className="active-module-note">
            当前：{activeModule.name}
          </div>
        )}
      </section>

      <section className="panel-section">
        <div className="section-heading">
          <span>对象库</span>
          <span className="section-hint">点击创建</span>
        </div>
        {categories.map((category) => {
          const items = web3dRegistry
            .getObjectDefinitionsForModule(activeModuleId)
            .filter((item) => item.category === category)
          return (
            <div key={category}>
              <div className="section-label">{category}</div>
              <div className="library-grid">
                {items.map((item) => (
                  <button
                    type="button"
                    key={item.kind}
                    className="library-card"
                    onClick={() => addObject(item.kind)}
                  >
                    <span className="library-icon">{item.icon}</span>
                    <span>{item.label}</span>
                  </button>
                ))}
              </div>
            </div>
          )
        })}
      </section>

      <section className="panel-section hierarchy-section">
        <div className="section-heading">
          <span>场景层级</span>
          <span className="count-badge">{objects.length}</span>
        </div>
        <div className="object-list">
          {objects.length === 0 && (
            <div className="empty-state">
              场景为空
              <br />
              从对象库添加一个对象
            </div>
          )}
          {objects.map((object) => (
            <div
              key={object.id}
              className={`object-row ${selectedId === object.id ? 'object-row-active' : ''}`}
              onClick={() => selectObject(object.id)}
              role="button"
              tabIndex={0}
              onKeyDown={(event) => {
                if (event.key === 'Enter' || event.key === ' ') selectObject(object.id)
              }}
            >
              <button
                type="button"
                className="visibility-button"
                title={object.visible ? '隐藏' : '显示'}
                onClick={(event) => {
                  event.stopPropagation()
                  toggleVisibility(object.id)
                }}
              >
                {object.visible ? '◉' : '○'}
              </button>
              <div className="object-row-copy">
                <span className="object-name">{object.name}</span>
                <span className="object-kind">{object.kind}</span>
              </div>
              <span className="object-dot" />
            </div>
          ))}
        </div>
      </section>
    </aside>
  )
}
