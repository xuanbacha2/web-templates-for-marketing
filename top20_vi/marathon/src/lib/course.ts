import { COURSES, type Course, type CourseId } from '../content'

export const getCourse = (id: CourseId) => COURSES.find((c) => c.id === id) ?? COURSES[0]

/** Catmull-Rom spline through the points, as an SVG path. */
export function smoothPath(points: [number, number][]) {
  if (points.length < 2) return ''
  let d = `M ${points[0][0]} ${points[0][1]}`
  for (let i = 0; i < points.length - 1; i++) {
    const p0 = points[i - 1] ?? points[i]
    const p1 = points[i]
    const p2 = points[i + 1]
    const p3 = points[i + 2] ?? p2
    const c1x = p1[0] + (p2[0] - p0[0]) / 6
    const c1y = p1[1] + (p2[1] - p0[1]) / 6
    const c2x = p2[0] - (p3[0] - p1[0]) / 6
    const c2y = p2[1] - (p3[1] - p1[1]) / 6
    d += ` C ${c1x.toFixed(1)} ${c1y.toFixed(1)}, ${c2x.toFixed(1)} ${c2y.toFixed(1)}, ${p2[0]} ${p2[1]}`
  }
  return d
}

/** Elevation in metres at a distance along the course. */
export function elevationAt(course: Course, km: number) {
  let e = 6 + 1.5 * Math.sin(km * 1.3) + 1 * Math.sin(km * 0.37 + 1)
  for (const [at, height, width] of course.hills) e += height * Math.exp(-((km - at) ** 2) / (2 * width * width))
  return Math.max(2, e)
}

export function profile(course: Course, step = 0.25) {
  const out: { km: number; m: number }[] = []
  for (let km = 0; km <= course.km + 1e-6; km += step) out.push({ km, m: elevationAt(course, km) })
  out.push({ km: course.km, m: elevationAt(course, course.km) })
  return out
}

export function stats(course: Course) {
  const p = profile(course, 0.1)
  let gain = 0
  let loss = 0
  for (let i = 1; i < p.length; i++) {
    const d = p[i].m - p[i - 1].m
    if (d > 0) gain += d
    else loss -= d
  }
  const max = Math.max(...p.map((x) => x.m))
  const min = Math.min(...p.map((x) => x.m))
  return { gain: Math.round(gain), loss: Math.round(loss), max: Math.round(max), min: Math.round(min) }
}

export function gradeAt(course: Course, km: number) {
  const a = elevationAt(course, Math.max(0, km - 0.1))
  const b = elevationAt(course, Math.min(course.km, km + 0.1))
  return ((b - a) / 200) * 100
}

export function nextStation(course: Course, km: number) {
  return [...course.stations].filter((s) => s.km >= km - 0.05 && s.kind !== 'cheer').sort((a, b) => a.km - b.km)[0]
}
