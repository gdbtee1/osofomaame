import { useEffect, useRef, useState } from 'react'
import { createPortal } from 'react-dom'
import { ArrowUpRight, Menu, X } from 'lucide-react'
import '../../styles/navigation.css'

const navigation = [
  { label: 'About Us', href: '#about' },
  { label: 'Our Work', href: '#programs' },
  { label: 'Foster Care Resources', href: '#resources' },
  { label: 'Get Involved', href: '#get-involved' },
]

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false)
  const dialogRef = useRef<HTMLDialogElement>(null)
  const triggerRef = useRef<HTMLButtonElement>(null)

  useEffect(() => {
    const dialog = dialogRef.current

    if (!dialog || !menuOpen) return

    dialog.showModal()

    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'

    const desktop = window.matchMedia('(min-width: 1280px)')

    const handleResize = () => {
      if (desktop.matches) setMenuOpen(false)
    }

    desktop.addEventListener('change', handleResize)

    return () => {
      if (dialog.open) dialog.close()
      document.body.style.overflow = previousOverflow
      desktop.removeEventListener('change', handleResize)
    }
  }, [menuOpen])

  function closeMenu() {
    dialogRef.current?.close()
    setMenuOpen(false)
    triggerRef.current?.focus()
  }

  function navigate(href: string) {
    dialogRef.current?.close()
    setMenuOpen(false)

    requestAnimationFrame(() => {
      const target = document.getElementById(href.slice(1))

      window.history.pushState(null, '', href)

      if (target) {
        target.setAttribute('tabindex', '-1')
        target.focus({ preventScroll: true })
        target.scrollIntoView({ block: 'start' })
      }
    })
  }

  return (
    <>
      <header className="sticky top-0 z-50">

        <div className="hidden md:block bg-espresso text-ivory">
          <div className="site-container flex h-9 items-center justify-between text-[11px] tracking-wide">
            <span>Grand Rapids, Michigan</span>
            <span>501(c)(3) Nonprofit Organization</span>
          </div>
        </div>

        <div className="border-b border-line bg-ivory">
          <div className="site-container flex h-[76px] lg:h-[94px] items-center justify-between gap-4">

            <a
              href="#"
              aria-label="Osofomaame homepage"
              className="shrink-0"
            >
              <div className="font-display text-[20px] sm:text-[26px] font-semibold tracking-[-0.05em] text-terracotta leading-none">
                OSOFOMAAME
              </div>

              <div className="mt-1.5 text-[7px] sm:text-[9px] tracking-[0.22em] text-muted">
                WE ARE THE VILLAGE
              </div>
            </a>

            <nav
              aria-label="Main navigation"
              className="hidden xl:flex items-center gap-7"
            >
              {navigation.map(link => (
                <a
                  key={link.href}
                  href={link.href}
                  className="text-[13px] font-medium transition-colors hover:text-terracotta"
                >
                  {link.label}
                </a>
              ))}
            </nav>

            <div className="flex items-center gap-3">

              <a
                href="#donate"
                className="flex items-center justify-center gap-2 bg-terracotta px-4 sm:px-6 min-h-11 text-white text-xs sm:text-sm font-medium hover:bg-espresso transition-colors"
              >
                <span className="hidden sm:inline">
                  Give today
                </span>

                <span className="sm:hidden">
                  Donate
                </span>

                <ArrowUpRight size={15} />
              </a>

              <button
                ref={triggerRef}
                type="button"
                aria-label="Open navigation"
                aria-expanded={menuOpen}
                aria-haspopup="dialog"
                aria-controls="mobile-navigation"
                onClick={() => setMenuOpen(true)}
                className="xl:hidden flex min-h-11 min-w-11 items-center justify-center"
              >
                <Menu size={25} strokeWidth={1.6} />
              </button>

            </div>
          </div>
        </div>
      </header>

      {createPortal(
        <dialog
          ref={dialogRef}
          id="mobile-navigation"
          className="immersive-menu"
          aria-label="Mobile navigation"
          onCancel={event => {
            event.preventDefault()
            closeMenu()
          }}
        >
          {menuOpen && (
            <div className="immersive-menu-inner">

              <div className="immersive-menu-header">

                <div>
                  <div className="immersive-brand">
                    OSOFOMAAME
                  </div>

                  <div className="immersive-tagline">
                    WE ARE THE VILLAGE
                  </div>
                </div>

                <button
                  autoFocus
                  type="button"
                  className="immersive-close"
                  aria-label="Close navigation"
                  onClick={closeMenu}
                >
                  <X size={29} strokeWidth={1.5} />
                </button>

              </div>

              <nav
                className="immersive-links"
                aria-label="Explore the village"
              >
                <p className="immersive-eyebrow">
                  Explore the village
                </p>

                {navigation.map((link, index) => (
                  <a
                    key={link.href}
                    href={link.href}
                    style={{
                      animationDelay: `${100 + index * 55}ms`,
                    }}
                    onClick={event => {
                      event.preventDefault()
                      navigate(link.href)
                    }}
                  >
                    <span>{link.label}</span>
                    <ArrowUpRight size={23} strokeWidth={1.5} />
                  </a>
                ))}

                <a
                  href="#donate"
                  className="immersive-donate"
                  onClick={event => {
                    event.preventDefault()
                    navigate('#donate')
                  }}
                >
                  Support our mission
                  <ArrowUpRight size={21} />
                </a>
              </nav>

              <div className="immersive-footer">
                <span>Grand Rapids, Michigan</span>

                <p>Every child deserves a village.</p>

                <span>
                  Community. Culture. Belonging.
                </span>
              </div>

            </div>
          )}
        </dialog>,
        document.body
      )}
    </>
  )
}
