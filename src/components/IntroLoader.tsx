import { AnimatePresence, motion, useReducedMotion } from 'motion/react'
import { useCallback, useEffect, useState } from 'react'

type Beat =
  | 'blob'
  | 'hit-y'
  | 'hit-e'
  | 'hit-n'
  | 'hit-d'
  | 'hit-r'
  | 'assemble'
  | 'drop-e'
  | 'flip'
  | 'swing'

const BEAT_TIMELINE: { at: number; beat: Beat }[] = [
  { at: 0, beat: 'blob' },
  { at: 920, beat: 'hit-y' },
  { at: 1880, beat: 'hit-e' },
  { at: 2840, beat: 'hit-n' },
  { at: 3800, beat: 'hit-d' },
  { at: 4760, beat: 'hit-r' },
  { at: 5840, beat: 'assemble' },
  { at: 6580, beat: 'drop-e' },
  { at: 7420, beat: 'flip' },
  { at: 8020, beat: 'swing' },
]

const EXIT_AT_MS = 10750
const UNMOUNT_DELAY_MS = 820

// Wild Margins portfolio palette
const NIGHT = '#032a39'
const NIGHT_DEEP = '#021d28'
const YELLOW = '#f7ef6e'
const CYAN = '#22ecea'
const VIOLET = '#7c3aed'
const PAPER = '#f4fbfb'

const EASE_SILKY = [0.22, 1, 0.36, 1] as const
const EASE_IN_OUT = [0.45, 0, 0.25, 1] as const

const beatMotion = {
  initial: { opacity: 0, scale: 0.94 },
  animate: { opacity: 1, scale: 1, transition: { duration: 0.22, ease: EASE_SILKY } },
  exit: { opacity: 0, scale: 1.03, transition: { duration: 0.18, ease: EASE_IN_OUT } },
}

