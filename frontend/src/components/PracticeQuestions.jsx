import { useState } from 'react'

const generateQuestions = (visualization) => {
  const questions = {
    point: [
      {
        q: `What is the distance of P(${visualization.params?.x || 2}, ${visualization.params?.y || 3}, ${visualization.params?.z || 5}) from the origin?`,
        options: [
          `√(${(visualization.params?.x || 2)**2} + ${(visualization.params?.y || 3)**2} + ${(visualization.params?.z || 5)**2})`,
          `${(visualization.params?.x || 2)} + ${(visualization.params?.y || 3)} + ${(visualization.params?.z || 5)}`,
          `${(visualization.params?.x || 2)} × ${(visualization.params?.y || 3)} × ${(visualization.params?.z || 5)}`,
          `√(${(visualization.params?.x || 2)} + ${(visualization.params?.y || 3)} + ${(visualization.params?.z || 5)})`,
        ],
        correct: 0,
        explanation: `Distance = √(x²+y²+z²) = √(${(visualization.params?.x || 2)}² + ${(visualization.params?.y || 3)}² + ${(visualization.params?.z || 5)}²) = ${Math.sqrt((visualization.params?.x || 2)**2 + (visualization.params?.y || 3)**2 + (visualization.params?.z || 5)**2).toFixed(4)}`,
      },
      {
        q: `Which octant does P(${visualization.params?.x || 2}, ${visualization.params?.y || 3}, ${visualization.params?.z || 5}) lie in?`,
        options: ['Octant I (+,+,+)', 'Octant II (-,+,+)', 'Octant III (-,-,+)', 'Octant IV (+,-,+)'],
        correct: ((visualization.params?.x || 2) > 0 && (visualization.params?.y || 3) > 0 && (visualization.params?.z || 5) > 0) ? 0 : 1,
        explanation: 'Signs of coordinates determine the octant. All positive = Octant I.',
      },
      {
        q: 'What is the projection of a point on the XY plane?',
        options: ['Set z-coordinate to 0', 'Set x-coordinate to 0', 'Set y-coordinate to 0', 'Multiply all by 0'],
        correct: 0,
        explanation: 'Projecting onto XY plane means setting z = 0, giving (x, y, 0).',
      },
    ],
    vector: [
      {
        q: `Magnitude of vector (${visualization.params?.x || 3}, ${visualization.params?.y || 4}, ${visualization.params?.z || 5})?`,
        options: [
          `√(${(visualization.params?.x || 3)}² + ${(visualization.params?.y || 4)}² + ${(visualization.params?.z || 5)}²)`,
          `${(visualization.params?.x || 3)} + ${(visualization.params?.y || 4)} + ${(visualization.params?.z || 5)}`,
          `(3+4+5) / 3`,
          `√(${(visualization.params?.x || 3)} + ${(visualization.params?.y || 4)} + ${(visualization.params?.z || 5)})`,
        ],
        correct: 0,
        explanation: `|v| = √(x²+y²+z²) = √(${(visualization.params?.x || 3)}² + ${(visualization.params?.y || 4)}² + ${(visualization.params?.z || 5)}²) = ${Math.sqrt((visualization.params?.x || 3)**2 + (visualization.params?.y || 4)**2 + (visualization.params?.z || 5)**2).toFixed(4)}`,
      },
      {
        q: 'What does a unit vector represent?',
        options: ['A vector with magnitude 1', 'A vector pointing up', 'A vector with all equal components', 'A zero vector'],
        correct: 0,
        explanation: 'A unit vector has magnitude exactly 1 and indicates only direction.',
      },
    ],
    cone: [
      { q: 'Volume formula for a cone?', options: ['V = πr²h', 'V = (1/3)πr²h', 'V = (4/3)πr³', 'V = 2πrh'], correct: 1, explanation: 'Cone volume is one-third of the cylinder with same base and height.' },
      { q: 'A cone has how many vertices?', options: ['0', '1', '2', '4'], correct: 1, explanation: 'A cone has exactly 1 vertex (the apex).' },
    ],
    sphere: [
      { q: 'Surface area formula for a sphere?', options: ['SA = πr²', 'SA = 2πr²', 'SA = 4πr²', 'SA = 6πr²'], correct: 2, explanation: 'Surface area = 4πr².' },
      { q: 'Volume formula for a sphere?', options: ['V = πr³', 'V = (4/3)πr³', 'V = (2/3)πr³', 'V = 4πr³'], correct: 1, explanation: 'Volume = (4/3)πr³.' },
    ],
    cylinder: [
      { q: 'How many flat faces does a cylinder have?', options: ['0', '1', '2', '3'], correct: 2, explanation: 'A cylinder has 2 flat circular faces.' },
      { q: 'Lateral surface area of a cylinder?', options: ['SA = πr²', 'SA = 2πrh', 'SA = 2πr²', 'SA = πrh'], correct: 1, explanation: 'Lateral surface area = 2πrh (unwrapped rectangle).' },
    ],
    cube: [
      { q: 'How many faces does a cube have?', options: ['4', '6', '8', '12'], correct: 1, explanation: 'A cube has 6 square faces.' },
      { q: 'Space diagonal of a cube with side a?', options: ['a√2', 'a√3', '2a', 'a²'], correct: 1, explanation: 'Space diagonal = a√3 (through the interior).' },
    ],
    default: [
      { q: 'Which is a 3D geometric shape?', options: ['Circle', 'Triangle', 'Sphere', 'Square'], correct: 2, explanation: 'A sphere is a 3D shape; the others are 2D.' },
    ],
  }

  return questions[visualization.shape] || questions[visualization.type] || questions.default
}

