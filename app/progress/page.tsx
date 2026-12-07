'use client'

import { useEffect, useMemo, useRef, useState } from 'react'
import { ACTIVITY_BY_ID, ALL_ACTIVITIES, CHOICE_BY_ID, CHOICE_PROMPTS, DOMAIN_META, ageInfo, type Domain } from '@/lib/activities'
import { LITERACY_ID, buildDayPlan, dateKey } from '@/lib/plan'
import { QZW_GROUPS, literacyForDate } from '@/lib/literacy'
import { loadLiteracy, loadProgress, saveLiteracy, saveProgress, type LiteracyStore, type ProgressStore } from '@/lib/storage'

const DOMAINS = Object.keys(DOMAIN_META) as Domain[]

/** 导出/导入的识字打卡清洗：key 必须是日期，值只能是 newDone/reviewDone 布尔 */
function cleanLiteracy(raw: unknown): { store: LiteracyStore; dropped: number } {
  const store: LiteracyStore = {}
  let dropped = 0
  if (!raw || typeof raw !== 'object') return { store, dropped }
  for (const [k, v] of Object.entries(raw as Record<string, unknown>)) {
    if (!/^\d{4}-\d{2}-\d{2}$/.test(k) || !v || typeof v !== 'object') {
      dropped++
      continue
    }
    const m = v as { newDone?: unknown; reviewDone?: unknown }
    const marks: LiteracyStore[string] = {}
    if (typeof m.newDone === 'boolean') marks.newDone = m.newDone
    if (typeof m.reviewDone === 'boolean') marks.reviewDone = m.reviewDone
    if ('newDone' in marks || 'reviewDone' in marks) store[k] = marks
    else dropped++
  }
  return { store, dropped }
}

