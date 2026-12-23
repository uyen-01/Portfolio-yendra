import { isValidElement, type ReactElement, type ReactNode } from 'react'

import { cx } from '../lib/cx'
import { DepthText } from './DepthText'

function extractHeadingContent(node: ReactNode): { text: string; id?: string } | null {
  if (typeof node === 'string') return { text: node }
  if (isValidElement(node)) {
    const props = (node as ReactElement<{ id?: string; children?: ReactNode }>).props
    if (typeof props.children === 'string') return { text: props.children, id: props.id }
  }
  return null
}

/* A handwritten kicker above a chunky 3D extruded yellow title, with optional body and action. */
export function SectionHeading({
  kicker,
  title,
  body,
  action,
  className,
  as: H = 'h2',
  size = 'md',
}: {
  kicker?: string
  title: ReactNode
  body?: ReactNode
  action?: ReactNode
  className?: string
  as?: 'h1' | 'h2'
  size?: 'md' | 'lg'
}) {
  const extracted = extractHeadingContent(title)
  const fontSize =
    size === 'lg'
      ? 'clamp(2.5rem, 5vw, 4.2rem)'
      : 'clamp(2.1rem, 3.8vw, 3.2rem)'

  return (
    <div className={cx('flex flex-col gap-5 md:flex-row md:items-end md:justify-between', className)}>
      <div className="max-w-[760px]">
        {kicker && <p className="mb-2 -rotate-1 font-hand text-[22px] text-cyan">{kicker}</p>}
        <H
          className={cx(
            'font-display leading-[1.02] font-extrabold tracking-[-0.01em] text-balance text-yellow',
            size === 'lg' ? 'text-[44px] sm:text-[60px] lg:text-[72px]' : 'text-[36px] sm:text-[46px] lg:text-[54px]',
          )}
        >
          {extracted ? (
            <span id={extracted.id} className="inline-block max-w-full">
              <DepthText
                text={extracted.text}
                layers={16}
                depth={1.05}
                faceColor="var(--color-yellow)"
                depthColor="#7c3aed"
                gradientDepth={false}
                hoverPush={0.5}
                float={false}
                tilt={6}
                pointerTracking
                smoothing={0.14}
                perspective={900}
                autoOrbit
                orbitSpeed={0.35}
                fontSize={fontSize}
                fontWeight={800}
                lineHeight={1.04}
                letterSpacing="-0.012em"
                wrap
                shadow
                outline={false}
                intro
                className="max-w-full"
              />
            </span>
          ) : (
            title
          )}
        </H>
        {body && <p className="mt-4 max-w-[620px] text-[18px] leading-relaxed text-pretty text-muted">{body}</p>}
      </div>
      {action && <div className="shrink-0">{action}</div>}
    </div>
  )
}
