import { Briefcase, Code2, Copy, ExternalLink, FolderKanban, Home, Mail, User } from 'lucide-react'
import { useEffect, useMemo, useState, type CSSProperties, type ReactNode } from 'react'
import { useLocation, useNavigate } from 'react-router'

import { MENU, NAV, SOCIAL_LINKS, type NavKey } from '../content'
import { Dock, type DockItemData } from './Dock'
import { Logo } from './Logo'
import { StaggeredMenu, type StaggeredMenuItem, type StaggeredMenuSocialItem } from './StaggeredMenu'
import { useToast } from './Toast'

const isActive = (to: string, pathname: string, key: NavKey | 'home') => {
  if (key === 'home') return pathname === '/'
  if (key === 'lessons') return pathname === to || pathname.startsWith(to + '/')
  if (key === 'course') return pathname === '/course'
  return pathname === to || pathname.startsWith(to + '/')
}

const ICONS: Record<NavKey | 'home', ReactNode> = {
  home: <Home className="size-[1em]" strokeWidth={2} aria-hidden />,
  course: <Code2 className="size-[1em]" strokeWidth={2} aria-hidden />,
  lessons: <Briefcase className="size-[1em]" strokeWidth={2} aria-hidden />,
  articles: <FolderKanban className="size-[1em]" strokeWidth={2} aria-hidden />,
  about: <User className="size-[1em]" strokeWidth={2} aria-hidden />,
  newsletter: <Mail className="size-[1em]" strokeWidth={2} aria-hidden />,
}

const DOCK_STYLE = {
  '--dock-panel': 'rgba(6, 56, 75, 0.72)',
  '--dock-panel-edge': 'rgba(34, 236, 234, 0.22)',
  '--dock-panel-highlight': 'rgba(244, 251, 251, 0.14)',
  '--dock-panel-shadow': '0 22px 44px -18px rgba(2, 29, 40, 0.85), 0 6px 16px -8px rgba(0, 0, 0, 0.5)',
  '--dock-tile': 'linear-gradient(180deg, rgba(16, 86, 112, 0.92) 0%, rgba(4, 43, 58, 0.96) 100%)',
  '--dock-tile-edge': 'rgba(244, 251, 251, 0.14)',
  '--dock-tile-highlight': 'rgba(247, 239, 110, 0.18)',
  '--dock-tile-shadow': '0 4px 10px -4px rgba(2, 29, 40, 0.8)',
  '--dock-ink': 'var(--color-yellow)',
  '--dock-label': '#021d28',
  '--dock-label-ink': '#f7ef6e',
  '--dock-dot': 'var(--color-cyan)',
  '--dock-separator': 'rgba(244, 251, 251, 0.18)',
  '--dock-menu': 'rgba(4, 43, 58, 0.92)',
  '--dock-menu-edge': 'rgba(34, 236, 234, 0.25)',
  '--dock-menu-ink': '#f4fbfb',
  '--dock-menu-muted': 'rgba(166, 201, 210, 0.55)',
  '--dock-menu-separator': 'rgba(244, 251, 251, 0.12)',
  '--dock-menu-shadow': '0 18px 40px -12px rgba(2, 29, 40, 0.85), 0 3px 10px rgba(0, 0, 0, 0.45)',
} as CSSProperties

function getDockMetrics(width: number) {
  if (width >= 1536) {
    return { baseItemSize: 66, magnification: 92, panelHeight: 90, gap: 28, distance: 260 }
  }
  if (width >= 1280) {
    return { baseItemSize: 60, magnification: 84, panelHeight: 82, gap: 22, distance: 230 }
  }
  return { baseItemSize: 52, magnification: 72, panelHeight: 72, gap: 14, distance: 190 }
}

function useDockMetrics() {
  const [metrics, setMetrics] = useState(() =>
    getDockMetrics(typeof window === 'undefined' ? 1280 : window.innerWidth),
  )

  useEffect(() => {
    const onResize = () => setMetrics(getDockMetrics(window.innerWidth))
    window.addEventListener('resize', onResize, { passive: true })
    return () => window.removeEventListener('resize', onResize)
  }, [])

  return metrics
}

