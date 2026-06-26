import { MathBlock, MathInline } from './MathFormula'

export default function MathInfoPanel({ visualization }) {
  if (!visualization) return null
  const v = visualization

  return (
    <div className="app-panel animate-[fadeIn_0.3s_ease]">
      <div className="app-panel-header">
        <svg className="w-3.5 h-3.5 text-[#3b82f6]" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
          <path strokeLinecap="round" strokeLinejoin="round" d="M9 7h6m0 10v-3m-3 3h.01M9 17h.01M9 14h.01M12 14h.01M15 11h.01M12 11h.01M9 11h.01M7 21h10a2 2 0 002-2V5a2 2 0 00-2-2H7a2 2 0 00-2 2v14a2 2 0 002 2z" />
        </svg>
        <span className="app-panel-title">Mathematical Analysis</span>
        <span className="ml-auto app-badge bg-[#1d4ed8]/15 text-[#60a5fa] border border-[#1d4ed8]/30">{v.type}</span>
      </div>

      {/* Title & Formula */}
      <div className="app-section">
        <div className="flex items-center gap-2 mb-2">
          <h3 className="text-[13px] font-bold text-white">{v.title}</h3>
        </div>
        <FormulaBlock formula={v.formula} />
      </div>

      {/* Point Info */}
      {v.type === 'point' && v.info && (
        <div className="app-section space-y-1">
          <SectionHeader icon="📍" label="Coordinates" />
          <DataRow label="Point" value={v.info.coordinates} color="#facc15" />
          <DataRow label="Distance |OP|" value={`${v.info.distance} units`} color="#3b82f6" />
          <DataRow label="Location" value={v.info.octant} color="#a855f7" />
          <DataRow label="Vector" value={v.info.vector} color="#22d3ee" />

          <div className="mt-2">
            <SectionHeader icon="📐" label="Plane Projections" />
            <div className="grid grid-cols-3 gap-1.5 mt-1">
              <ProjectionCard label="XY" value={v.info.midpoints.xy} color="#ef4444" />
              <ProjectionCard label="YZ" value={v.info.midpoints.yz} color="#22c55e" />
              <ProjectionCard label="XZ" value={v.info.midpoints.xz} color="#3b82f6" />
            </div>
          </div>
        </div>
      )}

      {/* Vector Info */}
      {v.type === 'vector' && v.info && (
        <div className="app-section space-y-1">
          <SectionHeader icon="🧭" label="Vector Properties" />
          <DataRow label="Components" value={`(${v.info.x}, ${v.info.y}, ${v.info.z})`} color="#22d3ee" />
          <DataRow label="|v|" value={v.info.magnitude} color="#3b82f6" />
          <DataRow label="Unit vector" value={v.info.unitVector} color="#a855f7" />
          <DataRow label="Angles" value={v.info.directionCosines} color="#facc15" />
          <div className="mt-2 bg-[#080c14] rounded-md p-2 border border-[#1a2536]/50">
            <div className="text-[9px] text-[#475569] mb-1">DECOMPOSITION</div>
            <MathBlock expr={`\\vec{v} = ${v.info.x}\\hat{i} + ${v.info.y}\\hat{j} + ${v.info.z}\\hat{k}`} />
          </div>
        </div>
      )}

      {/* Geometry Info */}
      {v.info && v.type !== 'point' && v.type !== 'vector' && (
        <div className="app-section">
          <SectionHeader icon="📏" label="Parameters" />
          <div className="space-y-0.5">
            {Object.entries(v.info).map(([key, val]) => (
              <DataRow key={key} label={key.replace(/([A-Z])/g, ' $1').replace(/^./, s => s.toUpperCase())} value={String(val)} color="#3b82f6" />
            ))}
          </div>
        </div>
      )}

      {/* Properties */}
      <div className="app-section">
        <SectionHeader icon="📋" label="Properties" />
        <ul className="space-y-1 mt-1">
          {v.properties.map((prop, i) => (
            <li key={i} className="flex items-start gap-2 text-[11px] text-[#94a3b8]">
              <span className="w-1 h-1 rounded-full bg-[#3b82f6] mt-1.5 flex-shrink-0" />
              <span>{prop}</span>
            </li>
          ))}
        </ul>
      </div>

      {/* Explanation */}
      <div className="app-section">
        <SectionHeader icon="💡" label="Explanation" />
        <p className="text-[11px] text-[#94a3b8] leading-relaxed mt-1">{v.explanation}</p>
      </div>
    </div>
  )
}

function SectionHeader({ icon, label }) {
  return (
    <div className="flex items-center gap-1.5 mb-1.5">
      <span className="text-[10px]">{icon}</span>
      <span className="text-[9px] font-bold uppercase tracking-widest text-[#475569]">{label}</span>
    </div>
  )
}

function DataRow({ label, value, color = '#e2e8f0' }) {
  return (
    <div className="data-row">
      <span className="data-label">{label}</span>
      <span className="data-value" style={{ color }}>{value}</span>
    </div>
  )
}

function ProjectionCard({ label, value, color }) {
  return (
    <div className="rounded border p-1.5 text-center" style={{ borderColor: `${color}30`, background: `${color}08` }}>
      <div className="text-[8px] font-bold uppercase tracking-wider" style={{ color: `${color}99` }}>{label}</div>
      <div className="text-[10px] font-mono font-semibold mt-0.5" style={{ color }}>{value}</div>
    </div>
  )
}

function FormulaBlock({ formula }) {
  return (
    <div className="bg-[#080c14] border border-[#1a2536]/50 rounded-md px-3 py-2 text-center">
      <span className="font-mono text-[13px] text-[#93c5fd] font-medium">{formula}</span>
    </div>
  )
}
