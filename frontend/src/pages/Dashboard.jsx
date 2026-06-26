import { useState } from 'react'
import { useAuth } from '../context/AuthContext'
import { useVisualizer } from '../context/VisualizerContext'
import { useNavigate } from 'react-router-dom'

const allShapes = [
  { name: 'Cone', prompt: 'Draw a cone', color: '#6366f1', desc: 'Circular base tapering to apex', category: '3D Solid', formula: 'V = (1/3)πr²h' },
  { name: 'Sphere', prompt: 'Show a sphere with radius 5', color: '#8b5cf6', desc: 'Perfect round ball shape', category: '3D Solid', formula: 'V = (4/3)πr³' },
  { name: 'Cylinder', prompt: 'Draw a cylinder', color: '#06b6d4', desc: 'Two parallel circular bases', category: '3D Solid', formula: 'V = πr²h' },
  { name: 'Cube', prompt: 'Draw a cube', color: '#f59e0b', desc: '6 equal square faces', category: '3D Solid', formula: 'V = a³' },
  { name: 'Torus', prompt: 'Draw a torus', color: '#ec4899', desc: 'Doughnut-shaped surface', category: '3D Solid', formula: 'V = 2π²Rr²' },
  { name: 'Pyramid', prompt: 'Draw a pyramid', color: '#10b981', desc: 'Square base with triangular faces', category: '3D Solid', formula: 'V = (1/3)Bh' },
  { name: 'Point', prompt: 'Plot point (2, 3, 5)', color: '#facc15', desc: '3D coordinate with projections', category: 'Point', formula: 'P = (x, y, z)' },
  { name: 'Vector', prompt: 'Show vector (3, 4, 5)', color: '#22d3ee', desc: 'Directed line segment', category: 'Vector', formula: '|v| = √(x²+y²+z²)' },
]

const allGraphs = [
  { name: 'Parabola', prompt: 'Plot y = x^2', color: '#6366f1', desc: 'Quadratic curve', category: 'Polynomial', formula: 'y = x²' },
  { name: 'Cubic', prompt: 'Plot y = x^3', color: '#8b5cf6', desc: 'Cubic function curve', category: 'Polynomial', formula: 'y = x³' },
  { name: 'Sine', prompt: 'Plot sin(x)', color: '#ec4899', desc: 'Sine wave function', category: 'Trigonometric', formula: 'y = sin(x)' },
  { name: 'Cosine', prompt: 'Plot cos(x)', color: '#06b6d4', desc: 'Cosine wave function', category: 'Trigonometric', formula: 'y = cos(x)' },
  { name: 'Hyperbola', prompt: 'Plot y = 1/x', color: '#10b981', desc: 'Reciprocal function', category: 'Rational', formula: 'y = 1/x' },
  { name: 'Exponential', prompt: 'Plot e^x', color: '#f59e0b', desc: 'Exponential growth curve', category: 'Exponential', formula: 'y = eˣ' },
  { name: 'Circle', prompt: 'Plot x^2 + y^2 = 25', color: '#f97316', desc: 'Circle equation', category: 'Conic', formula: 'x² + y² = r²' },
  { name: 'Ellipse', prompt: 'Plot x^2/9 + y^2/4 = 1', color: '#a855f7', desc: 'Ellipse equation', category: 'Conic', formula: 'x²/a² + y²/b² = 1' },
]

const allSurfaces = [
  { name: 'Paraboloid', prompt: 'Plot z = x^2 + y^2', color: '#6366f1', desc: 'Bowl-shaped surface', category: 'Quadric', formula: 'z = x² + y²' },
  { name: 'Saddle', prompt: 'Plot z = x^2 - y^2', color: '#ec4899', desc: 'Hyperbolic paraboloid', category: 'Quadric', formula: 'z = x² - y²' },
  { name: 'Wave', prompt: 'Plot z = sin(x*y)', color: '#06b6d4', desc: 'Sinusoidal surface', category: 'Trigonometric', formula: 'z = sin(xy)' },
  { name: 'Cone Surface', prompt: 'Plot z = sqrt(x^2 + y^2)', color: '#f59e0b', desc: 'Conical surface', category: 'Algebraic', formula: 'z = √(x²+y²)' },
]

