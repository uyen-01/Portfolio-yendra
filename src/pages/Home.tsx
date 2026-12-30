import { ArrowRight, Play, Quote, RotateCw } from 'lucide-react'
import { motion } from 'motion/react'

import { Annotation } from '../components/Annotation'
import { ArticleCard } from '../components/ArticleCard'
import { Button } from '../components/Button'
import { Container } from '../components/Container'
import { DepthText } from '../components/DepthText'
import { FlipCard } from '../components/FlipCard'
import { Jungle } from '../components/Jungle'
import { Lanyard } from '../components/Lanyard'
import { LessonRow } from '../components/LessonRow'
import { Marquee } from '../components/Marquee'
import { Reveal } from '../components/Reveal'
import { SectionHeading } from '../components/SectionHeading'
import { ABOUT, ALL_LESSONS, ARTICLES, HERO, HOME, HOME_STATS, SITE, SOCIAL_LINKS, STRIP } from '../content'
import { IMAGES } from '../lib/images'
import { useStore } from '../lib/store'
import { useDocumentTitle } from '../lib/useDocumentTitle'

export function Home() {
  useDocumentTitle()
  return (
    <>
      <Hero />
      <div className="relative z-10 -mt-3 overflow-x-clip">
        <Marquee items={STRIP} />
      </div>
      <CoursePitch />
      <LatestArticles />
      <Quotes />
      <NewsletterBand />
    </>
  )
}

function Hero() {
  return (
    <section aria-labelledby="hero-title" className="relative isolate overflow-hidden">
      <Container className="relative z-10 grid min-h-[max(720px,calc(100svh-150px))] items-start pt-14 pb-[290px] sm:pb-[360px] lg:min-h-[max(740px,calc(100svh-150px))] lg:grid-cols-[minmax(0,0.92fr)_minmax(0,1fr)] lg:items-center lg:gap-10 lg:pt-20 lg:pb-[170px]">
        <div className="relative mx-auto -mt-14 h-[460px] w-full max-w-[380px] self-start sm:h-[520px] sm:max-w-[440px] lg:mx-0 lg:-mt-20 lg:h-[580px] lg:max-w-none">
          <Lanyard
            frontImage={IMAGES.portrait}
            backImage={IMAGES.portrait}
            imageFit="cover"
            cardColor="#f7ef6e"
            orientation="portrait"
            finish="glossy"
            cornerRadius={0.32}
            size={0.56}
            anchor="center"
            strapLength={0.42}
            strapColor="#0b4a61"
            strapWidth={0.65}
            metal="silver"
            breeze={0.45}
            interactive
            intro
            ariaLabel={`${SITE.teacher}, tersenyum dalam foto potret`}
          />
          <Annotation className="pointer-events-none absolute top-[22%] left-[-18%] hidden -rotate-6 lg:flex" arrow="after" arrowClass="mt-6 rotate-[14deg]">
            {HERO.notes.me}
          </Annotation>
          <Annotation className="pointer-events-none absolute top-[46%] left-[-18%] hidden rotate-[-4deg] text-[16px] lg:flex" arrow="before" arrowClass="-mt-10 rotate-[30deg]">
            {HERO.notes.shirt}
          </Annotation>
        </div>
        <div className="mt-10 text-center lg:mt-0 lg:text-left">
          <motion.h1
            id="hero-title"
            initial={{ opacity: 0, y: 24, rotate: -2 }}
            animate={{ opacity: 1, y: 0, rotate: 0 }}
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
            className="font-display text-yellow"
          >
            <DepthText
              text={`${HERO.title[0]}\n${HERO.title[1]}`}
              layers={26}
              depth={1.15}
              faceColor="var(--color-yellow)"
              depthColor="#7c3aed"
              gradientDepth={false}
              hoverPush={0.5}
              float={false}
              tilt={7.5}
              pointerTracking
              smoothing={0.14}
              perspective={900}
              autoOrbit
              orbitSpeed={0.35}
              fontSize="clamp(2.4rem, 4.4vw, 3.85rem)"
              fontWeight={800}
              lineHeight={1.02}
              letterSpacing="-0.012em"
              wrap
              shadow
              outline={false}
              intro
              className="max-w-full"
            />
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
            className="mx-auto mt-7 max-w-[480px] font-hand text-[24px] leading-[1.6] text-cyan sm:text-[27px] lg:mx-0"
          >
            {HERO.body}
          </motion.p>
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.35 }} className="mt-8 flex flex-wrap justify-center gap-4 lg:justify-start">
            <Button to="/course" iconRight={<ArrowRight className="size-5" aria-hidden />}>
              {HERO.ctaPrimary}
            </Button>
            <Button to={`/course/lessons/${ALL_LESSONS[0].slug}`} variant="outline" icon={<Play className="size-4.5" aria-hidden />}>
              {HERO.ctaSecondary}
            </Button>
          </motion.div>
        </div>
      </Container>
      <Jungle />
    </section>
  )
}