export function Nav() {
  const { pathname } = useLocation()
  const navigate = useNavigate()
  const toast = useToast()
  const dockMetrics = useDockMetrics()

  const dockItems = useMemo<DockItemData[]>(() => {
    const copyLink = (label: string, to: string) => {
      const url = `${window.location.origin}${window.location.pathname}#${to}`
      navigator.clipboard
        ?.writeText(url)
        .then(() => toast(`Tautan "${label}" disalin`))
        .catch(() => toast('Gagal menyalin tautan'))
    }

    const createItem = (key: NavKey | 'home', label: string, to: string): DockItemData => ({
      icon: ICONS[key],
      label,
      active: isActive(to, pathname, key),
      onClick: () => navigate(to),
      menu: [
        {
          label: `Buka ${label}`,
          icon: <ExternalLink className="size-3.5" aria-hidden />,
          onClick: () => navigate(to),
        },
        { separator: true },
        {
          label: 'Salin tautan',
          icon: <Copy className="size-3.5" aria-hidden />,
          onClick: () => copyLink(label, to),
        },
      ],
    })

    return [
      createItem('home', 'Beranda', '/'),
      { separator: true },
      ...NAV.map((item) => createItem(item.key, item.label, item.to)),
    ]
  }, [navigate, pathname, toast])

  const mobileItems = useMemo<StaggeredMenuItem[]>(
    () => [
      { label: 'Beranda', ariaLabel: 'Buka beranda', link: '/', active: isActive('/', pathname, 'home') },
      ...NAV.map((item) => ({
        label: item.label,
        ariaLabel: `Buka ${item.label}`,
        link: item.to,
        active: isActive(item.to, pathname, item.key),
      })),
    ],
    [pathname],
  )

  const socialItems = useMemo<StaggeredMenuSocialItem[]>(
    () => SOCIAL_LINKS.map((s) => ({ label: s.name, link: s.url })),
    [],
  )

  return (
    <header className="relative z-40">
      {/* Desktop logo + spacer matching responsive floating Dock height */}
      <div className="mx-auto hidden h-[96px] max-w-[1440px] items-center justify-between px-4 pt-5 sm:px-8 lg:flex lg:px-12 xl:h-[110px] xl:px-[120px] xl:pt-6 2xl:h-[118px]">
        <Logo />
      </div>

      {/* Desktop: original React Bits <Dock /> scaled responsively for laptops & wide screens */}
      <nav aria-label={MENU.label} className="hidden lg:block">
        <Dock
          items={dockItems}
          position="top"
          theme="dark"
          fixed
          ariaLabel={MENU.label}
          baseItemSize={dockMetrics.baseItemSize}
          magnification={dockMetrics.magnification}
          distance={dockMetrics.distance}
          panelHeight={dockMetrics.panelHeight}
          gap={dockMetrics.gap}
          roundness={0.5}
          accentColor="#7c3aed"
          style={DOCK_STYLE}
        />
      </nav>

      {/* Mobile: clean spacer matching fixed StaggeredMenu header + full-screen StaggeredMenu */}
      <div className="h-[72px] lg:hidden" aria-hidden="true" />
      <nav aria-label={MENU.label} className="lg:hidden">
        <StaggeredMenu
          position="right"
          isFixed
          items={mobileItems}
          socialItems={socialItems}
          displaySocials
          displayItemNumbering
          logo={<Logo />}
          menuButtonColor="#f7ef6e"
          openMenuButtonColor="#f7ef6e"
          changeMenuColorOnOpen
          colors={['#7c3aed', '#22ecea']}
          accentColor="#22ecea"
          panelBackground="#032a39"
          panelTextColor="#f4fbfb"
          menuLabel="Menu"
          closeLabel="Tutup"
          socialsTitle="Media sosial"
          closeOnClickAway
        />
      </nav>
    </header>
  )
}