const allVectors = [
  { name: '(3, 4, 5)', prompt: 'Show vector (3, 4, 5)', color: '#22d3ee', desc: 'Standard 3D vector', category: 'Position', formula: '|v| = 7.07' },
  { name: '(1, 2, 3)', prompt: 'Show vector (1, 2, 3)', color: '#a855f7', desc: 'Simple 3D vector', category: 'Position', formula: '|v| = 3.74' },
  { name: '(5, 0, 3)', prompt: 'Show vector (5, 0, 3)', color: '#10b981', desc: 'XZ plane vector', category: 'Position', formula: '|v| = 5.83' },
  { name: '(2, 5, 6)', prompt: 'Show vector (2, 5, 6)', color: '#f97316', desc: 'General 3D vector', category: 'Position', formula: '|v| = 8.06' },
  { name: '(4, 4, 4)', prompt: 'Show vector (4, 4, 4)', color: '#facc15', desc: 'Equal components', category: 'Position', formula: '|v| = 6.93' },
  { name: '(6, 2, 3)', prompt: 'Show vector (6, 2, 3)', color: '#ef4444', desc: 'Arbitrary 3D vector', category: 'Position', formula: '|v| = 7.00' },
]

const allCoordinates = [
  { name: '(2, 3, 5)', prompt: 'Plot point (2, 3, 5)', color: '#facc15', desc: 'Octant I point', category: 'Point', formula: 'd = 6.16' },
  { name: '(-3, 4, 2)', prompt: 'Plot point (-3, 4, 2)', color: '#ef4444', desc: 'Octant II point', category: 'Point', formula: 'd = 5.39' },
  { name: '(1, -2, 6)', prompt: 'Plot point (1, -2, 6)', color: '#22c55e', desc: 'Octant V point', category: 'Point', formula: 'd = 6.40' },
  { name: '(4, 0, 3)', prompt: 'Plot point (4, 0, 3)', color: '#3b82f6', desc: 'On XZ plane', category: 'Point', formula: 'd = 5.00' },
  { name: '(0, 5, 0)', prompt: 'Plot point (0, 5, 0)', color: '#a855f7', desc: 'On Y axis', category: 'Point', formula: 'd = 5.00' },
  { name: '(3, 3, 3)', prompt: 'Plot point (3, 3, 3)', color: '#06b6d4', desc: 'Equal coordinates', category: 'Point', formula: 'd = 5.20' },
]

const allEquations = [
  { name: 'x + y = 5', prompt: 'Plot x + y = 5', color: '#6366f1', desc: 'Linear equation', category: 'Linear', formula: 'y = -x + 5' },
  { name: 'x² + y² = 25', prompt: 'Plot x^2 + y^2 = 25', color: '#ec4899', desc: 'Circle r=5', category: 'Conic', formula: 'r = 5' },
  { name: 'y = 2x + 1', prompt: 'Plot y = 2x + 1', color: '#10b981', desc: 'Slope-intercept form', category: 'Linear', formula: 'm=2, b=1' },
  { name: 'y = -x² + 4', prompt: 'Plot y = -x^2 + 4', color: '#f59e0b', desc: 'Downward parabola', category: 'Quadratic', formula: 'Vertex: (0,4)' },
]

function ShapeCard({ item, onClick, size = 'normal' }) {
  return (
    <button
      onClick={onClick}
      className={`group relative overflow-hidden rounded-2xl border border-dark-700/50 bg-dark-900/60 text-left transition-all duration-300 hover:border-opacity-50 hover:-translate-y-1 hover:shadow-xl ${
        size === 'large' ? 'p-6' : 'p-4'
      }`}
    >
      <div
        className="absolute inset-0 opacity-0 group-hover:opacity-10 transition-opacity duration-300"
        style={{ background: item.color }}
      />
      <div className="relative">
        <div className="flex items-start justify-between mb-3">
          <div
            className={`rounded-xl flex items-center justify-center transition-transform duration-300 group-hover:scale-110 ${
              size === 'large' ? 'w-14 h-14' : 'w-11 h-11'
            }`}
            style={{ background: `${item.color}20` }}
          >
            <ShapeIcon shape={item.name} color={item.color} />
          </div>
          <span
            className="text-[10px] font-medium px-2 py-0.5 rounded-full"
            style={{ background: `${item.color}15`, color: item.color }}
          >
            {item.category}
          </span>
        </div>
        <h3 className={`font-semibold text-white mb-0.5 ${size === 'large' ? 'text-base' : 'text-sm'}`}>{item.name}</h3>
        <p className="text-xs text-dark-400 leading-relaxed mb-2">{item.desc}</p>
        <div className="font-mono text-xs px-2 py-1 rounded-lg bg-dark-800/80 text-dark-300 inline-block">
          {item.formula}
        </div>
      </div>
    </button>
  )
}

