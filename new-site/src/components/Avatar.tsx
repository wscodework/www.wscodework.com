import type { CSSProperties } from 'react'
import { findLook, isPhotoAvatar, type Look } from './avatar-data'

function hairBack(look: Look) {
  switch (look.style) {
    case 'long': return <path d="M17.5 36C15 17 24 12.5 32 12.5S49 17 46.5 36l1 14h-31z" fill={look.hair} />
    case 'bob': return <path d="M17.5 38C15.5 18 24 12.5 32 12.5S48.5 18 46.5 38c-2 2-4 2-5 1H22.5c-1 1-3 1-5-1z" fill={look.hair} />
    case 'bun': return <circle cx="32" cy="12" r="5.2" fill={look.hair} />
    case 'curly': return <g fill={look.hair}>{[[20, 28], [22, 21], [28, 16.5], [36, 16.5], [42, 21], [44, 28]].map(([x, y]) => <circle key={x + '-' + y} cx={x} cy={y} r="5.6" />)}</g>
    default: return null
  }
}

function hairFront(look: Look) {
  switch (look.style) {
    case 'cap': return <g><path d="M19 29.5C19 20 25 16 32 16s13 4 13 13.5z" fill={look.shirt} /><path d="M19 29.5h26c2 0 4 .8 5 2H18c-.5-1.200-.2-2 1-2z" fill={look.shirt} opacity=".85" /><path d="M19 28.5h26v2H19z" fill="#fff" opacity=".25" /></g>
    case 'spiky': return <path d="M19.5 30c-1-8 2-12 5-13l2 3 3-5 3 5 3-5 2 5 3-3c3 1 5 5 4 13-2-4-6-6-12.500-6S21.500 26 19.500 30z" fill={look.hair} />
    case 'long':
    case 'bob': return <path d="M19.500 31C19.500 21 25 17.500 32 17.500S44.500 21 44.500 31C42 26.500 37 24 32 24S22 26.500 19.500 31z" fill={look.hair} />
    default: return <path d="M19.500 30.500C19 21 25 16.500 32 16.500s13 4.500 12.500 14C42.500 26 38 23.500 32 23.500S21.500 26 19.500 30.500z" fill={look.hair} />
  }
}

export function Avatar({ id, size = 40, className, style }: { id?: string | null; size?: number; className?: string; style?: CSSProperties }) {
  if (isPhotoAvatar(id)) return <img className={className} style={{ width: size, height: size, borderRadius: '50%', objectFit: 'cover', display: 'block', ...style }} src={id} width={size} height={size} alt="Reviewer photo" />
  const look = findLook(id)
  return (
    <svg className={className} style={style} width={size} height={size} viewBox="0 0 64 64" role="img" aria-label="Illustrated avatar" focusable="false">
      <circle cx="32" cy="32" r="32" fill={look.bg} />
      <g clipPath={'url(#av-' + look.id + ')'}>
        {hairBack(look)}
        <path d="M11 66c0-13 8-19 21-19s21 6 21 19z" fill={look.shirt} />
        <path d="M26.500 46.500h11l-1.500 4.500c-1.200 1.500-7.800 1.500-9 0z" fill={look.skin} />
        <rect x="28.500" y="39" width="7" height="9" rx="3" fill={look.skin} />
        <circle cx="32" cy="31" r="12.500" fill={look.skin} />
        {look.style === 'beard' && <path d="M19.500 33c0 12.500 25 12.500 25 0-3 4.500-7 6-12.500 6S22.500 37.500 19.500 33z" fill={look.hair} />}
        {hairFront(look)}
        <ellipse cx="24.500" cy="35.500" rx="2.600" ry="1.700" fill="#ff8aa1" opacity=".45" />
        <ellipse cx="39.500" cy="35.500" rx="2.600" ry="1.700" fill="#ff8aa1" opacity=".45" />
        <circle cx="27.500" cy="31.500" r="1.600" fill="#1d2430" />
        <circle cx="36.500" cy="31.500" r="1.600" fill="#1d2430" />
        <circle cx="28" cy="31" r=".5" fill="#fff" />
        <circle cx="37" cy="31" r=".5" fill="#fff" />
        <path d={look.style === 'beard' ? 'M29.500 37.200q2.500 2 5 0' : 'M29 36q3 3.200 6 0'} fill="none" stroke={look.style === 'beard' ? '#f5d9c4' : '#1d2430'} strokeWidth="1.500" strokeLinecap="round" />
        {look.glasses && <g fill="none" stroke="#1d2430" strokeWidth="1.200"><circle cx="27.500" cy="31.500" r="3.800" /><circle cx="36.500" cy="31.500" r="3.800" /><path d="M31.300 31.500h1.400" /></g>}
      </g>
      <defs><clipPath id={'av-' + look.id}><circle cx="32" cy="32" r="32" /></clipPath></defs>
    </svg>
  )
}
