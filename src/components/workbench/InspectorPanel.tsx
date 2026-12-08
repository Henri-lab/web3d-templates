import { useWorkbenchStore } from '@/stores'
import type { Vec3 } from '@/types'
import { CAMERA_PRESETS } from '@/web3d/systems/camera'
import { findCollisions } from '@/web3d/systems/collision'
import { LIGHTING_PRESETS } from '@/web3d/systems/lighting'
import { MATERIAL_PRESETS } from '@/web3d/systems/materials'

function VectorField({
  label,
  value,
  onChange,
}: {
  label: string
  value: Vec3
  onChange: (value: Vec3) => void
}) {
  return (
    <div className="field-group">
      <label>{label}</label>
      <div className="vector-row">
        {(['X', 'Y', 'Z'] as const).map((axis, index) => (
          <div className="vector-input" key={axis}>
            <span className={`axis-${axis.toLowerCase()}`}>{axis}</span>
            <input
              type="number"
              step="0.1"
              value={Number(value[index].toFixed(3))}
              onChange={(event) => {
                const next: Vec3 = [...value]
                next[index] = Number(event.target.value)
                onChange(next)
              }}
            />
          </div>
        ))}
      </div>
    </div>
  )
}

function SliderField({
  label,
  value,
  min,
  max,
  step,
  onChange,
}: {
  label: string
  value: number
  min: number
  max: number
  step: number
  onChange: (value: number) => void
}) {
  return (
    <div className="slider-field">
      <div className="slider-label">
        <span>{label}</span>
        <span className="mono-value">{value.toFixed(2)}</span>
      </div>
      <input
        type="range"
        min={min}
        max={max}
        step={step}
        value={value}
        onChange={(event) => onChange(Number(event.target.value))}
      />
    </div>
  )
}