function ShapeIcon({ shape, color }) {
  const s = shape.toLowerCase()
  const svgProps = { className: 'w-6 h-6', fill: 'none', viewBox: '0 0 24 24', stroke: color, strokeWidth: 1.5 }

  if (s.includes('cone') && !s.includes('surface')) {
    return <svg {...svgProps}><path strokeLinecap="round" strokeLinejoin="round" d="M12 2L2 20h20L12 2z" /><ellipse cx="12" cy="20" rx="10" ry="3" opacity="0.4" /></svg>
  }
  if (s.includes('sphere')) {
    return <svg {...svgProps}><circle cx="12" cy="12" r="10" /><ellipse cx="12" cy="12" rx="10" ry="4" opacity="0.4" /><ellipse cx="12" cy="12" rx="4" ry="10" opacity="0.4" /></svg>
  }
  if (s.includes('cylinder')) {
    return <svg {...svgProps}><ellipse cx="12" cy="5" rx="8" ry="3" /><ellipse cx="12" cy="19" rx="8" ry="3" /><line x1="4" y1="5" x2="4" y2="19" /><line x1="20" y1="5" x2="20" y2="19" /></svg>
  }
  if (s.includes('cube')) {
    return <svg {...svgProps}><path d="M12 2L3 7v10l9 5 9-5V7l-9-5z" /><path d="M12 12L3 7" opacity="0.4" /><path d="M12 12l9-5" opacity="0.4" /><path d="M12 12v10" opacity="0.4" /></svg>
  }
  if (s.includes('torus')) {
    return <svg {...svgProps}><ellipse cx="12" cy="12" rx="10" ry="6" /><ellipse cx="12" cy="12" rx="5" ry="2.5" /></svg>
  }
  if (s.includes('pyramid')) {
    return <svg {...svgProps}><path strokeLinecap="round" strokeLinejoin="round" d="M12 2L2 18h20L12 2z" /><path d="M5 18l7-7 7 7" opacity="0.3" /></svg>
  }
  if (s.includes('vector')) {
    return <svg {...svgProps}><line x1="4" y1="20" x2="18" y2="6" /><polygon points="18,6 12,8 16,12" fill={color} opacity="0.6" /></svg>
  }
  if (s.includes('point') || s.includes('(')) {
    return <svg {...svgProps}><circle cx="12" cy="12" r="4" fill={color} /><circle cx="12" cy="12" r="7" opacity="0.3" /></svg>
  }
  if (s.includes('parabol') || s.includes('saddle')) {
    return <svg {...svgProps}><path d="M4 18 Q12 4 20 18" /><path d="M4 6 Q12 20 20 6" opacity="0.4" /></svg>
  }
  if (s.includes('sin') || s.includes('cos') || s.includes('wave')) {
    return <svg {...svgProps}><path d="M2 12 Q5 4 8 12 Q11 20 14 12 Q17 4 20 12 Q23 20 24 12" /></svg>
  }
  if (s.includes('circle')) {
    return <svg {...svgProps}><circle cx="12" cy="12" r="10" /></svg>
  }
  if (s.includes('ellipse')) {
    return <svg {...svgProps}><ellipse cx="12" cy="12" rx="10" ry="6" /></svg>
  }
  if (s.includes('line') || s.includes('+')) {
    return <svg {...svgProps}><line x1="4" y1="20" x2="20" y2="4" /></svg>
  }
  return <svg {...svgProps}><circle cx="12" cy="12" r="10" /></svg>
}

