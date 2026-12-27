import { useEffect, useState } from 'react'
import { ArrowUpRight, Menu, X } from 'lucide-react'
import { navLinks } from '../data/site'
import Logo from './ui/Logo'

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 16)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  // Close the menu with Escape on keyboard / desktop previews.
  useEffect(() => {
    if (!menuOpen) return undefined
    const onKeyDown = (event) => {
      if (event.key === 'Escape') setMenuOpen(false)
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [menuOpen])

  const closeMenu = () => setMenuOpen(false)

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 border-b transition-colors duration-300 ${
        scrolled || menuOpen ? 'border-black/10 bg-white/95' : 'border-transparent bg-white/70'
      }`}
    >
      <nav className="container-x flex h-20 items-center justify-between gap-4">
        {/* White badge logo with the full French University in Egypt name */}
        <Logo />

        {/* Desktop navigation */}
        <div className="hidden items-center gap-8 md:flex">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-sm font-medium text-tedx-muted transition-colors duration-200 hover:text-fr-blue"
            >
              {link.label}
            </a>
          ))}
        </div>

        <div className="hidden md:block">
          <a href="#upcoming" className="btn-primary !px-5 !py-2.5">
            Stay Tuned
            <ArrowUpRight size={15} strokeWidth={2.4} />
          </a>
        </div>

        {/* Mobile hamburger — always tappable, no animation dependency */}
        <button
          type="button"
          className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-lg border border-black/10 bg-white text-tedx-ink md:hidden"
          aria-label={menuOpen ? 'Close menu' : 'Open menu'}
          aria-expanded={menuOpen}
          aria-controls="mobile-menu"
          onClick={() => setMenuOpen((value) => !value)}
        >
          {menuOpen ? <X size={22} /> : <Menu size={22} />}
        </button>
      </nav>

      {/* Mobile menu panel — plain conditional render for reliable mobile behaviour */}
      {menuOpen && (
        <div
          id="mobile-menu"
          className="border-t border-black/10 bg-white shadow-lg md:hidden"
        >
          <div className="container-x flex flex-col gap-1 py-4">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={closeMenu}
                className="rounded-lg px-2 py-3 text-base font-semibold text-black/80 active:bg-black/[0.06]"
              >
                {link.label}
              </a>
            ))}
            <a
              href="#upcoming"
              onClick={closeMenu}
              className="btn-primary mt-3 w-full"
            >
              Stay Tuned
              <ArrowUpRight size={16} />
            </a>
          </div>
        </div>
      )}
    </header>
  )
}
