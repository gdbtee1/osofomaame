import { FaInstagram, FaFacebookF } from 'react-icons/fa6'
import { useEffect, useState } from 'react'
import {
  ArrowUpRight,
  Menu,
  X,
} from 'lucide-react'

const navigation = [
  { label: 'About Us', href: '#about' },
  { label: 'Our Work', href: '#programs' },
  { label: 'Foster Care Resources', href: '#resources' },
  { label: 'Get Involved', href: '#get-involved' },
]

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false)

  useEffect(() => {
    const handleEscape = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setMenuOpen(false)
    }

    window.addEventListener('keydown', handleEscape)
    return () => window.removeEventListener('keydown', handleEscape)
  }, [])

  return (
    <header className="sticky top-0 z-50">

      {/* Institutional utility bar */}
      <div className="hidden md:block bg-espresso text-ivory">
        <div className="site-container flex h-9 items-center justify-between text-[11px] tracking-wide">
          <span>Grand Rapids, Michigan</span>

          <div className="flex items-center gap-5">
            <span>501(c)(3) Nonprofit Organization</span>
            <span className="h-3 w-px bg-white/25" />
            <FaInstagram size={13} aria-hidden="true" />
            <FaFacebookF size={13} aria-hidden="true" />
          </div>
        </div>
      </div>

      {/* Main navigation */}
      <div className="relative border-b border-line bg-ivory">
        <div className="site-container flex h-[76px] lg:h-[94px] items-center justify-between gap-4">

          {/* Temporary typographic brand */}
          <a href="#" aria-label="Osofomaame homepage"
             className="shrink-0">
            <div className="font-display text-[20px] sm:text-[26px] font-semibold tracking-[-0.05em] text-terracotta leading-none">
              OSOFOMAAME
            </div>

            <div className="mt-1.5 text-[7px] sm:text-[9px] tracking-[0.22em] text-muted">
              WE ARE THE VILLAGE
            </div>
          </a>

          {/* Desktop links */}
          <nav aria-label="Main navigation"
               className="hidden xl:flex items-center gap-7">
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
              className="flex items-center justify-center gap-2 bg-terracotta px-4 sm:px-6 min-h-11 text-white text-xs sm:text-sm font-medium transition-colors hover:bg-espresso"
            >
              <span className="hidden sm:inline">Give today</span>
              <span className="sm:hidden">Donate</span>
              <ArrowUpRight size={15} />
            </a>

            <button
              type="button"
              aria-label={menuOpen ? 'Close navigation' : 'Open navigation'}
              aria-expanded={menuOpen}
              aria-controls="mobile-navigation"
              onClick={() => setMenuOpen(!menuOpen)}
              className="xl:hidden flex min-h-11 min-w-11 items-center justify-center"
            >
              {menuOpen ? <X size={25} /> : <Menu size={25} />}
            </button>
          </div>
        </div>

        {/* Mobile navigation */}
        {menuOpen && (
          <nav
            id="mobile-navigation"
            aria-label="Mobile navigation"
            className="xl:hidden absolute top-full left-0 right-0 bg-ivory border-b border-line shadow-lg"
          >
            <div className="site-container py-5">
              {navigation.map(link => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={() => setMenuOpen(false)}
                  className="flex items-center justify-between border-b border-line py-5 text-lg"
                >
                  {link.label}
                  <ArrowUpRight size={17} />
                </a>
              ))}

              <a
                href="#donate"
                onClick={() => setMenuOpen(false)}
                className="mt-6 flex items-center justify-between bg-terracotta p-4 text-white"
              >
                Support our mission
                <ArrowUpRight size={18} />
              </a>
            </div>
          </nav>
        )}
      </div>
    </header>
  )
}