export function InspectorPanel() {
  const objects = useWorkbenchStore((state) => state.objects)
  const selectedId = useWorkbenchStore((state) => state.selectedId)
  const measurements = useWorkbenchStore((state) => state.measurements)
  const snapStep = useWorkbenchStore((state) => state.snapStep)
  const playbackSpeed = useWorkbenchStore((state) => state.playbackSpeed)
  const quality = useWorkbenchStore((state) => state.quality)
  const lightingPresetId = useWorkbenchStore((state) => state.lightingPresetId)
  const cameraPresetId = useWorkbenchStore((state) => state.cameraPresetId)

  const renameObject = useWorkbenchStore((state) => state.renameObject)
  const updateTransform = useWorkbenchStore((state) => state.updateTransform)
  const updateMaterial = useWorkbenchStore((state) => state.updateMaterial)
  const applyMaterialPreset = useWorkbenchStore((state) => state.applyMaterialPreset)
  const updateMotion = useWorkbenchStore((state) => state.updateMotion)
  const clearMeasurements = useWorkbenchStore((state) => state.clearMeasurements)
  const setSnapStep = useWorkbenchStore((state) => state.setSnapStep)
  const setPlaybackSpeed = useWorkbenchStore((state) => state.setPlaybackSpeed)
  const setQuality = useWorkbenchStore((state) => state.setQuality)
  const setLightingPreset = useWorkbenchStore((state) => state.setLightingPreset)
  const setCameraPreset = useWorkbenchStore((state) => state.setCameraPreset)

  const selected = objects.find((object) => object.id === selectedId) ?? null
  const collisions = findCollisions(objects)

  return (
    <aside className="side-panel right-panel">
      <section className="panel-section inspector-section">
        <div className="section-heading">
          <span>检查器</span>
          <span className="section-hint">{selected ? selected.kind : '未选择'}</span>
        </div>

        {!selected && (
          <div className="empty-state">
            选择场景对象后
            <br />
            编辑变换和材质
          </div>
        )}

        {selected && (
          <>
            <label className="field-stack">
              <span>对象名称</span>
              <input
                value={selected.name}
                onChange={(event) => renameObject(selected.id, event.target.value)}
              />
            </label>

            <VectorField
              label="位置"
              value={selected.position}
              onChange={(position) => updateTransform(selected.id, { position })}
            />
            <VectorField
              label="旋转"
              value={selected.rotation}
              onChange={(rotation) => updateTransform(selected.id, { rotation })}
            />
            <VectorField
              label="缩放"
              value={selected.scale}
              onChange={(scale) => updateTransform(selected.id, { scale })}
            />

            <div className="divider" />
            <div className="section-heading compact-heading">
              <span>材质</span>
              <span className="section-hint">PBR</span>
            </div>
            <div className="material-swatches">
              {MATERIAL_PRESETS.map((preset) => (
                <button
                  type="button"
                  key={preset.id}
                  className="material-swatch"
                  title={preset.label}
                  style={{ backgroundColor: preset.settings.color }}
                  onClick={() => applyMaterialPreset(selected.id, preset.id)}
                />
              ))}
            </div>

            <label className="field-stack color-field">
              <span>颜色</span>
              <div>
                <input
                  type="color"
                  value={selected.material.color}
                  onChange={(event) =>
                    updateMaterial(selected.id, { color: event.target.value })
                  }
                />
                <input
                  value={selected.material.color}
                  onChange={(event) =>
                    updateMaterial(selected.id, { color: event.target.value })
                  }
                />
              </div>
            </label>

            <SliderField
              label="金属度"
              value={selected.material.metalness}
              min={0}
              max={1}
              step={0.01}
              onChange={(metalness) => updateMaterial(selected.id, { metalness })}
            />
            <SliderField
              label="粗糙度"
              value={selected.material.roughness}
              min={0}
              max={1}
              step={0.01}
              onChange={(roughness) => updateMaterial(selected.id, { roughness })}
            />
            <SliderField
              label="透明度"
              value={selected.material.opacity}
              min={0.05}
              max={1}
              step={0.01}
              onChange={(opacity) => updateMaterial(selected.id, { opacity })}
            />

            {(selected.kind === 'crane' || selected.kind === 'conveyor') && (
              <>
                <div className="divider" />
                <div className="section-heading compact-heading">
                  <span>机械动画</span>
                  <label className="switch-row">
                    <input
                      type="checkbox"
                      checked={selected.motion.enabled}
                      onChange={(event) =>
                        updateMotion(selected.id, { enabled: event.target.checked })
                      }
                    />
                    <span>启用</span>
                  </label>
                </div>
                <SliderField
                  label="对象速度"
                  value={selected.motion.speed}
                  min={0.1}
                  max={3}
                  step={0.1}
                  onChange={(speed) => updateMotion(selected.id, { speed })}
                />
              </>
            )}
          </>
        )}
      </section>

      <section className="panel-section">
        <div className="section-heading">
          <span>测量</span>
          <button
            type="button"
            className="text-action"
            onClick={clearMeasurements}
            disabled={measurements.length === 0}
          >
            清空
          </button>
        </div>
        {measurements.length === 0 ? (
          <div className="empty-state compact-empty">
            选择“测距”工具
            <br />
            在地面点击两个点
          </div>
        ) : (
          <div className="measurement-list">
            {measurements.map((measurement, index) => (
              <div key={measurement.id} className="measurement-row">
                <span>M{String(index + 1).padStart(2, '0')}</span>
                <strong>{measurement.distance.toFixed(2)} m</strong>
              </div>
            ))}
          </div>
        )}
      </section>

      <section className="panel-section workspace-settings">
        <div className="section-heading">
          <span>工作区</span>
          <span className={collisions.length > 0 ? 'collision-alert' : 'collision-ok'}>
            {collisions.length > 0 ? `${collisions.length} 个碰撞` : '无碰撞'}
          </span>
        </div>
        <label className="select-field">
          <span>渲染质量</span>
          <select
            value={quality}
            onChange={(event) =>
              setQuality(event.target.value as 'low' | 'medium' | 'high')
            }
          >
            <option value="low">低 / 移动端</option>
            <option value="medium">中</option>
            <option value="high">高</option>
          </select>
        </label>
        <label className="select-field">
          <span>灯光预设</span>
          <select
            value={lightingPresetId}
            onChange={(event) => setLightingPreset(event.target.value)}
          >
            {LIGHTING_PRESETS.map((preset) => (
              <option key={preset.id} value={preset.id}>
                {preset.label}
              </option>
            ))}
          </select>
        </label>
        <label className="select-field">
          <span>相机预设</span>
          <select
            value={cameraPresetId}
            onChange={(event) => setCameraPreset(event.target.value)}
          >
            {CAMERA_PRESETS.map((preset) => (
              <option key={preset.id} value={preset.id}>
                {preset.label}
              </option>
            ))}
          </select>
        </label>
        <label className="select-field">
          <span>吸附步长</span>
          <select
            value={snapStep}
            onChange={(event) => setSnapStep(Number(event.target.value))}
          >
            <option value={0.05}>0.05 m</option>
            <option value={0.1}>0.10 m</option>
            <option value={0.25}>0.25 m</option>
            <option value={0.5}>0.50 m</option>
            <option value={1}>1.00 m</option>
          </select>
        </label>
        <SliderField
          label="全局动画速度"
          value={playbackSpeed}
          min={0.1}
          max={3}
          step={0.1}
          onChange={setPlaybackSpeed}
        />
      </section>
    </aside>
  )
}
