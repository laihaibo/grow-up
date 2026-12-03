import {
  ALL_ACTIVITIES,
  CHOICE_PROMPTS,
  DOMAIN_META,
  PRIORITY_FOCUS,
  ageInfo,
  isWeekend,
  minutesBudget,
  type Activity,
  type Domain,
  type FocusTag,
} from './activities'
import { missionForDate, type MissionDay } from './mission'

export type ChoicePrompt = (typeof CHOICE_PROMPTS)[number]

export type Pace = 'active' | 'flex' | 'calm'

/** 睡前识字 + 英语指认，固定计入当日分钟 */
export const LITERACY_MINUTES = 10
/** 识字卡打卡 id，按日存在 progress 里 */
export const LITERACY_ID = 'literacy'

export type PlanSlot = Activity & { timeLabel: string; pace: Pace }

/** 当日计划的人工调整：换一批的种子 + 手动换下的活动 */
export type PlanAdjust = {
  /** 换一批：UI 生成并存储的随机种子，改变当日抽选结果 */
  rerollSeed?: number
  /** 换一个：被换下、当日不再出现的活动 id */
  exclude?: string[]
}

export type DayPlan = {
  dateKey: string
  dateLabel: string
  weekdayLabel: string
  isWeekend: boolean
  budgetMinutes: number
  plannedMinutes: number
  slots: PlanSlot[]
  domainMinutes: { domain: Domain; name: string; color: string; minutes: number; emoji: string }[]
  ageMonths: number
  daysToFour: number
  turnedFour: boolean
  displayAge: string
  focusCoverage: FocusTag[]
  /** 今日主打的启蒙焦点，按日轮换（汉字/英语/数学/逻辑） */
  featuredFocus: FocusTag
  /** 性别开放：每天固定一个自选角，由孩子决定玩什么 */
  choice: ChoicePrompt
  /** 勇敢表达：每日露出，hint 跟随所选活动 */
  braveFocus?: { title: string; hint: string }
  /** 防诱拐演练：仅窗口日非空 */
  mission?: MissionDay | null
  missionActivity?: PlanSlot | null
}

const WEEK_CN = ['周日', '周一', '周二', '周三', '周四', '周五', '周六']

/** 时段名按精力组分配，不再按总序号硬贴 */
const TIME_LABELS: Record<'weekday' | 'weekend', Record<Pace, string[]>> = {
  weekday: {
    active: ['放学后动一动'],
    flex: ['晚饭前', '晚饭后'],
    calm: ['睡前说一说'],
  },
  weekend: {
    active: ['上午主场', '午后主场', '傍晚充电'],
    flex: ['上午加时', '午后时光', '晚间亲子'],
    calm: ['睡前安静', '睡前再说'],
  },
}

const PACE_RANK: Record<Pace, number> = { active: 0, flex: 1, calm: 2 }

/** 内容本身是睡前仪式，即使带了 motor 也排到安静段 */
const CALM_IDS = new Set(['health-bed-yoga', 'mix-night-review', 'en-bath-words', 'health-brush'])

/** 跨天轮换窗口：近 N 天出现过的活动会被降权（线性衰减，避免「每周六都一样」的周回声） */
const ROTATION_DAYS = 14
/** 递推链的固定锚点：从这天起逐日正推，保证「同一天 → 同一份计划」跨会话成立 */
const HISTORY_ANCHOR = new Date(2026, 0, 1)

