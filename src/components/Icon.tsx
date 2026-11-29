import type { CSSProperties } from 'react'

type IconProps = {
  src: string
  width: number
  height?: number
  /** When set, the SVG is used as a mask and painted with this color (e.g. `currentColor`). */
  tint?: string
  className?: string
}

export function Icon({ src, width, height = width, tint, className = '' }: IconProps) {
  if (tint) {
    const style: CSSProperties = {
      width,
      height,
      backgroundColor: tint,
      WebkitMaskImage: `url("${src}")`,
      maskImage: `url("${src}")`,
      WebkitMaskRepeat: 'no-repeat',
      maskRepeat: 'no-repeat',
      WebkitMaskSize: '100% 100%',
      maskSize: '100% 100%',
    }
    return <span aria-hidden className={`block shrink-0 ${className}`} style={style} />
  }
  return (
    <span aria-hidden className={`relative block shrink-0 ${className}`} style={{ width, height }}>
      <img alt="" src={src} className="absolute inset-0 block size-full max-w-none" />
    </span>
  )
}
