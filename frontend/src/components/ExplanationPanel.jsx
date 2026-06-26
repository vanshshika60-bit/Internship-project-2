export default function ExplanationPanel({ visualization }) {
  if (!visualization) return null

  return (
    <div className="glass-card p-6 animate-slide-up">
      <div className="flex items-center gap-3 mb-4">
        <div className="w-10 h-10 rounded-xl bg-primary-600/10 flex items-center justify-center">
          <svg className="w-5 h-5 text-primary-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
          </svg>
        </div>
        <div>
          <h3 className="text-lg font-semibold text-white">AI Explanation</h3>
          <p className="text-xs text-dark-400">Understanding {visualization.title}</p>
        </div>
      </div>

      <div className="space-y-4">
        <div className="bg-dark-800/50 rounded-xl p-4">
          <h4 className="text-sm font-semibold text-primary-300 mb-2 flex items-center gap-2">
            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
            What is it?
          </h4>
          <p className="text-sm text-dark-300 leading-relaxed">{visualization.explanation}</p>
        </div>

        <div className="bg-dark-800/50 rounded-xl p-4">
          <h4 className="text-sm font-semibold text-accent-300 mb-2 flex items-center gap-2">
            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 7h6m0 10v-3m-3 3h.01M9 17h.01M9 14h.01M12 14h.01M15 11h.01M12 11h.01M9 11h.01M7 21h10a2 2 0 002-2V5a2 2 0 00-2-2H7a2 2 0 00-2 2v14a2 2 0 002 2z" />
            </svg>
            Formula
          </h4>
          <div className="font-mono text-lg text-white bg-dark-900/50 rounded-lg px-4 py-3 border border-dark-700/50">
            {visualization.formula}
          </div>
        </div>

        <div className="bg-dark-800/50 rounded-xl p-4">
          <h4 className="text-sm font-semibold text-green-400 mb-3 flex items-center gap-2">
            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" />
            </svg>
            Key Properties
          </h4>
          <ul className="space-y-2">
            {visualization.properties.map((prop, i) => (
              <li key={i} className="flex items-start gap-2 text-sm text-dark-300">
                <span className="w-1.5 h-1.5 rounded-full bg-green-400 mt-1.5 flex-shrink-0" />
                {prop}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  )
}
