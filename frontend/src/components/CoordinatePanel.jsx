import { useState } from 'react'

const POINT_COLORS = ['#facc15', '#ef4444', '#22c55e', '#3b82f6', '#a855f7', '#ec4899', '#06b6d4', '#f97316']
const POINT_LETTERS = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ'
const LINE_COLORS = ['#f97316', '#06b6d4', '#a855f7', '#facc15', '#ef4444', '#22c55e']
const VEC_COLORS = ['#22d3ee', '#f472b6', '#a3e635', '#fb923c', '#c084fc', '#38bdf8']
const PLANE_COLORS = ['#f97316', '#8b5cf6', '#06b6d4', '#10b981', '#f43f5e']

function getOctant(x, y, z) {
  if (x === 0 || y === 0 || z === 0) return 'On plane'
  const s = (x > 0 ? '+' : '-') + (y > 0 ? '+' : '-') + (z > 0 ? '+' : '-')
  const map = { '+++': 'I', '-++': 'II', '+--': 'III', '--+': 'IV', '+-+': 'V', '++-': 'VI', '-+-': 'VII', '---': 'VIII' }
  return `Oct. ${map[s]}`
}

export default function CoordinatePanel({
  points, onAdd, onEdit, onDelete, onSelect, selectedId,
  lines, onAddLine, onDeleteLine,
  vectors, onAddVector, onDeleteVector,
  planes, onAddPlane, onDeletePlane,
}) {
  const [x, setX] = useState('')
  const [y, setY] = useState('')
  const [z, setZ] = useState('')
  const [editingId, setEditingId] = useState(null)
  const [editX, setEditX] = useState('')
  const [editY, setEditY] = useState('')
  const [editZ, setEditZ] = useState('')
  const [activeSection, setActiveSection] = useState('points')

  const handleAdd = () => {
    const xVal = parseFloat(x), yVal = parseFloat(y), zVal = parseFloat(z)
    if (isNaN(xVal) || isNaN(yVal) || isNaN(zVal)) return
    onAdd({ id: Date.now().toString(), letter: POINT_LETTERS[points.length % 26], x: xVal, y: yVal, z: zVal, color: POINT_COLORS[points.length % 8] })
    setX(''); setY(''); setZ('')
  }

  const handleKeyDown = (e) => { if (e.key === 'Enter') handleAdd() }

  const startEdit = (p) => { setEditingId(p.id); setEditX(String(p.x)); setEditY(String(p.y)); setEditZ(String(p.z)) }
  const saveEdit = () => {
    const xv = parseFloat(editX), yv = parseFloat(editY), zv = parseFloat(editZ)
    if (isNaN(xv) || isNaN(yv) || isNaN(zv)) return
    onEdit(editingId, { x: xv, y: yv, z: zv }); setEditingId(null)
  }

  const handleAddLine = () => {
    if (points.length < 2) return
    const p1 = points[points.length - 2], p2 = points[points.length - 1]
    const d = Math.sqrt((p2.x - p1.x) ** 2 + (p2.y - p1.y) ** 2 + (p2.z - p1.z) ** 2)
    onAddLine({
      id: Date.now().toString(),
      p1: { x: p1.x, y: p1.y, z: p1.z, letter: p1.letter },
      p2: { x: p2.x, y: p2.y, z: p2.z, letter: p2.letter },
      color: LINE_COLORS[lines.length % 6], dist: d.toFixed(4),
      midpoint: `(${((p1.x + p2.x) / 2).toFixed(1)}, ${((p1.y + p2.y) / 2).toFixed(1)}, ${((p1.z + p2.z) / 2).toFixed(1)})`,
      direction: `(${(p2.x - p1.x)}, ${(p2.y - p1.y)}, ${(p2.z - p1.z)})`,
    })
  }

  const handleAddVector = () => {
    if (points.length < 1) return
    const p = points[points.length - 1]
    const m = Math.sqrt(p.x ** 2 + p.y ** 2 + p.z ** 2)
    onAddVector({
      id: Date.now().toString(),
      from: { x: 0, y: 0, z: 0, letter: 'O' },
      to: { x: p.x, y: p.y, z: p.z, letter: p.letter },
      color: VEC_COLORS[vectors.length % 6], magnitude: m.toFixed(4),
      unit: `(${(p.x / m).toFixed(3)}, ${(p.y / m).toFixed(3)}, ${(p.z / m).toFixed(3)})`,
    })
  }

  const handleAddPlane = () => {
    if (points.length < 3) return
    const [p1, p2, p3] = points.slice(-3)
    const v1 = [p2.x - p1.x, p2.y - p1.y, p2.z - p1.z]
    const v2 = [p3.x - p1.x, p3.y - p1.y, p3.z - p1.z]
    const n = [v1[1]*v2[2]-v1[2]*v2[1], v1[2]*v2[0]-v1[0]*v2[2], v1[0]*v2[1]-v1[1]*v2[0]]
    const nm = Math.sqrt(n[0]**2 + n[1]**2 + n[2]**2)
    if (nm === 0) return
    const fn = n.map(v => v / nm)
    const d = fn[0]*p1.x + fn[1]*p1.y + fn[2]*p1.z
    onAddPlane({
      id: Date.now().toString(),
      points: [p1, p2, p3].map(p => ({ x: p.x, y: p.y, z: p.z, letter: p.letter })),
      normal: { x: +fn[0].toFixed(3), y: +fn[1].toFixed(3), z: +fn[2].toFixed(3) },
      equation: `${fn[0].toFixed(2)}x + ${fn[1].toFixed(2)}y + ${fn[2].toFixed(2)}z = ${d.toFixed(2)}`,
      color: PLANE_COLORS[planes.length % 5],
    })
  }

  const sections = [
    { id: 'points', label: 'PTS', full: 'Points', count: points.length, color: '#facc15' },
    { id: 'lines', label: 'LN', full: 'Lines', count: lines.length, color: '#f97316' },
    { id: 'vectors', label: 'VEC', full: 'Vectors', count: vectors.length, color: '#22d3ee' },
    { id: 'planes', label: 'PLN', full: 'Planes', count: planes.length, color: '#8b5cf6' },
  ]

  return (
    <div className="app-panel">
      {/* Header */}
      <div className="app-panel-header">
        <svg className="w-3.5 h-3.5 text-[#3b82f6]" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
          <path strokeLinecap="round" strokeLinejoin="round" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
          <path strokeLinecap="round" strokeLinejoin="round" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
        </svg>
        <span className="app-panel-title">Coordinate Builder</span>
      </div>

      {/* Section tabs */}
      <div className="flex border-b border-[#1a2536]">
        {sections.map((s) => (
          <button key={s.id} onClick={() => setActiveSection(s.id)}
            className={`flex-1 py-2 text-[9px] font-bold tracking-widest transition-all border-b-2 ${
              activeSection === s.id ? 'border-current text-white' : 'border-transparent text-[#475569] hover:text-[#94a3b8]'
            }`} style={activeSection === s.id ? { color: s.color } : {}}>
            {s.label}
            {s.count > 0 && <span className="ml-1 opacity-50">{s.count}</span>}
          </button>
        ))}
      </div>

      {/* POINTS */}
      {activeSection === 'points' && (
        <div className="p-3 space-y-2.5">
          <div className="grid grid-cols-3 gap-1.5">
            <div>
              <label className="block text-[8px] font-bold text-[#ef4444] uppercase tracking-widest mb-1">X</label>
              <input type="number" value={x} onChange={e => setX(e.target.value)} onKeyDown={handleKeyDown} placeholder="0" className="app-input-xs" style={{ borderColor: x ? '#ef444430' : undefined }} />
            </div>
            <div>
              <label className="block text-[8px] font-bold text-[#22c55e] uppercase tracking-widest mb-1">Y</label>
              <input type="number" value={y} onChange={e => setY(e.target.value)} onKeyDown={handleKeyDown} placeholder="0" className="app-input-xs" style={{ borderColor: y ? '#22c55e30' : undefined }} />
            </div>
            <div>
              <label className="block text-[8px] font-bold text-[#3b82f6] uppercase tracking-widest mb-1">Z</label>
              <input type="number" value={z} onChange={e => setZ(e.target.value)} onKeyDown={handleKeyDown} placeholder="0" className="app-input-xs" style={{ borderColor: z ? '#3b82f630' : undefined }} />
            </div>
          </div>
          <button onClick={handleAdd} disabled={!x && !y && !z} className="app-btn-primary w-full flex items-center justify-center gap-1.5">
            <svg className="w-3 h-3" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M12 4v16m8-8H4" />
            </svg>
            ADD POINT
          </button>

          {points.length > 0 && (
            <div className="space-y-1 max-h-[220px] overflow-y-auto">
              {points.map((p) => (
                <div key={p.id} className={`rounded border transition-all ${
                  selectedId === p.id ? 'bg-[#1d4ed8]/10 border-[#1d4ed8]/30' : 'bg-[#0a0f1a] border-[#1a2536] hover:border-[#2a3a4e]'
                }`}>
                  {editingId === p.id ? (
                    <div className="p-2 space-y-1.5">
                      <div className="grid grid-cols-3 gap-1">
                        <input type="number" value={editX} onChange={e => setEditX(e.target.value)} className="app-input-xs" />
                        <input type="number" value={editY} onChange={e => setEditY(e.target.value)} className="app-input-xs" />
                        <input type="number" value={editZ} onChange={e => setEditZ(e.target.value)} className="app-input-xs" />
                      </div>
                      <div className="flex gap-1">
                        <button onClick={saveEdit} className="app-btn flex-1 bg-[#22c55e]/15 text-[#22c55e] hover:bg-[#22c55e]/25 border border-[#22c55e]/30">SAVE</button>
                        <button onClick={() => setEditingId(null)} className="app-btn-ghost flex-1">CANCEL</button>
                      </div>
                    </div>
                  ) : (
                    <div className="flex items-center gap-2 px-2.5 py-2">
                      <div className="w-6 h-6 rounded flex items-center justify-center text-[9px] font-bold text-white flex-shrink-0"
                        style={{ background: `${p.color}25`, border: `1px solid ${p.color}40` }}>
                        {p.letter}
                      </div>
                      <div className="flex-1 min-w-0">
                        <span className="font-mono text-[11px] text-[#e2e8f0]">{p.letter}({p.x}, {p.y}, {p.z})</span>
                        <span className="text-[8px] text-[#475569] ml-2">{getOctant(p.x, p.y, p.z)}</span>
                      </div>
                      <div className="flex gap-0.5">
                        <button onClick={() => startEdit(p)} className="p-1 text-[#475569] hover:text-[#3b82f6] rounded transition-colors" title="Edit">
                          <svg className="w-3 h-3" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                            <path strokeLinecap="round" strokeLinejoin="round" d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
                          </svg>
                        </button>
                        <button onClick={() => onDelete(p.id)} className="p-1 text-[#475569] hover:text-[#ef4444] rounded transition-colors" title="Delete">
                          <svg className="w-3 h-3" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                            <path strokeLinecap="round" strokeLinejoin="round" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                          </svg>
                        </button>
                      </div>
                    </div>
                  )}
                </div>
              ))}
            </div>
          )}
          {points.length === 0 && <p className="text-[10px] text-[#334155] text-center py-2">No points. Enter X Y Z above.</p>}
        </div>
      )}

      {/* LINES */}
      {activeSection === 'lines' && (
        <div className="p-3 space-y-2.5">
          <p className="text-[9px] text-[#475569]">Line between last 2 points.</p>
          <button onClick={handleAddLine} disabled={points.length < 2} className="app-btn w-full bg-[#f97316]/15 text-[#f97316] hover:bg-[#f97316]/25 border border-[#f97316]/30 flex items-center justify-center gap-1.5">
            <svg className="w-3 h-3" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}><path strokeLinecap="round" strokeLinejoin="round" d="M4 20L20 4" /></svg>
            CREATE LINE
          </button>
          <div className="space-y-1 max-h-[180px] overflow-y-auto">
            {lines.map((l) => (
              <div key={l.id} className="flex items-center gap-2 px-2.5 py-2 rounded border bg-[#0a0f1a] border-[#1a2536]">
                <div className="w-1 h-6 rounded-full" style={{ background: l.color }} />
                <div className="flex-1 min-w-0">
                  <div className="text-[10px] text-[#e2e8f0] font-mono">{l.p1.letter}→{l.p2.letter} <span className="text-[#475569]">d={l.dist}</span></div>
                  <div className="text-[8px] text-[#475569] font-mono">mid: {l.midpoint}</div>
                </div>
                <button onClick={() => onDeleteLine(l.id)} className="p-1 text-[#475569] hover:text-[#ef4444]"><svg className="w-3 h-3" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}><path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" /></svg></button>
              </div>
            ))}
          </div>
          {lines.length === 0 && <p className="text-[10px] text-[#334155] text-center py-2">No lines yet.</p>}
        </div>
      )}

      {/* VECTORS */}
      {activeSection === 'vectors' && (
        <div className="p-3 space-y-2.5">
          <p className="text-[9px] text-[#475569]">Vector from origin to last point.</p>
          <button onClick={handleAddVector} disabled={points.length < 1} className="app-btn w-full bg-[#22d3ee]/15 text-[#22d3ee] hover:bg-[#22d3ee]/25 border border-[#22d3ee]/30 flex items-center justify-center gap-1.5">
            <svg className="w-3 h-3" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}><path strokeLinecap="round" strokeLinejoin="round" d="M13 10V3L4 14h7v7l9-11h-7z" /></svg>
            CREATE VECTOR
          </button>
          <div className="space-y-1 max-h-[180px] overflow-y-auto">
            {vectors.map((v) => (
              <div key={v.id} className="flex items-center gap-2 px-2.5 py-2 rounded border bg-[#0a0f1a] border-[#1a2536]">
                <div className="w-1 h-6 rounded-full" style={{ background: v.color }} />
                <div className="flex-1 min-w-0">
                  <div className="text-[10px] text-[#e2e8f0] font-mono">O→{v.to.letter} <span className="text-[#475569]">|v|={v.magnitude}</span></div>
                  <div className="text-[8px] text-[#475569] font-mono">û = {v.unit}</div>
                </div>
                <button onClick={() => onDeleteVector(v.id)} className="p-1 text-[#475569] hover:text-[#ef4444]"><svg className="w-3 h-3" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}><path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" /></svg></button>
              </div>
            ))}
          </div>
          {vectors.length === 0 && <p className="text-[10px] text-[#334155] text-center py-2">No vectors yet.</p>}
        </div>
      )}

      {/* PLANES */}
      {activeSection === 'planes' && (
        <div className="p-3 space-y-2.5">
          <p className="text-[9px] text-[#475569]">Plane through last 3 points (non-collinear).</p>
          <button onClick={handleAddPlane} disabled={points.length < 3} className="app-btn w-full bg-[#8b5cf6]/15 text-[#8b5cf6] hover:bg-[#8b5cf6]/25 border border-[#8b5cf6]/30 flex items-center justify-center gap-1.5">
            <svg className="w-3 h-3" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}><path strokeLinecap="round" strokeLinejoin="round" d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14" /></svg>
            CREATE PLANE
          </button>
          <div className="space-y-1 max-h-[180px] overflow-y-auto">
            {planes.map((pl) => (
              <div key={pl.id} className="flex items-center gap-2 px-2.5 py-2 rounded border bg-[#0a0f1a] border-[#1a2536]">
                <div className="w-1 h-6 rounded-full" style={{ background: pl.color }} />
                <div className="flex-1 min-w-0">
                  <div className="text-[10px] text-[#e2e8f0] font-mono">{pl.points.map(p => p.letter).join(', ')}</div>
                  <div className="text-[8px] text-[#475569] font-mono truncate">{pl.equation}</div>
                </div>
                <button onClick={() => onDeletePlane(pl.id)} className="p-1 text-[#475569] hover:text-[#ef4444]"><svg className="w-3 h-3" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}><path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" /></svg></button>
              </div>
            ))}
          </div>
          {planes.length === 0 && <p className="text-[10px] text-[#334155] text-center py-2">No planes yet.</p>}
        </div>
      )}
    </div>
  )
}