export function IntroLoader({ onComplete }: { onComplete: () => void }) {
  const reducedMotion = useReducedMotion()
  const [beat, setBeat] = useState<Beat>(reducedMotion ? 'swing' : 'blob')
  const [leaving, setLeaving] = useState(false)

  const finish = useCallback(() => {
    setLeaving((prev) => {
      if (prev) return prev
      window.setTimeout(onComplete, reducedMotion ? 320 : UNMOUNT_DELAY_MS)
      return true
    })
  }, [onComplete, reducedMotion])

  useEffect(() => {
    const prevOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    return () => {
      document.body.style.overflow = prevOverflow
    }
  }, [])

  useEffect(() => {
    if (reducedMotion) {
      const t = window.setTimeout(finish, 1100)
      return () => window.clearTimeout(t)
    }

    const timers: number[] = []
    for (const step of BEAT_TIMELINE) {
      timers.push(window.setTimeout(() => setBeat(step.beat), step.at))
    }
    timers.push(window.setTimeout(finish, EXIT_AT_MS))
    return () => timers.forEach((id) => window.clearTimeout(id))
  }, [finish, reducedMotion])

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' || e.key === 'Enter' || e.key === ' ') {
        e.preventDefault()
        finish()
      }
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [finish])

  const isNightPhase = beat === 'flip' || beat === 'swing'

  return (
    <AnimatePresence>
      {!leaving && (
        <motion.div
          key="yendra-intro"
          role="dialog"
          aria-modal="true"
          aria-label="Animasi pembuka Yendra"
          initial={{ opacity: 1 }}
          exit={{
            opacity: 0,
            transition: { duration: reducedMotion ? 0.3 : 0.78, ease: EASE_SILKY },
          }}
          className="fixed inset-0 z-[999] overflow-hidden select-none"
          style={{
            background: isNightPhase
              ? `radial-gradient(circle at 50% 42%, #06384b 0%, ${NIGHT} 58%, ${NIGHT_DEEP} 100%)`
              : YELLOW,
            transition: 'background-color 0.45s cubic-bezier(0.22, 1, 0.36, 1)',
            willChange: 'opacity',
          }}
        >
          {/* Act 1: Smooth kinetic beats on Wild Margins yellow canvas */}
          <AnimatePresence mode="wait">
            {!isNightPhase && (
              <motion.div
                key="act-kinetic"
                className="relative flex size-full items-center justify-center overflow-hidden"
                initial={{ opacity: 1 }}
                exit={{ opacity: 0, transition: { duration: 0.25, ease: EASE_IN_OUT } }}
              >
                {/* GPU-friendly organic splash intro */}
                <AnimatePresence>
                  {beat === 'blob' && (
                    <motion.svg
                      key="ink-blob"
                      viewBox="0 0 1000 1000"
                      preserveAspectRatio="xMidYMid slice"
                      className="pointer-events-none absolute inset-0 size-full"
                      style={{ willChange: 'transform, opacity' }}
                      initial={{ scale: 0.15, rotate: -10, opacity: 0.95 }}
                      animate={{ scale: 2.3, rotate: 0, opacity: 0 }}
                      transition={{ duration: 0.88, ease: EASE_SILKY }}
                    >
                      <path
                        fill={NIGHT}
                        d="M500,115 C610,90 715,155 775,245 C845,350 910,445 865,565 C825,675 745,765 635,830 C525,895 385,875 280,810 C180,745 100,635 125,515 C150,400 175,275 270,195 C345,132 415,134 500,115 Z"
                      />
                    </motion.svg>
                  )}
                </AnimatePresence>

                <AnimatePresence mode="wait">
                  {/* Beat 1: Striker bar lands smoothly */}
                  {beat === 'blob' && (
                    <motion.div
                      key="beat-blob"
                      className="relative flex items-center justify-center"
                      style={{ willChange: 'transform, opacity' }}
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={{ opacity: 0, scale: 0.92, transition: { duration: 0.2, ease: EASE_IN_OUT } }}
                    >
                      <motion.div
                        style={{ backgroundColor: NIGHT, transformOrigin: 'center bottom', willChange: 'transform' }}
                        initial={{ y: -220, scaleY: 1.32, scaleX: 0.8 }}
                        animate={{
                          y: 0,
                          scaleY: [1.32, 0.82, 1.06, 1],
                          scaleX: [0.8, 1.18, 0.96, 1],
                        }}
                        transition={{ duration: 0.72, ease: EASE_SILKY }}
                        className="h-[clamp(110px,22vw,175px)] w-[clamp(30px,5.6vw,46px)] rounded-[8px]"
                      />
                      <motion.svg
                        viewBox="0 0 180 60"
                        className="pointer-events-none absolute -bottom-3 w-[clamp(120px,22vw,180px)]"
                        initial={{ opacity: 0, scale: 0.7 }}
                        animate={{ opacity: [0, 0.9, 0], scale: [0.7, 1.08, 1.2] }}
                        transition={{ delay: 0.34, duration: 0.48, ease: EASE_SILKY }}
                      >
                        <g stroke={NIGHT} strokeWidth="4" strokeLinecap="round" fill="none">
                          <path d="M52 28 L34 40 M44 20 L24 28" />
                          <path d="M128 28 L146 40 M136 20 L156 28" />
                        </g>
                      </motion.svg>
                    </motion.div>
                  )}

                  {/* Beat 2: Hit Y */}
                  {beat === 'hit-y' && (
                    <motion.div
                      key="beat-y"
                      {...beatMotion}
                      className="relative flex items-center justify-center gap-[clamp(18px,3.4vw,38px)]"
                      style={{ willChange: 'transform, opacity' }}
                    >
                      <div className="relative">
                        <motion.span
                          className="block font-display text-[clamp(116px,24vw,196px)] leading-none font-extrabold"
                          style={{ color: NIGHT, transformOrigin: 'center bottom', willChange: 'transform' }}
                          initial={{ x: -130, scaleX: 1.28, scaleY: 0.82, rotate: -10 }}
                          animate={{
                            x: [-130, 6, -3, 0],
                            scaleX: [1.28, 0.9, 1.05, 1],
                            scaleY: [0.82, 1.1, 0.97, 1],
                            rotate: [-10, 4, -2, 0],
                          }}
                          transition={{ duration: 0.72, ease: EASE_SILKY }}
                        >
                          Y
                        </motion.span>
                        <motion.svg
                          viewBox="0 0 180 50"
                          className="pointer-events-none absolute -bottom-2 -left-10 w-[130%]"
                          initial={{ opacity: 0, x: -12 }}
                          animate={{ opacity: [0, 0.95, 0], x: [-12, 4, 14] }}
                          transition={{ delay: 0.14, duration: 0.65, ease: EASE_SILKY }}
                        >
                          <g stroke={VIOLET} strokeWidth="4" strokeLinecap="round" fill="none">
                            <path d="M10 18 Q 22 30 38 22" />
                            <path d="M22 34 Q 34 44 50 35" />
                            <path d="M118 28 Q 134 38 148 26" />
                          </g>
                        </motion.svg>
                      </div>
                      <motion.div
                        className="h-[clamp(108px,21vw,172px)] w-[clamp(28px,5.2vw,44px)] rounded-[8px]"
                        style={{ backgroundColor: VIOLET, transformOrigin: 'center bottom', willChange: 'transform' }}
                        initial={{ rotate: 0, x: 0 }}
                        animate={{ rotate: [0, -10, 5, 2], x: [0, -14, 6, 0] }}
                        transition={{ duration: 0.72, ease: EASE_SILKY }}
                      />
                    </motion.div>
                  )}

                  {/* Beat 3: Smash E with smooth concentric ripple rings */}
                  {beat === 'hit-e' && (
                    <motion.div
                      key="beat-e"
                      {...beatMotion}
                      className="relative flex items-center justify-center"
                      style={{ willChange: 'transform, opacity' }}
                    >
                      <motion.svg
                        viewBox="0 0 360 360"
                        className="pointer-events-none absolute size-[clamp(280px,54vw,430px)]"
                        style={{ willChange: 'transform, opacity' }}
                        initial={{ opacity: 0, scale: 0.55 }}
                        animate={{ opacity: [0, 0.9, 0.7, 0], scale: [0.55, 0.96, 1.15, 1.28] }}
                        transition={{ duration: 0.85, ease: EASE_SILKY }}
                      >
                        <g fill="none" stroke={NIGHT} strokeWidth="3" strokeLinecap="round" opacity="0.72">
                          <path d="M180,82 C236,78 280,124 278,180 C276,238 232,282 178,278 C122,274 78,228 82,174 C86,120 128,85 180,82 Z" />
                          <path d="M180,54 C252,48 308,108 306,182 C304,254 248,308 176,304 C106,300 52,244 56,174 C60,104 114,58 180,54 Z" />
                          <path d="M180,28 C268,24 334,94 332,184 C330,270 264,334 176,330 C92,326 26,258 30,174 C34,90 98,31 180,28 Z" />
                        </g>
                      </motion.svg>
                      <motion.span
                        className="relative font-display text-[clamp(120px,26vw,210px)] leading-none font-extrabold"
                        style={{ color: NIGHT, willChange: 'transform' }}
                        initial={{ scale: 0.7, rotate: -14 }}
                        animate={{ scale: [0.7, 1.16, 0.95, 1], rotate: [-14, 7, -3, 0] }}
                        transition={{ duration: 0.72, ease: EASE_SILKY }}
                      >
                        E
                      </motion.span>
                      <motion.div
                        className="absolute h-[clamp(74px,14vw,112px)] w-[clamp(24px,4.5vw,38px)] rounded-[8px]"
                        style={{ backgroundColor: VIOLET, willChange: 'transform, opacity' }}
                        initial={{ x: 96, y: -96, rotate: 34, opacity: 1 }}
                        animate={{ x: [96, 8, -24, -76], y: [-96, -8, -20, -108], rotate: [34, 24, 52, 86], opacity: [1, 1, 0.8, 0] }}
                        transition={{ duration: 0.78, ease: EASE_SILKY }}
                      />
                    </motion.div>
                  )}

                  {/* Beat 4: Slam N with starburst & speed streaks */}
                  {beat === 'hit-n' && (
                    <motion.div
                      key="beat-n"
                      {...beatMotion}
                      className="relative flex items-center justify-center"
                      style={{ willChange: 'transform, opacity' }}
                    >
                      <motion.span
                        className="relative font-display text-[clamp(120px,26vw,210px)] leading-none font-extrabold"
                        style={{ color: NIGHT, willChange: 'transform' }}
                        initial={{ x: 92, scaleY: 1, scaleX: 1 }}
                        animate={{
                          x: [92, 0, -6, 0],
                          scaleY: [1, 0.78, 1.08, 1],
                          scaleX: [1, 1.16, 0.95, 1],
                          skewX: [0, -9, 3, 0],
                        }}
                        transition={{ duration: 0.74, ease: EASE_SILKY }}
                      >
                        N
                      </motion.span>
                      <motion.svg
                        viewBox="0 0 180 180"
                        className="pointer-events-none absolute -top-10 -left-12 w-[clamp(100px,18vw,150px)]"
                        style={{ willChange: 'transform, opacity' }}
                        initial={{ opacity: 0, scale: 0.4 }}
                        animate={{ opacity: [0, 1, 0.9, 0], scale: [0.4, 1.04, 1.18, 1.24] }}
                        transition={{ delay: 0.2, duration: 0.58, ease: EASE_SILKY }}
                      >
                        <path
                          d="M90 10 L102 64 L152 34 L120 78 L172 90 L118 102 L146 146 L100 118 L86 168 L74 116 L24 142 L58 98 L10 82 L62 72 L34 26 L78 60 Z"
                          fill={CYAN}
                          stroke={NIGHT}
                          strokeWidth="3.5"
                          strokeLinejoin="round"
                        />
                      </motion.svg>
                      <motion.div
                        className="absolute -top-24 h-[clamp(28px,5.2vw,42px)] w-[clamp(104px,19vw,152px)] rounded-[8px]"
                        style={{ backgroundColor: VIOLET, willChange: 'transform' }}
                        initial={{ x: -135, y: 8, rotate: 14 }}
                        animate={{ x: [-135, -2, 72, 165], y: [8, 20, -28, -88], rotate: [14, 10, -18, -28] }}
                        transition={{ duration: 0.78, ease: EASE_SILKY }}
                      />
                      <motion.svg
                        viewBox="0 0 160 60"
                        className="pointer-events-none absolute -top-16 -left-24 w-[clamp(100px,18vw,150px)]"
                        initial={{ opacity: 0, x: 0 }}
                        animate={{ opacity: [0, 0.95, 0], x: [0, 42, 92] }}
                        transition={{ delay: 0.28, duration: 0.48, ease: EASE_SILKY }}
                      >
                        <g stroke={NIGHT} strokeWidth="4" strokeLinecap="round">
                          <line x1="8" y1="16" x2="72" y2="22" />
                          <line x1="16" y1="30" x2="88" y2="32" />
                          <line x1="28" y1="44" x2="70" y2="42" />
                        </g>
                      </motion.svg>
                    </motion.div>
                  )}

                  {/* Beat 5: Stomp D flat with side sparks */}
                  {beat === 'hit-d' && (
                    <motion.div
                      key="beat-d"
                      {...beatMotion}
                      className="relative flex flex-col items-center justify-center"
                      style={{ willChange: 'transform, opacity' }}
                    >
                      <motion.div
                        className="mb-[-12px] h-[clamp(96px,18vw,148px)] w-[clamp(28px,5.2vw,42px)] rounded-[8px]"
                        style={{ backgroundColor: VIOLET, willChange: 'transform' }}
                        initial={{ y: -180, rotate: -12 }}
                        animate={{ y: [-180, 14, -48, -165], rotate: [-12, 0, 10, 20] }}
                        transition={{ duration: 0.78, times: [0, 0.4, 0.72, 1], ease: EASE_SILKY }}
                      />
                      <div className="relative">
                        <motion.span
                          className="block font-display text-[clamp(120px,26vw,210px)] leading-none font-extrabold"
                          style={{ color: NIGHT, transformOrigin: 'center bottom', willChange: 'transform' }}
                          initial={{ scaleX: 1, scaleY: 1 }}
                          animate={{ scaleX: [1, 1.28, 0.94, 1], scaleY: [1, 0.68, 1.08, 1] }}
                          transition={{ delay: 0.2, duration: 0.56, ease: EASE_SILKY }}
                        >
                          D
                        </motion.span>
                        <motion.svg
                          viewBox="0 0 260 120"
                          className="pointer-events-none absolute top-1/2 -left-16 w-[calc(100%+128px)] -translate-y-1/2"
                          initial={{ opacity: 0, scale: 0.8 }}
                          animate={{ opacity: [0, 1, 0], scale: [0.8, 1.1, 1.18] }}
                          transition={{ delay: 0.22, duration: 0.48, ease: EASE_SILKY }}
                        >
                          <g fill={NIGHT}>
                            <polygon points="32,26 10,36 30,44" />
                            <polygon points="28,68 4,76 28,84" />
                            <polygon points="228,26 250,36 230,44" />
                            <polygon points="232,68 256,76 232,84" />
                          </g>
                        </motion.svg>
                      </div>
                    </motion.div>
                  )}

                  {/* Beat 6: R & A punch in together with clean horizontal clash impact */}
                  {beat === 'hit-r' && (
                    <motion.div
                      key="beat-r"
                      {...beatMotion}
                      className="relative flex items-center justify-center gap-[clamp(22px,4.5vw,48px)]"
                      style={{ willChange: 'transform, opacity' }}
                    >
                      <motion.span
                        className="font-display text-[clamp(116px,23vw,190px)] leading-none font-extrabold"
                        style={{ color: NIGHT, transformOrigin: 'center bottom', willChange: 'transform' }}
                        initial={{ x: -120, rotate: -10, scaleX: 1.18, scaleY: 0.86 }}
                        animate={{
                          x: [-120, 8, -4, 0],
                          rotate: [-10, 5, -2, 0],
                          scaleX: [1.18, 0.92, 1.04, 1],
                          scaleY: [0.86, 1.08, 0.96, 1],
                        }}
                        transition={{ duration: 0.68, ease: EASE_SILKY }}
                      >
                        R
                      </motion.span>

                      {/* Clean center clash spark (no hook/J-like curve) */}
                      <motion.svg
                        viewBox="0 0 120 160"
                        className="pointer-events-none absolute left-1/2 top-1/2 h-[clamp(120px,22vw,175px)] w-[clamp(80px,14vw,120px)] -translate-x-1/2 -translate-y-1/2"
                        style={{ willChange: 'transform, opacity' }}
                        initial={{ opacity: 0, scale: 0.35 }}
                        animate={{ opacity: [0, 1, 0.9, 0], scale: [0.35, 1.05, 1.22, 1.32] }}
                        transition={{ delay: 0.16, duration: 0.56, ease: EASE_SILKY }}
                        aria-hidden="true"
                      >
                        <g stroke={VIOLET} strokeWidth="6" strokeLinecap="round">
                          <line x1="60" y1="14" x2="60" y2="48" />
                          <line x1="60" y1="112" x2="60" y2="146" />
                          <line x1="22" y1="36" x2="42" y2="62" />
                          <line x1="98" y1="36" x2="78" y2="62" />
                          <line x1="22" y1="124" x2="42" y2="98" />
                          <line x1="98" y1="124" x2="78" y2="98" />
                        </g>
                        <polygon
                          points="60,56 72,80 60,104 48,80"
                          fill={CYAN}
                          stroke={NIGHT}
                          strokeWidth="3.5"
                          strokeLinejoin="round"
                        />
                      </motion.svg>

                      <motion.span
                        className="font-display text-[clamp(116px,23vw,190px)] leading-none font-extrabold"
                        style={{ color: NIGHT, transformOrigin: 'center bottom', willChange: 'transform' }}
                        initial={{ x: 120, rotate: 10, scaleX: 1.18, scaleY: 0.86 }}
                        animate={{
                          x: [120, -8, 4, 0],
                          rotate: [10, -5, 2, 0],
                          scaleX: [1.18, 0.92, 1.04, 1],
                          scaleY: [0.86, 1.08, 0.96, 1],
                        }}
                        transition={{ duration: 0.68, ease: EASE_SILKY }}
                      >
                        A
                      </motion.span>
                    </motion.div>
                  )}

                  {/* Beat 7 & 8: Assemble Y _ NDRA then smoothly drop E */}
                  {(beat === 'assemble' || beat === 'drop-e') && (
                    <motion.div
                      key="beat-assemble"
                      className="relative flex items-center justify-center font-display text-[clamp(58px,13.5vw,138px)] leading-none font-extrabold tracking-[0.02em]"
                      style={{ willChange: 'transform, opacity' }}
                      initial={{ opacity: 0, scale: 0.96 }}
                      animate={{ opacity: 1, scale: 1 }}
                      transition={{ duration: 0.42, ease: EASE_SILKY }}
                    >
                      <motion.span
                        style={{ color: NIGHT, willChange: 'transform' }}
                        initial={{ x: -84, opacity: 0 }}
                        animate={{ x: 0, opacity: 1 }}
                        transition={{ duration: 0.62, ease: EASE_SILKY }}
                      >
                        Y
                      </motion.span>

                      <span className="relative mx-[0.04em] inline-flex w-[0.72em] items-center justify-center">
                        {beat === 'drop-e' ? (
                          <motion.span
                            className="inline-block"
                            style={{ color: VIOLET, transformOrigin: 'center bottom', willChange: 'transform' }}
                            initial={{ y: -190, scaleY: 1.24, scaleX: 0.84, opacity: 0 }}
                            animate={{
                              y: [-190, 6, -3, 0],
                              scaleY: [1.24, 0.88, 1.05, 1],
                              scaleX: [0.84, 1.12, 0.97, 1],
                              opacity: [0, 1, 1, 1],
                            }}
                            transition={{ duration: 0.64, ease: EASE_SILKY }}
                          >
                            E
                          </motion.span>
                        ) : (
                          <span className="invisible">E</span>
                        )}
                      </span>

                      <motion.span
                        style={{ color: NIGHT, willChange: 'transform' }}
                        initial={{ x: 84, opacity: 0 }}
                        animate={{ x: 0, opacity: 1 }}
                        transition={{ duration: 0.62, ease: EASE_SILKY }}
                      >
                        NDRA
                      </motion.span>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            )}
          </AnimatePresence>

          {/* Act 2: Smooth GPU diagonal curtain into Night Teal + Swinging Y [E-bag] NDRA */}
          {isNightPhase && (
            <div className="relative flex size-full items-center justify-center overflow-hidden">
              {/* Hardware-accelerated diagonal wipe (zero clip-path lag) */}
              {beat === 'flip' && (
                <motion.div
                  className="pointer-events-none absolute -inset-[25%] z-20"
                  style={{ backgroundColor: YELLOW, willChange: 'transform' }}
                  initial={{ x: '0%', rotate: -8 }}
                  animate={{ x: '-135%', rotate: -8 }}
                  transition={{ duration: 0.62, ease: EASE_IN_OUT }}
                />
              )}

              <motion.div
                className="relative flex items-center justify-center font-display text-[clamp(56px,13vw,136px)] leading-none font-extrabold tracking-[0.02em]"
                initial={{ opacity: 0, scale: 0.96 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.52, ease: EASE_SILKY }}
              >
                <span style={{ color: PAPER }}>Y</span>

                <span className="relative mx-[0.05em] inline-flex w-[0.76em] items-center justify-center">
                  <span className="invisible">E</span>

                  {/* Smooth damped pendulum hanging straight from the top viewport edge */}
                  <motion.div
                    className="pointer-events-none absolute bottom-[-0.14em] left-1/2 flex -translate-x-1/2 flex-col items-center"
                    style={{
                      height: 'calc(50vh + 0.62em)',
                      transformOrigin: '50% 0%',
                      willChange: 'transform',
                    }}
                    initial={reducedMotion ? { rotate: 0 } : { rotate: -10 }}
                    animate={
                      reducedMotion
                        ? { rotate: 0 }
                        : { rotate: [-10, 7.2, -4.6, 2.7, -1.3, 0.5, 0] }
                    }
                    transition={{
                      duration: 2.55,
                      ease: EASE_SILKY,
                    }}
                  >
                    {/* Cyan cord */}
                    <svg
                      viewBox="0 0 24 400"
                      preserveAspectRatio="none"
                      className="min-h-0 w-[clamp(14px,2.2vw,24px)] flex-1 overflow-visible"
                      aria-hidden="true"
                    >
                      <path
                        d="M12 0 C11 115 13 255 12 400"
                        fill="none"
                        stroke={CYAN}
                        strokeWidth="2.8"
                        strokeLinecap="round"
                      />
                    </svg>

                    {/* Tiny V-straps */}
                    <svg
                      viewBox="0 0 60 22"
                      className="-mt-px w-[0.52em] shrink-0 overflow-visible"
                      aria-hidden="true"
                    >
                      <g fill="none" stroke={CYAN} strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M30 0 L12 22" />
                        <path d="M30 0 L30 22" />
                        <path d="M30 0 L48 22" />
                      </g>
                    </svg>

                    {/* Hanging yellow capsule/bag holding dark-teal E */}
                    <div
                      className="relative flex h-[1.18em] w-[0.72em] shrink-0 items-center justify-center rounded-[0.16em] shadow-[0_18px_40px_-14px_rgba(247,239,110,0.4)]"
                      style={{
                        backgroundColor: YELLOW,
                        border: `2.5px solid ${NIGHT}`,
                      }}
                    >
                      <span
                        className="pointer-events-none absolute inset-x-0 top-[0.07em] h-[0.035em] opacity-20"
                        style={{ backgroundColor: NIGHT }}
                        aria-hidden="true"
                      />
                      <span className="font-display text-[0.78em] leading-none font-extrabold" style={{ color: NIGHT }}>
                        E
                      </span>
                    </div>
                  </motion.div>
                </span>

                <span style={{ color: PAPER }}>NDRA</span>
              </motion.div>
            </div>
          )}

          {/* Minimal Skip button */}
          <button
            type="button"
            onClick={finish}
            className="fixed right-5 bottom-5 z-30 inline-flex cursor-pointer items-center gap-1.5 rounded-full px-4 py-2 font-mono text-[12px] font-bold tracking-wide uppercase transition-opacity duration-200 hover:opacity-100 focus-visible:outline-2 focus-visible:outline-offset-2"
            style={{
              backgroundColor: isNightPhase ? 'rgba(34,236,234,0.14)' : 'rgba(3,42,57,0.12)',
              color: isNightPhase ? CYAN : NIGHT,
              border: `1px solid ${isNightPhase ? 'rgba(34,236,234,0.35)' : 'rgba(3,42,57,0.22)'}`,
              opacity: 0.85,
            }}
          >
            Lewati →
          </button>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
