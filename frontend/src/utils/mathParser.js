export function parseMathExpression(expr) {
  if (!expr) return null

  const cleaned = expr
    .replace(/\s+/g, '')
    .replace(/×/g, '*')
    .replace(/÷/g, '/')
    .replace(/\^/g, '**')

  return cleaned
}

export function evaluateExpression(expr, x) {
  try {
    let processed = expr
      .replace(/sin/g, 'Math.sin')
      .replace(/cos/g, 'Math.cos')
      .replace(/tan/g, 'Math.tan')
      .replace(/sqrt/g, 'Math.sqrt')
      .replace(/abs/g, 'Math.abs')
      .replace(/log/g, 'Math.log')
      .replace(/ln/g, 'Math.log')
      .replace(/pi/g, 'Math.PI')
      .replace(/e(?![xp])/g, 'Math.E')
      .replace(/\^/g, '**')

    const fn = new Function('x', `return ${processed}`)
    return fn(x)
  } catch {
    return null
  }
}

export function generatePlotData(expr, range = [-10, 10], step = 0.1) {
  const xs = []
  const ys = []

  for (let x = range[0]; x <= range[1]; x += step) {
    const y = evaluateExpression(expr, x)
    if (y !== null && isFinite(y) && Math.abs(y) < 1000) {
      xs.push(x)
      ys.push(y)
    }
  }

  return { xs, ys }
}

export function generateSurfaceData(expr) {
  const size = 50
  const range = 5
  const x = []
  const y = []
  const z = []

  for (let i = 0; i < size; i++) {
    const xRow = []
    const yRow = []
    const zRow = []
    for (let j = 0; j < size; j++) {
      const xi = -range + (2 * range * i) / (size - 1)
      const yi = -range + (2 * range * j) / (size - 1)
      xRow.push(xi)
      yRow.push(yi)

      try {
        let processed = expr
          .replace(/sin/g, 'Math.sin')
          .replace(/cos/g, 'Math.cos')
          .replace(/sqrt/g, 'Math.sqrt')
          .replace(/abs/g, 'Math.abs')
          .replace(/\^/g, '**')
          .replace(/x/g, `(${xi})`)
          .replace(/y/g, `(${yi})`)

        const zVal = new Function(`return ${processed}`)()
        zRow.push(isFinite(zVal) && Math.abs(zVal) < 100 ? zVal : null)
      } catch {
        zRow.push(null)
      }
    }
    x.push(xRow)
    y.push(yRow)
    z.push(zRow)
  }

  return { x, y, z }
}

export function getShapeGeometry(shape) {
  const geometries = {
    cone: {
      vertices: 64,
      height: 4,
      radius: 2,
    },
    sphere: {
      segments: 64,
      radius: 3,
    },
    cylinder: {
      segments: 64,
      height: 5,
      radius: 2,
    },
    cube: {
      size: 3,
    },
    torus: {
      tubularSegments: 64,
      radialSegments: 32,
      majorRadius: 3,
      minorRadius: 1,
    },
    pyramid: {
      baseSize: 4,
      height: 5,
    },
  }

  return geometries[shape] || geometries.sphere
}
