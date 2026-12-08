import { useEffect, useState } from 'react'
import WorkbenchPage from '@/pages/WorkbenchPage'
import { MobileUILab } from '@/mobile-ui'
import { ProductLaunchShowcase } from '@/site'
import { useTheme } from '@/design-system'
import './studio.scss'

type StudioWorkspace = 'web3d' | 'mobile' | 'launch'

const WORKSPACES: Array<{
  id: StudioWorkspace
  label: string
  eyebrow: string
  icon: string
}> = [
  {
    id: 'web3d',
    label: 'Web3D Workbench',
    eyebrow: 'SCENE SYSTEMS',
    icon: '◇',
  },
  {
    id: 'mobile',
    label: 'Mobile UI Lab',
    eyebrow: 'LAYOUT & MOTION',
    icon: '▤',
  },
  {
    id: 'launch',
    label: 'Product Launch',
    eyebrow: 'SITE RECIPE',
    icon: '◈',
  },
]

function isStudioWorkspace(value: string | null): value is StudioWorkspace {
  return value === 'web3d' || value === 'mobile' || value === 'launch'
}

export function StudioApp() {
  const { theme, toggleTheme } = useTheme()
  const [workspace, setWorkspace] = useState<StudioWorkspace>(() => {
    const requested = new URLSearchParams(window.location.search).get('workspace')
    if (isStudioWorkspace(requested)) return requested
    const stored = localStorage.getItem('web-lab-active-workspace')
    return isStudioWorkspace(stored) ? stored : 'web3d'
  })

  useEffect(() => {
    localStorage.setItem('web-lab-active-workspace', workspace)
    const url = new URL(window.location.href)
    url.searchParams.set('workspace', workspace)
    window.history.replaceState(null, '', url)
  }, [workspace])

  return (
    <div className="studio-root">
      <header className="studio-nav">
        <div className="studio-brand">
          <span className="studio-brand-mark">WL</span>
          <span>WEB LAB STUDIO</span>
        </div>
        <nav className="studio-workspaces" aria-label="工作区">
          {WORKSPACES.map((item) => (
            <button
              type="button"
              key={item.id}
              className={workspace === item.id ? 'studio-workspace-active' : ''}
              onClick={() => setWorkspace(item.id)}
            >
              <span>{item.icon}</span>
              <span className="studio-workspace-copy">
                <strong>{item.label}</strong>
                <small>{item.eyebrow}</small>
              </span>
            </button>
          ))}
        </nav>
        <div className="studio-status">
          <span className="studio-status-dot" />
          LOCAL MATERIAL LIBRARY
        </div>
        <button
          type="button"
          className="studio-theme-toggle"
          onClick={toggleTheme}
          title="切换主题"
        >
          {theme === 'studio-dark' ? '☀ Light' : '☾ Dark'}
        </button>
      </header>
      <div className="studio-content">
        {workspace === 'web3d' && <WorkbenchPage />}
        {workspace === 'mobile' && <MobileUILab />}
        {workspace === 'launch' && <ProductLaunchShowcase />}
      </div>
    </div>
  )
}
