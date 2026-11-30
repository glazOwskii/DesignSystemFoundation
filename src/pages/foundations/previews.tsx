import { useState } from 'react'
import { Bell, Box, Layers, Search, Settings, Sparkles } from 'lucide-react'
import type { Foundation, FoundationKind, Token } from '../../data/foundations'
import { contrast } from '../../lib/color'

const px = (v: string) => parseFloat(v)

export function parseType(token: Token) {
  const [size, line] = token.value.split('/').map(Number)
  const weightSpec = token.specs?.find((s) => s.label === 'Weight')?.value ?? ''
  const weight = Number(weightSpec.match(/\d{3}/)?.[0] ?? 400)
  return { size, line, weight }
}

export function fontFamilyFor(weight: number) {
  if (weight >= 700) return 'var(--font-inter-bold)'
  if (weight >= 600) return 'var(--font-inter-semi)'
  return 'var(--font-inter)'
}

export function readableOn(bg: string) {
  return contrast(bg, '#EFF2F4') >= contrast(bg, '#061B24') ? '#EFF2F4' : '#061B24'
}

/* ------------------------------------------------------------------ */
/* Overview thumbnails                                                  */
/* ------------------------------------------------------------------ */

export function FoundationThumb({ foundation }: { foundation: Foundation }) {
  switch (foundation.kind) {
    case 'color': {
      const swatches = foundation.groups.flatMap((g) => g.tokens).slice(0, 14)
      return (
        <div className="flex h-full items-center">
          {swatches.map((t, i) => (
            <span
              key={t.slug}
              className="size-[19.156px] rounded-full ring-[1.5px] ring-[#3d4c57]"
              style={{ background: t.value, marginLeft: i === 0 ? 0 : -5.224, zIndex: swatches.length - i }}
            />
          ))}
        </div>
      )
    }
    case 'typography':
      return (
        <div className="flex h-full items-end gap-[10.449px]">
          <span className="font-inter-semi text-[30px] leading-[30px] font-semibold tracking-[-0.6px] text-ink">Aa</span>
          <span className="flex flex-col pb-[2.612px]">
            <span className="ds-label text-ink">Inter</span>
            <span className="ds-caption text-ink-3">3 weights · 9 sizes</span>
          </span>
        </div>
      )
    case 'spacing':
      return (
        <div className="flex h-full items-end gap-[4.354px]">
          {[4, 8, 12, 16, 24, 32].map((v) => (
            <span key={v} className="rounded-[1.741px] bg-[#6bc9d6]" style={{ width: 8.707, height: v * 0.8 }} />
          ))}
        </div>
      )
    case 'layout':
      return (
        <div className="grid h-[29.605px] w-full grid-cols-12 gap-[2.612px] self-center">
          {Array.from({ length: 12 }).map((_, i) => (
            <span key={i} className="rounded-[1.741px] bg-[#6bc9d6]/30" />
          ))}
        </div>
      )
    case 'shape':
      return (
        <div className="flex h-full items-center gap-[6.966px]">
          {[2, 5, 8, 12].map((r) => (
            <span
              key={r}
              className="size-[24.381px] border-[1.5px] border-[#6bc9d6]"
              style={{ borderRadius: r }}
            />
          ))}
          <span className="h-[24.381px] w-[40px] rounded-full border-[1.5px] border-[#6bc9d6]" />
        </div>
      )
    case 'elevation':
      return (
        <div className="relative h-[34px] w-[90px]">
          {[0, 1, 2].map((i) => (
            <span
              key={i}
              className="absolute h-[22px] w-[52px] rounded-[3.483px] border-[0.871px] border-white/10"
              style={{
                left: i * 16,
                top: 12 - i * 6,
                background: ['#34434e', '#465560', '#55656f'][i],
                boxShadow: ['none', '0 1px 2px rgba(0,0,0,.24)', '0 8px 18px rgba(0,0,0,.4)'][i],
              }}
            />
          ))}
        </div>
      )
    case 'icon':
      return (
        <div className="flex h-full items-center gap-[10.449px] text-[#9edfe5]">
          {[Search, Bell, Box, Layers, Settings].map((I, i) => (
            <I key={i} size={15.673} strokeWidth={1.7} />
          ))}
        </div>
      )
    case 'motion':
      return (
        <svg width="96" height="36" viewBox="0 0 96 36" fill="none" aria-hidden className="self-center">
          <path d="M2 34 C 22 34, 20 2, 94 2" stroke="#6bc9d6" strokeWidth="1.5" strokeLinecap="round" />
          <circle cx="94" cy="2" r="2.5" fill="#00b9cc" />
          <circle cx="2" cy="34" r="2.5" fill="#6bc9d6" opacity=".5" />
        </svg>
      )
  }
}

