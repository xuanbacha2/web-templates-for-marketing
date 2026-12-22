// Kết quả mùa giải 2026 (dữ liệu mô phỏng đồng bộ giữa Worker và trình duyệt bằng seed cố định).
import { DISTANCES, type DistanceId } from './race'

export const RESULTS_YEAR = 2026
export type Gender = 'F' | 'M' | 'X'
export type ResultDistance = Exclude<DistanceId, '5k'>
export const RESULT_DISTANCES: ResultDistance[] = ['marathon', 'half', '10k']

export type Split = { km: number; time: number }
export type Result = {
  bib: number
  name: string
  gender: Gender
  category: string
  club: string
  country: string
  distance: ResultDistance
  chip: number
  gun: number
  position: number
  genderPosition: number
  categoryPosition: number
  splits: Split[]
}

const SURNAMES = ['Nguyễn', 'Trần', 'Lê', 'Phạm', 'Hoàng', 'Huỳnh', 'Phan', 'Vũ', 'Võ', 'Đặng', 'Bùi', 'Đỗ', 'Hồ', 'Ngô', 'Dương', 'Lý', 'Trịnh', 'Đinh', 'Lâm', 'Mai', 'Tô', 'Cao', 'Đoàn', 'Tạ']
const MID_F = ['Thị', 'Ngọc', 'Thu', 'Minh', 'Thanh', 'Phương', 'Thùy', 'Khánh', 'Hồng', 'Kim', 'Lan', 'Bảo', 'Gia', 'Quỳnh']
const GIVEN_F = ['Hà', 'Linh', 'Thảo', 'Trang', 'Anh', 'Nhi', 'Uyên', 'Mai', 'Hương', 'Ngân', 'Vy', 'Yến', 'Trâm', 'Tiên', 'Dung', 'Hạnh', 'Chi', 'My', 'Oanh', 'Quỳnh']
const MID_M = ['Văn', 'Minh', 'Hoàng', 'Quốc', 'Anh', 'Đức', 'Thanh', 'Gia', 'Nhật', 'Tuấn', 'Quang', 'Hữu', 'Thành', 'Công']
const GIVEN_M = ['Quân', 'Nam', 'Huy', 'Bảo', 'Tuấn', 'Khoa', 'Dũng', 'Hùng', 'Kiệt', 'Đạt', 'Long', 'Tùng', 'Vinh', 'Phong', 'Lâm', 'Khang', 'Phúc', 'Thịnh', 'Trung', 'Sơn']
const MID_X = ['Minh', 'Thanh', 'Khánh', 'Gia', 'Nhật', 'An']
const GIVEN_X = ['An', 'Kỳ', 'Lâm', 'Nhiên', 'Dương', 'Bình']

const CLUBS = [
  'Saigon Runners (SRC)',
  'VietRunners',
  'Danang Runners',
  'Thu Duc Runners',
  'Phu My Hung RC',
  'Sunday Running Club',
  'Chay365',
  'Hanoi Runners',
  'Binh Thanh Pacers',
  'Techcombank Running Club',
  'Tự do',
  'Tự do',
  'Tự do',
]
const COUNTRIES = ['VIE', 'VIE', 'VIE', 'VIE', 'VIE', 'VIE', 'VIE', 'VIE', 'VIE', 'VIE', 'VIE', 'VIE', 'JPN', 'KOR', 'SGP', 'THA', 'AUS', 'USA', 'FRA', 'KEN']

const COUNTS: Record<ResultDistance, number> = { marathon: 1200, half: 640, '10k': 420 }
const BIB_BASE: Record<ResultDistance, number> = { marathon: 1, half: 20001, '10k': 30001 }
// [nhanh nhất, chậm nhất] tính bằng giây
const RANGE: Record<ResultDistance, [number, number]> = { marathon: [2 * 3600 + 18 * 60, 6 * 3600 + 20 * 60], half: [67 * 60, 3 * 3600 + 15 * 60], '10k': [31 * 60, 105 * 60] }

