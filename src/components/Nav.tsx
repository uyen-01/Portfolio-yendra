import { useMemo } from 'react'
import { useLocation } from 'react-router'

import { MENU, NAV, SOCIAL_LINKS, type NavKey } from '../content'
import { Logo } from './Logo'
import { StaggeredMenu, type StaggeredMenuItem, type StaggeredMenuSocialItem } from './StaggeredMenu'

const isActive = (to: string, pathname: string, key: NavKey | 'home') => {
  if (key === 'home') return pathname === '/'
  if (key === 'lessons') return pathname === to || pathname.startsWith(to + '/')
  if (key === 'course') return pathname === '/course'
  return pathname === to || pathname.startsWith(to + '/')
}

export function Nav() {
  const { pathname } = useLocation()

  const items = useMemo<StaggeredMenuItem[]>(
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
      {/* Spacer matching fixed StaggeredMenu header across mobile, tablet, and desktop */}
      <div className="h-[72px] sm:h-[80px] lg:h-[96px] xl:h-[104px]" aria-hidden="true" />

      <nav aria-label={MENU.label}>
        <StaggeredMenu
          position="right"
          isFixed
          items={items}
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
