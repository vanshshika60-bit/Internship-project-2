import { useState } from 'react'
import { useVisualizer } from '../context/VisualizerContext'
import PromptBox from '../components/PromptBox'
import VisualizationCanvas from '../components/VisualizationCanvas'
import AIChatAssistant from '../components/AIChatAssistant'
import MathInfoPanel from '../components/MathInfoPanel'
import CoordinatePanel from '../components/CoordinatePanel'
import PracticeQuestions from '../components/PracticeQuestions'

export default function Visualizer() {
  const {
    visualization, isProcessing, examplePrompts, processPrompt,
    points, addPoint, editPoint, deletePoint, selectedPointId, selectPoint,
    lines, addLine, deleteLine,
    vectors, addVector, deleteVector,
    planes, addPlane, deletePlane,
  } = useVisualizer()
  const [activeTab, setActiveTab] = useState('info')
  const [rightTab, setRightTab] = useState('chat')

  const tabs = [
    { id: 'info', label: 'DETAILS' },
    { id: 'practice', label: 'PRACTICE' },
    { id: 'relationships', label: 'GEOMETRY' },
  ]

  const rightTabs = [
    { id: 'chat', label: 'AI CHAT' },
    { id: 'build', label: 'BUILDER' },
  ]

  return (
    <div className="space-y-3 animate-fade-in">
      <PromptBox />

      {!visualization && points.length === 0 && lines.length === 0 && vectors.length === 0 && planes.length === 0 && !isProcessing && (
        <div className="app-panel">
          <div className="text-center mb-3">
            <h3 className="text-[12px] font-semibold text-[#e2e8f0]">Quick Start</h3>
            <p className="text-[10px] text-[#475569]">Enter coordinates or use a preset command</p>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-1.5">
            {examplePrompts.map((ex, i) => (
              <button key={i} onClick={() => processPrompt(ex.text)}
                className="text-left p-2.5 rounded border border-[#1a2536] bg-[#080c14] hover:bg-[#0a0f1a] hover:border-[#2a3a4e] transition-all group">
                <div className="text-[8px] text-[#475569] uppercase tracking-widest mb-0.5">{ex.type}</div>
                <div className="text-[10px] font-medium text-[#94a3b8] group-hover:text-[#e2e8f0] transition-colors">{ex.text}</div>
              </button>
            ))}
          </div>
        </div>
      )}

      <div className="grid lg:grid-cols-3 gap-3">
        {/* Left column */}
        <div className="lg:col-span-2 space-y-3">
          <VisualizationCanvas />

          {/* Tabs */}
          <div className="flex gap-0.5 p-0.5 bg-[#080c14] rounded-lg border border-[#1a2536]">
            {tabs.map((tab) => (
              <button key={tab.id} onClick={() => setActiveTab(tab.id)}
                className={`flex-1 px-3 py-1.5 text-[10px] font-bold tracking-wider rounded transition-all ${
                  activeTab === tab.id
                    ? 'bg-[#1d4ed8]/15 text-[#60a5fa] border border-[#1d4ed8]/30'
                    : 'text-[#475569] hover:text-[#94a3b8] border border-transparent'
                }`}>
                {tab.label}
              </button>
            ))}
          </div>

          {/* Tab content */}
          {visualization && activeTab === 'info' && <MathInfoPanel visualization={visualization} />}
          {visualization && activeTab === 'practice' && <PracticeQuestions visualization={visualization} />}

          {activeTab === 'relationships' && (points.length > 0 || lines.length > 0 || vectors.length > 0) && (
            <div className="app-panel">
              <div className="app-panel-header">
                <svg className="w-3.5 h-3.5 text-[#3b82f6]" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M4 6h16M4 10h16M4 14h16M4 18h16" />
                </svg>
                <span className="app-panel-title">Geometric Relationships</span>
              </div>

              <div className="space-y-3 p-3">
                {points.length >= 2 && (
                  <div>
                    <h4 className="text-[9px] font-bold text-[#64748b] uppercase tracking-widest mb-1.5">Pairwise Distances</h4>
                    <div className="space-y-1">
                      {points.map((p1, i) =>
                        points.slice(i + 1).map((p2) => {
                          const d = Math.sqrt((p2.x - p1.x) ** 2 + (p2.y - p1.y) ** 2 + (p2.z - p1.z) ** 2)
                          const mx = ((p1.x + p2.x) / 2).toFixed(1)
                          const my = ((p1.y + p2.y) / 2).toFixed(1)
                          const mz = ((p1.z + p2.z) / 2).toFixed(1)
                          return (
                            <div key={`${p1.id}-${p2.id}`} className="data-row">
                              <span className="text-[10px] font-mono text-[#e2e8f0]">{p1.letter}{p2.letter}</span>
                              <span className="text-[8px] text-[#475569] font-mono">mid({mx},{my},{mz})</span>
                              <span className="text-[10px] font-mono text-[#3b82f6]">{d.toFixed(3)}</span>
                            </div>
                          )
                        })
                      )}
                    </div>
                  </div>
                )}

                {points.length >= 3 && (
                  <div>
                    <h4 className="text-[9px] font-bold text-[#64748b] uppercase tracking-widest mb-1.5">Triangles</h4>
                    <div className="space-y-1">
                      {points.slice(0, 3).length === 3 && (() => {
                        const [a, b, c] = points.slice(0, 3)
                        const ab = [b.x - a.x, b.y - a.y, b.z - a.z]
                        const ac = [c.x - a.x, c.y - a.y, c.z - a.z]
                        const cross = [ab[1] * ac[2] - ab[2] * ac[1], ab[2] * ac[0] - ab[0] * ac[2], ab[0] * ac[1] - ab[1] * ac[0]]
                        const area = Math.sqrt(cross[0] ** 2 + cross[1] ** 2 + cross[2] ** 2) / 2
                        return (
                          <div className="data-row">
                            <span className="text-[10px] font-mono text-[#e2e8f0]">{a.letter}{b.letter}{c.letter}</span>
                            <span className="text-[10px] font-mono text-[#8b5cf6]">{area.toFixed(3)}</span>
                          </div>
                        )
                      })()}
                    </div>
                  </div>
                )}

                {points.length >= 1 && (
                  <div>
                    <h4 className="text-[9px] font-bold text-[#64748b] uppercase tracking-widest mb-1.5">Vectors from Origin</h4>
                    <div className="space-y-1">
                      {points.map((p) => {
                        const mag = Math.sqrt(p.x ** 2 + p.y ** 2 + p.z ** 2)
                        return (
                          <div key={p.id} className="data-row">
                            <span className="text-[10px] font-mono text-[#e2e8f0]">O→{p.letter}</span>
                            <span className="text-[8px] text-[#475569] font-mono">{p.x}i + {p.y}j + {p.z}k</span>
                            <span className="text-[10px] font-mono text-[#22d3ee]">{mag.toFixed(3)}</span>
                          </div>
                        )
                      })}
                    </div>
                  </div>
                )}
              </div>
            </div>
          )}
        </div>

        {/* Right column */}
        <div className="lg:col-span-1 space-y-3">
          <div className="flex gap-0.5 p-0.5 bg-[#080c14] rounded-lg border border-[#1a2536]">
            {rightTabs.map((tab) => (
              <button key={tab.id} onClick={() => setRightTab(tab.id)}
                className={`flex-1 px-3 py-1.5 text-[10px] font-bold tracking-wider rounded transition-all ${
                  rightTab === tab.id
                    ? 'bg-[#1d4ed8]/15 text-[#60a5fa] border border-[#1d4ed8]/30'
                    : 'text-[#475569] hover:text-[#94a3b8] border border-transparent'
                }`}>
                {tab.label}
              </button>
            ))}
          </div>

          {rightTab === 'build' && (
            <CoordinatePanel
              points={points}
              onAdd={addPoint}
              onEdit={editPoint}
              onDelete={deletePoint}
              onSelect={selectPoint}
              selectedId={selectedPointId}
              lines={lines}
              onAddLine={addLine}
              onDeleteLine={deleteLine}
              vectors={vectors}
              onAddVector={addVector}
              onDeleteVector={deleteVector}
              planes={planes}
              onAddPlane={addPlane}
              onDeletePlane={deletePlane}
            />
          )}

          {rightTab === 'chat' && <AIChatAssistant />}
        </div>
      </div>
    </div>
  )
}
