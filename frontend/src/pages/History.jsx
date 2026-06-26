import { useVisualizer } from '../context/VisualizerContext'
import { useNavigate } from 'react-router-dom'

export default function History() {
  const { history, clearHistory, removeHistoryItem, processPrompt } = useVisualizer()
  const navigate = useNavigate()

  const handleRevisualize = (prompt) => {
    processPrompt(prompt)
    navigate('/visualizer')
  }

  return (
    <div className="max-w-4xl mx-auto space-y-6 animate-fade-in">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-white">Visualization History</h1>
          <p className="text-dark-400 text-sm">Your recent mathematical explorations</p>
        </div>
        {history.length > 0 && (
          <button
            onClick={clearHistory}
            className="px-4 py-2 text-sm text-red-400 border border-red-500/20 rounded-xl hover:bg-red-500/10 transition-all"
          >
            Clear All
          </button>
        )}
      </div>

      {history.length === 0 ? (
        <div className="glass-card p-12 text-center">
          <div className="w-16 h-16 rounded-2xl bg-dark-800 flex items-center justify-center mx-auto mb-4">
            <svg className="w-8 h-8 text-dark-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
          </div>
          <h3 className="text-lg font-semibold text-white mb-2">No History Yet</h3>
          <p className="text-dark-400 mb-6">Start exploring mathematical visualizations!</p>
          <button
            onClick={() => navigate('/visualizer')}
            className="btn-primary"
          >
            Open Visualizer
          </button>
        </div>
      ) : (
        <div className="space-y-3">
          {history.map((item) => (
            <div key={item.id} className="glass-card p-4 flex items-center gap-4 group hover:border-primary-500/20 transition-all">
              <div className="w-12 h-12 rounded-xl bg-primary-600/10 flex items-center justify-center flex-shrink-0">
                <svg className="w-6 h-6 text-primary-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
                </svg>
              </div>

              <div className="flex-1 min-w-0">
                <h4 className="text-sm font-medium text-white truncate">{item.prompt}</h4>
                <div className="flex items-center gap-3 mt-1">
                  <span className="text-xs text-dark-400">{item.visualization?.title}</span>
                  <span className="text-xs text-dark-600">•</span>
                  <span className="text-xs text-dark-400">
                    {new Date(item.timestamp).toLocaleDateString()} {new Date(item.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                  </span>
                </div>
              </div>

              <div className="flex items-center gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                <button
                  onClick={() => handleRevisualize(item.prompt)}
                  className="px-3 py-1.5 text-xs font-medium text-primary-400 bg-primary-600/10 border border-primary-500/20 rounded-lg hover:bg-primary-600/20 transition-all"
                >
                  Revisit
                </button>
                <button
                  onClick={() => removeHistoryItem(item.id)}
                  className="p-1.5 text-dark-400 hover:text-red-400 rounded-lg hover:bg-red-500/10 transition-all"
                >
                  <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                  </svg>
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}