export default function Dashboard() {
  const { user } = useAuth()
  const { processPrompt, history } = useVisualizer()
  const navigate = useNavigate()
  const [activeTab, setActiveTab] = useState('shapes')
  const [activeShapeCategory, setActiveShapeCategory] = useState('all')
  const [searchQuery, setSearchQuery] = useState('')

  const recentHistory = history.slice(0, 5)

  const handleSelect = (prompt) => {
    processPrompt(prompt)
    navigate('/visualizer')
  }

  const tabs = [
    { id: 'shapes', label: 'Shapes Gallery', icon: 'M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4' },
    { id: 'graphs', label: 'Graphs & Equations', icon: 'M13 7h8m0 0v8m0-8l-8 8-4-4-6 6' },
    { id: 'vectors', label: 'Vectors & Points', icon: 'M13 10V3L4 14h7v7l9-11h-7z' },
  ]

  const shapeCategories = [
    { id: 'all', label: 'All' },
    { id: '3d', label: '3D Solids' },
    { id: 'point', label: 'Points' },
    { id: 'vector', label: 'Vectors' },
  ]

  const getFilteredShapes = () => {
    let items = []
    switch (activeShapeCategory) {
      case '3d': items = allShapes.filter(s => s.category === '3D Solid'); break
      case 'point': items = allCoordinates; break
      case 'vector': items = allVectors; break
      default: items = [...allShapes, ...allCoordinates.slice(0, 2), ...allVectors.slice(0, 2)]
    }
    if (searchQuery) {
      const q = searchQuery.toLowerCase()
      items = items.filter(i => i.name.toLowerCase().includes(q) || i.desc.toLowerCase().includes(q) || i.formula.toLowerCase().includes(q))
    }
    return items
  }

  const getFilteredGraphs = () => {
    let items = [...allGraphs, ...allSurfaces, ...allEquations]
    if (searchQuery) {
      const q = searchQuery.toLowerCase()
      items = items.filter(i => i.name.toLowerCase().includes(q) || i.desc.toLowerCase().includes(q) || i.formula.toLowerCase().includes(q))
    }
    return items
  }

  const getFilteredVectors = () => {
    let items = [...allVectors, ...allCoordinates]
    if (searchQuery) {
      const q = searchQuery.toLowerCase()
      items = items.filter(i => i.name.toLowerCase().includes(q) || i.desc.toLowerCase().includes(q) || i.formula.toLowerCase().includes(q))
    }
    return items
  }

  return (
    <div className="max-w-6xl mx-auto space-y-6 animate-fade-in">
      <div>
        <h1 className="text-3xl font-bold text-white mb-2">
          Welcome back, <span className="gradient-text">{user?.name}</span>
        </h1>
        <p className="text-dark-400">Browse and select mathematical shapes to visualize</p>
      </div>

      {/* Search */}
      <div className="relative">
        <svg className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-dark-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
        </svg>
        <input
          type="text"
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          placeholder="Search shapes, equations, vectors..."
          className="w-full pl-12 pr-4 py-3 bg-dark-900/60 border border-dark-700 rounded-xl text-dark-100 placeholder-dark-500 focus:outline-none focus:border-primary-500 transition-all"
        />
        {searchQuery && (
          <button onClick={() => setSearchQuery('')} className="absolute right-4 top-1/2 -translate-y-1/2 text-dark-400 hover:text-white">
            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        )}
      </div>

      {/* Main Tabs */}
      <div className="flex gap-2 flex-wrap">
        {tabs.map((tab) => (
          <button
            key={tab.id}
            onClick={() => { setActiveTab(tab.id); setSearchQuery('') }}
            className={`flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-medium transition-all ${
              activeTab === tab.id
                ? 'bg-gradient-to-r from-primary-600 to-primary-500 text-white shadow-lg shadow-primary-500/25'
                : 'glass-card text-dark-300 hover:text-white'
            }`}
          >
            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d={tab.icon} />
            </svg>
            {tab.label}
          </button>
        ))}
      </div>

      {/* Shapes Gallery Tab */}
      {activeTab === 'shapes' && (
        <div className="space-y-4">
          <div className="flex gap-2 flex-wrap">
            {shapeCategories.map((cat) => (
              <button
                key={cat.id}
                onClick={() => setActiveShapeCategory(cat.id)}
                className={`px-4 py-2 rounded-lg text-xs font-medium transition-all ${
                  activeShapeCategory === cat.id
                    ? 'bg-primary-600/20 text-primary-300 border border-primary-500/30'
                    : 'text-dark-400 hover:text-dark-200 border border-dark-700 hover:border-dark-500'
                }`}
              >
                {cat.label}
              </button>
            ))}
          </div>

          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
            {getFilteredShapes().map((item, i) => (
              <ShapeCard key={i} item={item} onClick={() => handleSelect(item.prompt)} />
            ))}
          </div>

          {getFilteredShapes().length === 0 && (
            <div className="text-center py-12 text-dark-400">
              <p>No shapes found matching "{searchQuery}"</p>
            </div>
          )}
        </div>
      )}

      {/* Graphs Tab */}
      {activeTab === 'graphs' && (
        <div className="space-y-6">
          <div>
            <h3 className="text-sm font-semibold text-dark-300 mb-3">2D Graphs</h3>
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
              {getFilteredGraphs().filter(g => ['Polynomial', 'Trigonometric', 'Rational', 'Exponential', 'Conic', 'Quadratic'].includes(g.category)).map((item, i) => (
                <ShapeCard key={i} item={item} onClick={() => handleSelect(item.prompt)} />
              ))}
            </div>
          </div>

          <div>
            <h3 className="text-sm font-semibold text-dark-300 mb-3">3D Surfaces</h3>
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
              {allSurfaces.map((item, i) => (
                <ShapeCard key={i} item={item} onClick={() => handleSelect(item.prompt)} />
              ))}
            </div>
          </div>

          <div>
            <h3 className="text-sm font-semibold text-dark-300 mb-3">Linear Equations</h3>
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
              {allEquations.map((item, i) => (
                <ShapeCard key={i} item={item} onClick={() => handleSelect(item.prompt)} />
              ))}
            </div>
          </div>
        </div>
      )}

      {/* Vectors & Points Tab */}
      {activeTab === 'vectors' && (
        <div className="space-y-6">
          <div>
            <h3 className="text-sm font-semibold text-dark-300 mb-3">3D Vectors</h3>
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-3 gap-4">
              {allVectors.map((item, i) => (
                <ShapeCard key={i} item={item} onClick={() => handleSelect(item.prompt)} size="large" />
              ))}
            </div>
          </div>

          <div>
            <h3 className="text-sm font-semibold text-dark-300 mb-3">Coordinate Points</h3>
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-3 gap-4">
              {allCoordinates.map((item, i) => (
                <ShapeCard key={i} item={item} onClick={() => handleSelect(item.prompt)} size="large" />
              ))}
            </div>
          </div>
        </div>
      )}

      {/* Bottom Section: Stats + History */}
      <div className="grid lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 glass-card p-6">
          <h2 className="text-lg font-semibold text-white mb-4">Your Statistics</h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {[
              { label: 'Visualizations', value: user?.stats?.visualizationsCreated || 0, color: 'text-primary-400', bg: 'bg-primary-600/10' },
              { label: 'Topics Explored', value: user?.stats?.topicsExplored || 0, color: 'text-accent-400', bg: 'bg-accent-600/10' },
              { label: 'Practice Done', value: user?.stats?.practiceCompleted || 0, color: 'text-green-400', bg: 'bg-green-600/10' },
              { label: 'Accuracy', value: `${user?.stats?.accuracy || 0}%`, color: 'text-yellow-400', bg: 'bg-yellow-600/10' },
            ].map((stat, i) => (
              <div key={i} className={`${stat.bg} rounded-xl p-4 border border-dark-700/20`}>
                <div className={`text-2xl font-bold ${stat.color}`}>{stat.value}</div>
                <div className="text-xs text-dark-400 mt-1">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>

        <div className="glass-card p-6">
          <h2 className="text-lg font-semibold text-white mb-4">Recent Activity</h2>
          {recentHistory.length === 0 ? (
            <p className="text-dark-400 text-sm">No activity yet. Start visualizing!</p>
          ) : (
            <div className="space-y-3">
              {recentHistory.map((item) => (
                <button
                  key={item.id}
                  onClick={() => handleSelect(item.prompt)}
                  className="w-full flex items-center gap-3 p-2 rounded-lg hover:bg-dark-800/50 transition-colors text-left"
                >
                  <div className="w-8 h-8 rounded-lg bg-primary-600/10 flex items-center justify-center flex-shrink-0">
                    <svg className="w-4 h-4 text-primary-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                    </svg>
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm text-dark-200 truncate">{item.prompt}</p>
                    <p className="text-xs text-dark-500">{new Date(item.timestamp).toLocaleDateString()}</p>
                  </div>
                </button>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