// Ghim tên nhà vô địch 2026 để khớp 100% với các bài tin tức.
export const WINNERS: Record<ResultDistance, { name: string; gender: Gender; time: number; country: string; club: string }[]> = {
  marathon: [
    { name: 'Nguyễn Hoàng Lâm', gender: 'M', time: 2 * 3600 + 19 * 60 + 42, country: 'VIE', club: 'Saigon Runners (SRC)' },
    { name: 'Lê Thị Kim Oanh', gender: 'F', time: 2 * 3600 + 42 * 60 + 18, country: 'VIE', club: 'VietRunners' },
  ],
  half: [
    { name: 'Trần Quốc Huy', gender: 'M', time: 68 * 60 + 24, country: 'VIE', club: 'Saigon Runners (SRC)' },
    { name: 'Phạm Minh Thư', gender: 'F', time: 78 * 60 + 55, country: 'VIE', club: 'Danang Runners' },
  ],
  '10k': [
    { name: 'Võ Thành Đạt', gender: 'M', time: 32 * 60 + 14, country: 'VIE', club: 'Binh Thanh Pacers' },
    { name: 'Đặng Ngọc Mai', gender: 'F', time: 36 * 60 + 48, country: 'VIE', club: 'Tự do' },
  ],
}

function rng(seed: number) {
  return () => {
    seed |= 0
    seed = (seed + 0x6d2b79f5) | 0
    let t = Math.imul(seed ^ (seed >>> 15), 1 | seed)
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296
  }
}

export function categoryFor(gender: Gender, age: number) {
  const g = gender === 'F' ? 'Nữ' : gender === 'M' ? 'Nam' : 'Khác'
  if (age < 18) return `${g} U18`
  if (age < 35) return `${g} 18–34`
  if (age >= 60) return `${g} 60+`
  return `${g} ${Math.floor(age / 5) * 5}–${Math.floor(age / 5) * 5 + 4}`
}

function splitsFor(distanceKm: number, total: number, fade: number): Split[] {
  const D = distanceKm
  const base = total / (D + (fade * D) / 3)
  const at = (x: number) => base * (x + (fade * x * x * x) / (3 * D * D))
  const marks = D > 40 ? [5, 10, 15, 20, 21.0975, 25, 30, 35, 40] : D > 20 ? [5, 10, 15, 20] : [2.5, 5, 7.5]
  return [...marks.map((km) => ({ km, time: Math.round(at(km)) })), { km: D, time: total }]
}

let cache: Result[] | null = null

export function allResults(): Result[] {
  if (cache) return cache
  const out: Result[] = []
  for (const distance of RESULT_DISTANCES) {
    const r = rng(distance.length * 7919 + 2026)
    const km = DISTANCES.find((d) => d.id === distance)!.km
    const [lo, hi] = RANGE[distance]
    const rows: Omit<Result, 'bib' | 'position' | 'genderPosition' | 'categoryPosition'>[] = []
    for (const w of WINNERS[distance]) {
      const age = 26 + Math.floor(r() * 8)
      const fade = 0.01 + r() * 0.02
      rows.push({ name: w.name, gender: w.gender, category: categoryFor(w.gender, age), club: w.club, country: w.country, distance, chip: w.time, gun: w.time, splits: splitsFor(km, w.time, fade) })
    }
    for (let i = 0; i < COUNTS[distance]; i++) {
      const roll = r()
      const gender: Gender = roll < 0.42 ? 'F' : roll < 0.985 ? 'M' : 'X'
      const surname = SURNAMES[Math.floor(r() * SURNAMES.length)]
      const mid = gender === 'F' ? MID_F[Math.floor(r() * MID_F.length)] : gender === 'M' ? MID_M[Math.floor(r() * MID_M.length)] : MID_X[Math.floor(r() * MID_X.length)]
      const given = gender === 'F' ? GIVEN_F[Math.floor(r() * GIVEN_F.length)] : gender === 'M' ? GIVEN_M[Math.floor(r() * GIVEN_M.length)] : GIVEN_X[Math.floor(r() * GIVEN_X.length)]
      const name = `${surname} ${mid} ${given}`
      const minAge = distance === '10k' ? 14 : distance === 'half' ? 16 : 18
      const age = Math.min(72, minAge + Math.floor(Math.pow(r(), 1.4) * 45) + (r() < 0.4 ? 6 : 0))
      const ageSlow = age > 40 ? 1 + (age - 40) * 0.008 : 1
      const genderSlow = gender === 'F' ? 1.1 : gender === 'X' ? 1.05 : 1
      const u = 0.06 + Math.pow(r(), 0.85) * 0.94
      const chip = Math.min(hi * 1.05, Math.round((lo + (hi - lo) * Math.pow(u, 1.5)) * ageSlow * genderSlow))
      const gun = chip + Math.round(15 + Math.pow(u, 0.6) * 600)
      const fade = 0.02 + r() * 0.16 * u
      rows.push({
        name,
        gender,
        category: categoryFor(gender, age),
        club: CLUBS[Math.floor(r() * CLUBS.length)],
        country: COUNTRIES[Math.floor(r() * COUNTRIES.length)],
        distance,
        chip,
        gun,
        splits: splitsFor(km, chip, fade),
      })
    }
    rows.sort((a, b) => a.chip - b.chip)
    const genderCount: Record<string, number> = {}
    const catCount: Record<string, number> = {}
    rows.forEach((row, i) => {
      genderCount[row.gender] = (genderCount[row.gender] ?? 0) + 1
      catCount[row.category] = (catCount[row.category] ?? 0) + 1
      out.push({ ...row, bib: 0, position: i + 1, genderPosition: genderCount[row.gender], categoryPosition: catCount[row.category] })
    })
  }
  // Xáo trộn số BIB theo thứ tự đăng ký.
  for (const distance of RESULT_DISTANCES) {
    const r = rng(distance.length * 104729)
    const rows = out.filter((x) => x.distance === distance)
    const bibs = rows.map((_, i) => BIB_BASE[distance] + i)
    for (let i = bibs.length - 1; i > 0; i--) {
      const j = Math.floor(r() * (i + 1))
      ;[bibs[i], bibs[j]] = [bibs[j], bibs[i]]
    }
    rows.forEach((row, i) => (row.bib = row.position <= 2 ? BIB_BASE[distance] + rows.length + row.position : bibs[i]))
  }
  cache = out
  return out
}

