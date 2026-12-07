'use client'

import { useState } from 'react'
import { glyphFor } from '@/lib/glyphs'

/** 单个字形阶段的 SVG（viewBox 0 0 100 100，线条示意） */
function GlyphSvg({ d, label, size = 76 }: { d: string; label: string; size?: number }) {
  return (
    <svg viewBox="0 0 100 100" width={size} height={size} role="img" aria-label={label}>
      <path
        d={d}
        fill="none"
        stroke="currentColor"
        strokeWidth={5}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  )
}

type Stage = { key: string; label: string; d?: string; text?: string }

/** 字源演变条：先猜一猜（只亮甲骨文），点击揭晓完整演变 甲骨文→小篆→楷书。
 *  无字形数据的字渲染为 null，由父级的小注兜底。
 */
export default function GlyphEvolution({ char }: { char: string }) {
  const glyph = glyphFor(char)
  const [revealed, setRevealed] = useState(false)

  if (!glyph) return null

  const stages: Stage[] = []
  if (glyph.oracle) stages.push({ key: 'oracle', label: '甲骨文', d: glyph.oracle })
  if (glyph.seal) stages.push({ key: 'seal', label: '小篆', d: glyph.seal })
  stages.push({ key: 'kai', label: '楷书', text: char })

  if (!revealed) {
    return (
      <button
        type="button"
        onClick={() => setRevealed(true)}
        style={{
          marginTop: 6,
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          gap: 4,
          width: '100%',
          padding: '8px 6px',
          border: '1px dashed rgba(255,45,149,0.45)',
          borderRadius: 12,
          background: 'rgba(255,255,255,0.35)',
          cursor: 'pointer',
          minHeight: 44,
        }}
        aria-label={`猜一猜：这是哪个字？`}
      >
        <span style={{ color: 'var(--pink-deep)', fontSize: 11, fontWeight: 700 }}>🔍 猜猜它是哪个字？</span>
        {glyph.oracle && (
          <span style={{ color: 'var(--pink-deep)' }}>
            <GlyphSvg d={glyph.oracle} label={`「${char}」的甲骨文字形（示意）`} size={64} />
          </span>
        )}
        <span style={{ fontSize: 10, color: 'var(--muted)' }}>点一下揭晓 ↓</span>
      </button>
    )
  }

  return (
    <div
      style={{
        marginTop: 6,
        display: 'flex',
        flexDirection: 'column',
        gap: 6,
        width: '100%',
        padding: '8px 6px',
        border: '1px solid rgba(255,45,149,0.3)',
        borderRadius: 12,
        background: 'rgba(255,255,255,0.35)',
      }}
    >
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 4, flexWrap: 'wrap' }}>
        {stages.map((s, i) => (
          <span key={s.key} style={{ display: 'flex', alignItems: 'center', gap: 4 }}>
            {i > 0 && <span style={{ color: 'var(--muted)', fontSize: 12 }}>→</span>}
            <span style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 1, color: 'var(--pink-deep)' }}>
              {s.d ? <GlyphSvg d={s.d} label={`「${char}」的${s.label}字形（示意）`} /> : null}
              {s.text ? <span style={{ fontSize: 40, fontWeight: 700, lineHeight: 1.15 }}>{s.text}</span> : null}
              <span style={{ fontSize: 9, color: 'var(--muted)' }}>{s.label}</span>
            </span>
          </span>
        ))}
      </div>
      <p style={{ fontSize: 11, color: 'var(--muted)', margin: 0, textAlign: 'center' }}>{glyph.story}</p>
      <p style={{ fontSize: 9, color: 'var(--muted)', margin: 0, textAlign: 'center' }}>
        字形为启蒙示意，非学术拓片
      </p>
      <button
        type="button"
        onClick={() => setRevealed(false)}
        style={{
          alignSelf: 'center',
          padding: '4px 12px',
          minHeight: 28,
          border: '1px solid rgba(255,45,149,0.35)',
          borderRadius: 999,
          background: 'rgba(255,255,255,0.5)',
          color: 'var(--pink-deep)',
          fontSize: 11,
          fontWeight: 700,
          cursor: 'pointer',
        }}
      >
        再猜一次
      </button>
    </div>
  )
}
