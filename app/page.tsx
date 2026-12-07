'use client'

import { useEffect, useState } from 'react'
import Link from 'next/link'
import { DOMAIN_META, FOCUS_META, type FocusTag } from '@/lib/activities'
import { LITERACY_ID, LITERACY_MINUTES, buildDayPlan, dateKey, type PlanSlot } from '@/lib/plan'
import {
  excludePlanActivity,
  getPlanAdjustFor,
  isDone,
  loadLiteracy,
  loadPlanAdjust,
  loadProgress,
  rerollPlan,
  toggleActivity,
  toggleLiteracyNew,
  toggleLiteracyReview,
  type LiteracyStore,
  type PlanAdjustStore,
  type ProgressStore,
} from '@/lib/storage'
import { daysUntilDrill } from '@/lib/mission'
import { literacyForDate } from '@/lib/literacy'
import { habitRemindersForDate } from '@/lib/habits'
import GlyphEvolution from '@/app/components/GlyphEvolution'

export default function TodayPage() {
  const [today] = useState(() => new Date())
  const [mounted, setMounted] = useState(false)
  const [progress, setProgress] = useState<ProgressStore>({})
  const [adjustStore, setAdjustStore] = useState<PlanAdjustStore>({})
  const [litStore, setLitStore] = useState<LiteracyStore>({})
  const [openId, setOpenId] = useState<string | null>(null)

  const key = dateKey(today)
  const literacy = literacyForDate(today)
  const habitReminders = habitRemindersForDate(today)
  const litMarks = litStore[key] || {}

  useEffect(() => {
    setProgress(loadProgress())
    setAdjustStore(loadPlanAdjust())
    setLitStore(loadLiteracy())
    setMounted(true)
  }, [])

  const adjust = getPlanAdjustFor(adjustStore, key)
  const plan = buildDayPlan(today, mounted ? adjust : undefined)

  const doneCount =
    plan.slots.filter((s) => isDone(progress, plan.dateKey, s.id)).length +
    (isDone(progress, plan.dateKey, plan.choice.id) ? 1 : 0) +
    (isDone(progress, plan.dateKey, LITERACY_ID) ? 1 : 0)
  const total = plan.slots.length + 2
  const pct = Math.round((doneCount / total) * 100)

  function onToggle(id: string) {
    setProgress(toggleActivity(plan.dateKey, id))
  }

  function onReroll() {
    setAdjustStore(rerollPlan(plan.dateKey))
    setOpenId(null)
  }

  function onSwap(id: string) {
    setAdjustStore(excludePlanActivity(plan.dateKey, id))
    if (openId === id) setOpenId(null)
  }

  if (!mounted) {
    return (
      <main>
        <div className="page-loading" role="status">
          正在生成今日计划…
        </div>
      </main>
    )
  }

  return (
    <main>
      <div className="date-row">
        <span className="wd">{plan.weekdayLabel}</span>
        <span className="full">{plan.dateLabel} · {plan.isWeekend ? '周末长时段' : '工作日 1.5 小时'}</span>
        <button type="button" className="reroll-btn" onClick={onReroll} aria-label="换一批今日活动">
          🔄 换一批
        </button>
      </div>

      <section className="glass ribbon" aria-label="今日时间安排">
        <div className="ribbon-top">
          <div>
            <h2>今日时间花环</h2>
            <div className="ribbon-pills">
              {plan.domainMinutes
                .filter((d) => d.minutes > 0)
                .map((d) => (
                  <span className="pill" key={d.domain}>
                    <span className="orb" style={{ background: d.color }} />
                    {d.name}
                    <span className="min">{d.minutes}′</span>
                  </span>
                ))}
            </div>
          </div>
          <div className="budget">
            {plan.plannedMinutes}
            <span style={{ fontSize: 13, color: 'var(--muted)' }}> / {plan.budgetMinutes} 分</span>
          </div>
        </div>
        <div className="ribbon-bar" aria-hidden>
          {plan.domainMinutes.map((d) =>
            d.minutes > 0 ? (
              <span
                key={d.domain}
                style={{
                  width: `${(d.minutes / Math.max(plan.plannedMinutes, 1)) * 100}%`,
                  background: d.color,
                }}
              />
            ) : null,
          )}
        </div>
        <div className="ribbon-meta">
          已完成 {doneCount}/{total} · 今日主打「{FOCUS_META[plan.featuredFocus].name}」
        </div>
        <div className="progress-bar" aria-hidden>
          <i style={{ width: `${pct}%` }} />
        </div>
      </section>

      <div className="section-title">
        <h2>今日跟练</h2>
        <span className="hint">点标题展开 · 话术可照读</span>
      </div>

      <div className="cards">
        {plan.slots.map((slot) => (
          <ActivityCard
            key={slot.id}
            slot={slot}
            featuredFocus={plan.featuredFocus}
            braveHint={slot.id.startsWith('brave-') ? plan.braveFocus?.hint : undefined}
            missionCue={
              slot.id.startsWith('mission-')
                ? daysUntilDrill(today) === 0
                  ? '今天是演习日 · 打开任务页'
                  : `距演习还有 ${daysUntilDrill(today)} 天 · 打开任务页`
                : null
            }
            done={isDone(progress, plan.dateKey, slot.id)}
            open={openId === slot.id}
            onOpen={() => setOpenId(openId === slot.id ? null : slot.id)}
            onToggle={() => onToggle(slot.id)}
            onSwap={() => onSwap(slot.id)}
          />
        ))}

        <article className={`glass card${openId === LITERACY_ID ? ' open' : ''}${isDone(progress, plan.dateKey, LITERACY_ID) ? ' done' : ''}`}>
          <div
            className="card-head"
            onClick={() => setOpenId(openId === LITERACY_ID ? null : LITERACY_ID)}
            role="button"
            tabIndex={0}
            aria-expanded={openId === LITERACY_ID}
            onKeyDown={(e) => {
              if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault()
                setOpenId(openId === LITERACY_ID ? null : LITERACY_ID)
              }
            }}
          >
            <div className="orb-lg" style={{ ['--orb-color' as string]: 'var(--language)' }}>
              <span>📖</span>
            </div>
            <div className="card-body">
              <h3 className="card-title">睡前识字 · {literacy.phrase}</h3>
              <div className="card-meta">
                <span className="chip time-chip">睡前识字</span>
                <span className="chip" style={{ color: 'var(--language)' }}>
                  语言 · {LITERACY_MINUTES} 分钟
                </span>
              </div>
              {openId !== LITERACY_ID && (
                <p className="card-guide literacy-preview">
                  {literacy.newChars.map((h) => `${h.char} ${h.py}`).join('  ')}
                </p>
              )}
            </div>
          </div>
          {openId === LITERACY_ID && (
            <div className="literacy-open">
              <div className="literacy-grid">
                {literacy.newChars.map((h) => (
                  <div key={h.char} className="literacy-cell">
                    <div className="literacy-char">{h.char}</div>
                    <div className="literacy-py">
                      {h.py} · {h.word}
                    </div>
                    <div className="literacy-note">{h.note}</div>
                    <GlyphEvolution char={h.char} />
                  </div>
                ))}
              </div>
              <p className="literacy-chain">
                上一句「{literacy.prevPhrase}」 → 今日「{literacy.phrase}」 → 下一句「{literacy.nextPhrase}」
              </p>
              <div className="literacy-review-block">
                <div className="literacy-review-head">
                  <strong>今日复习 · 艾宾浩斯</strong>
                  <span>按遗忘曲线回看，每组快速指认 30 秒就好</span>
                </div>
                {literacy.reviewGroups.map((g) => (
                  <div key={g.offset} className="literacy-review-group">
                    <div className="literacy-review-label">
                      {g.label} ·「{g.phrase}」
                    </div>
                    <div className="literacy-review-grid">
                      {g.chars.map((h) => (
                        <div key={`${g.offset}-${h.char}`} className="literacy-review-cell">
                          <div className="literacy-review-char">{h.char}</div>
                          <div className="literacy-review-py">{h.py}</div>
                          <GlyphEvolution char={h.char} />
                        </div>
                      ))}
                    </div>
                  </div>
                ))}
                <p className="literacy-cycle">{literacy.cycleNote}</p>
              </div>
              <div className="literacy-en">
                <p className="literacy-en-row">
                  {literacy.theme.emoji}{' '}
                  {literacy.theme.words.map((w) => (
                    <span className="literacy-word" key={w.en}>
                      {w.en} <span>{w.cn}</span>
                    </span>
                  ))}
                  <span className="literacy-sentence">
                    {literacy.theme.sentence} <span>{literacy.theme.sentenceCn}</span>
                  </span>
                </p>
                <p className="literacy-en-review">
                  <span className="literacy-en-review-tag">🔄 英语复习</span>
                  {literacy.enReview.map((r) => (
                    <span className="literacy-en-review-group" key={r.label}>
                      <em>
                        {r.label} {r.theme.emoji}
                      </em>
                      {r.theme.words.map((w) => (
                        <span className="literacy-word" key={`${r.label}-${w.en}`}>
                          {w.en} <span>{w.cn}</span>
                        </span>
                      ))}
                    </span>
                  ))}
                </p>
              </div>
              <div className="literacy-marks">
                <button
                  type="button"
                  className={`literacy-mark${litMarks.newDone ? ' on' : ''}`}
                  aria-pressed={!!litMarks.newDone}
                  onClick={() => setLitStore(toggleLiteracyNew(plan.dateKey))}
                >
                  {litMarks.newDone ? '✓ 新字认识了' : '新字认识了'}
                </button>
                <button
                  type="button"
                  className={`literacy-mark${litMarks.reviewDone ? ' on' : ''}`}
                  aria-pressed={!!litMarks.reviewDone}
                  onClick={() => setLitStore(toggleLiteracyReview(plan.dateKey))}
                >
                  {litMarks.reviewDone ? '✓ 复习做过了' : '复习做过了'}
                </button>
              </div>
              <div className="guide-tag">
                照读：「跟我念——{literacy.phrase}」，新字一字认 2 分钟；复习每组 30 秒快速指认就好。
                点开「猜猜它是哪个字」看字形怎么变。英语复习只指认 6 个旧词，敢开口比发音准更重要。
              </div>
            </div>
          )}
          <div className="card-foot">
            <div className="card-tip">{openId === LITERACY_ID ? '认一认、指一指就好' : '点标题看今天的字和英语'}</div>
            <button
              type="button"
              className={`check${isDone(progress, plan.dateKey, LITERACY_ID) ? ' on' : ''}`}
              aria-pressed={isDone(progress, plan.dateKey, LITERACY_ID)}
              aria-label="识字打卡"
              onClick={() => onToggle(LITERACY_ID)}
            >
              ✓
            </button>
          </div>
        </article>

        <article className={`glass card${openId === plan.choice.id ? ' open' : ''}${isDone(progress, plan.dateKey, plan.choice.id) ? ' done' : ''}`}>
          <div
            className="card-head"
            onClick={() => setOpenId(openId === plan.choice.id ? null : plan.choice.id)}
            role="button"
            tabIndex={0}
            aria-expanded={openId === plan.choice.id}
            onKeyDown={(e) => {
              if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault()
                setOpenId(openId === plan.choice.id ? null : plan.choice.id)
              }
            }}
          >
            <div className="orb-lg" style={{ ['--orb-color' as string]: 'var(--pink-soft)' }}>
              <span>🫧</span>
            </div>
            <div className="card-body">
              <h3 className="card-title">自选角 · {plan.choice.label}</h3>
              <div className="card-meta">
                <span className="chip time-chip">她来决定</span>
                <span className="chip">约 {plan.choice.minutes} 分钟</span>
              </div>
              {openId !== plan.choice.id && <p className="card-guide">今天可以试：{plan.choice.hint}</p>}
            </div>
          </div>
          {openId === plan.choice.id && (
            <ul className="card-steps open-list">
              <li className="coach-setup">
                <strong>准备</strong>
                自选角 · 约 {plan.choice.minutes} 分钟 · 让她决定方向。没有“男孩游戏 / 女孩游戏”。
              </li>
              <li>
                <strong>跟练 1</strong>
                问：「你今天最想玩哪一种？{plan.choice.hint}」
              </li>
              <li>
                <strong>跟练 2</strong>
                她先选，家长只配合不改主意；过程中问「你发现了什么？」
              </li>
              <li>
                <strong>不想做时</strong>
                缩短到 5 分钟，或改成她点名你配合的游戏。
              </li>
            </ul>
          )}
          <div className="card-foot">
            <div className="card-tip">选择本身就是成长：练习表达意愿、承担结果。</div>
            <button
              type="button"
              className={`check${isDone(progress, plan.dateKey, plan.choice.id) ? ' on' : ''}`}
              aria-pressed={isDone(progress, plan.dateKey, plan.choice.id)}
              aria-label="自选角打卡"
              onClick={() => onToggle(plan.choice.id)}
            >
              ✓
            </button>
          </div>
        </article>
      </div>

      {habitReminders.map((r) => (
        <Link key={r.page} href={r.page} className="guide-tag habit-reminder">
          {r.emoji} {r.label}
        </Link>
      ))}

      <div className="foot-links">
        <Link href="/mission/">🚨 防诱拐演练任务页 · 随时可回看</Link>
        <Link href="/nose/">👃 小鼻子课堂 · 护鼻五图</Link>
        <Link href="/knee/">🦵 护膝小课堂 · 随地跪拜小骑士</Link>
      </div>
    </main>
  )
}

