'use client';

import { gsap } from 'gsap';
import { useCallback, useEffect, useLayoutEffect, useRef, useState, type CSSProperties, type ReactNode } from 'react';
import { Link } from 'react-router';

export interface StaggeredMenuItem {
  label: string;
  ariaLabel?: string;
  link: string;
  active?: boolean;
}

export interface StaggeredMenuSocialItem {
  label: string;
  link: string;
}

export interface StaggeredMenuProps {
  position?: 'left' | 'right';
  colors?: string[];
  items?: StaggeredMenuItem[];
  socialItems?: StaggeredMenuSocialItem[];
  displaySocials?: boolean;
  displayItemNumbering?: boolean;
  className?: string;
  logo?: ReactNode;
  logoUrl?: string;
  menuButtonColor?: string;
  openMenuButtonColor?: string;
  changeMenuColorOnOpen?: boolean;
  isFixed?: boolean;
  accentColor?: string;
  panelBackground?: string;
  panelTextColor?: string;
  menuLabel?: string;
  closeLabel?: string;
  socialsTitle?: string;
  closeOnClickAway?: boolean;
  onMenuOpen?: () => void;
  onMenuClose?: () => void;
}

export function StaggeredMenu({
  position = 'right',
  colors = ['#7c3aed', '#22ecea'],
  items = [],
  socialItems = [],
  displaySocials = true,
  displayItemNumbering = true,
  className,
  logo,
  logoUrl,
  menuButtonColor = '#f7ef6e',
  openMenuButtonColor = '#f7ef6e',
  changeMenuColorOnOpen = true,
  isFixed = false,
  accentColor = '#22ecea',
  panelBackground = '#032a39',
  panelTextColor = '#f4fbfb',
  menuLabel = 'Menu',
  closeLabel = 'Tutup',
  socialsTitle = 'Media sosial',
  closeOnClickAway = true,
  onMenuOpen,
  onMenuClose
}: StaggeredMenuProps) {
  const [open, setOpen] = useState(false);
  const openRef = useRef(false);

  const panelRef = useRef<HTMLElement | null>(null);
  const preLayersRef = useRef<HTMLDivElement | null>(null);
  const preLayerElsRef = useRef<HTMLElement[]>([]);

  const plusHRef = useRef<HTMLSpanElement | null>(null);
  const plusVRef = useRef<HTMLSpanElement | null>(null);
  const iconRef = useRef<HTMLSpanElement | null>(null);

  const textInnerRef = useRef<HTMLSpanElement | null>(null);
  const textWrapRef = useRef<HTMLSpanElement | null>(null);
  const [textLines, setTextLines] = useState<string[]>([menuLabel, closeLabel]);

  const openTlRef = useRef<gsap.core.Timeline | null>(null);
  const closeTweenRef = useRef<gsap.core.Tween | null>(null);
  const spinTweenRef = useRef<gsap.core.Timeline | null>(null);
  const textCycleAnimRef = useRef<gsap.core.Tween | null>(null);
  const colorTweenRef = useRef<gsap.core.Tween | null>(null);

  const toggleBtnRef = useRef<HTMLButtonElement | null>(null);
  const busyRef = useRef(false);

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      const panel = panelRef.current;
      const preContainer = preLayersRef.current;
      const plusH = plusHRef.current;
      const plusV = plusVRef.current;
      const icon = iconRef.current;
      const textInner = textInnerRef.current;

      if (!panel || !plusH || !plusV || !icon || !textInner) return;

      const preLayers = preContainer
        ? Array.from(preContainer.querySelectorAll<HTMLElement>('.sm-prelayer'))
        : [];
      preLayerElsRef.current = preLayers;

      const offscreen = position === 'left' ? -100 : 100;
      gsap.set([panel, ...preLayers], { xPercent: offscreen, opacity: 1 });
      if (preContainer) gsap.set(preContainer, { xPercent: 0, opacity: 1 });

      gsap.set(plusH, { transformOrigin: '50% 50%', rotate: 0 });
      gsap.set(plusV, { transformOrigin: '50% 50%', rotate: 90 });
      gsap.set(icon, { rotate: 0, transformOrigin: '50% 50%' });
      gsap.set(textInner, { yPercent: 0 });

      if (toggleBtnRef.current) gsap.set(toggleBtnRef.current, { color: menuButtonColor });
    });
    return () => ctx.revert();
  }, [menuButtonColor, position]);

  const buildOpenTimeline = useCallback(() => {
    const panel = panelRef.current;
    const layers = preLayerElsRef.current;
    if (!panel) return null;

    openTlRef.current?.kill();
    if (closeTweenRef.current) {
      closeTweenRef.current.kill();
      closeTweenRef.current = null;
    }

    const itemEls = Array.from(panel.querySelectorAll<HTMLElement>('.sm-panel-itemLabel'));
    const numberEls = Array.from(panel.querySelectorAll<HTMLElement>('.sm-panel-list[data-numbering] .sm-panel-item'));
    const socialTitle = panel.querySelector<HTMLElement>('.sm-socials-title');
    const socialLinks = Array.from(panel.querySelectorAll<HTMLElement>('.sm-socials-link'));

    const offscreen = position === 'left' ? -100 : 100;

    if (itemEls.length) gsap.set(itemEls, { yPercent: 140, rotate: 8 });
    if (numberEls.length) gsap.set(numberEls, { '--sm-num-opacity': 0 } as gsap.TweenVars);
    if (socialTitle) gsap.set(socialTitle, { opacity: 0 });
    if (socialLinks.length) gsap.set(socialLinks, { y: 20, opacity: 0 });

    const tl = gsap.timeline({ paused: true });

    layers.forEach((el, i) => {
      tl.fromTo(el, { xPercent: offscreen }, { xPercent: 0, duration: 0.5, ease: 'power4.out' }, i * 0.07);
    });

    const lastTime = layers.length ? (layers.length - 1) * 0.07 : 0;
    const panelInsertTime = lastTime + (layers.length ? 0.08 : 0);
    const panelDuration = 0.62;

    tl.fromTo(
      panel,
      { xPercent: offscreen },
      { xPercent: 0, duration: panelDuration, ease: 'power4.out' },
      panelInsertTime
    );

    if (itemEls.length) {
      const itemsStart = panelInsertTime + panelDuration * 0.16;

      tl.to(
        itemEls,
        { yPercent: 0, rotate: 0, duration: 0.85, ease: 'power4.out', stagger: { each: 0.08, from: 'start' } },
        itemsStart
      );

      if (numberEls.length) {
        tl.to(
          numberEls,
          { duration: 0.55, ease: 'power2.out', '--sm-num-opacity': 1, stagger: { each: 0.07, from: 'start' } } as gsap.TweenVars,
          itemsStart + 0.08
        );
      }
    }

    if (socialTitle || socialLinks.length) {
      const socialsStart = panelInsertTime + panelDuration * 0.42;

      if (socialTitle) tl.to(socialTitle, { opacity: 1, duration: 0.45, ease: 'power2.out' }, socialsStart);
      if (socialLinks.length) {
        tl.to(
          socialLinks,
          {
            y: 0,
            opacity: 1,
            duration: 0.5,
            ease: 'power3.out',
            stagger: { each: 0.06, from: 'start' },
            onComplete: () => {
              gsap.set(socialLinks, { clearProps: 'opacity' });
            }
          },
          socialsStart + 0.04
        );
      }
    }

    openTlRef.current = tl;
    return tl;
  }, [position]);

  const playOpen = useCallback(() => {
    if (busyRef.current) return;
    busyRef.current = true;
    const tl = buildOpenTimeline();
    if (tl) {
      tl.eventCallback('onComplete', () => {
        busyRef.current = false;
      });
      tl.play(0);
    } else {
      busyRef.current = false;
    }
  }, [buildOpenTimeline]);

  const playClose = useCallback(() => {
    openTlRef.current?.kill();
    openTlRef.current = null;

    const panel = panelRef.current;
    const layers = preLayerElsRef.current;
    if (!panel) return;

    const all = [...layers, panel];
    closeTweenRef.current?.kill();

    const offscreen = position === 'left' ? -100 : 100;

    closeTweenRef.current = gsap.to(all, {
      xPercent: offscreen,
      duration: 0.34,
      ease: 'power3.in',
      overwrite: 'auto',
      onComplete: () => {
        const itemEls = Array.from(panel.querySelectorAll<HTMLElement>('.sm-panel-itemLabel'));
        if (itemEls.length) gsap.set(itemEls, { yPercent: 140, rotate: 8 });

        const numberEls = Array.from(panel.querySelectorAll<HTMLElement>('.sm-panel-list[data-numbering] .sm-panel-item'));
        if (numberEls.length) gsap.set(numberEls, { '--sm-num-opacity': 0 } as gsap.TweenVars);

        const socialTitle = panel.querySelector<HTMLElement>('.sm-socials-title');
        const socialLinks = Array.from(panel.querySelectorAll<HTMLElement>('.sm-socials-link'));
        if (socialTitle) gsap.set(socialTitle, { opacity: 0 });
        if (socialLinks.length) gsap.set(socialLinks, { y: 20, opacity: 0 });

        busyRef.current = false;
      }
    });
  }, [position]);

  const animateIcon = useCallback((opening: boolean) => {
    const icon = iconRef.current;
    const h = plusHRef.current;
    const v = plusVRef.current;
    if (!icon || !h || !v) return;

    spinTweenRef.current?.kill();

    if (opening) {
      gsap.set(icon, { rotate: 0, transformOrigin: '50% 50%' });
      spinTweenRef.current = gsap
        .timeline({ defaults: { ease: 'power4.out' } })
        .to(h, { rotate: 45, duration: 0.45 }, 0)
        .to(v, { rotate: -45, duration: 0.45 }, 0);
    } else {
      spinTweenRef.current = gsap
        .timeline({ defaults: { ease: 'power3.inOut' } })
        .to(h, { rotate: 0, duration: 0.32 }, 0)
        .to(v, { rotate: 90, duration: 0.32 }, 0)
        .to(icon, { rotate: 0, duration: 0.001 }, 0);
    }
  }, []);

  const animateColor = useCallback(
    (opening: boolean) => {
      const btn = toggleBtnRef.current;
      if (!btn) return;
      colorTweenRef.current?.kill();
      if (changeMenuColorOnOpen) {
        const targetColor = opening ? openMenuButtonColor : menuButtonColor;
        colorTweenRef.current = gsap.to(btn, { color: targetColor, delay: 0.14, duration: 0.28, ease: 'power2.out' });
      } else {
        gsap.set(btn, { color: menuButtonColor });
      }
    },
    [openMenuButtonColor, menuButtonColor, changeMenuColorOnOpen]
  );

  useEffect(() => {
    if (toggleBtnRef.current) {
      const targetColor = changeMenuColorOnOpen && openRef.current ? openMenuButtonColor : menuButtonColor;
      gsap.set(toggleBtnRef.current, { color: targetColor });
    }
  }, [changeMenuColorOnOpen, menuButtonColor, openMenuButtonColor]);

  const animateText = useCallback(
    (opening: boolean) => {
      const inner = textInnerRef.current;
      if (!inner) return;

      textCycleAnimRef.current?.kill();

      const currentLabel = opening ? menuLabel : closeLabel;
      const targetLabel = opening ? closeLabel : menuLabel;
      const cycles = 2;

      const seq = [currentLabel];
      let last = currentLabel;
      for (let i = 0; i < cycles; i++) {
        last = last === menuLabel ? closeLabel : menuLabel;
        seq.push(last);
      }
      if (last !== targetLabel) seq.push(targetLabel);
      seq.push(targetLabel);

      setTextLines(seq);
      gsap.set(inner, { yPercent: 0 });

      const lineCount = seq.length;
      const finalShift = ((lineCount - 1) / lineCount) * 100;

      textCycleAnimRef.current = gsap.to(inner, {
        yPercent: -finalShift,
        duration: 0.42 + lineCount * 0.06,
        ease: 'power4.out'
      });
    },
    [closeLabel, menuLabel]
  );

  const toggleMenu = useCallback(() => {
    const target = !openRef.current;
    openRef.current = target;
    setOpen(target);

    if (target) {
      onMenuOpen?.();
      playOpen();
    } else {
      onMenuClose?.();
      playClose();
    }

    animateIcon(target);
    animateColor(target);
    animateText(target);
  }, [playOpen, playClose, animateIcon, animateColor, animateText, onMenuOpen, onMenuClose]);

  const closeMenu = useCallback(() => {
    if (!openRef.current) return;
    openRef.current = false;
    setOpen(false);
    onMenuClose?.();
    playClose();
    animateIcon(false);
    animateColor(false);
    animateText(false);
  }, [playClose, animateIcon, animateColor, animateText, onMenuClose]);

  useEffect(() => {
    if (!open) return undefined;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') closeMenu();
    };
    window.addEventListener('keydown', onKeyDown);

    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [open, closeMenu]);

  useEffect(() => {
    if (!closeOnClickAway || !open) return undefined;

    const handleClickOutside = (event: MouseEvent) => {
      const target = event.target as Node | null;
      if (
        panelRef.current &&
        !panelRef.current.contains(target) &&
        toggleBtnRef.current &&
        !toggleBtnRef.current.contains(target)
      ) {
        closeMenu();
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, [closeOnClickAway, open, closeMenu]);

  const preLayerColors = (() => {
    const raw = colors && colors.length ? colors.slice(0, 4) : ['#7c3aed', '#22ecea'];
    const arr = [...raw];
    if (arr.length >= 3) arr.splice(Math.floor(arr.length / 2), 1);
    return arr;
  })();

  return (
    <div
      className={`sm-scope pointer-events-none z-50 ${
        isFixed ? 'fixed top-0 left-0 h-[100dvh] w-screen overflow-hidden' : 'relative h-full w-full'
      }${className ? ` ${className}` : ''}`}
    >
      <div
        className="staggered-menu-wrapper pointer-events-none relative h-full w-full"
        style={
          {
            '--sm-accent': accentColor,
            '--sm-panel-bg': panelBackground,
            '--sm-panel-ink': panelTextColor
          } as CSSProperties
        }
        data-position={position}
        data-open={open || undefined}
      >
        <div
          onClick={closeMenu}
          aria-hidden="true"
          className={`fixed inset-0 z-[4] bg-night-deep/45 backdrop-blur-[2px] transition-opacity duration-300 ${
            open ? 'pointer-events-auto opacity-100' : 'pointer-events-none opacity-0'
          }`}
        />

        <div
          ref={preLayersRef}
          className="sm-prelayers pointer-events-none absolute top-0 right-0 bottom-0 z-[5]"
          aria-hidden="true"
        >
          {preLayerColors.map((c, i) => (
            <div
              key={i}
              className="sm-prelayer absolute top-0 right-0 h-full w-full translate-x-0"
              style={{ background: c }}
            />
          ))}
        </div>

        <header
          className="staggered-menu-header pointer-events-none absolute top-0 left-0 z-20 w-full bg-transparent px-4 py-4 sm:px-8 sm:py-5 lg:px-12 xl:px-[120px] xl:py-6"
          aria-label="Navigasi utama"
        >
          <div className="mx-auto flex w-full max-w-[1440px] items-center justify-between">
            <div className="sm-logo pointer-events-auto flex items-center select-none" aria-label="Logo" onClick={closeMenu}>
              {logo ?? (
                logoUrl ? (
                  <img
                    src={logoUrl}
                    alt="Logo"
                    className="sm-logo-img block h-8 w-auto object-contain"
                    draggable={false}
                  />
                ) : null
              )}
            </div>

            <button
              ref={toggleBtnRef}
              className="sm-toggle pointer-events-auto relative inline-flex cursor-pointer items-center gap-2 rounded-full border border-cyan/35 bg-night/80 px-4 py-2.5 font-mono text-[13px] leading-none font-bold backdrop-blur-md transition-colors hover:border-cyan/70 hover:bg-night-2/90 lg:gap-2.5 lg:px-5 lg:py-3 lg:text-[14px]"
              aria-label={open ? 'Tutup menu' : 'Buka menu'}
              aria-expanded={open}
              aria-controls="staggered-menu-panel"
              onClick={toggleMenu}
              type="button"
            >
              <span
                ref={textWrapRef}
                className="sm-toggle-textWrap relative inline-block h-[1em] overflow-hidden whitespace-nowrap"
                aria-hidden="true"
              >
                <span ref={textInnerRef} className="sm-toggle-textInner flex flex-col leading-none">
                  {textLines.map((l, i) => (
                    <span className="sm-toggle-line block h-[1em] leading-none" key={i}>
                      {l}
                    </span>
                  ))}
                </span>
              </span>

              <span
                ref={iconRef}
                className="sm-icon relative inline-flex size-[14px] shrink-0 items-center justify-center [will-change:transform] lg:size-[16px]"
                aria-hidden="true"
              >
                <span
                  ref={plusHRef}
                  className="sm-icon-line absolute top-1/2 left-1/2 h-[2px] w-full -translate-x-1/2 -translate-y-1/2 rounded-[2px] bg-current [will-change:transform]"
                />
                <span
                  ref={plusVRef}
                  className="sm-icon-line absolute top-1/2 left-1/2 h-[2px] w-full -translate-x-1/2 -translate-y-1/2 rounded-[2px] bg-current [will-change:transform]"
                />
              </span>
            </button>
          </div>
        </header>

        <aside
          id="staggered-menu-panel"
          ref={panelRef}
          className="staggered-menu-panel pointer-events-auto absolute top-0 right-0 z-10 flex h-full flex-col overflow-y-auto px-6 pt-24 pb-8 backdrop-blur-xl sm:px-10 sm:pt-28 lg:px-14 lg:pt-32 lg:pb-12"
          style={{ WebkitBackdropFilter: 'blur(18px)' }}
          aria-hidden={!open}
        >
          <div className="sm-panel-inner flex flex-1 flex-col gap-6 lg:gap-8">
            <ul
              className="sm-panel-list m-0 flex list-none flex-col gap-3 p-0 lg:gap-4"
              role="list"
              data-numbering={displayItemNumbering || undefined}
            >
              {items.length ? (
                items.map((it, idx) => (
                  <li className="sm-panel-itemWrap relative overflow-hidden leading-none" key={it.label + idx}>
                    <Link
                      className={`sm-panel-item font-display relative inline-block cursor-pointer pr-[2.2em] leading-[1.08] font-extrabold tracking-[-0.02em] uppercase no-underline ${
                        it.active ? 'text-yellow' : ''
                      }`}
                      to={it.link}
                      aria-label={it.ariaLabel ?? it.label}
                      aria-current={it.active ? 'page' : undefined}
                      data-index={idx + 1}
                      onClick={closeMenu}
                    >
                      <span className="sm-panel-itemLabel inline-block [transform-origin:50%_100%] will-change-transform">
                        {it.label}
                      </span>
                    </Link>
                  </li>
                ))
              ) : null}
            </ul>

            {displaySocials && socialItems.length > 0 && (
              <div className="sm-socials mt-auto flex flex-col gap-3 border-t border-line/70 pt-6 lg:pt-8" aria-label={socialsTitle}>
                <h3 className="sm-socials-title m-0 font-mono text-[13px] font-bold tracking-wide uppercase lg:text-[14px]">
                  {socialsTitle}
                </h3>
                <ul className="sm-socials-list m-0 flex list-none flex-row flex-wrap items-center gap-x-5 gap-y-2.5 p-0 lg:gap-x-6 lg:gap-y-3" role="list">
                  {socialItems.map((s, i) => (
                    <li key={s.label + i} className="sm-socials-item">
                      <a
                        href={s.link}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="sm-socials-link relative inline-block py-0.5 font-hand text-[22px] no-underline lg:text-[26px]"
                      >
                        {s.label}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>
        </aside>
      </div>

      <style>{`
.sm-scope .staggered-menu-panel {
  position: absolute;
  top: 0;
  right: 0;
  width: clamp(340px, 42vw, 540px);
  height: 100%;
  background: var(--sm-panel-bg, #032a39);
  border-left: 1px solid color-mix(in srgb, var(--sm-accent, #22ecea) 28%, transparent);
  box-shadow: -20px 0 60px -20px rgba(2, 29, 40, 0.85);
}
.sm-scope [data-position='left'] .staggered-menu-panel {
  right: auto;
  left: 0;
  border-left: none;
  border-right: 1px solid color-mix(in srgb, var(--sm-accent, #22ecea) 28%, transparent);
  box-shadow: 20px 0 60px -20px rgba(2, 29, 40, 0.85);
}
.sm-scope .sm-prelayers {
  width: clamp(340px, 42vw, 540px);
}
.sm-scope [data-position='left'] .sm-prelayers {
  right: auto;
  left: 0;
}
.sm-scope .sm-panel-item {
  font-size: clamp(2rem, 8.5vw, 3.15rem);
  color: var(--sm-panel-ink, #f4fbfb);
  transition: color 0.2s ease, transform 0.2s ease;
}
@media (min-width: 1024px) {
  .sm-scope .sm-panel-item {
    font-size: clamp(2.35rem, 3.4vw, 3.3rem);
  }
}
.sm-scope .sm-panel-item[aria-current='page'] {
  color: #f7ef6e;
}
.sm-scope .sm-panel-item:hover,
.sm-scope .sm-panel-item:focus-visible {
  color: #f7ef6e;
  transform: translateX(6px);
}
.sm-scope .sm-panel-list[data-numbering] {
  counter-reset: smItem;
}
.sm-scope .sm-panel-list[data-numbering] .sm-panel-item::after {
  counter-increment: smItem;
  content: counter(smItem, decimal-leading-zero);
  position: absolute;
  top: 0.24em;
  right: 0;
  font-family: var(--font-mono);
  font-size: 14px;
  font-weight: 700;
  color: var(--sm-accent, #22ecea);
  letter-spacing: 0.04em;
  pointer-events: none;
  user-select: none;
  opacity: var(--sm-num-opacity, 0);
}
.sm-scope .sm-socials-title {
  color: var(--sm-accent, #22ecea);
}
.sm-scope .sm-socials-list .sm-socials-link {
  opacity: 1;
  transition: color 0.2s ease, opacity 0.25s ease;
}
.sm-scope .sm-socials-list:hover .sm-socials-link:not(:hover) {
  opacity: 0.4;
}
.sm-scope .sm-socials-list:focus-within .sm-socials-link:not(:focus-visible) {
  opacity: 0.4;
}
.sm-scope .sm-socials-link {
  color: var(--sm-panel-ink, #f4fbfb);
}
.sm-scope .sm-socials-link:hover,
.sm-scope .sm-socials-link:focus-visible {
  color: #f7ef6e;
  opacity: 1;
}
@media (max-width: 640px) {
  .sm-scope .staggered-menu-panel,
  .sm-scope .sm-prelayers {
    width: 100%;
    box-shadow: none;
  }
}
      `}</style>
    </div>
  );
}

export default StaggeredMenu;
