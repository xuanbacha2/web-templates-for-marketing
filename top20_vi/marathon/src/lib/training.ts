import { GOALS, type GoalId } from '../content'
import { formatDuration } from '../shared/race'

export const PLAN_WEEKS = 16
export type Session = { day: string; kind: 'rest' | 'easy' | 'quality' | 'long' | 'cross' | 'race'; title: string; detail: string; km: number }
export type Week = { n: number; phase: 'Nền tảng' | 'Tích lũy' | 'Đỉnh điểm' | 'Giảm tải' | 'Tuần thi đấu'; km: number; sessions: Session[] }

const DAYS = ['T2', 'T3', 'T4', 'T5', 'T6', 'T7', 'CN']

export function pacesFor(goal: GoalId) {
  const g = GOALS.find((x) => x.id === goal)!
  const mp = g.seconds / 42.195
  const fmt = (s: number) => formatDuration(s) + ' phút/km'
  return {
    marathon: fmt(mp),
    easy: `${formatDuration(mp + 55)}–${formatDuration(mp + 80)} phút/km`,
    long: fmt(mp + 40),
    tempo: fmt(mp - 18),
    interval: fmt(mp - 38),
    raw: mp,
  }
}

export function buildPlan(goal: GoalId): Week[] {
  const g = GOALS.find((x) => x.id === goal)!
  const p = pacesFor(goal)
  const weeks: Week[] = []
  for (let n = 1; n <= PLAN_WEEKS; n++) {
    const phase: Week['phase'] = n === 16 ? 'Tuần thi đấu' : n >= 14 ? 'Giảm tải' : n >= 10 ? 'Đỉnh điểm' : n >= 5 ? 'Tích lũy' : 'Nền tảng'
    const cutback = n % 4 === 0 && n < 13
    let factor = 0.6 + (Math.min(n, 12) - 1) * (0.4 / 11)
    if (cutback) factor *= 0.78
    if (n === 14) factor = 0.75
    if (n === 15) factor = 0.55
    if (n === 16) factor = 0.3
    const total = Math.round(g.peakKm * factor)
    const longKm = n === 16 ? 42.2 : Math.round(Math.min(g.id === 'sub3' || g.id === 'sub330' ? 34 : 32, total * (g.days <= 4 ? 0.42 : 0.34)))
    const remaining = Math.max(0, n === 16 ? total : total - longKm)
    const qualityKm = Math.round(remaining * 0.38)
    const easyKm = Math.max(4, Math.round((remaining - qualityKm) / Math.max(1, g.days - 2)))
    const reps = Math.min(8, 3 + Math.floor(n / 3))
    const quality =
      n % 2 === 0
        ? { title: 'Chạy Tempo', detail: `Giữ ${Math.max(15, Math.min(45, 10 + n * 2.5)).toFixed(0)} phút ở pace ${p.tempo} trong tổng ${qualityKm} km` }
        : { title: 'Biến tốc (Interval)', detail: `${reps} tổ × 1 km ở pace ${p.interval}, chạy thả lỏng 2 phút giữa mỗi tổ` }
    const sessions: Session[] = DAYS.map((day) => ({ day, kind: 'rest', title: 'Nghỉ hồi phục', detail: 'Nghỉ hoàn toàn, giãn cơ hoặc đi bộ nhẹ.', km: 0 }))
    sessions[1] = { day: 'T3', kind: 'quality', ...quality, km: qualityKm }
    sessions[2] = { day: 'T4', kind: 'easy', title: 'Chạy nhẹ (Easy)', detail: `Nhịp tim vùng 2, nói chuyện thoải mái · ${p.easy}`, km: easyKm }
    if (g.days >= 5) sessions[3] = { day: 'T5', kind: 'easy', title: n >= 5 ? 'Chạy bền nhịp đều' : 'Chạy nhẹ (Easy)', detail: n >= 5 ? `1/3 quãng cuối đẩy về pace Marathon (${p.marathon})` : `Thả lỏng nhẹ nhàng · ${p.easy}`, km: easyKm }
    else sessions[3] = { day: 'T5', kind: 'cross', title: 'Tập bổ trợ', detail: '40 phút đạp xe, bơi lội hoặc tập cơ lõi giữ khớp gối.', km: 0 }
    if (g.days >= 6) sessions[4] = { day: 'T6', kind: 'easy', title: 'Chạy phục hồi', detail: 'Chạy thật chậm 30–40 phút thả lỏng bắp chân.', km: Math.max(5, easyKm - 4) }
    sessions[5] = { day: 'T7', kind: 'easy', title: 'Chạy nhẹ + sải tốc độ', detail: 'Chạy nhẹ làm nóng, kết bằng 6 × 20 giây tăng tốc (strides).', km: Math.max(5, easyKm - 2) }
    sessions[6] =
      n === 16
        ? { day: 'CN', kind: 'race', title: 'Ngày thi đấu (Race Day)', detail: `Xuất phát 03:30 tại Lê Duẩn. Giữ đúng pace ${p.marathon} qua Cầu Ba Son.`, km: 42.2 }
        : { day: 'CN', kind: 'long', title: 'Bài chạy dài (Long Run)', detail: n >= 8 && !cutback ? `Chạy từ 4h30 sáng ở ${p.long}, ${Math.min(14, n)} km cuối vào pace ${p.marathon}` : `Bắt đầu sớm cho quen ẩm 26°C Sài Gòn · ${p.long}`, km: longKm }
    if (n === 16) {
      sessions[1] = { day: 'T3', kind: 'quality', title: 'Bài giữ cảm giác tốc độ', detail: `4 × 1 km đúng pace Marathon (${p.marathon})`, km: 8 }
      sessions[5] = { day: 'T7', kind: 'easy', title: 'Chạy lắc chân (Shakeout)', detail: '20 phút thật nhẹ + 4 nhịp strides rồi đi lấy Race Kit tại Thủ Thiêm.', km: 3 }
    }
    weeks.push({ n, phase, km: Math.round(sessions.reduce((s, x) => s + x.km, 0)), sessions })
  }
  return weeks
}
