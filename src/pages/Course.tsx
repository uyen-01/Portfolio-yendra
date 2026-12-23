import { useState } from 'react'

import { AccordionItem } from '../components/Accordion'
import { Annotation } from '../components/Annotation'
import { Button } from '../components/Button'
import { Container } from '../components/Container'
import { Folder, type FolderItem } from '../components/Folder'
import { LessonRow } from '../components/LessonRow'
import { PeekRating } from '../components/PeekRating'
import { Reveal } from '../components/Reveal'
import { SectionHeading } from '../components/SectionHeading'
import { ALL_LESSONS, COURSE, FAQ, HOME, MODULES, RATING_COPY, RATING_PROFILES, type RatingProfileId } from '../content'
import { IMAGES } from '../lib/images'
import { useDocumentTitle } from '../lib/useDocumentTitle'

const PROFILE_DOCS: Record<RatingProfileId, { description: string }> = {
  yendra: { description: 'Web Developer · Portofolio' },
  jefri: { description: 'Profil pilihan pengunjung' },
}

export function Course() {
  useDocumentTitle(COURSE.title)
  const [openMods, setOpenMods] = useState<string[]>([MODULES[0].id])
  const [faqOpen, setFaqOpen] = useState<number | null>(0)
  const [ratings, setRatings] = useState<Partial<Record<RatingProfileId, number>>>({})
  const allOpen = openMods.length === MODULES.length

  const rateProfile = (profileId: RatingProfileId, value: number) =>
    setRatings((previous) => ({ ...previous, [profileId]: value === 0 ? undefined : value }))

  return (
    <>
      <section aria-labelledby="course-title" className="pt-14 lg:pt-20">
        <Container className="grid items-center gap-14 lg:grid-cols-[1.1fr_1fr]">
          <div>
            <SectionHeading as="h1" size="lg" kicker={COURSE.kicker} title={<span id="course-title">{COURSE.title}</span>} body={COURSE.body} />
          </div>
          <div className="relative">
            <div className="rotate-2 overflow-hidden rounded-[var(--radius-panel)] border-2 border-cyan shadow-[10px_10px_0_var(--color-violet)]">
              <img src={IMAGES.coverCourse} alt="" width={1672} height={941} className="aspect-[1672/941] w-full object-contain" />
            </div>
            <Annotation tone="yellow" className="absolute -bottom-14 left-2 rotate-[-4deg]" arrow="before" bend={-1} arrowClass="-mt-8 -rotate-[25deg]">
              {HOME.freeNote}
            </Annotation>
          </div>
        </Container>
      </section>

      <section aria-labelledby="curriculum" className="pt-32">
        <Container>
          <SectionHeading
            title={<span id="curriculum">{COURSE.curriculumTitle}</span>}
            body={COURSE.curriculumBody}
            action={
              <Button variant="ghost" onClick={() => setOpenMods(allOpen ? [] : MODULES.map((m) => m.id))}>
                {allOpen ? COURSE.collapseAll : COURSE.expandAll}
              </Button>
            }
          />
          <div className="mt-8 flex flex-col gap-4">
            {MODULES.map((m, mi) => {
              const open = openMods.includes(m.id)
              return (
                <AccordionItem
                  key={m.id}
                  open={open}
                  onToggle={() => setOpenMods((p) => (open ? p.filter((x) => x !== m.id) : [...p, m.id]))}
                  title={
                    <>
                      <span className="mr-3 font-mono text-[15px] text-pink-ink">{String(mi + 1).padStart(2, '0')}</span>
                      {m.title}
                    </>
                  }
                  meta={COURSE.moduleMeta(m.blurb)}
                >
                  <ul className="flex flex-col gap-1">
                    {m.lessons.map((l) => (
                      <li key={l.slug}>
                        <LessonRow lesson={l} index={ALL_LESSONS.findIndex((x) => x.slug === l.slug) + 1} locked={false} done={false} skillMode />
                      </li>
                    ))}
                  </ul>
                </AccordionItem>
              )
            })}
          </div>
        </Container>
      </section>

      <section aria-labelledby="profile-ratings" className="pt-28">
        <Container>
          <SectionHeading title={<span id="profile-ratings">{RATING_COPY.title}</span>} />
          <p className="mt-3 font-hand text-[20px] text-cyan">
            Klik folder untuk membuka &amp; melihat foto, lalu beri rating di bawah
          </p>
          <ul className="mt-14 grid gap-x-12 gap-y-16 md:grid-cols-2 lg:max-w-[1040px]">
            {RATING_PROFILES.map((profile, i) => {
              const rating = ratings[profile.id]
              const meta = PROFILE_DOCS[profile.id]
              const folderItems: FolderItem[] = [
                { image: IMAGES[profile.image], title: profile.name, alt: `Potret ${profile.name}` },
                { title: profile.name, description: meta.description },
                { title: 'Rating', description: 'Pilih bintang favoritmu di bawah' },
              ]
              return (
                <li key={profile.id} className="flex flex-col items-center text-center">
                  <Reveal delay={i * 0.08} className="flex w-full flex-col items-center">
                    <div className="flex min-h-[320px] w-full items-center justify-center">
                      <Folder
                        mode="book"
                        variant="glass"
                        color="#7aa7ff"
                        label={profile.name}
                        items={folderItems}
                        theme="dark"
                        size={1.2}
                      />
                    </div>
                    <h3 className="mt-6 font-display text-[30px] font-extrabold text-paper">{profile.name}</h3>
                    <div className="mt-1">
                      <PeekRating
                        value={rating ?? 0}
                        onChange={(value) => rateProfile(profile.id, value)}
                        count={5}
                        shape="star"
                        labels={['Kurang', 'Cukup', 'Bagus', 'Keren', 'Juara!']}
                        activeColor="#f7ef6e"
                        idleColor="#4f7c8b"
                        tipColor="#021d28"
                        tipTextColor="#f7ef6e"
                        size={32}
                        lift={7}
                        magnify={1.18}
                        riseDuration={320}
                        popScale={1.3}
                        showTip
                        allowClear
                        ariaLabel={`Beri rating untuk ${profile.name}`}
                      />
                    </div>
                    <p className="mt-3 min-h-6 text-[14px] text-muted" role="status">
                      {!rating ? RATING_COPY.prompt : RATING_COPY.feedback(profile.name, rating)}
                    </p>
                  </Reveal>
                </li>
              )
            })}
          </ul>
        </Container>
      </section>

      <section aria-labelledby="faq" className="pt-28">
        <Container narrow>
          <SectionHeading title={<span id="faq">{COURSE.faqTitle}</span>} />
          <div className="mt-10 flex flex-col gap-3">
            {FAQ.map((f, i) => (
              <AccordionItem key={f.q} title={f.q} open={faqOpen === i} onToggle={() => setFaqOpen(faqOpen === i ? null : i)}>
                <p className="text-[17px] leading-relaxed text-muted">{f.a}</p>
              </AccordionItem>
            ))}
          </div>
        </Container>
      </section>
    </>
  )
}
