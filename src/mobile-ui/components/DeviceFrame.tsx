import type { ReactNode } from 'react'

export function DeviceFrame({
  children,
  label,
}: {
  children: ReactNode
  label: string
}) {
  return (
    <div className="device-stage">
      <div className="device-shell">
        <div className="device-bevel">
          <div className="device-status">
            <span>9:41</span>
            <span className="device-status-icons">▮▮▮ ◒ ▰</span>
          </div>
          <div className="device-notch" />
          <div className="device-screen">{children}</div>
          <div className="device-home-indicator" />
        </div>
      </div>
      <div className="device-label">
        <span>390 × 844</span>
        <strong>{label}</strong>
      </div>
    </div>
  )
}