/* ------------------------------------------------------------------ */
/* Token visuals                                                        */
/* ------------------------------------------------------------------ */

type VisualSize = 'card' | 'row' | 'hero'

export function TokenVisual({
  kind,
  groupId,
  token,
  size,
}: {
  kind: FoundationKind
  groupId: string
  token: Token
  size: VisualSize
}) {
  const hero = size === 'hero'

  if (kind === 'color') {
    const fg = readableOn(token.value)
    return (
      <div
        className={`flex w-full items-end justify-between ${hero ? 'h-[160px] rounded-[5.224px] p-[17.415px]' : 'h-[52.245px] p-[8.707px]'}`}
        style={{ background: token.value }}
      >
        {hero ? (
          <>
            <span className="font-inter-semi text-[40px] leading-[40px] font-semibold" style={{ color: fg }}>
              Aa
            </span>
            <span className="font-mono text-[10.449px]" style={{ color: fg }}>
              {token.value}
            </span>
          </>
        ) : null}
      </div>
    )
  }

  if (kind === 'typography') {
    if (groupId === 'families') {
      const weight = Number(token.value)
      return (
        <span
          className={`text-ink ${hero ? 'text-[88px] leading-[96px]' : 'text-[34.83px] leading-[40px]'}`}
          style={{ fontFamily: fontFamilyFor(weight), fontWeight: weight }}
        >
          Aa
        </span>
      )
    }
    const { size: fs, line, weight } = parseType(token)
    const isOverline = token.slug === 'overline'
    return (
      <span
        className={`block text-ink ${hero ? '' : 'truncate'}`}
        style={{
          fontFamily: fontFamilyFor(weight),
          fontWeight: weight,
          fontSize: hero ? fs : Math.min(fs, 32),
          lineHeight: `${hero ? line : Math.min(line, 40)}px`,
          textTransform: isOverline ? 'uppercase' : undefined,
          letterSpacing: isOverline ? '0.08em' : fs >= 24 ? '-0.01em' : undefined,
          color: isOverline ? '#61d3dd' : undefined,
        }}
      >
        {hero ? 'Shared foundations make two products feel like one.' : token.name === 'Overline' ? 'Section overline' : 'Build with confidence'}
      </span>
    )
  }

  if (kind === 'spacing') {
    const v = px(token.value)
    if (hero) {
      return (
        <div className="flex flex-col items-center gap-[10.449px]">
          <div className="flex items-center" style={{ gap: v }}>
            <span className="size-[52px] rounded-[4.354px] bg-[#465560]" />
            <span className="size-[52px] rounded-[4.354px] bg-[#465560]" />
          </div>
          <div className="flex flex-col items-center" style={{ width: v }}>
            <span className="h-[6px] w-full border-x-[1px] border-b-[1px] border-[#6bc9d6]" />
            <span className="ds-caption pt-[6px] text-[#9edfe5]">{token.value}</span>
          </div>
        </div>
      )
    }
    return <span className="block h-[8.707px] rounded-[1.741px] bg-[#6bc9d6]" style={{ width: v }} />
  }

  if (kind === 'layout') {
    if (groupId === 'breakpoints') {
      const pct = Math.min(100, (px(token.value) / 1280) * 100)
      return (
        <div className={`w-full rounded-[2.612px] bg-black/25 ${hero ? 'h-[24px]' : 'h-[8.707px]'}`}>
          <div className="h-full rounded-[2.612px] bg-[#6bc9d6]/70" style={{ width: `${pct}%` }} />
        </div>
      )
    }
    if (token.slug === 'grid-columns' || token.slug === 'grid-gutter') {
      const gutter = token.slug === 'grid-gutter'
      return (
        <div
          className={`grid w-full grid-cols-12 ${hero ? 'h-[120px]' : 'h-[17.415px]'}`}
          style={{ gap: gutter ? (hero ? 24 : 6) : hero ? 8 : 2.612 }}
        >
          {Array.from({ length: 12 }).map((_, i) => (
            <span key={i} className={`rounded-[1.741px] ${gutter ? 'bg-[#6bc9d6]/25' : 'bg-[#6bc9d6]/50'}`} />
          ))}
        </div>
      )
    }
    const pct = Math.min(100, (px(token.value) / 1280) * 100)
    return (
      <div className={`w-full rounded-[2.612px] bg-black/25 ${hero ? 'h-[24px]' : 'h-[8.707px]'}`}>
        <div className="h-full rounded-[2.612px] bg-[#6bc9d6]/70" style={{ width: `${pct}%` }} />
      </div>
    )
  }

  if (kind === 'shape') {
    if (groupId === 'borders') {
      return (
        <span
          className={`block rounded-[4.354px] ${hero ? 'h-[80px] w-[160px]' : 'h-[26.122px] w-[52px]'}`}
          style={{
            border: `${token.value} solid ${token.slug === 'border-focus' ? '#39D7E7' : token.slug === 'border-outline' ? 'rgba(181,195,205,0.6)' : '#586772'}`,
          }}
        />
      )
    }
    const full = token.slug === 'radius-full'
    return (
      <span
        className={`block border-[1.5px] border-[#6bc9d6] bg-[#6bc9d6]/10 ${
          hero ? (full ? 'h-[96px] w-[180px]' : 'size-[120px]') : full ? 'h-[34.83px] w-[60px]' : 'size-[34.83px]'
        }`}
        style={{ borderRadius: full ? 999 : hero ? px(token.value) * 1.5 : px(token.value) }}
      />
    )
  }

  if (kind === 'elevation') {
    if (groupId === 'overlay') {
      return (
        <div className={`relative overflow-hidden rounded-[4.354px] bg-[#1f2a34] ${hero ? 'h-[130px] w-[220px]' : 'h-[40px] w-[70px]'}`}>
          <div className={`absolute inset-x-[10%] top-[18%] rounded-[2px] bg-[#465560] ${hero ? 'h-[14px]' : 'h-[4px]'}`} />
          <div className={`absolute inset-x-[10%] top-[38%] rounded-[2px] bg-[#465560] ${hero ? 'h-[14px]' : 'h-[4px]'}`} />
          <div className="absolute inset-0 bg-[rgba(11,27,37,0.6)] backdrop-blur-[3px]" />
          <div className={`absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 rounded-[3px] border border-white/10 bg-[#2a3944] ${hero ? 'h-[70px] w-[110px]' : 'h-[20px] w-[34px]'}`} />
        </div>
      )
    }
    if (groupId === 'layers') {
      const level = ['layer-dropdown', 'layer-sticky', 'layer-modal', 'layer-toast'].indexOf(token.slug)
      return (
        <div className={`relative ${hero ? 'h-[110px] w-[180px]' : 'h-[26px] w-[60px]'}`}>
          {[0, 1, 2, 3].map((i) => (
            <span
              key={i}
              className="absolute rounded-[2.612px] border-[0.871px]"
              style={{
                left: `${i * 14}%`,
                top: `${(3 - i) * 14}%`,
                width: '58%',
                height: '58%',
                background: i === level ? '#00b9cc' : '#465560',
                borderColor: i === level ? '#39d7e7' : 'rgba(255,255,255,0.08)',
                opacity: i <= level ? 1 : 0.35,
              }}
            />
          ))}
        </div>
      )
    }
    return (
      <span
        className={`block rounded-[5.224px] border-[0.871px] border-white/8 bg-[#4a5a65] ${hero ? 'h-[100px] w-[170px]' : 'h-[34.83px] w-[60px]'}`}
        style={{ boxShadow: token.value === 'none' ? undefined : token.value }}
      />
    )
  }

  if (kind === 'icon') {
    const s = token.slug === 'icon-stroke' ? 24 : px(token.value)
    return (
      <span className="flex items-center gap-[8.707px] text-[#9edfe5]">
        {(hero ? [Search, Bell, Box, Layers, Settings, Sparkles] : [Box]).map((I, i) => (
          <I key={i} size={hero ? s * 2 : s} strokeWidth={1.7} absoluteStrokeWidth={false} />
        ))}
      </span>
    )
  }

  return <MotionDemo token={token} groupId={groupId} hero={hero} />
}