function CoursePitch() {
  const { enrolment } = useStore()
  const free = ALL_LESSONS.filter((l) => l.free).slice(0, 3)
  return (
    <section aria-labelledby="course-pitch" className="pt-28 pb-10">
      <Container className="grid items-center gap-14 lg:grid-cols-[1fr_1.05fr]">
        <Reveal className="relative mx-auto w-full max-w-[460px]">
          <div className="-rotate-2 overflow-hidden rounded-[var(--radius-panel)] border-2 border-yellow bg-[#f9f6f0] shadow-[10px_10px_0_var(--color-pink)]">
            <img src={IMAGES.coverCourse} alt="Ilustrasi teknologi web dan keahlian pengembangan" width={1024} height={1024} loading="lazy" className="aspect-square w-full object-cover" />
          </div>
          <ul className="mt-6 flex flex-wrap justify-start gap-3">
            {HOME_STATS.map((s) => (
              <li key={s.label} className="-rotate-2 rounded-[16px] border-2 border-night bg-cyan px-4 py-2 text-night shadow-[4px_4px_0_var(--color-night-deep)]">
                <span className="block font-display text-[26px] leading-none font-extrabold"></span>
                <span className="font-mono text-[12.5px] font-bold">{s.label}</span>
              </li>
            ))}
          </ul>
        </Reveal>
        <Reveal delay={0.1} className="pt-4 lg:pt-0">
          <SectionHeading kicker={HOME.courseKicker} title={<span id="course-pitch">{HOME.courseTitle}</span>} body={HOME.courseBody} />
          <ul className="mt-7 flex flex-col gap-1 rounded-[var(--radius-card)] border-2 border-line bg-night-2/70 p-2">
            {free.map((l) => (
              <li key={l.slug}>
                <LessonRow lesson={l} index={ALL_LESSONS.indexOf(l) + 1} locked={false} done={false} skillMode />
              </li>
            ))}
          </ul>
          <div className="mt-7 flex flex-wrap items-center gap-5">
            <Button to="/course" iconRight={<ArrowRight className="size-5" aria-hidden />}>
              {HOME.courseCta}
            </Button>
            {!enrolment && <Annotation tone="pink" className="rotate-[-3deg]">{HOME.freeNote}</Annotation>}
          </div>
        </Reveal>
      </Container>
    </section>
  )
}

