import { Button } from '../components/Button'
import { Container } from '../components/Container'
import { DepthText } from '../components/DepthText'
import { NOT_FOUND } from '../content'
import { useDocumentTitle } from '../lib/useDocumentTitle'

export function NotFound() {
  useDocumentTitle(NOT_FOUND.title)
  return (
    <Container className="flex flex-col items-center pt-16 text-center lg:pt-24">
      <p className="logo-type text-[120px] leading-none sm:text-[180px]" aria-hidden>
        404
      </p>
      <h1 className="mt-6 font-display leading-tight font-extrabold text-yellow">
        <DepthText
          text={NOT_FOUND.title}
          layers={18}
          depth={1.05}
          faceColor="var(--color-yellow)"
          depthColor="#7c3aed"
          hoverPush={0.5}
          tilt={6}
          pointerTracking
          autoOrbit
          orbitSpeed={0.35}
          fontSize="clamp(2.3rem, 4.4vw, 3.4rem)"
          fontWeight={800}
          lineHeight={1.04}
          letterSpacing="-0.012em"
          wrap
          shadow
          intro
          className="max-w-full"
        />
      </h1>
      <p className="mt-3 max-w-[480px] font-hand text-[24px] text-cyan">{NOT_FOUND.body}</p>
      <div className="mt-8 flex flex-wrap justify-center gap-4">
        <Button to="/">{NOT_FOUND.home}</Button>
        <Button to="/course" variant="outline">
          {NOT_FOUND.course}
        </Button>
      </div>
    </Container>
  )
}
