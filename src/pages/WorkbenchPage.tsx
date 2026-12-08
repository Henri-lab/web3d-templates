import { useEffect } from 'react'
import { InspectorPanel } from '@/components/workbench/InspectorPanel'
import { ObjectPanel } from '@/components/workbench/ObjectPanel'
import { Toolbar } from '@/components/workbench/Toolbar'
import { WorkbenchCanvas } from '@/components/workbench/WorkbenchCanvas'
import { useWorkbenchStore } from '@/stores'
import { WEB3D_MODULES } from '@/modules'
import { findCollisions } from '@/web3d/systems/collision'

export default function WorkbenchPage() {
  const tool = useWorkbenchStore((state) => state.tool)
  const selectedId = useWorkbenchStore((state) => state.selectedId)
  const objects = useWorkbenchStore((state) => state.objects)
  const activeModuleId = useWorkbenchStore((state) => state.activeModuleId)
  const measurements = useWorkbenchStore((state) => state.measurements)
  const snapEnabled = useWorkbenchStore((state) => state.snapEnabled)
  const snapStep = useWorkbenchStore((state) => state.snapStep)
  const collisions = findCollisions(objects)
  const activeModule = WEB3D_MODULES.find((module) => module.id === activeModuleId)

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      const target = event.target as HTMLElement | null
      if (
        target?.tagName === 'INPUT' ||
        target?.tagName === 'TEXTAREA' ||
        target?.tagName === 'SELECT'
      ) {
        return
      }

      const store = useWorkbenchStore.getState()
      if (event.code === 'Space') {
        event.preventDefault()
        store.togglePlaying()
      } else if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === 'd') {
        event.preventDefault()
        store.duplicateSelected()
      } else if (event.key === 'Delete' || event.key === 'Backspace') {
        store.removeSelected()
      } else if (event.key.toLowerCase() === 'q') {
        store.setTool('select')
      } else if (event.key.toLowerCase() === 'w') {
        store.setTool('translate')
      } else if (event.key.toLowerCase() === 'e') {
        store.setTool('rotate')
      } else if (event.key.toLowerCase() === 'r') {
        store.setTool('scale')
      } else if (event.key.toLowerCase() === 'm') {
        store.setTool('measure')
      } else if (event.key === 'Escape') {
        store.selectObject(null)
        store.setTool('select')
      }
    }

    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [])

  return (
    <main className="workbench-shell">
      <Toolbar />
      <div className="workbench-body">
        <ObjectPanel />
        <section className="viewport-shell">
          <WorkbenchCanvas />
          <div className="viewport-badge">
            {tool === 'measure'
              ? '测距模式：在地面依次点击两个点'
              : '左键选择 · 左键拖动控制轴 · 右键旋转视角 · 滚轮缩放'}
          </div>
          <div className="viewport-corner">
            <span className="live-dot" />
            WebGL · ACES
          </div>
        </section>
        <InspectorPanel />
      </div>
      <footer className="status-bar">
        <span>模块 {activeModule?.name ?? activeModuleId}</span>
        <span>对象 {objects.length}</span>
        <span>选中 {selectedId ? '1' : '0'}</span>
        <span>测量 {measurements.length}</span>
        <span className={collisions.length > 0 ? 'status-danger' : ''}>
          碰撞 {collisions.length}
        </span>
        <span>吸附 {snapEnabled ? `${snapStep.toFixed(2)} m` : '关闭'}</span>
        <span className="status-spacer" />
        <span>Q/W/E/R/M 切换工具</span>
        <span>Space 播放</span>
      </footer>
    </main>
  )
}