function LatestArticles() {
  return (
    <section aria-labelledby="latest" className="pt-28">
      <Container>
        <SectionHeading kicker={HOME.articlesKicker} title={<span id="latest">{HOME.articlesTitle}</span>} action={<Button to="/articles" variant="outline" iconRight={<ArrowRight className="size-5" aria-hidden />}>{HOME.articlesCta}</Button>} />
        <div className="mt-12 grid gap-12 sm:grid-cols-2 lg:grid-cols-3 lg:gap-10">
          {ARTICLES.slice(0, 3).map((a, i) => (
            <Reveal key={a.slug} delay={i * 0.08} className="h-full">
              <ArticleCard article={a} tilt={[-1.5, 1, -0.5][i]} />
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  )
}

function Quotes() {
  const palettes = [
    { bg: '#f7ef6e', ink: '#032a39', accent: '#06384b', border: 'border-night/25', shadow: '#f7ef6e' },
    { bg: '#06384b', ink: '#f4fbfb', accent: '#f7ef6e', border: 'border-cyan/35', shadow: '#22ecea' },
    { bg: '#22ecea', ink: '#032a39', accent: '#06384b', border: 'border-night/25', shadow: '#22ecea' },
  ] as const

  return (
    <section aria-labelledby="quotes" className="pt-28">
      <Container>
        <h2 id="quotes" className="text-center font-display text-yellow">
          <DepthText
            text={HOME.quotesTitle}
            layers={16}
            depth={1.05}
            faceColor="var(--color-yellow)"
            depthColor="#7c3aed"
            hoverPush={0.5}
            tilt={6}
            pointerTracking
            autoOrbit
            orbitSpeed={0.35}
            fontSize="clamp(2.2rem, 3.8vw, 2.9rem)"
            fontWeight={800}
            lineHeight={1.04}
            letterSpacing="-0.012em"
            wrap
            shadow
            intro
            className="max-w-full"
          />
        </h2>
        <p className="mt-2 text-center font-hand text-[20px] text-cyan">
          Klik atau geser kartu untuk membaca ulasan lengkap
        </p>
        <ul className="mt-12 grid gap-8 md:grid-cols-3">
          {HOME.quotes.map((q, i) => {
            const palette = palettes[i % palettes.length]
            return (
              <li key={q.name} className="flex justify-center">
                <Reveal delay={i * 0.08} className="flex w-full justify-center">
                  <FlipCard
                    axis="y"
                    flipOnClick
                    draggable
                    tilt
                    tiltMax={12}
                    glare
                    glareOpacity={0.22}
                    hoverScale={1.03}
                    perspective={1100}
                    stiffness={170}
                    damping={20}
                    width={360}
                    height={320}
                    radius={24}
                    background={palette.bg}
                    color={palette.ink}
                    shadow
                    shadowColor={palette.shadow}
                    shadowOpacity={0.28}
                    ariaLabel={`Kata ${q.name}, ${q.role}`}
                    front={
                      <div className={`flex h-full flex-col justify-between rounded-[24px] border-2 ${palette.border} p-7`}>
                        <div className="flex items-start justify-between">
                          <Quote className="size-10 opacity-85" style={{ color: palette.accent }} aria-hidden />
                          <span className="font-mono text-[13px] font-bold opacity-65">0{i + 1}</span>
                        </div>
                        <div>
                          <p className="font-display text-[26px] leading-tight font-extrabold sm:text-[30px]" style={{ color: i === 1 ? palette.accent : palette.ink }}>
                            {q.name}
                          </p>
                          <p className="mt-1 font-mono text-[13px] font-bold uppercase tracking-wide opacity-80">
                            {q.role}
                          </p>
                        </div>
                        <div className="flex items-center gap-2 font-mono text-[12px] font-bold opacity-75">
                          <RotateCw className="size-3.5" aria-hidden />
                          <span>Klik atau geser untuk baca</span>
                        </div>
                      </div>
                    }
                    back={
                      <blockquote className={`flex h-full flex-col justify-between rounded-[24px] border-2 ${palette.border} p-6 sm:p-7`}>
                        <p className="font-hand text-[20px] leading-[1.38] sm:text-[22px]">“{q.quote}”</p>
                        <footer className="mt-4 flex items-end justify-between gap-3 border-t border-current/15 pt-4">
                          <div>
                            <span className="block font-display text-[17px] leading-tight font-extrabold" style={{ color: i === 1 ? palette.accent : palette.ink }}>
                              {q.name}
                            </span>
                            <span className="font-mono text-[12px] font-bold opacity-80">{q.role}</span>
                          </div>
                          <RotateCw className="size-4 shrink-0 opacity-60" aria-hidden />
                        </footer>
                      </blockquote>
                    }
                  />
                </Reveal>
              </li>
            )
          })}
        </ul>
      </Container>
    </section>
  )
}

function NewsletterBand() {
  return (
    <section aria-labelledby="nl-band" className="pt-28">
      <Container>
        <div className="relative overflow-hidden rounded-[var(--radius-panel)] border-2 border-yellow bg-night-2 p-8 sm:p-12">
          <img src={IMAGES.palms} alt="" width={700} height={1300} loading="lazy" className="pointer-events-none absolute -right-10 -bottom-24 hidden h-[420px] w-auto animate-sway md:block" />
          <h2 id="nl-band" className="font-display text-yellow">
            <DepthText
              text={ABOUT.cta}
              layers={16}
              depth={1.05}
              faceColor="var(--color-yellow)"
              depthColor="#7c3aed"
              hoverPush={0.5}
              tilt={6}
              pointerTracking
              autoOrbit
              orbitSpeed={0.35}
              fontSize="clamp(2.3rem, 4vw, 3.2rem)"
              fontWeight={800}
              lineHeight={1.04}
              letterSpacing="-0.012em"
              wrap
              shadow
              intro
              className="max-w-full"
            />
          </h2>
          <p className="mt-3 max-w-[520px] font-hand text-[23px] leading-snug text-cyan">{ABOUT.ctaBody}</p>
          <div className="mt-8 flex flex-wrap gap-4">
            <Button
              href={SOCIAL_LINKS.find((social) => social.platform === 'instagram')?.url ?? 'https://www.instagram.com/'}
              icon={
                <svg className="size-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                  <rect x="3" y="3" width="18" height="18" rx="5" />
                  <circle cx="12" cy="12" r="4" />
                  <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" />
                </svg>
              }
            >
              Instagram · @uyenxzrr
            </Button>
          </div>
        </div>
      </Container>
    </section>
  )
}