/** 勇敢活动的专属提示：勇气卡 hint 跟随当日所选活动，不再是一句写死的文案 */
const BRAVE_HINTS: Record<string, string> = {
  'brave-stop': '在家练熟三步：说“停” → 走开 → 告诉大人。声音抖也没关系，说出口就是勇敢。',
  'brave-teacher': '明确告诉她：报告老师不是告状，是保护自己。回家练一句完整的话：“老师，请帮帮我。”',
  'brave-body-rules': '睡前聊一句：今天有没有让你不舒服的碰触？红灯部位谁都不能碰，说了爸妈永远站你这边。',
  'brave-scene-roleplay': '一次只练 1–2 个情景，把最难说出口的那一句多练几遍，明天换下一句。',
  'brave-voice-meter': '出门前用“勇敢大声”档说一遍今天最需要的那句话，给自己充上电。',
  'brave-trusted-adults': '把安全大人名单贴在看得见的地方，睡前再练一遍“我需要帮助。”',
  'brave-story-talk': '讲完故事问她：如果是你，你会怎么做？能说出一个办法就值得鼓掌。',
  'brave-power-pose': '明天出门前一起叉腰充电 20 秒，喊出“我可以保护自己！我说得出来！”',
  'brave-tease-reply': '嘲笑的人想看她哭看她急。平静回一句“他是大英雄”+ 走开 + 不停就报告老师——三招练熟，嘲笑就不好玩了。',
  'brave-property-broken': '心爱的东西被弄坏，可以生气可以难过，但要说那句话：“这是我的，你不可以弄坏！”然后告诉老师。',
  'brave-loud-hurt': '被打了不用忍着：大声喊“疼！你不可以打我！”边喊边去找老师。喊出来是让大人听见，不是吵架。',
  _default: '练习说“停”、走开、告诉老师/家长。告诉大人不是告状，是保护自己。',
}

function seedFromDate(key: string) {
  let h = 2166136261
  for (let i = 0; i < key.length; i++) {
    h ^= key.charCodeAt(i)
    h = Math.imul(h, 16777619)
  }
  return () => {
    h += 0x6d2b79f5
    let t = h
    t = Math.imul(t ^ (t >>> 15), t | 1)
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61)
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296
  }
}

function shuffle<T>(arr: T[], rnd: () => number): T[] {
  const a = arr.slice()
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(rnd() * (i + 1))
    ;[a[i], a[j]] = [a[j], a[i]]
  }
  return a
}

export function formatDateLabel(d: Date) {
  return `${d.getFullYear()}年${d.getMonth() + 1}月${d.getDate()}日`
}

export function dateKey(d: Date) {
  const m = `${d.getMonth() + 1}`.padStart(2, '0')
  const day = `${d.getDate()}`.padStart(2, '0')
  return `${d.getFullYear()}-${m}-${day}`
}

/** 距 1970-01-01 的天数，用于按日轮换主打焦点 */
function dayNumber(d: Date) {
  return Math.floor(Date.UTC(d.getFullYear(), d.getMonth(), d.getDate()) / 86400000)
}

/** 活动适合放在一天的哪一段。不改活动数据，只按 id / focus / 时长推断。 */
export function paceOf(a: Pick<Activity, 'id' | 'focus' | 'minutes' | 'weekendBoost'>): Pace {
  if (a.id.startsWith('mission-')) return 'flex'
  if (CALM_IDS.has(a.id) || a.id.startsWith('brave-')) return 'calm'
  if (a.focus.includes('motor') || (a.weekendBoost && a.minutes >= 30)) return 'active'
  if (a.focus.some((f) => f === 'read' || f === 'listen' || f === 'music' || f === 'draw')) return 'calm'
  return 'flex'
}

function assignSlots(picked: Activity[], weekend: boolean): PlanSlot[] {
  const counts: Record<Pace, number> = { active: 0, flex: 0, calm: 0 }
  const book = weekend ? TIME_LABELS.weekend : TIME_LABELS.weekday
  return picked.map((a) => {
    const pace = paceOf(a)
    const labels = book[pace]
    const timeLabel = labels[Math.min(counts[pace], labels.length - 1)]
    counts[pace] += 1
    return { ...a, timeLabel, pace }
  })
}

/** Deterministic daily plan grounded in age + weekday budget + priority bias */
const BRAVE_POOL = ALL_ACTIVITIES.filter((a) => a.id.startsWith('brave-'))

type Selection = { picked: Activity[]; total: number; focusHit: Set<FocusTag> }

/**
 * 单日选取核心：纯函数，只依赖 (date, adjust, recent)。
 * recent: activityId -> 距当天天数（越小越近），来自前几天的正典计划结果。
 */