function MotionDemo({ token, groupId, hero }: { token: Token; groupId: string; hero: boolean }) {
  const [on, setOn] = useState(false)
  const isEasing = groupId === 'easing'
  const duration = isEasing ? 600 : px(token.value)
  const easing = isEasing ? token.value : 'cubic-bezier(0.2, 0, 0, 1)'
  return (
    <button
      type="button"
      onClick={(e) => {
        e.preventDefault()
        e.stopPropagation()
        setOn((v) => !v)
      }}
      aria-label={`Play ${token.name} motion demo`}
      className={`group/demo relative w-full rounded-[4.354px] bg-black/25 text-left ${hero ? 'h-[64px]' : 'h-[26.122px]'}`}
    >
      <span
        className={`absolute top-1/2 -translate-y-1/2 rounded-full bg-action motion-reduce:transition-none ${hero ? 'size-[24px]' : 'size-[12px]'}`}
        style={{
          left: on ? `calc(100% - ${hero ? 32 : 18}px)` : hero ? 8 : 6,
          transitionProperty: 'left',
          transitionDuration: `${duration}ms`,
          transitionTimingFunction: easing,
        }}
      />
      <span className="ds-caption absolute right-[6px] bottom-[-18px] text-ink-3 opacity-0 transition-opacity group-hover/demo:opacity-100">
        Click to play{isEasing ? ' · 600 ms demo' : ''}
      </span>
    </button>
  )
}
