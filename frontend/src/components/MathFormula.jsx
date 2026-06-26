import 'katex/dist/katex.min.css'
import { InlineMath, BlockMath } from 'react-katex'

export function MathInline({ expr }) {
  try {
    return <InlineMath math={expr} />
  } catch {
    return <span className="font-mono text-[#93c5fd]">{expr}</span>
  }
}

export function MathBlock({ expr }) {
  try {
    return <BlockMath math={expr} />
  } catch {
    return <div className="font-mono text-[#93c5fd] text-center py-2">{expr}</div>
  }
}

export function FormulaDisplay({ label, formula, color = '#3b82f6' }) {
  return (
    <div className="bg-[#0a0f1a] border border-[#1a2536] rounded-md p-2.5">
      <div className="text-[9px] font-bold uppercase tracking-widest mb-1.5" style={{ color: `${color}99` }}>{label}</div>
      <div className="bg-[#080c14] rounded px-3 py-2 border border-[#1a2536]/50">
        <MathBlock expr={formula} />
      </div>
    </div>
  )
}

export function Symbol({ name }) {
  const symbols = {
    'alpha': '\\alpha', 'beta': '\\beta', 'gamma': '\\gamma', 'delta': '\\delta',
    'theta': '\\theta', 'lambda': '\\lambda', 'mu': '\\mu', 'pi': '\\pi',
    'sigma': '\\sigma', 'phi': '\\phi', 'omega': '\\omega',
    'nabla': '\\nabla', 'partial': '\\partial', 'infty': '\\infty',
    'sqrt': '\\sqrt', 'sum': '\\sum', 'prod': '\\prod', 'int': '\\int',
    'vec': '\\vec', 'hat': '\\hat', 'bar': '\\bar',
    'rightarrow': '\\rightarrow', 'times': '\\times', 'cdot': '\\cdot',
  }
  return <InlineMath math={symbols[name] || name} />
}
