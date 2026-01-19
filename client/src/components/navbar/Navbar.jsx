import { useState } from 'react'
import NavItem from './NavItem'
import UserMenu from './UserMenu'
import MobileMenu from './MobileMenu'
import navLinks from './Navlinks'


const Navbar = () => {
  const [open, setOpen] = useState(false)

  return (
    <nav className="bg-black border-b border-gray-800 px-6 py-4">
      <div className="flex items-center justify-between">
        {/* Logo */}
        <h3 className="text-lg font-semibold text-white tracking-wide">
          MyFinsight
        </h3>

        {/* Desktop Menu */}
        <div className="hidden md:flex items-center gap-8">
        {navLinks.map((link) => (
            <NavItem
              key={link.path}
              to={link.path}
              label={link.label}
            />
          ))}
          <UserMenu />
        </div>

        {/* Mobile Button */}
        <button
          onClick={() => setOpen(!open)}
          className="md:hidden text-gray-400 hover:text-white transition text-xl"
        >
          ☰
        </button>
      </div>

      {/* Mobile Menu */}
      {open && (
        <div className="md:hidden">
          <MobileMenu links={navLinks} />
        </div>
      )}
    </nav>
  )
}

export default Navbar
