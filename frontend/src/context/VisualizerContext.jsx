import { createContext, useContext, useState, useCallback } from 'react'

const VisualizerContext = createContext(null)

const EXAMPLE_PROMPTS = [
  { text: 'Plot point (2, 3, 5)', type: 'point' },
  { text: 'Draw a cone', type: 'geometry' },
  { text: 'Show a sphere with radius 5', type: 'geometry' },
  { text: 'Draw a cylinder', type: 'geometry' },
  { text: 'Show vector (3, 4, 5)', type: 'vector' },
  { text: 'Plot y = x^2', type: 'graph' },
  { text: 'Plot z = x^2 + y^2', type: 'surface' },
  { text: 'Draw a torus', type: 'geometry' },
]

function getOctant(x, y, z) {
  if (x === 0 || y === 0 || z === 0) return 'On a coordinate plane'
  const signs = [x > 0 ? '+' : '-', y > 0 ? '+' : '-', z > 0 ? '+' : '-']
  const octants = {
    '+++': 'Octant I', ' -++': 'Octant II', '+--': 'Octant III', '--+': 'Octant IV',
    '+-+': 'Octant V', '++-': 'Octant VI', '-+-': 'Octant VII', '---': 'Octant VIII',
  }
  return octants[signs.join('')] || 'Unknown'
}