export default function PracticeQuestions({ visualization }) {
  const [questions] = useState(() => generateQuestions(visualization))
  const [currentQ, setCurrentQ] = useState(0)
  const [selected, setSelected] = useState(null)
  const [showResult, setShowResult] = useState(false)
  const [score, setScore] = useState(0)
  const [completed, setCompleted] = useState(false)

  const question = questions[currentQ]

  const handleAnswer = (index) => {
    if (showResult) return
    setSelected(index)
    setShowResult(true)
    if (index === question.correct) setScore(score + 1)
  }

  const handleNext = () => {
    if (currentQ < questions.length - 1) {
      setCurrentQ(currentQ + 1); setSelected(null); setShowResult(false)
    } else { setCompleted(true) }
  }

  const handleReset = () => {
    setCurrentQ(0); setSelected(null); setShowResult(false); setScore(0); setCompleted(false)
  }

  if (completed) {
    return (
      <div className="app-panel animate-slide-up">
        <div className="text-center py-6">
          <div className="w-12 h-12 rounded bg-[#22c55e]/15 border border-[#22c55e]/30 flex items-center justify-center mx-auto mb-3">
            <svg className="w-6 h-6 text-[#22c55e]" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
          </div>
          <h3 className="text-[13px] font-bold text-[#e2e8f0] mb-1">Practice Complete!</h3>
          <p className="text-[10px] text-[#94a3b8] mb-3">
            Score: <span className="text-[#3b82f6] font-bold">{score}</span> / <span className="font-bold text-[#e2e8f0]">{questions.length}</span>
          </p>
          <div className="w-40 h-1.5 bg-[#080c14] rounded-full mx-auto mb-4 overflow-hidden">
            <div className="h-full bg-[#22c55e] rounded-full transition-all duration-500" style={{ width: `${(score / questions.length) * 100}%` }} />
          </div>
          <button onClick={handleReset} className="app-btn-primary">TRY AGAIN</button>
        </div>
      </div>
    )
  }

  return (
    <div className="app-panel animate-slide-up">
      <div className="flex items-center justify-between p-3 border-b border-[#1a2536]">
        <div className="flex items-center gap-2">
          <div className="w-7 h-7 rounded bg-[#22c55e]/15 border border-[#22c55e]/30 flex items-center justify-center">
            <svg className="w-3.5 h-3.5 text-[#22c55e]" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
          </div>
          <div>
            <h3 className="text-[11px] font-semibold text-[#e2e8f0]">Practice</h3>
            <p className="text-[8px] text-[#475569]">Q{currentQ + 1}/{questions.length}</p>
          </div>
        </div>
        <span className="text-[10px] text-[#94a3b8]">Score: <span className="text-[#e2e8f0] font-bold">{score}</span></span>
      </div>

      <div className="p-3">
        <div className="w-full h-1 bg-[#080c14] rounded-full overflow-hidden mb-3">
          <div className="h-full bg-[#3b82f6] rounded-full transition-all duration-300" style={{ width: `${((currentQ + 1) / questions.length) * 100}%` }} />
        </div>

        <h4 className="text-[11px] font-medium text-[#e2e8f0] mb-3 leading-relaxed">{question.q}</h4>

        <div className="space-y-1.5">
          {question.options.map((option, i) => (
            <button key={i} onClick={() => handleAnswer(i)} disabled={showResult}
              className={`w-full text-left px-3 py-2 rounded border text-[10px] transition-all ${
                showResult
                  ? i === question.correct
                    ? 'bg-[#22c55e]/10 border-[#22c55e]/30 text-[#22c55e]'
                    : i === selected
                    ? 'bg-[#ef4444]/10 border-[#ef4444]/30 text-[#ef4444]'
                    : 'bg-[#080c14] border-[#1a2536] text-[#475569]'
                  : 'bg-[#080c14] border-[#1a2536] text-[#c8d1dc] hover:border-[#2a3a4e] cursor-pointer'
              }`}>
              <div className="flex items-center gap-2">
                <span className={`w-5 h-5 rounded flex items-center justify-center text-[8px] font-bold flex-shrink-0 ${
                  showResult && i === question.correct ? 'bg-[#22c55e] text-white'
                  : showResult && i === selected ? 'bg-[#ef4444] text-white'
                  : 'bg-[#1a2536] text-[#64748b]'
                }`}>
                  {String.fromCharCode(65 + i)}
                </span>
                <span>{option}</span>
              </div>
            </button>
          ))}
        </div>
      </div>

      {showResult && (
        <div className="p-3 border-t border-[#1a2536]">
          <div className={`p-2 rounded mb-2 ${
            selected === question.correct ? 'bg-[#22c55e]/10 border border-[#22c55e]/20' : 'bg-[#ef4444]/10 border border-[#ef4444]/20'
          }`}>
            <p className={`text-[10px] font-bold mb-0.5 ${selected === question.correct ? 'text-[#22c55e]' : 'text-[#ef4444]'}`}>
              {selected === question.correct ? 'CORRECT' : 'INCORRECT'}
            </p>
            <p className="text-[9px] text-[#94a3b8]">{question.explanation}</p>
          </div>
          <button onClick={handleNext} className="app-btn-primary w-full text-[10px]">
            {currentQ < questions.length - 1 ? 'NEXT QUESTION' : 'SEE RESULTS'}
          </button>
        </div>
      )}
    </div>
  )
}
