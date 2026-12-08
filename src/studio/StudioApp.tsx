import { useEffect, useState } from 'react'
import WorkbenchPage from '@/pages/WorkbenchPage'
import { MobileUILab } from '@/mobile-ui'
import './studio.css'

type StudioWorkspace = 'web3d' | 'mobile'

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
]

export function StudioApp() {
  const [workspace, setWorkspace] = useState<StudioWorkspace>(() => {
    const requested = new URLSearchParams(window.location.search).get('workspace')
    if (requested === 'mobile' || requested === 'web3d') return requested
    const stored = localStorage.getItem('web-lab-active-workspace')
    return stored === 'mobile' ? 'mobile' : 'web3d'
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
      </header>
      <div className="studio-content">
        {workspace === 'web3d' ? <WorkbenchPage /> : <MobileUILab />}
      </div>
    </div>
  )
}
