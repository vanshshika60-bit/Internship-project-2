export default function FormulaViewer({ visualization }) {
  if (!visualization) return null

  return (
    <div className="glass-card p-6 animate-slide-up">
      <div className="flex items-center gap-3 mb-4">
        <div className="w-10 h-10 rounded-xl bg-accent-600/10 flex items-center justify-center">
          <svg className="w-5 h-5 text-accent-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 21a4 4 0 01-4-4V5a2 2 0 012-2h4a2 2 0 012 2v12a4 4 0 01-4 4zm0 0h12a2 2 0 002-2v-4a2 2 0 00-2-2h-2.343M11 7.343l1.657-1.657a2 2 0 012.828 0l2.829 2.829a2 2 0 010 2.828l-8.486 8.485M7 17h.01" />
          </svg>
        </div>
        <div>
          <h3 className="text-lg font-semibold text-white">Properties & Details</h3>
          <p className="text-xs text-dark-400">Mathematical analysis</p>
        </div>
      </div>

      <div className="space-y-4">
        <div className="bg-dark-800/50 rounded-xl p-4 border border-dark-700/50">
          <div className="text-xs font-medium text-dark-400 mb-2 uppercase tracking-wider">Shape Type</div>
          <div className="text-white font-medium capitalize">{visualization.type?.replace('-', ' ')}</div>
        </div>

        <div className="bg-dark-800/50 rounded-xl p-4 border border-dark-700/50">
          <div className="text-xs font-medium text-dark-400 mb-2 uppercase tracking-wider">Primary Formula</div>
          <div className="font-mono text-xl text-primary-300 bg-dark-900/80 rounded-lg px-4 py-3 text-center border border-dark-700/30">
            {visualization.formula}
          </div>
        </div>

        {visualization.params && (
          <div className="bg-dark-800/50 rounded-xl p-4 border border-dark-700/50">
            <div className="text-xs font-medium text-dark-400 mb-3 uppercase tracking-wider">Parameters</div>
            <div className="grid grid-cols-2 gap-3">
              {Object.entries(visualization.params).map(([key, value]) => (
                <div key={key} className="bg-dark-900/50 rounded-lg px-3 py-2">
                  <span className="text-xs text-dark-400">{key}</span>
                  <div className="text-sm font-mono text-white">{value}</div>
                </div>
              ))}
            </div>
          </div>
        )}

        <div className="bg-dark-800/50 rounded-xl p-4 border border-dark-700/50">
          <div className="text-xs font-medium text-dark-400 mb-3 uppercase tracking-wider">All Properties</div>
          <div className="space-y-2">
            {visualization.properties.map((prop, i) => (
              <div key={i} className="flex items-start gap-3 text-sm">
                <span className="w-6 h-6 rounded-md bg-primary-600/10 flex items-center justify-center flex-shrink-0 text-xs font-medium text-primary-400">
                  {i + 1}
                </span>
                <span className="text-dark-300">{prop}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}