export default function ProgressPage() {
  const [today] = useState(() => new Date())
  const [mounted, setMounted] = useState(false)
  const [progress, setProgress] = useState<ProgressStore>({})
  const [litStore, setLitStore] = useState<LiteracyStore>({})
  const [msg, setMsg] = useState<string | null>(null)
  const fileRef = useRef<HTMLInputElement>(null)

  const todayKey = dateKey(today)

  useEffect(() => {
    setProgress(loadProgress())
    setLitStore(loadLiteracy())
    setMounted(true)
  }, [])

  function exportJson() {
    const data = {
      app: 'grow-up',
      version: 2,
      exportedAt: new Date().toISOString(),
      progress: loadProgress(),
      literacy: loadLiteracy(),
      meta: {
        note: '小芽成长打卡数据，可重新导入',
      },
    }
    const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' })
    const url = URL.createObjectURL(blob)
    const a = document.createElement('a')
    const d = new Date()
    const key = `${d.getFullYear()}${String(d.getMonth() + 1).padStart(2, '0')}${String(d.getDate()).padStart(2, '0')}`
    a.href = url
    a.download = `grow-up-progress-${key}.json`
    a.click()
    URL.revokeObjectURL(url)
    setMsg('已导出 JSON，请妥善保存备份文件')
  }

  async function importJson(file: File) {
    try {
      const text = await file.text()
      const parsed = JSON.parse(text) as { progress?: ProgressStore; literacy?: unknown } & ProgressStore
      const next = parsed && typeof parsed === 'object' && parsed.progress ? parsed.progress : (parsed as ProgressStore)
      if (!next || typeof next !== 'object') throw new Error('bad')
      const cleaned: ProgressStore = {}
      let dropped = 0
      for (const [k, v] of Object.entries(next)) {
        if (/^\d{4}-\d{2}-\d{2}$/.test(k) && Array.isArray(v)) {
          const ids = v.filter(
            (x) => typeof x === 'string' && (ACTIVITY_BY_ID.has(x) || CHOICE_BY_ID.has(x) || x === LITERACY_ID),
          )
          dropped += v.length - ids.length
          if (ids.length) cleaned[k] = ids
        }
      }
      const lit = cleanLiteracy(parsed?.literacy)
      const days = Object.keys(cleaned).length
      const litDays = Object.keys(lit.store).length
      if (days === 0 && litDays === 0) {
        setMsg('导入失败：文件里没有可识别的打卡记录')
        return
      }
      if (!window.confirm(`将导入 ${days} 天计划记录、${litDays} 天识字记录。同一天的记录会以导入文件为准（覆盖现有数据）。继续？`)) {
        return
      }
      const merged: ProgressStore = { ...loadProgress(), ...cleaned }
      saveProgress(merged)
      setProgress(merged)
      const mergedLit: LiteracyStore = { ...loadLiteracy(), ...lit.store }
      saveLiteracy(mergedLit)
      setLitStore(mergedLit)
      setMsg(
        `已导入 ${days} 天计划记录、${litDays} 天识字记录${
          dropped + lit.dropped > 0 ? `（跳过 ${dropped + lit.dropped} 条无法识别的记录）` : ''
        }`,
      )
    } catch {
      setMsg('导入失败：请选择本 App 导出的 JSON 文件')
    }
  }

  // 连续打卡天数：今天没打也不断，从昨天往前数
  const streak = useMemo(() => {
    let n = 0
    const d = new Date(today)
    if (!(progress[dateKey(d)] || []).length) d.setDate(d.getDate() - 1)
    while ((progress[dateKey(d)] || []).length > 0) {
      n++
      d.setDate(d.getDate() - 1)
    }
    return n
  }, [progress, today])

  // 近 14 天完成率：勾选数 / 计划档位数（只统计当天计划内的打卡）
  const rate = useMemo(() => {
    let planned = 0
    let done = 0
    for (let i = 0; i < 14; i++) {
      const d = new Date(today)
      d.setDate(d.getDate() - i)
      const p = buildDayPlan(d)
      const ids = new Set([p.choice.id, LITERACY_ID, ...p.slots.map((s) => s.id)])
      planned += ids.size
      done += (progress[p.dateKey] || []).filter((id) => ids.has(id)).length
    }
    return planned > 0 ? Math.round((done / planned) * 100) : 0
  }, [progress, today])

  // 近 4 周领域趋势（周一为一周起点，含本周）
  const weeks = useMemo(() => {
    const result: { label: string; counts: Record<Domain, number>; total: number }[] = []
    const base = new Date(today)
    base.setDate(base.getDate() - ((base.getDay() + 6) % 7))
    for (let w = 3; w >= 0; w--) {
      const start = new Date(base)
      start.setDate(base.getDate() - w * 7)
      const counts: Record<Domain, number> = { health: 0, language: 0, social: 0, science: 0, art: 0 }
      let total = 0
      for (let i = 0; i < 7; i++) {
        const d = new Date(start)
        d.setDate(start.getDate() + i)
        if (d > today) break
        for (const id of progress[dateKey(d)] || []) {
          if (id === LITERACY_ID) {
            counts.language++
            total++
            continue
          }
          const a = ACTIVITY_BY_ID.get(id)
          if (a) {
            counts[a.domain]++
            total++
          } else {
            const c = CHOICE_BY_ID.get(id)
            if (c) {
              counts[c.domain]++
              total++
            }
          }
        }
      }
      result.push({ label: `${start.getMonth() + 1}/${start.getDate()} 那周`, counts, total })
    }
    return result
  }, [progress, today])

  const todayDone = (progress[todayKey] || []).length
  const totalDays = Object.keys(progress).length
  const allDoneCount = Object.values(progress).reduce((s, list) => s + list.length, 0)
  const age = ageInfo(today)

  // —— 识字进度（千字文）：新字打卡天数 × 4 = 已学字数，中断不清零 ——
  const literacy = literacyForDate(today)
  const litMarks = Object.values(litStore)
  const litDays = litMarks.filter((m) => m?.newDone || m?.reviewDone).length
  const learnedChars = Math.min(1000, litMarks.filter((m) => m?.newDone).length * 4)
  const weekNew = useMemo(() => {
    let n = 0
    for (let i = 0; i < 7; i++) {
      const d = new Date(today)
      d.setDate(d.getDate() - i)
      if (litStore[dateKey(d)]?.newDone) n++
    }
    return n
  }, [litStore, today])
  const weekReview = useMemo(() => {
    let n = 0
    for (let i = 0; i < 7; i++) {
      const d = new Date(today)
      d.setDate(d.getDate() - i)
      if (litStore[dateKey(d)]?.reviewDone) n++
    }
    return n
  }, [litStore, today])

  const domainHits = useMemo(() => {
    const map: Record<Domain, number> = { health: 0, language: 0, social: 0, science: 0, art: 0 }
    for (const list of Object.values(progress)) {
      for (const id of list) {
        if (id === LITERACY_ID) {
          map.language++
          continue
        }
        const a = ACTIVITY_BY_ID.get(id)
        if (a) {
          map[a.domain]++
          continue
        }
        const c = CHOICE_BY_ID.get(id)
        if (c) map[c.domain]++
      }
    }
    return map
  }, [progress])

  if (!mounted) {
    return (
      <main>
        <div className="page-loading" role="status">
          正在读取成长足迹…
        </div>
      </main>
    )
  }

  return (
    <main>
      <div className="section-title">
        <h2>成长足迹</h2>
        <span className="hint">仅保存在本机浏览器</span>
      </div>

      <div className="stat-grid" style={{ marginBottom: 14 }}>
        <div className="stat">
          <div className="num">{todayDone}</div>
          <div className="lbl">今日完成</div>
        </div>
        <div className="stat">
          <div className="num">{streak}</div>
          <div className="lbl">连续打卡 · 天</div>
        </div>
        <div className="stat">
          <div className="num">{rate}%</div>
          <div className="lbl">近 14 天完成率</div>
        </div>
        <div className="stat">
          <div className="num">{allDoneCount}</div>
          <div className="lbl">累计打卡</div>
        </div>
        <div className="stat">
          <div className="num">{totalDays}</div>
          <div className="lbl">有记录的天数</div>
        </div>
        <div className="stat">
          <div className="num" style={{ fontSize: 20, paddingTop: 4 }}>
            {age.turnedFour ? '4 岁' : `${age.daysToFour}d`}
          </div>
          <div className="lbl">{age.turnedFour ? '年龄' : '距 4 岁'}</div>
        </div>
      </div>

      <section className="glass page-block">
        <h3>识字进度（千字文）</h3>
        <p>
          每天 4 个新字，复习按遗忘曲线回看。「已学字数」按新字打卡天数累计——中断几天不清零，
          补上打卡就继续涨。目标走完 250 句一整轮，不赶进度。
        </p>
        <div className="stat-grid">
          <div className="stat">
            <div className="num">{learnedChars}</div>
            <div className="lbl">已学字数</div>
          </div>
          <div className="stat">
            <div className="num">{litDays}</div>
            <div className="lbl">识字打卡天数</div>
          </div>
          <div className="stat">
            <div className="num">{weekNew}/7</div>
            <div className="lbl">近 7 天新字</div>
          </div>
          <div className="stat">
            <div className="num">{weekReview}/7</div>
            <div className="lbl">近 7 天复习</div>
          </div>
        </div>
        <p style={{ marginTop: 10, fontSize: 13, fontWeight: 600 }}>
          今日识字「{literacy.phrase}」 · 千字文第 {literacy.groupNo}/{QZW_GROUPS} 句
          {learnedChars > 0 ? ` · 已学约 ${Math.round((learnedChars / 1000) * 100)}%` : ''}
        </p>
      </section>

      <section className="glass page-block">
        <h3>近 4 周领域趋势</h3>
        <p>每周一行，颜色分段是各领域打卡占比。看趋势就好，不用追求每周平均。</p>
        {weeks.map((w) => (
          <div key={w.label} style={{ marginTop: 12 }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 12, fontWeight: 600 }}>
              <span>{w.label}</span>
              <span style={{ color: 'var(--muted)' }}>{w.total > 0 ? `${w.total} 次` : '—'}</span>
            </div>
            <div className="ribbon-bar" style={{ marginTop: 6 }}>
              {w.total > 0 ? (
                DOMAINS.map((d) =>
                  w.counts[d] > 0 ? (
                    <span
                      key={d}
                      style={{
                        width: `${(w.counts[d] / w.total) * 100}%`,
                        background: DOMAIN_META[d].color,
                      }}
                    />
                  ) : null,
                )
              ) : (
                <span style={{ width: '100%', background: 'rgba(255,255,255,0.5)' }} />
              )}
            </div>
          </div>
        ))}
      </section>

      <section className="glass page-block">
        <h3>数据备份（JSON）</h3>
        <p>打卡仅存在本机浏览器。换手机或清缓存前，请先导出；新设备再导入即可继续。</p>
        <div style={{ display: 'flex', gap: 10, marginTop: 12, flexWrap: 'wrap' }}>
          <button
            type="button"
            onClick={exportJson}
            style={{
              minHeight: 44,
              padding: '0 16px',
              borderRadius: 999,
              background: 'linear-gradient(135deg, var(--pink), var(--pink-soft))',
              color: '#fff',
              fontWeight: 700,
              fontSize: 14,
            }}
          >
            导出 JSON
          </button>
          <button
            type="button"
            onClick={() => fileRef.current?.click()}
            style={{
              minHeight: 44,
              padding: '0 16px',
              borderRadius: 999,
              background: 'rgba(255,255,255,0.8)',
              border: '1px solid rgba(255,107,157,0.35)',
              color: 'var(--pink-deep)',
              fontWeight: 700,
              fontSize: 14,
            }}
          >
            导入 JSON
          </button>
          <input
            ref={fileRef}
            type="file"
            accept="application/json,.json"
            hidden
            onChange={(e) => {
              const f = e.target.files?.[0]
              if (f) void importJson(f)
              e.target.value = ''
            }}
          />
        </div>
        {msg && (
          <div className="guide-tag" style={{ marginTop: 10 }}>
            {msg}
          </div>
        )}
        <p style={{ marginTop: 10, fontSize: 12 }}>
          当前数据约 <strong style={{ color: 'var(--pink)' }}>{totalDays}</strong> 天 ·
          活动库 <strong style={{ color: 'var(--pink)' }}>{ALL_ACTIVITIES.length}</strong> 条 +
          自选角 <strong style={{ color: 'var(--pink)' }}>{CHOICE_PROMPTS.length}</strong> 个方向（每日按日期自动组合，非固定日历）
        </p>
      </section>

      <section className="glass page-block">
        <h3>领域覆盖（累计）</h3>
        <p>覆盖是参考不是排名。偶尔只玩一类也没关系，长期尽量五领域都有碰到。</p>
        {DOMAINS.map((key) => {
          const m = DOMAIN_META[key]
          const n = domainHits[key] || 0
          const max = Math.max(1, ...DOMAINS.map((d) => domainHits[d]))
          return (
            <div key={key} style={{ marginTop: 10 }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 13, fontWeight: 600 }}>
                <span>
                  {m.emoji} {m.name}
                </span>
                <span style={{ color: 'var(--muted)' }}>{n} 次</span>
              </div>
              <div className="progress-bar">
                <i style={{ width: `${(n / max) * 100}%`, background: m.color }} />
              </div>
            </div>
          )
        })}
      </section>

      <section className="glass page-block">
        <h3>最近有记录的日子</h3>
        {totalDays === 0 ? (
          <div className="empty">还没有打卡。今天任意完成一项，就会出现在这里。</div>
        ) : (
          Object.keys(progress)
            .sort()
            .slice(-14)
            .reverse()
            .map((k) => (
              <div key={k} style={{ display: 'flex', justifyContent: 'space-between', padding: '10px 0', borderBottom: '1px solid rgba(255,255,255,0.5)' }}>
                <span style={{ fontWeight: 600, fontSize: 14 }}>{k}</span>
                <span style={{ color: 'var(--pink)', fontFamily: 'ui-monospace, SF Mono, Menlo, monospace', fontWeight: 700 }}>
                  {progress[k].length} 项
                </span>
              </div>
            ))
        )}
      </section>

      <section className="glass page-block">
        <h3>给家长的一句话</h3>
        <p>
          目标不是“学了多少字”，而是她更愿意表达、更敢尝试、更会想办法。
          若她胆小、受欺负不敢说：先共情，再一起练“说停—走开—告诉老师”。
          她可以喜欢爬树、也可以喜欢公主裙；可以文静，也可以大声维护自己——两件事都对。
        </p>
      </section>
    </main>
  )
}