function computeSelection(date: Date, adjust: PlanAdjust | undefined, recent: Map<string, number>): Selection {
  const key = dateKey(date)
  const rnd = seedFromDate(adjust?.rerollSeed ? `${key}#${adjust.rerollSeed}` : key)
  const weekend = isWeekend(date)
  const missionDay = missionForDate(date)

  const excluded = new Set(adjust?.exclude || [])
  const pool = ALL_ACTIVITIES.filter((a) => {
    // 演练活动只在窗口内、且仅当日那条进入候选池
    if (a.id.startsWith('mission-')) return missionDay ? a.id === missionDay.activityId : false
    if (excluded.has(a.id)) return false
    return true
  })

  // 关键：每个候选只抽一次随机键，评分变成纯函数，不再在比较器里反复消耗 rnd()
  const rank = new Map<string, number>()
  for (const a of pool) rank.set(a.id, rnd())

  const featured = PRIORITY_FOCUS[dayNumber(date) % PRIORITY_FOCUS.length]

  const picked: Activity[] = []
  const used = new Set<string>()
  const focusHit = new Set<FocusTag>()

  function take(a: Activity) {
    picked.push(a)
    used.add(a.id)
    a.focus.forEach((f) => focusHit.add(f))
  }

  function score(a: Activity) {
    let s = (rank.get(a.id) || 0) * 1.2
    if (weekend && a.weekendBoost) s += 0.7
    if (!weekend) {
      if (a.minutes > 25) s -= 1.0
      else if (a.minutes <= 15) s += 0.3
      // 长活动（周末加餐）不占工作日黄金档
      if (a.weekendBoost) s -= 1.2
    }
    // 今日主打焦点按日轮换，其余重点轻微加分
    if (a.focus.includes(featured)) s += 0.9
    else if (a.focus.some((f) => PRIORITY_FOCUS.includes(f))) s += 0.2
    // 勇敢槽位单独保证，其余位置少排同类
    if (a.id.startsWith('brave-')) s -= 0.3
    // 工作日只留一段跑跳，第二条 active 重罚
    if (!weekend && paceOf(a) === 'active' && picked.some((p) => paceOf(p) === 'active')) s -= 2.5
    const newFocus = a.focus.filter((f) => !focusHit.has(f))
    s += newFocus.length * 0.25
    s -= picked.filter((p) => p.domain === a.domain).length * 0.3
    // 跨天轮换：近 14 天出现过的活动线性降权（昨天 -3.3 → 窗口尽头接近 0）
    const ago = recent.get(a.id)
    if (ago !== undefined && ago <= ROTATION_DAYS) s -= 3.3 * (1 - (ago - 1) / ROTATION_DAYS)
    return s
  }

  // 工作日 4 档（含勇敢）；演练日允许多 1 档。分钟留给识字和自选角。
  const targetSlots = weekend ? 9 : missionDay ? 5 : 4
  const softMin = weekend ? 230 : 48
  const softMax = weekend ? 270 : 62

  const domains: Domain[] = ['health', 'language', 'social', 'science', 'art']
  const mustDomains = weekend ? shuffle(domains, rnd) : []

  // 每日必有一个勇敢表达活动：挑近期最少练的那条
  const braveSeed = BRAVE_POOL.filter((a) => !used.has(a.id) && !excluded.has(a.id))
    .map((a) => ({ a, s: score(a) }))
    .sort((x, y) => y.s - x.s)[0]?.a
  if (braveSeed) take(braveSeed)

  // 勇敢活动由上面的专属槽位唯一保证，其余环节不再抽选（否则 brave 池变大后一天会出现两条）
  const notBrave = (a: Activity) => !a.id.startsWith('brave-')

  // 演练窗口内注入当日防诱拐任务（确定性，按日历）
  if (missionDay) {
    const mAct = pool.find((a) => a.id === missionDay.activityId)
    if (mAct && !used.has(mAct.id)) take(mAct)
  }

  // 工作日先锁一条跑跳，再锁一条当日主打（若还没有）
  if (!weekend) {
    const activePick = pool
      .filter((a) => !used.has(a.id) && notBrave(a) && !a.id.startsWith('mission-') && paceOf(a) === 'active')
      .map((a) => ({ a, s: score(a) }))
      .sort((x, y) => y.s - x.s)[0]?.a
    if (activePick) take(activePick)
  }

  if (!weekend && !focusHit.has(featured)) {
    const featuredPool = pool.filter(
      (a) => !used.has(a.id) && notBrave(a) && !a.id.startsWith('mission-') && a.focus.includes(featured),
    )
    const hasActive = picked.some((p) => paceOf(p) === 'active')
    const preferred = hasActive ? featuredPool.filter((a) => paceOf(a) !== 'active') : featuredPool
    const feat = (preferred.length ? preferred : featuredPool)
      .map((a) => ({ a, s: score(a) }))
      .sort((x, y) => y.s - x.s)[0]?.a
    if (feat) take(feat)
  }

  // 周末五个领域各取一条；工作日不再每天占满四个领域
  for (const domain of mustDomains) {
    const pick = pool
      .filter((a) => a.domain === domain && !used.has(a.id) && notBrave(a))
      .map((a) => ({ a, s: score(a) }))
      .sort((x, y) => y.s - x.s)[0]?.a
    if (pick) take(pick)
  }

  // 填充：工作日停在档位上限；周末再补到时间下限，但不超过 softMax
  let total = picked.reduce((s, a) => s + a.minutes, 0)
  const slotCap = weekend ? 12 : targetSlots
  let guard = 80
  while (guard-- > 0) {
    const needSlots = picked.length < targetSlots
    const needMinutes = weekend && total < softMin && picked.length < slotCap
    if (!needSlots && !needMinutes) break
    const pick = pool
      .filter((a) => {
        if (!weekend && paceOf(a) === 'active' && picked.some((p) => paceOf(p) === 'active')) return false
        return !used.has(a.id) && total + a.minutes <= softMax && notBrave(a) && !a.id.startsWith('mission-')
      })
      .map((a) => ({ a, s: score(a) }))
      .sort((x, y) => y.s - x.s)[0]?.a
    if (!pick) break
    take(pick)
    total += pick.minutes
  }

  function recomputeTotal() {
    total = picked.reduce((s, a) => s + a.minutes, 0)
  }

  function swapAt(idx: number, next: Activity) {
    used.delete(picked[idx].id)
    picked[idx] = next
    used.add(next.id)
    recomputeTotal()
  }

  function onlyOfKind(victim: Activity, kind: 'active' | 'featured') {
    if (weekend) return false
    if (kind === 'active') {
      return paceOf(victim) === 'active' && picked.filter((p) => paceOf(p) === 'active').length === 1
    }
    return victim.focus.includes(featured) && picked.filter((p) => p.focus.includes(featured)).length === 1
  }

  function canSwap(victim: Activity, a: Activity, longer: boolean) {
    if (used.has(a.id) || !notBrave(a) || a.id.startsWith('mission-')) return false
    if (longer ? a.minutes <= victim.minutes : a.minutes >= victim.minutes) return false
    if (total - victim.minutes + a.minutes > softMax) return false
    if (onlyOfKind(victim, 'active') && paceOf(a) !== 'active') return false
    if (!weekend && paceOf(a) === 'active' && paceOf(victim) !== 'active' && picked.some((p) => paceOf(p) === 'active')) return false
    if (onlyOfKind(victim, 'featured') && !a.focus.includes(featured)) return false
    return true
  }

  function ranked(longest: boolean) {
    return picked
      .map((a, i) => ({ a, i }))
      .filter(({ a }) => !a.id.startsWith('brave-') && !a.id.startsWith('mission-'))
      .sort((x, y) => (longest ? y.a.minutes - x.a.minutes : x.a.minutes - y.a.minutes))
  }

  // 超出活动分钟上限时，把较长的一条换成更短、仍塞得下的。唯一的跑跳和主打不被换丢。
  let shrink = 16
  while (total > softMax && shrink-- > 0) {
    let swapped = false
    for (const { a: victim, i: idx } of ranked(true)) {
      const replacement = pool.filter((a) => canSwap(victim, a, false)).sort((x, y) => y.minutes - x.minutes)[0]
      if (!replacement) continue
      swapAt(idx, replacement)
      swapped = true
      break
    }
    if (swapped) continue
    const extra = ranked(true).find(({ a }) => !onlyOfKind(a, 'active') && !onlyOfKind(a, 'featured'))
    if (extra && picked.length > targetSlots) {
      used.delete(extra.a.id)
      picked.splice(extra.i, 1)
      recomputeTotal()
      continue
    }
    break
  }

  // 档位够了但仍偏短：把较短的一条换成更长、不超过上限的
  {
    let grow = weekend ? 16 : 12
    while (total < softMin && grow-- > 0) {
      let swapped = false
      for (const { a: victim, i: idx } of ranked(false)) {
        const replacement = pool
          .filter((a) => canSwap(victim, a, true) && (recent.get(a.id) ?? 99) > 1)
          .sort((x, y) => {
            const xSeen = recent.has(x.id) ? 1 : 0
            const ySeen = recent.has(y.id) ? 1 : 0
            if (xSeen !== ySeen) return xSeen - ySeen
            return y.minutes - x.minutes
          })[0]
        if (!replacement) continue
        swapAt(idx, replacement)
        swapped = true
        break
      }
      if (!swapped) break
    }
  }

  const coverage = new Set<FocusTag>()
  for (const a of picked) a.focus.forEach((f) => coverage.add(f))
  return { picked, total, focusHit: coverage }
}