export type ResultQuery = { distance: ResultDistance; q: string; gender: Gender | ''; category: string; page: number; sort: 'position' | 'name' }
export const PAGE_SIZE = 20

export function parseResultQuery(params: URLSearchParams): { ok: true; query: ResultQuery } | { ok: false; error: string } {
  const distance = (params.get('distance') ?? 'marathon') as ResultDistance
  if (!RESULT_DISTANCES.includes(distance)) return { ok: false, error: 'Cự ly không hợp lệ. Vui lòng chọn marathon, half hoặc 10k.' }
  const gender = (params.get('gender') ?? '') as Gender | ''
  if (!['', 'F', 'M', 'X'].includes(gender)) return { ok: false, error: 'Bộ lọc giới tính không hợp lệ.' }
  const pageRaw = params.get('page') ?? '1'
  const page = Number(pageRaw)
  if (!/^\d+$/.test(pageRaw) || page < 1 || page > 1000) return { ok: false, error: 'Số trang phải là số nguyên dương từ 1.' }
  const q = (params.get('q') ?? '').trim()
  if (q.length > 60) return { ok: false, error: 'Từ khóa tìm kiếm tối đa 60 ký tự.' }
  const sort = params.get('sort') === 'name' ? 'name' : 'position'
  const category = (params.get('category') ?? '').trim()
  return { ok: true, query: { distance, q, gender, category, page, sort } }
}

const normVi = (s: string) =>
  s
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/đ/g, 'd')

export function searchResults(query: ResultQuery) {
  const q = normVi(query.q)
  let rows = allResults().filter((r) => r.distance === query.distance)
  if (query.gender) rows = rows.filter((r) => r.gender === query.gender)
  if (query.category) rows = rows.filter((r) => r.category === query.category)
  if (q) rows = rows.filter((r) => String(r.bib) === q || normVi(r.name).includes(q) || normVi(r.club).includes(q))
  if (query.sort === 'name') rows = [...rows].sort((a, b) => a.name.localeCompare(b.name, 'vi'))
  const total = rows.length
  const pages = Math.max(1, Math.ceil(total / PAGE_SIZE))
  const page = Math.min(query.page, pages)
  return { total, page, pages, rows: rows.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE).map(({ splits: _s, ...row }) => row) }
}

export const findResult = (bib: number) => allResults().find((r) => r.bib === bib)

export function categoriesFor(distance: ResultDistance) {
  return [...new Set(allResults().filter((r) => r.distance === distance).map((r) => r.category))].sort((a, b) => a.localeCompare(b, 'vi'))
}

export type ResultRow = Omit<Result, 'splits'>
