import { ArrowLeft } from 'lucide-react'

import { Button } from '../components/Button'
import { Card } from '../components/Card'
import { Container } from '../components/Container'
import { DepthText } from '../components/DepthText'
import { SectionHeading } from '../components/SectionHeading'
import { EXPERIENCE } from '../content'
import { IMAGES } from '../lib/images'
import { useDocumentTitle } from '../lib/useDocumentTitle'

export function Experience() {
  useDocumentTitle(EXPERIENCE.title)

  return (
    <section aria-labelledby="experience-title" className="pt-14 pb-24 lg:pt-20">
      <Container>
        <SectionHeading
          as="h1"
          size="lg"
          kicker="Perjalanan saya"
          title={<span id="experience-title">{EXPERIENCE.title}</span>}
          body={EXPERIENCE.intro}
        />

        <div className="mt-16 space-y-20">
          <ExperienceSection id="projects" title={EXPERIENCE.projectsTitle} items={EXPERIENCE.projects} />
          <ExperienceSection id="internship" title={EXPERIENCE.internshipTitle} items={EXPERIENCE.internship} />
        </div>

        <div className="mt-14">
          <Button to="/course" variant="outline" icon={<ArrowLeft className="size-5" aria-hidden />}>
            {EXPERIENCE.backToSkills}
          </Button>
        </div>
      </Container>
    </section>
  )
}

function ExperienceSection({ id, title, items }: { id: string; title: string; items: typeof EXPERIENCE.projects }) {
  return (
    <section aria-labelledby={`${id}-title`}>
      <h2 id={`${id}-title`} className="font-display leading-tight font-extrabold text-yellow">
        <DepthText
          text={title}
          layers={14}
          depth={1}
          faceColor="var(--color-yellow)"
          depthColor="#7c3aed"
          hoverPush={0.5}
          tilt={5.5}
          pointerTracking
          autoOrbit
          orbitSpeed={0.35}
          fontSize="clamp(1.95rem, 3.2vw, 2.5rem)"
          fontWeight={800}
          lineHeight={1.05}
          letterSpacing="-0.012em"
          wrap
          shadow
          intro
          className="max-w-full"
        />
      </h2>
      <ul className="mt-8 grid gap-8">
        {items.map((item) => (
          <li key={item.title}>
            <Card className="grid gap-6 md:grid-cols-[minmax(0,0.9fr)_1.1fr] md:items-center">
              {item.image === 'coverCourse' ? (
                <div className="mx-auto aspect-square w-full max-w-[360px] overflow-hidden rounded-[var(--radius-control)] border border-line bg-[#f9f6f0]">
                  <img src={IMAGES[item.image]} alt={item.alt} width={1024} height={1024} loading="lazy" className="size-full object-cover" />
                </div>
              ) : (
                <div className="mx-auto flex aspect-[3/4] w-full max-w-[320px] items-center justify-center overflow-hidden rounded-[var(--radius-control)] bg-night-deep">
                  <img src={IMAGES[item.image]} alt={item.alt} loading="lazy" className="size-full object-cover object-top" />
                </div>
              )}
              <div>
                <h3 className="font-display text-[25px] leading-snug font-extrabold text-cyan sm:text-[30px]">{item.title}</h3>
                <p className="mt-4 text-[17px] leading-relaxed text-muted">{item.description}</p>
              </div>
            </Card>
          </li>
        ))}
      </ul>
    </section>
  )
}
