import { useRef } from 'react'
import { useWorkbenchStore } from '@/stores'
import type { WorkbenchTool } from '@/types'

const TOOL_ITEMS: Array<{
  id: WorkbenchTool
  label: string
  shortcut: string
  icon: string
}> = [
  { id: 'select', label: '选择', shortcut: 'Q', icon: '↖' },
  { id: 'translate', label: '移动', shortcut: 'W', icon: '✣' },
  { id: 'rotate', label: '旋转', shortcut: 'E', icon: '⟳' },
  { id: 'scale', label: '缩放', shortcut: 'R', icon: '⤢' },
  { id: 'measure', label: '测距', shortcut: 'M', icon: '↔' },
]

function ToolButton({
  item,
  active,
  onClick,
}: {
  item: (typeof TOOL_ITEMS)[number]
  active: boolean
  onClick: () => void
}) {
  return (
    <button
      type="button"
      className={`tool-button ${active ? 'tool-button-active' : ''}`}
      title={`${item.label} (${item.shortcut})`}
      onClick={onClick}
    >
      <span className="tool-icon">{item.icon}</span>
      <span>{item.label}</span>
    </button>
  )
}

export function Toolbar() {
  const fileInputRef = useRef<HTMLInputElement>(null)
  const sceneName = useWorkbenchStore((state) => state.sceneName)
  const tool = useWorkbenchStore((state) => state.tool)
  const isPlaying = useWorkbenchStore((state) => state.isPlaying)
  const gridVisible = useWorkbenchStore((state) => state.gridVisible)
  const snapEnabled = useWorkbenchStore((state) => state.snapEnabled)
  const objects = useWorkbenchStore((state) => state.objects)
  const selectedId = useWorkbenchStore((state) => state.selectedId)

  const setSceneName = useWorkbenchStore((state) => state.setSceneName)
  const setTool = useWorkbenchStore((state) => state.setTool)
  const togglePlaying = useWorkbenchStore((state) => state.togglePlaying)
  const toggleGrid = useWorkbenchStore((state) => state.toggleGrid)
  const toggleSnap = useWorkbenchStore((state) => state.toggleSnap)
  const duplicateSelected = useWorkbenchStore((state) => state.duplicateSelected)
  const removeSelected = useWorkbenchStore((state) => state.removeSelected)
  const resetActiveModule = useWorkbenchStore((state) => state.resetActiveModule)
  const clearScene = useWorkbenchStore((state) => state.clearScene)
  const loadSnapshot = useWorkbenchStore((state) => state.loadSnapshot)
  const getSnapshot = useWorkbenchStore((state) => state.getSnapshot)

  const exportScene = () => {
    const blob = new Blob([JSON.stringify(getSnapshot(), null, 2)], {
      type: 'application/json',
    })
    const url = URL.createObjectURL(blob)
    const anchor = document.createElement('a')
    anchor.href = url
    anchor.download = `${sceneName.replace(/[^\w\u4e00-\u9fa5-]+/g, '-') || 'scene'}.json`
    anchor.click()
    URL.revokeObjectURL(url)
  }

  const importScene = async (file: File) => {
    try {
      const text = await file.text()
      loadSnapshot(JSON.parse(text))
    } catch (error) {
      window.alert(error instanceof Error ? error.message : '场景文件读取失败')
    }
  }

  return (
    <header className="workbench-toolbar">
      <div className="brand-block">
        <div className="brand-mark">3D</div>
        <div>
          <div className="brand-title">SCENE WORKBENCH</div>
          <input
            className="scene-name-input"
            value={sceneName}
            onChange={(event) => setSceneName(event.target.value)}
            aria-label="场景名称"
          />
        </div>
      </div>

      <div className="toolbar-tools">
        {TOOL_ITEMS.map((item) => (
          <ToolButton
            key={item.id}
            item={item}
            active={tool === item.id}
            onClick={() => setTool(item.id)}
          />
        ))}
      </div>

      <div className="toolbar-actions">
        <button
          type="button"
          className={`toolbar-action ${isPlaying ? 'toolbar-action-on' : ''}`}
          onClick={togglePlaying}
          title="播放 / 暂停 (Space)"
        >
          {isPlaying ? 'Ⅱ 暂停' : '▶ 播放'}
        </button>
        <button
          type="button"
          className={`toolbar-action ${gridVisible ? 'toolbar-action-on' : ''}`}
          onClick={toggleGrid}
        >
          网格
        </button>
        <button
          type="button"
          className={`toolbar-action ${snapEnabled ? 'toolbar-action-on' : ''}`}
          onClick={toggleSnap}
          title="拖动和测距按网格步长吸附"
        >
          吸附
        </button>
        <button
          type="button"
          className="toolbar-action"
          onClick={duplicateSelected}
          disabled={!selectedId}
          title="复制选中对象 (Cmd/Ctrl + D)"
        >
          复制
        </button>
        <button
          type="button"
          className="toolbar-action"
          onClick={() => {
            if (selectedId && window.confirm('删除当前选中的场景对象？')) {
              removeSelected()
            }
          }}
          disabled={!selectedId}
        >
          删除
        </button>
        <button type="button" className="toolbar-action" onClick={exportScene}>
          导出
        </button>
        <button
          type="button"
          className="toolbar-action"
          onClick={() => fileInputRef.current?.click()}
        >
          导入
        </button>
        <button
          type="button"
          className="toolbar-action"
          onClick={() => {
            if (window.confirm('重置当前场景模块？当前场景修改会被替换。')) {
              resetActiveModule()
            }
          }}
        >
          重置模块
        </button>
        <button
          type="button"
          className="toolbar-action toolbar-action-danger"
          onClick={() => {
            if (window.confirm('清空整个场景？此操作不能撤销。')) clearScene()
          }}
          disabled={objects.length === 0}
        >
          清空
        </button>
        <input
          ref={fileInputRef}
          type="file"
          accept="application/json,.json"
          hidden
          onChange={(event) => {
            const file = event.target.files?.[0]
            if (file) void importScene(file)
            event.target.value = ''
          }}
        />
      </div>
    </header>
  )
}