// —— 正典计划链 + 会话级缓存 ——

/** dateKey -> 当天正典计划选中的活动 id（不含人工调整） */
const picksCache = new Map<string, string[]>()
/** (dateKey[+adjust 签名]) -> 完整计划缓存 */
const planCache = new Map<string, DayPlan>()

/** 保证 date 之前（含锚点以来）每一天的正典选片结果都已就绪 */
function ensurePicksUpTo(date: Date) {
  const pending: Date[] = []
  const d = new Date(date)
  for (let i = 0; i < 400; i++) {
    if (d < HISTORY_ANCHOR) break
    if (picksCache.has(dateKey(d))) break
    pending.unshift(new Date(d))
    d.setDate(d.getDate() - 1)
  }
  for (const pd of pending) {
    const recent = new Map<string, number>()
    for (let i = 1; i <= ROTATION_DAYS; i++) {
      const q = new Date(pd)
      q.setDate(q.getDate() - i)
      if (q < HISTORY_ANCHOR) break
      const ids = picksCache.get(dateKey(q))
      if (!ids) continue
      for (const id of ids) {
        const prev = recent.get(id)
        if (prev === undefined || i < prev) recent.set(id, i)
      }
    }
    const sel = computeSelection(pd, undefined, recent)
    picksCache.set(dateKey(pd), sel.picked.map((a) => a.id))
  }
  if (picksCache.size > 2000) {
    const drop = [...picksCache.keys()].slice(0, picksCache.size - 1000)
    drop.forEach((k) => picksCache.delete(k))
  }
}

