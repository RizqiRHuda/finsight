import { useState } from 'react'
import NavItem from './NavItem'
import UserMenu from './UserMenu'
import MobileMenu from './MobileMenu'
import navLinks from './Navlinks'

const Navbar = () => {
  const [open, setOpen] = useState(false)

  return (
    <nav className="sticky top-0 z-50 border-b border-neutral-900 bg-black backdrop-blur-md">
      <div className="max-w-7xl mx-auto px-6 py-4">
        <div className="flex items-center justify-between">

          {/* Logo */}
          <h3 className="text-xl font-semibold tracking-tight text-white">
            My<span className="text-emerald-400">Fin</span>sight
          </h3>

          {/* Desktop Menu */}
          <div className="hidden md:flex items-center gap-10">
            {navLinks.map((link) => (
              <NavItem
                key={link.path}
                to={link.path}
                label={link.label}
                className="text-sm text-neutral-300 hover:text-white transition"
              />
            ))}
            <UserMenu />
          </div>

          {/* Mobile Button */}
          <button
            onClick={() => setOpen(!open)}
            className="md:hidden inline-flex items-center justify-center rounded-lg border border-neutral-800 bg-neutral-900 p-2 text-neutral-400 hover:text-white transition"
            aria-label="Toggle menu"
          >
            <span className="text-lg">{open ? '✕' : '☰'}</span>
          </button>
        </div>

        {/* Mobile Menu */}
        {open && (
          <div className="md:hidden mt-4">
            <MobileMenu links={navLinks} />
          </div>
        )}
      </div>
    </nav>
  )
}

export default Navbar
