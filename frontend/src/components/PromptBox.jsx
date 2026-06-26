import { useState } from 'react'
import { useVisualizer } from '../context/VisualizerContext'

const PRESETS = [
  { label: 'POINT', prompt: 'Plot point (2, 3, 5)' },
  { label: 'CONE', prompt: 'Draw a cone' },
  { label: 'SPHERE', prompt: 'Show a sphere with radius 5' },
  { label: 'VECTOR', prompt: 'Show vector (3, 4, 5)' },
  { label: 'SIN(X)', prompt: 'Plot sin(x)' },
  { label: 'SURFACE', prompt: 'Plot z = x^2 + y^2' },
]

export default function PromptBox() {
  const { processPrompt, isProcessing } = useVisualizer()
  const [input, setInput] = useState('')

  const handleSubmit = (e) => {
    e.preventDefault()
    if (!input.trim() || isProcessing) return
    processPrompt(input)
    setInput('')
  }

  const handlePreset = (prompt) => {
    if (isProcessing) return
    processPrompt(prompt)
  }

  return (
    <div className="space-y-2">
      <form onSubmit={handleSubmit} className="app-panel">
        <div className="flex gap-2">
          <div className="flex-1 relative">
            <div className="absolute left-3 top-1/2 -translate-y-1/2">
              {isProcessing ? (
                <svg className="w-4 h-4 text-[#3b82f6] animate-spin" viewBox="0 0 24 24">
                  <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" fill="none" />
                  <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
                </svg>
              ) : (
                <svg className="w-4 h-4 text-[#475569]" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M13 10V3L4 14h7v7l9-11h-7z" />
                </svg>
              )}
            </div>
            <input type="text" value={input} onChange={(e) => setInput(e.target.value)}
              placeholder='Enter command: "Plot point (2, 3, 5)" or "Draw a sphere"...'
              className="app-input pl-10" disabled={isProcessing} />
          </div>
          <button type="submit" disabled={!input.trim() || isProcessing}
            className="app-btn-primary px-4 flex items-center gap-1.5">
            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M13 10V3L4 14h7v7l9-11h-7z" />
            </svg>
            <span className="hidden sm:inline">GO</span>
          </button>
        </div>
      </form>

      <div className="flex gap-1 flex-wrap">
        {PRESETS.map((p, i) => (
          <button key={i} onClick={() => handlePreset(p.prompt)} disabled={isProcessing}
            className="app-btn bg-[#0a0f1a] border border-[#1a2536] text-[10px] font-bold text-[#64748b] hover:text-[#e2e8f0] hover:border-[#2a3a4e] transition-all disabled:opacity-50 px-2.5 py-1">
            {p.label}
          </button>
        ))}
      </div>
    </div>
  )
}
