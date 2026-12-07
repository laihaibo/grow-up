// 计划多样性校验：把 lib/*.ts 拷到临时目录并补上显式 .ts 扩展名，
// 再用 node --experimental-strip-types 运行（lib 内部是 TS 风格的无扩展名导入）。
// 用法: node scripts/verify-plan.mjs
import { execSync } from 'node:child_process'
import { cpSync, mkdirSync, readFileSync, readdirSync, rmSync, writeFileSync } from 'node:fs'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'

const root = join(dirname(fileURLToPath(import.meta.url)), '..')
const tmp = join(root, '.verify-plan-tmp')

rmSync(tmp, { recursive: true, force: true })
mkdirSync(join(tmp, 'lib'), { recursive: true })
for (const f of readdirSync(join(root, 'lib')).filter((f) => f.endsWith('.ts'))) {
  const src = readFileSync(join(root, 'lib', f), 'utf8')
  writeFileSync(join(tmp, 'lib', f), src.replace(/from '\.\/([a-zA-Z-]+)'/g, "from './$1.ts'"))
}

const runner = `
import { buildDayPlan } from './lib/plan.ts'
import { ALL_ACTIVITIES } from './lib/activities.ts'
import { QIANZIWEN } from './lib/qianziwen.ts'
import { QZW_GROUPS, literacyForDate } from './lib/literacy.ts'
import { HABIT_ANCHOR_DAY_NO, habitRemindersForDate } from './lib/habits.ts'

const fmt = (d) => \`\${d.getMonth() + 1}/\${d.getDate()}\`
const start = new Date()
const plans = []
for (let i = 0; i < 14; i++) {
  const d = new Date(start); d.setDate(start.getDate() + i)
  plans.push(buildDayPlan(d))
}
console.log('=== 未来 14 天计划 ===')
plans.forEach((p) => {
  console.log(\`\${p.dateKey.slice(5)} \${p.weekdayLabel} | \${p.slots.length} 档 \${p.plannedMinutes}/\${p.budgetMinutes}分 | 主打\${p.featuredFocus} | \${p.slots.map((s) => s.id).join(',')}\`)
})
console.log('\\n=== 相邻/前3天/跨周重复 ===')
for (let i = 1; i < plans.length; i++) {
  const gaps = [1, 3, 5, 6, 7].filter((g) => i - g >= 0)
  const parts = gaps.map((g) => {
    const prev = new Set(plans[i - g].slots.map((s) => s.id))
    const dup = plans[i].slots.filter((s) => prev.has(s.id))
    return \`vs\${g}天前:\${dup.length}\`
  })
  console.log(\`\${plans[i].dateKey.slice(5)} \${plans[i].slots.length}档  \${parts.join('  ')}\`)
}
console.log('\\n=== 14 天去重统计 ===')
const count = new Map()
for (const p of plans) for (const s of p.slots) count.set(s.id, (count.get(s.id) || 0) + 1)
const sorted = [...count.entries()].sort((a, b) => b[1] - a[1])
console.log(\`共出现 \${count.size}/\${ALL_ACTIVITIES.length} 个不同活动；最高频: \${sorted.slice(0, 8).map(([id, n]) => \`\${id}×\${n}\`).join(', ')}\`)

console.log('\\n=== 确定性与换一批/换一个 ===')
const d0 = new Date()
const p1a = buildDayPlan(d0)
const p1b = buildDayPlan(d0)
const same = p1a.slots.map((s) => s.id).join() === p1b.slots.map((s) => s.id).join()
console.log('同参数两次调用一致:', same)
const p2 = buildDayPlan(d0, { rerollSeed: 12345 })
const p2b = buildDayPlan(d0, { rerollSeed: 12345 })
const rerollSame = p2.slots.map((s) => s.id).join() === p2b.slots.map((s) => s.id).join()
console.log('换一批两次一致:', rerollSame)
const p3 = buildDayPlan(d0, { exclude: [p1a.slots[0].id] })
const swapOk = !p3.slots.some((s) => s.id === p1a.slots[0].id)
console.log('换一个生效:', swapOk)
const braveOk = plans.every((p) => p.slots.filter((s) => s.id.startsWith('brave-')).length === 1)
console.log('勇敢活动每日恰一个:', braveOk)
const paceRank = { active: 0, flex: 1, calm: 2 }
const paceOk = plans.every((p) =>
  p.slots.every((s, i) => i === 0 || paceRank[p.slots[i - 1].pace] <= paceRank[s.pace]),
)
console.log('精力顺序 active→flex→calm:', paceOk)
const okSlots = plans.every((p) =>
  p.isWeekend
    ? p.slots.length >= 9 && p.plannedMinutes >= 240
    : p.slots.length >= 4 && p.plannedMinutes >= 70 && p.plannedMinutes <= 105,
)
console.log('档位/分钟达标:', okSlots)

console.log('\\n=== 识字（千字文）艾宾浩斯复习 ===')
const litOk = { det: true, offsets: true, chars: true, phrases: true, wrap: true, count: true }
// 数据量：1000 字 / 250 组
litOk.count = QIANZIWEN.length === 1000 && QZW_GROUPS === 250
// 确定性：同日期两次一致
const la = literacyForDate(d0)
const lb = literacyForDate(d0)
litOk.det = JSON.stringify(la) === JSON.stringify(lb)
// 复习组：offset 恰为 [1,2,4,7]，chars 与 QIANZIWEN 切片一致
litOk.offsets = JSON.stringify(la.reviewGroups.map((g) => g.offset)) === JSON.stringify([1, 2, 4, 7])
litOk.chars = la.reviewGroups.every((g) => {
  const dayNo = Math.floor(Date.UTC(d0.getFullYear(), d0.getMonth(), d0.getDate()) / 86400000)
  const src = QIANZIWEN.slice((((dayNo - g.offset) % QZW_GROUPS) + QZW_GROUPS) % QZW_GROUPS * 4, (((dayNo - g.offset) % QZW_GROUPS) + QZW_GROUPS) % QZW_GROUPS * 4 + 4)
  return g.chars.length === 4 && g.chars.every((c, i) => c.char === src[i].char)
})
// 上下句：prev/next 与相邻组一致
litOk.phrases =
  la.prevPhrase === la.reviewGroups.find((g) => g.offset === 1)?.phrase &&
  la.nextPhrase === literacyForDate(new Date(d0.getTime() + 86400000)).phrase
// 边界回绕：小 dayNo（含负数回卷）不崩溃且组序正确
const early = literacyForDate(new Date(Date.UTC(2019, 0, 1)))
litOk.wrap =
  early.newChars.length === 4 &&
  early.reviewGroups.every((g) => g.chars.length === 4) &&
  typeof early.prevPhrase === 'string' && typeof early.nextPhrase === 'string'
console.log('1000字/250组:', litOk.count)
console.log('同日期两次一致:', litOk.det)
console.log('复习间隔恰为 +1/+2/+4/+7:', litOk.offsets)
console.log('复习组字与千字文切片一致:', litOk.chars)
console.log('上下句衔接正确:', litOk.phrases)
console.log('小日期回绕不崩溃:', litOk.wrap)

console.log('\\n=== 习惯回看提醒 ===')
const habitOk = { det: true, pattern: true }
const h1 = habitRemindersForDate(d0)
const h2 = habitRemindersForDate(d0)
habitOk.det = JSON.stringify(h1) === JSON.stringify(h2)
// 锚点后第 1 天应是护膝第 1 轮第 1 次；第 8 天应是护鼻；无提醒日为空
const d1 = new Date(Date.UTC(2026, 0, 2))
const d8 = new Date(Date.UTC(2026, 0, 9))
const d5 = new Date(Date.UTC(2026, 0, 6))
const anchorDayNo = Math.floor(Date.UTC(2026, 0, 2) / 86400000) - HABIT_ANCHOR_DAY_NO
const r1 = habitRemindersForDate(d1)[0]
const r8 = habitRemindersForDate(d8)[0]
habitOk.pattern =
  anchorDayNo === 1 &&
  r1?.page === '/knee/' && r1?.label.includes('第 1 轮 · 第 1 次') &&
  r8?.page === '/nose/' && r8?.label.includes('第 1 轮 · 第 1 次') &&
  habitRemindersForDate(d5).length === 0
console.log('同日期两次一致:', habitOk.det)
console.log('锚点节奏（膝1/2/4/7 · 鼻8/9/11/14）:', habitOk.pattern)

const litAllOk = Object.values(litOk).every(Boolean)
const habitAllOk = Object.values(habitOk).every(Boolean)
if (!litAllOk) console.log('!!! 识字复习自检未通过')
if (!habitAllOk) console.log('!!! 习惯提醒自检未通过')
if (!same || !rerollSame || !swapOk || !braveOk || !paceOk || !okSlots || !litAllOk || !habitAllOk) process.exitCode = 1
`

writeFileSync(join(tmp, 'verify.mjs'), runner)
execSync(`node --experimental-strip-types "${join(tmp, 'verify.mjs')}"`, { stdio: 'inherit', cwd: tmp })
rmSync(tmp, { recursive: true, force: true })
