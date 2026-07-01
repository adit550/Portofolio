import { useEffect, useState } from 'react'

const navItems = [
  { label: 'Home', href: '#home' },
  { label: 'About', href: '#about' },
  { label: 'Skills', href: '#skills' },
  { label: 'Project', href: '#projects' },
  { label: 'Contact', href: '#contact' },
]


function getDocumentTop(element) {
  let top = 0
  let currentElement = element

  while (currentElement) {
    top += currentElement.offsetTop
    currentElement = currentElement.offsetParent
  }

  return top
}

function Navbar() {
  const [activeSection, setActiveSection] = useState('home')
  const [isMenuOpen, setIsMenuOpen] = useState(false)

  const handleNavClick = (event, href) => {
    const sectionId = href.replace('#', '')

    setActiveSection(sectionId)
    setIsMenuOpen(false)

    const offsetTargets = ['about', 'skills', 'projects', 'contact']

    if (!offsetTargets.includes(sectionId)) {
      return
    }

    const section = document.getElementById(sectionId)

    if (!section) {
      return
    }

    event.preventDefault()

    const header = document.querySelector('header')
    const mobileMenuPanel = header?.querySelector('.mobile-menu-panel')
    const mobileMenuPanelStyles = mobileMenuPanel ? window.getComputedStyle(mobileMenuPanel) : null
    const mobileMenuPanelHeight = mobileMenuPanel
      ? mobileMenuPanel.getBoundingClientRect().height +
        parseFloat(mobileMenuPanelStyles?.marginTop || '0') +
        parseFloat(mobileMenuPanelStyles?.marginBottom || '0')
      : 0
    const navbarHeight = Math.max(0, (header?.getBoundingClientRect().height ?? 0) - mobileMenuPanelHeight)
    const isBelowDesktop = window.matchMedia('(max-width: 1023px)').matches
    const sectionTarget = sectionId === 'projects'
      ? section.querySelector('.projects-tag-row') ?? section
      : section
    const sectionOffset = isBelowDesktop ? sectionId === 'projects' ? -32 : 0 : sectionId === 'projects' ? -38 : 0
    const scrollTop = getDocumentTop(sectionTarget) - navbarHeight + sectionOffset

    window.history.pushState(null, '', href)
    window.scrollTo({
      top: scrollTop,
      behavior: 'smooth',
    })
  }

  useEffect(() => {
    const sectionIds = navItems.map((item) => item.href.replace('#', ''))

    const updateActiveSection = () => {
      const scrollPosition = window.scrollY + 150
      let currentSection = sectionIds[0]

      sectionIds.forEach((sectionId) => {
        const section = document.getElementById(sectionId)

        if (section && section.offsetTop <= scrollPosition) {
          currentSection = sectionId
        }
      })

      setActiveSection(currentSection)
    }

    updateActiveSection()
    window.addEventListener('scroll', updateActiveSection, { passive: true })
    window.addEventListener('resize', updateActiveSection)

    return () => {
      window.removeEventListener('scroll', updateActiveSection)
      window.removeEventListener('resize', updateActiveSection)
    }
  }, [])

  const renderDesktopNavItems = () =>
    navItems.map((item) => {
      const isActive = item.href === `#${activeSection}`

      return (
        <a
          key={item.href}
          href={item.href}
          aria-current={isActive ? 'page' : undefined}
          className={isActive ? 'nav-pill nav-pill-active' : 'nav-pill'}
          onClick={(event) => handleNavClick(event, item.href)}
        >
          <span className="nav-pill-text">{item.label}</span>
        </a>
      )
    })

  const renderMobileNavItems = () =>
    navItems.map((item) => {
      const isActive = item.href === `#${activeSection}`

      return (
        <a
          key={item.href}
          href={item.href}
          aria-current={isActive ? 'page' : undefined}
          className={isActive ? 'mobile-menu-link mobile-menu-link-active' : 'mobile-menu-link'}
          onClick={(event) => handleNavClick(event, item.href)}
        >
          <span className="mobile-menu-label">{item.label}</span>
        </a>
      )
    })

  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b-2 border-[rgba(250,250,245,0.14)] bg-[var(--color-charcoal)] text-[var(--color-warm-white)]">
      <nav className="mx-auto max-w-6xl px-4 py-3 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between gap-5">
          <a href="#home" className="group flex items-end" aria-label="Adhitya home">
            <span className="text-3xl font-black uppercase leading-none tracking-normal text-[var(--color-warm-white)] sm:text-4xl">
              ADHITYA
            </span>
          </a>

          <div className="hidden items-center gap-2 lg:flex">{renderDesktopNavItems()}</div>

          <button
            type="button"
            aria-label={isMenuOpen ? 'Tutup menu navigasi' : 'Buka menu navigasi'}
            aria-expanded={isMenuOpen}
            className={`mobile-menu-button lg:hidden ${isMenuOpen ? 'is-open' : ''}`}
            onClick={() => setIsMenuOpen((current) => !current)}
          >
            <span aria-hidden="true" className="mobile-menu-icon" />
          </button>
        </div>

        {isMenuOpen && (
          <div className="mobile-menu-panel lg:hidden">
            <div>{renderMobileNavItems()}</div>
          </div>
        )}
      </nav>
    </header>
  )
}

export default Navbar







