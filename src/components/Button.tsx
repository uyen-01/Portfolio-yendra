import { Loader2 } from 'lucide-react'
import type { ComponentProps, ReactNode } from 'react'
import type { Link } from 'react-router'

import { cx } from '../lib/cx'
import { SpecularButton, type SpecularButtonProps } from './SpecularButton'

export type ButtonVariant = 'primary' | 'cyan' | 'outline' | 'ghost' | 'danger'
export type ButtonSize = 'sm' | 'md' | 'lg'
export type Force = 'hover' | 'focus' | 'pressed'

/*
  All site buttons now render via the glass SpecularButton shader from React Bits,
  tinted per semantic variant to stay cohesive with the Wild Margins palette.
*/
const VARIANT_SPECULAR: Record<
  ButtonVariant,
  Pick<SpecularButtonProps, 'tint' | 'tintOpacity' | 'textColor' | 'lineColor' | 'baseColor' | 'blur' | 'idleIntensity'>
> = {
  primary: {
    tint: '#f7ef6e',
    tintOpacity: 0.14,
    textColor: '#f7ef6e',
    lineColor: '#f7ef6e',
    baseColor: '#7c7834',
    blur: 10,
    idleIntensity: 0.45,
  },
  cyan: {
    tint: '#22ecea',
    tintOpacity: 0.14,
    textColor: '#22ecea',
    lineColor: '#22ecea',
    baseColor: '#1a6b73',
    blur: 10,
    idleIntensity: 0.45,
  },
  outline: {
    tint: '#ffffff',
    tintOpacity: 0.04,
    textColor: '#f5f5f5',
    lineColor: '#22ecea',
    baseColor: '#3e6775',
    blur: 10,
    idleIntensity: 0.35,
  },
  ghost: {
    tint: '#ffffff',
    tintOpacity: 0.02,
    textColor: '#f7ef6e',
    lineColor: '#f7ef6e',
    baseColor: '#2b5563',
    blur: 6,
    idleIntensity: 0.25,
  },
  danger: {
    tint: '#ff4d6a',
    tintOpacity: 0.18,
    textColor: '#ff9fb0',
    lineColor: '#ff7a8f',
    baseColor: '#6e2c3a',
    blur: 10,
    idleIntensity: 0.4,
  },
}

const RADIUS_MAP: Record<ButtonSize, number> = {
  sm: 14,
  md: 16,
  lg: 18,
}

export const buttonClass = (variant: ButtonVariant = 'primary', size: ButtonSize = 'md', className?: string) =>
  cx(
    'relative inline-flex shrink-0 select-none items-center justify-center rounded-[16px] font-display font-extrabold whitespace-nowrap',
    variant === 'primary' && 'text-yellow',
    variant === 'cyan' && 'text-cyan',
    variant === 'outline' && 'text-paper',
    variant === 'ghost' && 'text-yellow',
    variant === 'danger' && 'text-danger',
    size === 'sm' && 'px-4 py-2.5 text-[15px]',
    size === 'md' && 'px-6 py-3.5 text-[16px]',
    size === 'lg' && 'px-[34px] py-[17px] text-[18px]',
    className,
  )

type Common = { variant?: ButtonVariant; size?: ButtonSize; loading?: boolean; icon?: ReactNode; iconRight?: ReactNode; force?: Force }
type AsButton = Common & ComponentProps<'button'> & { to?: undefined; href?: undefined }
type AsLink = Common & Omit<ComponentProps<typeof Link>, 'to'> & { to: string }
type AsAnchor = Common & ComponentProps<'a'> & { href: string; to?: undefined }

export function Button(props: AsButton | AsLink | AsAnchor) {
  const { variant = 'primary', size = 'md', loading, icon, iconRight, force, className, children, ...rest } = props
  const preset = VARIANT_SPECULAR[variant]
  const radius = RADIUS_MAP[size]
  const inner = (
    <>
      {loading ? <Loader2 className="size-[1.1em] animate-spin" aria-hidden /> : icon}
      <span>{children}</span>
      {!loading && iconRight}
    </>
  )

  const specularCommon: Partial<SpecularButtonProps> = {
    size,
    radius,
    ...preset,
    intensity: 1,
    shineSize: 10,
    shineFade: 34,
    thickness: 1.2,
    glow: 1,
    followMouse: true,
    proximity: 250,
    'data-force': force,
    className,
  }

  if ('to' in rest && rest.to !== undefined) {
    const { to, onClick, tabIndex, style, 'aria-label': ariaLabel } = rest as AsLink
    return (
      <SpecularButton
        {...specularCommon}
        to={to}
        onClick={onClick as SpecularButtonProps['onClick']}
        tabIndex={tabIndex}
        style={style}
        aria-label={ariaLabel}
      >
        {inner}
      </SpecularButton>
    )
  }

  if ('href' in rest && rest.href !== undefined) {
    const { href, target, rel, onClick, tabIndex, style, 'aria-label': ariaLabel } = rest as AsAnchor
    return (
      <SpecularButton
        {...specularCommon}
        href={href}
        target={target}
        rel={rel}
        onClick={onClick as SpecularButtonProps['onClick']}
        tabIndex={tabIndex}
        style={style}
        aria-label={ariaLabel}
      >
        {inner}
      </SpecularButton>
    )
  }

  const b = rest as ComponentProps<'button'>
  return (
    <SpecularButton
      {...specularCommon}
      type={b.type ?? 'button'}
      disabled={b.disabled || loading}
      aria-busy={loading || undefined}
      onClick={b.onClick as SpecularButtonProps['onClick']}
      tabIndex={b.tabIndex}
      style={b.style}
      aria-label={b['aria-label']}
      aria-pressed={typeof b['aria-pressed'] === 'boolean' ? b['aria-pressed'] : undefined}
    >
      {inner}
    </SpecularButton>
  )
}