/** date 当天看到的近 ROTATION_DAYS 天使用记录（来自前几天的正典计划） */
function recentFor(date: Date): Map<string, number> {
  const recent = new Map<string, number>()
  for (let i = 1; i <= ROTATION_DAYS; i++) {
    const q = new Date(date)
    q.setDate(q.getDate() - i)
    if (q < HISTORY_ANCHOR) break
    const ids = picksCache.get(dateKey(q))
    if (!ids) continue
    for (const id of ids) {
      const prev = recent.get(id)
      if (prev === undefined || i < prev) recent.set(id, i)
    }
  }
  return recent
}

function adjustSig(adjust?: PlanAdjust) {
  if (!adjust) return ''
  const parts: string[] = []
  if (adjust.rerollSeed !== undefined) parts.push(`r${adjust.rerollSeed}`)
  if (adjust.exclude?.length) parts.push(`x${[...adjust.exclude].sort().join(',')}`)
  return parts.join('|')
}

export function buildDayPlan(now = new Date(), adjust?: PlanAdjust): DayPlan {
  const key = dateKey(now)
  const sig = adjustSig(adjust)
  const cacheKey = sig ? `${key}#${sig}` : key
  const cached = planCache.get(cacheKey)
  if (cached) return cached

  const weekend = isWeekend(now)
  const budget = minutesBudget(now)
  const age = ageInfo(now)

  // 跨天轮换：今天看到的近期记录 = 前几天正典计划的真实结果
  ensurePicksUpTo(now)
  const recent = recentFor(now)

  const sel = computeSelection(now, adjust, recent)
  const missionDay = missionForDate(now)
  const featured = PRIORITY_FOCUS[dayNumber(now) % PRIORITY_FOCUS.length]
  const choiceRnd = seedFromDate(`${key}#choice`)
  const choice = CHOICE_PROMPTS[Math.floor(choiceRnd() * CHOICE_PROMPTS.length)]

  // 展示顺序：跑跳 → 动手/主打 → 安静说话。同组内周末长活动在前，工作日短活动在前。
  sel.picked.sort((a, b) => {
    const byPace = PACE_RANK[paceOf(a)] - PACE_RANK[paceOf(b)]
    if (byPace !== 0) return byPace
    return weekend ? b.minutes - a.minutes : a.minutes - b.minutes
  })

  const slots = assignSlots(sel.picked, weekend)

  const domainMinutes = (['health', 'language', 'social', 'science', 'art'] as Domain[]).map((domain) => {
    const minutes = slots.filter((p) => p.domain === domain).reduce((s, a) => s + a.minutes, 0)
    return {
      domain,
      name: DOMAIN_META[domain].name,
      color: DOMAIN_META[domain].color,
      emoji: DOMAIN_META[domain].emoji,
      minutes,
    }
  })
  const languageRow = domainMinutes.find((d) => d.domain === 'language')
  if (languageRow) languageRow.minutes += LITERACY_MINUTES
  const choiceRow = domainMinutes.find((d) => d.domain === choice.domain)
  if (choiceRow) choiceRow.minutes += choice.minutes

  const brave = slots.find((a) => a.id.startsWith('brave-'))
  const missionSlot = missionDay ? slots.find((a) => a.id === missionDay.activityId) || null : null

  const plan: DayPlan = {
    dateKey: key,
    dateLabel: formatDateLabel(now),
    weekdayLabel: WEEK_CN[now.getDay()],
    isWeekend: weekend,
    budgetMinutes: budget,
    plannedMinutes: sel.total + LITERACY_MINUTES + choice.minutes,
    slots,
    domainMinutes,
    ageMonths: age.months,
    daysToFour: age.daysToFour,
    turnedFour: age.turnedFour,
    displayAge: age.displayAge,
    focusCoverage: Array.from(sel.focusHit),
    featuredFocus: featured,
    choice,
    braveFocus: brave
      ? { title: brave.title, hint: BRAVE_HINTS[brave.id] || BRAVE_HINTS._default }
      : {
          title: '今日勇气一句',
          hint: '睡前回忆：今天有没有一件“说出来就很棒”的事？没有也没关系，明天继续练。',
        },
    mission: missionDay,
    missionActivity: missionSlot,
  }

  planCache.set(cacheKey, plan)
  if (planCache.size > 300) {
    const drop = [...planCache.keys()].slice(0, planCache.size - 150)
    drop.forEach((k) => planCache.delete(k))
  }
  return plan
}

export function buildWeekPreview(base = new Date()): DayPlan[] {
  const plans: DayPlan[] = []
  const start = new Date(base)
  const dow = start.getDay()
  // week starts Monday
  const offset = dow === 0 ? -6 : 1 - dow
  start.setDate(start.getDate() + offset)
  for (let i = 0; i < 7; i++) {
    const d = new Date(start)
    d.setDate(start.getDate() + i)
    plans.push(buildDayPlan(d))
  }
  return plans
}