function ActivityCard({
  slot,
  featuredFocus,
  braveHint,
  missionCue,
  done,
  open,
  onOpen,
  onToggle,
  onSwap,
}: {
  slot: PlanSlot
  featuredFocus: FocusTag
  braveHint?: string
  missionCue?: string | null
  done: boolean
  open: boolean
  onOpen: () => void
  onToggle: () => void
  onSwap: () => void
}) {
  const meta = DOMAIN_META[slot.domain]
  const isFeatured = slot.focus.includes(featuredFocus)
  const coach = slot.coach

  return (
    <article className={`glass card${open ? ' open' : ''}${done ? ' done' : ''}`}>
      <div
        className="card-head"
        onClick={onOpen}
        role="button"
        tabIndex={0}
        aria-expanded={open}
        onKeyDown={(e) => {
          if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault()
            onOpen()
          }
        }}
      >
        <div className="orb-lg" style={{ ['--orb-color' as string]: meta.color }}>
          <span>{meta.emoji}</span>
        </div>
        <div className="card-body">
          <h3 className="card-title">{slot.title}</h3>
          <div className="card-meta">
            <span className="chip time-chip">{slot.timeLabel}</span>
            <span className="chip" style={{ color: meta.color }}>
              {meta.name} · {slot.minutes} 分钟
            </span>
            {isFeatured && <span className="chip focus">今日主打</span>}
          </div>
          {!open && (braveHint || coach) && (
            <p className="card-guide">{braveHint || `准备：${coach?.setup}`}</p>
          )}
        </div>
      </div>

      {open && coach && (
        <ul className="card-steps open-list">
          <li className="coach-setup">
            <strong>准备</strong>
            {coach.setup}
          </li>
          {coach.script.map((line, i) => (
            <li key={`sc-${i}`}>
              <strong>跟练 {i + 1}</strong>
              {line}
            </li>
          ))}
          <li>
            <strong>观察点</strong>
            {coach.watch}
          </li>
          <li>
            <strong>不想做时</strong>
            {coach.ifStuck}
          </li>
          {coach.bonus && (
            <li>
              <strong>加分挑战</strong>
              {coach.bonus}
            </li>
          )}
        </ul>
      )}

      <div className="card-foot">
        <div className="card-tip">
          {missionCue ? (
            <Link href="/mission/">{missionCue}</Link>
          ) : open ? (
            '照着「跟练」说和做即可'
          ) : (
            '点标题展开完整跟练话术'
          )}
        </div>
        <div className="card-actions">
          <button type="button" className="swap-btn" onClick={onSwap} aria-label={`换掉「${slot.title}」`}>
            🔁 换一个
          </button>
          <button
            type="button"
            className={`check${done ? ' on' : ''}`}
            aria-pressed={done}
            aria-label={done ? '取消打卡' : '完成打卡'}
            onClick={onToggle}
          >
            ✓
          </button>
        </div>
      </div>
    </article>
  )
}