function generateVisualization(prompt) {
  const lower = prompt.toLowerCase()

  const pointMatch = lower.match(/point\s*\(\s*(-?\d+\.?\d*)\s*[,\s]\s*(-?\d+\.?\d*)\s*[,\s]\s*(-?\d+\.?\d*)\s*\)/)
  if (pointMatch || lower.includes('plot point') || (lower.includes('point') && /\(\s*-?\d/.test(lower))) {
    const x = pointMatch ? parseFloat(pointMatch[1]) : 2
    const y = pointMatch ? parseFloat(pointMatch[2]) : 3
    const z = pointMatch ? parseFloat(pointMatch[3]) : 5
    const dist = Math.sqrt(x*x + y*y + z*z)

    return {
      type: 'point',
      shape: 'point',
      title: `Point P(${x}, ${y}, ${z})`,
      formula: `P = (${x}, ${y}, ${z})`,
      params: { x, y, z },
      info: {
        coordinates: `(${x}, ${y}, ${z})`,
        distance: dist.toFixed(4),
        octant: getOctant(x, y, z),
        vector: `(${x}, ${y}, ${z})`,
        midpoints: {
          xy: `(${x}, ${y}, 0)`,
          yz: `(0, ${y}, ${z})`,
          xz: `(${x}, 0, ${z})`,
        },
      },
      properties: [
        `Coordinates: (${x}, ${y}, ${z})`,
        `Distance from origin: ${dist.toFixed(4)} units`,
        `Location: ${getOctant(x, y, z)}`,
        `Projection on XY plane: (${x}, ${y}, 0)`,
        `Projection on YZ plane: (0, ${y}, ${z})`,
        `Projection on XZ plane: (${x}, 0, ${z})`,
        `Vector from origin: v = ${x}i + ${y}j + ${z}k`,
      ],
      explanation: `Point P(${x}, ${y}, ${z}) is located in ${getOctant(x, y, z)} of the 3D coordinate system. The distance from the origin is |OP| = √(${x}² + ${y}² + ${z}²) = ${dist.toFixed(4)}. The projection lines help visualize where this point sits relative to each coordinate plane.`,
    }
  }

  if (lower.includes('cone')) {
    return {
      type: '3d-geometry',
      shape: 'cone',
      title: 'Cone',
      formula: 'x² + y² = (r·z/h)²',
      params: { radius: 2, height: 4 },
      info: { radius: 2, height: 4, volume: ((1/3) * Math.PI * 4 * 16).toFixed(2) },
      properties: [
        'Base: circle with radius r = 2',
        'Height: h = 4',
        'Apex at (0, 4, 0)',
        'Base centered at origin on XZ plane',
        `Volume = (1/3)πr²h = ${((1/3) * Math.PI * 4 * 16).toFixed(2)}`,
        `Lateral surface area = πr√(r²+h²) = ${(Math.PI * 2 * Math.sqrt(4+16)).toFixed(2)}`,
        'Cross-sections parallel to base are circles',
        'Generatrix lines run from apex to base circle',
      ],
      explanation: 'A cone is a 3D shape with a circular base tapering to an apex. The apex is directly above the center of the base. Every cross-section through the apex is a triangle, and every cross-section parallel to the base is a circle.',
    }
  }

  if (lower.includes('sphere')) {
    const rMatch = lower.match(/radius\s+(\d+\.?\d*)/)
    const r = rMatch ? parseFloat(rMatch[1]) : 3
    return {
      type: '3d-geometry',
      shape: 'sphere',
      title: `Sphere (r = ${r})`,
      formula: `x² + y² + z² = ${r}²`,
      params: { radius: r },
      info: { radius: r, volume: ((4/3) * Math.PI * r**3).toFixed(2), surfaceArea: (4 * Math.PI * r**2).toFixed(2) },
      properties: [
        `Radius: r = ${r}`,
        `Diameter: d = ${2*r}`,
        `Center: (0, 0, 0)`,
        `Volume = (4/3)πr³ = ${((4/3) * Math.PI * r**3).toFixed(2)}`,
        `Surface area = 4πr² = ${(4 * Math.PI * r**2).toFixed(2)}`,
        'Every point on surface is equidistant from center',
        'Perfectly symmetrical in all directions',
        'All cross-sections through center are great circles',
      ],
      explanation: `A sphere is the set of all points in 3D space at distance r=${r} from the origin. It is the most symmetric 3D shape, with every cross-section through the center being a circle of radius ${r}.`,
    }
  }

  if (lower.includes('cylinder')) {
    return {
      type: '3d-geometry',
      shape: 'cylinder',
      title: 'Cylinder',
      formula: 'x² + y² = r²',
      params: { radius: 2, height: 5 },
      info: { radius: 2, height: 5, volume: (Math.PI * 4 * 5).toFixed(2) },
      properties: [
        'Two parallel circular bases of radius r = 2',
        'Height h = 5 between bases',
        `Volume = πr²h = ${(Math.PI * 4 * 5).toFixed(2)}`,
        `Lateral surface area = 2πrh = ${(2 * Math.PI * 2 * 5).toFixed(2)}`,
        `Total surface area = 2πr(r+h) = ${(2 * Math.PI * 2 * 7).toFixed(2)}`,
        'Cross-sections perpendicular to axis are circles',
        'Cross-sections through axis are rectangles',
      ],
      explanation: 'A cylinder has two parallel circular bases connected by a curved surface. It can be thought of as a circle extruded along a straight line perpendicular to its plane.',
    }
  }

  if (lower.includes('cube')) {
    return {
      type: '3d-geometry',
      shape: 'cube',
      title: 'Cube',
      formula: 'Volume = a³',
      params: { size: 3 },
      info: { size: 3, volume: 27, surfaceArea: 54 },
      properties: [
        'Edge length: a = 3',
        '6 equal square faces',
        '12 equal edges',
        '8 vertices',
        `Volume = a³ = 27`,
        `Surface area = 6a² = 54`,
        'All face angles are 90°',
        'Space diagonal = a√3 = 5.196',
      ],
      explanation: 'A cube is a regular hexahedron with 6 square faces, 12 edges, and 8 vertices. It is one of the five Platonic solids and has the highest symmetry of all 3D shapes.',
    }
  }

  if (lower.includes('torus') || lower.includes('donut')) {
    return {
      type: '3d-geometry',
      shape: 'torus',
      title: 'Torus',
      formula: '(R - √(x²+y²))² + z² = r²',
      params: { majorRadius: 3, minorRadius: 1 },
      info: { majorRadius: 3, minorRadius: 1 },
      properties: [
        'Major radius R = 3 (center to tube center)',
        'Minor radius r = 1 (tube radius)',
        `Volume = 2π²Rr² = ${(2 * Math.PI**2 * 3 * 1).toFixed(2)}`,
        `Surface area = 4π²Rr = ${(4 * Math.PI**2 * 3 * 1).toFixed(2)}`,
        'Generated by revolving a circle around an axis',
        'Has genus 1 (one hole)',
        'Euler characteristic = 0',
      ],
      explanation: 'A torus is a surface of revolution created by rotating a circle of radius r about an axis at distance R from the center. It resembles a doughnut shape.',
    }
  }

  if (lower.includes('pyramid')) {
    return {
      type: '3d-geometry',
      shape: 'pyramid',
      title: 'Square Pyramid',
      formula: 'V = (1/3)Bh',
      params: { baseSize: 4, height: 5 },
      info: { baseSize: 4, height: 5 },
      properties: [
        'Square base with side length a = 4',
        'Height h = 5',
        '4 triangular lateral faces',
        '5 vertices, 8 edges',
        `Base area B = a² = 16`,
        `Volume = (1/3)Bh = ${(16 * 5 / 3).toFixed(2)}`,
        'Slant height l = √(h² + (a/2)²)',
      ],
      explanation: 'A square pyramid has a square base with 4 triangular faces meeting at an apex directly above the center of the base.',
    }
  }

  if (lower.includes('vector')) {
    const vMatch = lower.match(/\(\s*(-?\d+\.?\d*)\s*[,\s]\s*(-?\d+\.?\d*)\s*[,\s]\s*(-?\d+\.?\d*)\s*\)/)
    const x = vMatch ? parseFloat(vMatch[1]) : 3
    const y = vMatch ? parseFloat(vMatch[2]) : 4
    const z = vMatch ? parseFloat(vMatch[3]) : 5
    const mag = Math.sqrt(x*x + y*y + z*z)
    return {
      type: 'vector',
      shape: 'vector',
      title: `Vector v = (${x}, ${y}, ${z})`,
      formula: `|v| = √(${x}² + ${y}² + ${z}²) = ${mag.toFixed(4)}`,
      params: { x, y, z },
      info: {
        x, y, z,
        magnitude: mag.toFixed(4),
        unitVector: `(${(x/mag).toFixed(4)}, ${(y/mag).toFixed(4)}, ${(z/mag).toFixed(4)})`,
        directionCosines: `α=${(Math.acos(x/mag)*180/Math.PI).toFixed(2)}°, β=${(Math.acos(y/mag)*180/Math.PI).toFixed(2)}°, γ=${(Math.acos(z/mag)*180/Math.PI).toFixed(2)}°`,
      },
      properties: [
        `Components: (${x}, ${y}, ${z})`,
        `Magnitude |v| = ${mag.toFixed(4)}`,
        `Unit vector = (${(x/mag).toFixed(3)}, ${(y/mag).toFixed(3)}, ${(z/mag).toFixed(3)})`,
        `Direction angles: α=${(Math.acos(x/mag)*180/Math.PI).toFixed(1)}°, β=${(Math.acos(y/mag)*180/Math.PI).toFixed(1)}°, γ=${(Math.acos(z/mag)*180/Math.PI).toFixed(1)}°`,
        `Dot product with origin: v · i = ${x}, v · j = ${y}, v · k = ${z}`,
        `v = ${x}i + ${y}j + ${z}k`,
      ],
      explanation: `The vector v = (${x}, ${y}, ${z}) originates at the origin O(0,0,0) and ends at point P(${x},${y},${z}). Its magnitude is ${mag.toFixed(4)} units. The direction cosines describe the angles the vector makes with each positive axis.`,
    }
  }

  // Surfaces: z = f(x, y)
  if (lower.includes('z =') || lower.includes('z=')) {
    if (lower.includes('sin')) {
      return {
        type: 'surface', shape: 'surface',
        title: 'z = sin(xy)', formula: 'z = sin(xy)',
        params: { fn: 'sinxy', range: 5 },
        properties: ['Sinusoidal surface', 'Periodic in x and y', 'Wave-like pattern'],
        explanation: 'A sinusoidal surface where z oscillates based on the product of x and y.',
      }
    }
    if (lower.includes('sqrt')) {
      return {
        type: 'surface', shape: 'surface',
        title: 'z = √(x² + y²)', formula: 'z = √(x² + y²)',
        params: { fn: 'cone', range: 5 },
        properties: ['Conical surface', 'Linear in radial distance', 'Apex at origin'],
        explanation: 'A conical surface where z equals the radial distance from the z-axis.',
      }
    }
    if (lower.includes('x^2 + y^2') || lower.includes('x²+y²')) {
      return {
        type: 'surface', shape: 'surface',
        title: 'z = x² + y²', formula: 'z = x² + y²',
        params: { fn: 'paraboloid', range: 3 },
        properties: ['Circular paraboloid', 'Opens upward', 'Minimum at origin'],
        explanation: 'A paraboloid of revolution. Cross-sections at constant z are circles.',
      }
    }
    if (lower.includes('x^2 - y^2') || lower.includes('x²-y²')) {
      return {
        type: 'surface', shape: 'surface',
        title: 'z = x² - y²', formula: 'z = x² - y²',
        params: { fn: 'saddle', range: 3 },
        properties: ['Hyperbolic paraboloid', 'Saddle shape', 'Curves up in x, down in y'],
        explanation: 'A saddle surface. It curves upward along the x-axis and downward along the y-axis.',
      }
    }
  }

  // 2D Trig graphs
  if (lower.includes('sin') || lower.includes('cos') || lower.includes('tan')) {
    const func = lower.includes('sin') ? 'sin' : lower.includes('cos') ? 'cos' : 'tan'
    return {
      type: '2d-graph', shape: 'trig',
      title: `y = ${func}(x)`, formula: `y = ${func}(x)`,
      params: { func, amplitude: 1, frequency: 1 },
      properties: [
        'Period: 2π ≈ 6.28', 'Amplitude: 1', 'Range: [-1, 1]',
        `${func === 'tan' ? 'Vertical asymptotes at x = π/2 + nπ' : 'Continuous and periodic'}`,
        `${func === 'sin' ? 'sin(0) = 0, sin(π/2) = 1' : func === 'cos' ? 'cos(0) = 1, cos(π/2) = 0' : 'tan(0) = 0, tan(π/4) = 1'}`,
        `${func === 'sin' ? 'Odd function: sin(-x) = -sin(x)' : 'Even function: cos(-x) = cos(x)'}`,
      ],
      explanation: `The ${func} function is a fundamental trigonometric function with period 2π.`,
    }
  }

  // 2D polynomial / algebraic graphs
  if (lower.includes('y =') || lower.includes('y=')) {
    // y = x^2
    if (lower.includes('x^2') || lower.includes('x²')) {
      if (lower.includes('-')) {
        return {
          type: '2d-graph', shape: 'graph2d',
          title: 'y = -x² + 4', formula: 'y = -x² + 4',
          params: { expr: '-x2+4', range: 4 },
          properties: ['Downward parabola', 'Vertex at (0, 4)', 'Opens downward'],
          explanation: 'A downward-opening parabola with vertex at (0, 4).',
        }
      }
      return {
        type: '2d-graph', shape: 'graph2d',
        title: 'y = x²', formula: 'y = x²',
        params: { expr: 'x2', range: 5 },
        properties: ['Parabola', 'Vertex at origin', 'Opens upward', 'Axis of symmetry: x = 0'],
        explanation: 'The simplest quadratic function. A parabola with vertex at the origin.',
      }
    }
    // y = x^3
    if (lower.includes('x^3') || lower.includes('x³')) {
      return {
        type: '2d-graph', shape: 'graph2d',
        title: 'y = x³', formula: 'y = x³',
        params: { expr: 'x3', range: 4 },
        properties: ['Cubic curve', 'Passes through origin', 'Odd function', 'Inflection point at origin'],
        explanation: 'A cubic function. It passes through the origin and has an inflection point there.',
      }
    }
    // y = 1/x
    if (lower.includes('1/x')) {
      return {
        type: '2d-graph', shape: 'graph2d',
        title: 'y = 1/x', formula: 'y = 1/x',
        params: { expr: '1/x', range: 6 },
        properties: ['Hyperbola', 'Vertical asymptote at x = 0', 'Horizontal asymptote at y = 0'],
        explanation: 'A reciprocal function forming a hyperbola with asymptotes at the axes.',
      }
    }
    // y = mx + b
    if (lower.includes('x +') || lower.includes('x+') || lower.includes('*x')) {
      const mMatch = lower.match(/(\-?\d*\.?\d*)\s*\*?\s*x/)
      const bMatch = lower.match(/x\s*[+-]\s*(\d+\.?\d*)/)
      const m = mMatch ? parseFloat(mMatch[1]) || 1 : 1
      const sign = lower.includes('- x') || lower.includes('-x') ? -1 : 1
      const b = bMatch ? parseFloat(bMatch[1]) * sign : (lower.includes('+ 1') ? 1 : 0)
      return {
        type: '2d-graph', shape: 'graph2d',
        title: `y = ${m}x + ${b}`, formula: `y = ${m}x + ${b}`,
        params: { expr: 'linear', m, b, range: 6 },
        properties: [`Slope: m = ${m}`, `Y-intercept: b = ${b}`, 'Straight line', 'Constant rate of change'],
        explanation: `A linear equation in slope-intercept form with slope ${m} and y-intercept ${b}.`,
      }
    }
  }

  // Circle: x^2 + y^2 = r^2
  if ((lower.includes('x^2') || lower.includes('x²')) && (lower.includes('y^2') || lower.includes('y²')) && (lower.includes('=') && !lower.includes('z ='))) {
    const rMatch = lower.match(/=\s*(\d+\.?\d*)/)
    const r = rMatch ? Math.sqrt(parseFloat(rMatch[1])) : 5
    if (lower.includes('/')) {
      // Ellipse: x^2/a^2 + y^2/b^2 = 1
      const aMatch = lower.match(/x\^2\s*\/\s*(\d+)/)
      const bMatch = lower.match(/y\^2\s*\/\s*(\d+)/)
      const a = aMatch ? Math.sqrt(parseFloat(aMatch[1])) : 3
      const b = bMatch ? Math.sqrt(parseFloat(bMatch[1])) : 2
      return {
        type: '2d-graph', shape: 'graph2d',
        title: `x²/${a*a} + y²/${b*b} = 1`, formula: `x²/${a*a} + y²/${b*b} = 1`,
        params: { expr: 'ellipse', a, b, range: Math.max(a, b) + 2 },
        properties: [`Semi-major axis a = ${a}`, `Semi-minor axis b = ${b}`, 'Center at origin', `Area = ${Math.PI*a*b}`],
        explanation: `An ellipse centered at the origin with semi-axes a=${a} and b=${b}.`,
      }
    }
    return {
      type: '2d-graph', shape: 'graph2d',
      title: `x² + y² = ${r*r}`, formula: `x² + y² = ${r}²`,
      params: { expr: 'circle', r, range: r + 2 },
      properties: [`Radius: r = ${r}`, 'Center at origin', `Circumference = ${(2*Math.PI*r).toFixed(2)}`, `Area = ${(Math.PI*r*r).toFixed(2)}`],
      explanation: `A circle of radius r=${r} centered at the origin.`,
    }
  }

  // Generic equation fallback
  if (lower.includes('=') || lower.includes('^')) {
    const eq = prompt.replace(/plot|show|draw|graph/gi, '').trim()
    return {
      type: '2d-graph', shape: 'graph2d',
      title: eq, formula: eq,
      params: { expr: 'linear', m: 1, b: 0, range: 5 },
      properties: ['Linear approximation shown', 'Continuous and differentiable'],
      explanation: `Visualization of: ${eq}`,
    }
  }

  if (lower.includes('plane')) {
    return {
      type: '3d-geometry',
      shape: 'plane',
      title: 'Plane',
      formula: 'ax + by + cz = d',
      params: { a: 1, b: 1, c: 1, d: 5 },
      properties: [
        'Flat, two-dimensional surface',
        'Extends infinitely in all directions',
        'Defined by normal vector n = (1, 1, 1)',
        'Equation: x + y + z = 5',
      ],
      explanation: 'A plane is a flat surface defined by a point and a normal vector. Every point on the plane satisfies the equation ax + by + cz = d.',
    }
  }

  return {
    type: '3d-geometry',
    shape: 'sphere',
    title: prompt,
    formula: 'x² + y² + z² = r²',
    params: { radius: 3 },
    properties: ['Interactive 3D visualization', 'Drag to rotate', 'Scroll to zoom'],
    explanation: `AI-generated visualization for: "${prompt}". Try prompts like "Plot point (2,3,5)", "Draw a cone", "Show vector (3,4,5)".`,
  }
}

export function VisualizerProvider({ children }) {
  const [prompt, setPrompt] = useState('')
  const [visualization, setVisualization] = useState(null)
  const [selectedObject, setSelectedObject] = useState(null)
  const [points, setPoints] = useState(() => {
    const saved = localStorage.getItem('mathvision_points')
    return saved ? JSON.parse(saved) : []
  })
  const [selectedPointId, setSelectedPointId] = useState(null)
  const [lines, setLines] = useState(() => {
    const saved = localStorage.getItem('mathvision_lines')
    return saved ? JSON.parse(saved) : []
  })
  const [vectors, setVectors] = useState(() => {
    const saved = localStorage.getItem('mathvision_vectors')
    return saved ? JSON.parse(saved) : []
  })
  const [planes, setPlanes] = useState(() => {
    const saved = localStorage.getItem('mathvision_planes')
    return saved ? JSON.parse(saved) : []
  })
  const [history, setHistory] = useState(() => {
    const saved = localStorage.getItem('mathvision_history')
    return saved ? JSON.parse(saved) : []
  })
  const [isProcessing, setIsProcessing] = useState(false)
  const [viewPreset, setViewPreset] = useState('iso')
  const [chatMessages, setChatMessages] = useState([
    {
      role: 'assistant',
      content: 'Welcome to MathVision AI! I can visualize mathematical concepts in interactive 3D.\n\nTry these commands:\n- "Plot point (2, 3, 5)"\n- "Draw a cone"\n- "Show vector (3, 4, 5)"\n- "Plot y = x²"\n- "Show a sphere with radius 5"\n\nType "help" for more options.',
    }
  ])

  const processPrompt = useCallback(async (input) => {
    if (!input.trim()) return

    setIsProcessing(true)
    setPrompt(input)
    setChatMessages(prev => [...prev, { role: 'user', content: input }])

    await new Promise(resolve => setTimeout(resolve, 600))

    const viz = generateVisualization(input)
    setVisualization(viz)
    setSelectedObject(viz)

    let aiResponse = ''
    if (viz.type === 'point') {
      aiResponse = `Point plotted successfully!\n\n**P${viz.info.coordinates}**\n\n**Location:** ${viz.info.octant}\n**Distance from origin:** ${viz.info.distance} units\n**Vector:** v = ${viz.params.x}i + ${viz.params.y}j + ${viz.params.z}k\n\nProjection lines are shown connecting the point to each coordinate plane. The dashed lines show:\n- Red → XY plane projection\n- Green → YZ plane projection  \n- Blue → XZ plane projection\n\nClick the point for more details.`
    } else if (viz.type === 'vector') {
      aiResponse = `Vector visualized!\n\n**v = (${viz.params.x}, ${viz.params.y}, ${viz.params.z})**\n\n**Magnitude:** ${viz.info.magnitude}\n**Unit vector:** ${viz.info.unitVector}\n**Direction angles:** ${viz.info.directionCosines}\n\nThe vector originates at O(0,0,0) and ends at P(${viz.params.x},${viz.params.y},${viz.params.z}).`
    } else {
      aiResponse = `**${viz.title}** generated!\n\nFormula: ${viz.formula}\n\n${viz.explanation}\n\nUse the view buttons to switch between Top, Front, Side, and Isometric views. Click the object for detailed properties.`
    }

    setChatMessages(prev => [...prev, { role: 'assistant', content: aiResponse }])

    const historyEntry = {
      id: Date.now().toString(),
      prompt: input,
      visualization: viz,
      timestamp: new Date().toISOString(),
    }
    const updatedHistory = [historyEntry, ...history].slice(0, 50)
    setHistory(updatedHistory)
    localStorage.setItem('mathvision_history', JSON.stringify(updatedHistory))

    setIsProcessing(false)
  }, [history])

  const clearVisualization = () => {
    setVisualization(null)
    setSelectedObject(null)
    setPrompt('')
  }

  const addPoint = (point) => {
    const updated = [...points, point]
    setPoints(updated)
    localStorage.setItem('mathvision_points', JSON.stringify(updated))
  }

  const editPoint = (id, coords) => {
    const updated = points.map(p => p.id === id ? { ...p, ...coords } : p)
    setPoints(updated)
    localStorage.setItem('mathvision_points', JSON.stringify(updated))
  }

  const deletePoint = (id) => {
    const updated = points.filter(p => p.id !== id)
    setPoints(updated)
    localStorage.setItem('mathvision_points', JSON.stringify(updated))
    if (selectedPointId === id) setSelectedPointId(null)
  }

  const selectPoint = (id) => {
    setSelectedPointId(selectedPointId === id ? null : id)
  }

  const addLine = (line) => {
    const updated = [...lines, line]
    setLines(updated)
    localStorage.setItem('mathvision_lines', JSON.stringify(updated))
  }

  const deleteLine = (id) => {
    const updated = lines.filter(l => l.id !== id)
    setLines(updated)
    localStorage.setItem('mathvision_lines', JSON.stringify(updated))
  }

  const addVector = (vec) => {
    const updated = [...vectors, vec]
    setVectors(updated)
    localStorage.setItem('mathvision_vectors', JSON.stringify(updated))
  }

  const deleteVector = (id) => {
    const updated = vectors.filter(v => v.id !== id)
    setVectors(updated)
    localStorage.setItem('mathvision_vectors', JSON.stringify(updated))
  }

  const addPlane = (plane) => {
    const updated = [...planes, plane]
    setPlanes(updated)
    localStorage.setItem('mathvision_planes', JSON.stringify(updated))
  }

  const deletePlane = (id) => {
    const updated = planes.filter(p => p.id !== id)
    setPlanes(updated)
    localStorage.setItem('mathvision_planes', JSON.stringify(updated))
  }

  const clearHistory = () => {
    setHistory([])
    localStorage.removeItem('mathvision_history')
  }

  const removeHistoryItem = (id) => {
    const updated = history.filter(h => h.id !== id)
    setHistory(updated)
    localStorage.setItem('mathvision_history', JSON.stringify(updated))
  }

  return (
    <VisualizerContext.Provider value={{
      prompt,
      setPrompt,
      visualization,
      selectedObject,
      setSelectedObject,
      points,
      selectedPointId,
      addPoint,
      editPoint,
      deletePoint,
      selectPoint,
      lines,
      addLine,
      deleteLine,
      vectors,
      addVector,
      deleteVector,
      planes,
      addPlane,
      deletePlane,
      history,
      isProcessing,
      viewPreset,
      setViewPreset,
      chatMessages,
      setChatMessages,
      processPrompt,
      clearVisualization,
      clearHistory,
      removeHistoryItem,
      examplePrompts: EXAMPLE_PROMPTS,
    }}>
      {children}
    </VisualizerContext.Provider>
  )
}

export function useVisualizer() {
  const context = useContext(VisualizerContext)
  if (!context) {
    throw new Error('useVisualizer must be used within a VisualizerProvider')
  }
  return context
}
