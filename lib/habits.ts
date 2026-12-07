/** 习惯回看提醒（护鼻/护膝五图课堂）：纯日期确定性，无存储，规则同 plan.ts（不读墙钟随机）。
 *  14 天一循环、按遗忘曲线节奏：块内第 1/2/4/7 天回看护膝，第 8/9/11/14 天回看护鼻（两课错开半周期）。
 *  锚点与 plan.ts 的 HISTORY_ANCHOR 同日（2026-01-01），保证跨会话一致。
 */

export type HabitReminder = {
  /** 目标页路由（trailingSlash 约定） */
  page: '/knee/' | '/nose/'
  emoji: string
  /** 提醒文案 */
  label: string
}

/** 距 1970-01-01 的天数（与 plan.ts 同口径） */
function dayNumber(d: Date) {
  return Math.floor(Date.UTC(d.getFullYear(), d.getMonth(), d.getDate()) / 86400000)
}

/** 2026-01-01 的纪元天数：回看循环锚点 */
export const HABIT_ANCHOR_DAY_NO = Math.floor(Date.UTC(2026, 0, 1) / 86400000)

const CYCLE = 14
/** 护膝回看落在块内第 1/2/4/7 天；护鼻落在第 8/9/11 天 + 第 14 天（即下一块第 0 天） */
const KNEE_OFFSETS = [1, 2, 4, 7]
const NOSE_OFFSETS = [8, 9, 11]

/** 当日习惯回看提醒：最多一条，无提醒日返回空数组 */
export function habitRemindersForDate(d: Date): HabitReminder[] {
  const rel = dayNumber(d) - HABIT_ANCHOR_DAY_NO
  if (rel < 0) return []
  const block = Math.floor(rel / CYCLE)
  const off = rel % CYCLE

  if (KNEE_OFFSETS.includes(off)) {
    const step = KNEE_OFFSETS.indexOf(off) + 1
    return [
      {
        page: '/knee/',
        emoji: '🦵',
        label: `护膝图该回看啦（第 ${block + 1} 轮 · 第 ${step} 次）——一次一张，指认就好`,
      },
    ]
  }
  if (NOSE_OFFSETS.includes(off)) {
    const step = NOSE_OFFSETS.indexOf(off) + 1
    return [
      {
        page: '/nose/',
        emoji: '👃',
        label: `护鼻图该回看啦（第 ${block + 1} 轮 · 第 ${step} 次）——一次一张，指认就好`,
      },
    ]
  }
  if (off === 0) {
    // 上一块的第 14 天：护鼻的第 4 次回看
    return [
      {
        page: '/nose/',
        emoji: '👃',
        label: `护鼻图该回看啦（第 ${block} 轮 · 第 4 次）——一次一张，指认就好`,
      },
    ]
  }
  return []
}
